import { useEffect, useCallback, useState, useRef, useLayoutEffect, useId } from 'react';
import { createPortal } from 'react-dom';
import './Modal.css';
import { Button } from '../Button/Button';
import { crmIconMap, crmIconMetadata } from '../../foundations/icons/CrmCatalog';

const CloseIcon = crmIconMap.CrmMaskCloseEditor;
const closeIconSize = crmIconMetadata.CrmMaskCloseEditor;
import {
  CrmAlertSuccess,
  CrmAlertInfo,
  CrmAlertWarning,
  CrmAlertError,
  CrmAlertStop,
} from '../../foundations/icons/Icons';

const ALERT_ICONS = {
  success: CrmAlertSuccess,
  info:    CrmAlertInfo,
  warning: CrmAlertWarning,
  error:   CrmAlertError,
  denial:  CrmAlertStop,
};

// success, info, denial show a single "Ok, Got it" button — no Cancel
const SINGLE_BTN_VARIANTS = new Set(['success', 'info', 'denial']);
let scrollLockCount = 0;
let previousBodyOverflow = '';
const modalStack = [];
const focusableSelector = 'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"]';
const getFocusableElements = (root) => Array.from(root.querySelectorAll(focusableSelector)).filter(
  element => element.tabIndex >= 0 && !element.matches(':disabled') && !element.closest('[inert]')
    && element.getClientRects().length > 0 && getComputedStyle(element).visibility !== 'hidden'
);

function alertConfirmVariant(variant) {
  return variant === 'error' ? 'negative' : 'primary';
}

// ─────────────────────────────────────────────────────────────────────────────
// Component
// ─────────────────────────────────────────────────────────────────────────────

export function Modal({
  isOpen,
  title,
  titleAs: Title = 'h2',
  description,
  headerIcon,
  onClose,
  onCancel,
  onSave,
  saveLoading = false,
  saveDisabled = false,
  cancelLabel = 'Cancel',
  saveLabel = 'Save',
  footerNote,
  children,
  width = 569,
  disableAutoFocus = false,
  closeOnEscape = true,
  // Alert-specific props
  type = 'modal',
  variant = 'info',
  confirmLabel,
  className = '',
  headerActions,
  headerStart,
  footerStart,
  showFooter = true,
  showClose = false,
  closeLabel = 'Close modal',
}) {
  // isVisible stays true during the slide-up closing animation
  const [isVisible, setIsVisible] = useState(isOpen);
  const [isClosing, setIsClosing] = useState(false);
  const titleId = useId();
  const dialogRef = useRef(null);
  const bodyRef = useRef(null);
  const [isBodyScrollable, setIsBodyScrollable] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      setIsClosing(false);
    } else if (isVisible) {
      setIsClosing(true);
    }
  }, [isOpen]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleAnimationEnd = useCallback(() => {
    if (isClosing) {
      setIsVisible(false);
      setIsClosing(false);
    }
  }, [isClosing]);

  const handleCancel = useCallback(() => {
    onCancel?.();
    onClose();
  }, [onCancel, onClose]);

  // Only the most recently opened modal owns keyboard focus. Recompute controls
  // on each Tab so conditional fields and disabled fieldsets are respected.
  useEffect(() => {
    if (!isVisible) return;
    const dialog = dialogRef.current;
    const opener = document.activeElement;
    modalStack.push(dialog);
    const handleTab = (event) => {
      if (event.key !== 'Tab' || modalStack.at(-1) !== dialog) return;
      // Dropdowns and Tags render their listboxes outside the dialog portal.
      // Include an active listbox so its search remains usable without letting
      // Tab escape to the page at either boundary.
      const portal = event.target instanceof Element && !dialog.contains(event.target)
        ? event.target.closest('[role="listbox"]') : null;
      const controls = [...getFocusableElements(dialog), ...(portal ? getFocusableElements(portal) : [])];
      const first = controls[0] ?? dialog;
      const last = controls.at(-1) ?? dialog;
      const active = document.activeElement;
      if (!controls.length || (!dialog.contains(active) && !portal)
        || (event.shiftKey ? active === first || active === dialog : active === last)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    };
    document.addEventListener('keydown', handleTab);
    // Even dialogs with no editable fields (alerts) need an initial focus target.
    if (!disableAutoFocus) (getFocusableElements(dialog)[0] ?? dialog).focus();
    return () => {
      const wasTop = modalStack.at(-1) === dialog;
      const index = modalStack.indexOf(dialog);
      if (index !== -1) modalStack.splice(index, 1);
      document.removeEventListener('keydown', handleTab);
      if (wasTop && opener instanceof HTMLElement && opener.isConnected) opener.focus();
    };
  }, [isVisible]); // eslint-disable-line react-hooks/exhaustive-deps

  // Auto-focus the first editable form field when the modal opens
  useEffect(() => {
    if (isVisible && !isClosing && !disableAutoFocus) {
      const t = setTimeout(() => {
        const first = dialogRef.current?.querySelector(
          'input[type="text"]:not([disabled]):not([readonly]):not(.tags-input):not(.dropdown-search-input), input[type="email"]:not([disabled]), input[type="tel"]:not([disabled]), input[type="number"]:not([disabled]), input[type="search"]:not([disabled]), input:not([type]):not([disabled]):not([readonly]):not(.tags-input), textarea:not([disabled])'
        );
        if (modalStack.at(-1) === dialogRef.current) first?.focus();
      }, 50);
      return () => clearTimeout(t);
    }
  }, [isVisible, isClosing]); // eslint-disable-line react-hooks/exhaustive-deps

  // Close on Escape key
  useEffect(() => {
    if (!isVisible || !closeOnEscape || !showClose) return;
    const handler = (e) => {
      if (e.key === 'Escape' && modalStack.at(-1) === dialogRef.current) onClose();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isVisible, onClose, closeOnEscape, showClose]);

  // Show footer shadow when there is content below the visible area.
  // Hides when the user scrolls to the bottom (the trailing 30px becomes visible).
  useEffect(() => {
    const el = bodyRef.current;
    if (!el || !isVisible) return;
    const check = () => setIsBodyScrollable(el.scrollHeight - el.scrollTop - el.clientHeight > 1);
    check();
    el.addEventListener('scroll', check, { passive: true });
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => {
      el.removeEventListener('scroll', check);
      ro.disconnect();
    };
  }, [isVisible]);

  useLayoutEffect(() => {
    const el = bodyRef.current;
    if (!el || !isVisible) return;
    setIsBodyScrollable(el.scrollHeight - el.scrollTop - el.clientHeight > 1);
  }, [children, isVisible]);

  // Prevent body scroll while modal is visible
  useEffect(() => {
    if (!isVisible) return;
    if (scrollLockCount === 0) previousBodyOverflow = document.body.style.overflow;
    scrollLockCount += 1;
    document.body.style.overflow = 'hidden';
    return () => {
      scrollLockCount -= 1;
      if (scrollLockCount === 0) document.body.style.overflow = previousBodyOverflow;
    };
  }, [isVisible]);

  if (!isVisible) return null;

  // ── Alert modal ────────────────────────────────────────────────────────────
  if (type === 'alert') {
    const IconComp = ALERT_ICONS[variant];
    const btnVariant = alertConfirmVariant(variant);
    const singleBtn = SINGLE_BTN_VARIANTS.has(variant);
    const actionLabel = confirmLabel ?? (singleBtn ? 'Ok, Got it' : saveLabel);

    return createPortal(
      <div className='modal-backdrop'>
        <div
          ref={dialogRef}
          className='modal-dialog'
          role="alertdialog"
          tabIndex={-1}
          aria-modal="true"
          aria-labelledby={titleId}
          style={{ width }}
          data-closing={isClosing || undefined}
          onAnimationEnd={handleAnimationEnd}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="modal-alert-content" data-heading-only={!description || undefined}>
            <div className="modal-header-title-row">
              {IconComp && (
                <span className="modal-header-icon" aria-hidden="true">
                  <IconComp width={25} height={25} />
                </span>
              )}
              <h2 id={titleId} className="modal-title">{title}</h2>
            </div>
            {description && <div className="modal-description">{description}</div>}
          </div>
          <div className="modal-footer">
            {!singleBtn && (
              <Button variant="default" onClick={handleCancel}>{cancelLabel}</Button>
            )}
            <Button variant={btnVariant} onClick={onSave} loading={saveLoading} disabled={saveDisabled}>
              {actionLabel}
            </Button>
          </div>
        </div>
      </div>,
      document.body
    );
  }

  return createPortal(
    <div className='modal-backdrop'>
      <div
        ref={dialogRef}
        className={`modal-dialog${className ? ` ${className}` : ''}`}
        role="dialog"
        tabIndex={-1}
        aria-modal="true"
        aria-labelledby={titleId}
        style={{ width }}
        data-closing={isClosing || undefined}
        onAnimationEnd={handleAnimationEnd}
        onClick={(e) => e.stopPropagation()}
      >
        {/* ── Header ───────────────────────────────────────────────────── */}
        <div className='modal-header'>
          <div className='modal-header-title-row'>
            {headerStart}
            {headerIcon && (
              <span className='modal-header-icon' aria-hidden="true">
                {headerIcon}
              </span>
            )}
            <Title id={titleId} className='modal-title'>
              {title}
            </Title>
            {headerActions}
            {showClose && <button type="button" className="modal-close" aria-label={closeLabel} onClick={onClose}>
              <CloseIcon width={closeIconSize.width} height={closeIconSize.height} aria-hidden="true" />
            </button>}
          </div>
          {description && (
            <p className='modal-description'>{description}</p>
          )}
        </div>

        {/* ── Body ─────────────────────────────────────────────────────── */}
        <div ref={bodyRef} className='modal-body'>
          {children}
        </div>

        {/* ── Footer area (note + buttons) ─────────────────────────────── */}
        {showFooter && <div className='modal-footer-area' data-shadow={isBodyScrollable || undefined}>
          {footerNote && (
            <div className='modal-footer-note'>
              {footerNote}
            </div>
          )}
          <div className='modal-footer'>
            {footerStart && <div className="modal-footer-start">{footerStart}</div>}
            <Button variant="default" onClick={handleCancel}>
              {cancelLabel}
            </Button>
            <Button variant="primary" onClick={onSave} loading={saveLoading} disabled={saveDisabled}>
              {saveLabel}
            </Button>
          </div>
        </div>}
      </div>
    </div>,
    document.body
  );
}

export default Modal;

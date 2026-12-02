import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { createPortal, flushSync } from 'react-dom';
import './CriteriaBuilder.css';
import { Dropdown } from '../Dropdown/Dropdown';
import { Input } from '../Input/Input';
import { Dragger } from '../Dragger/Dragger';
import { Icon } from '../Icon/Icon';
import { DateTimeInput } from '../Input/DateTimeInput';
import { MessageBox } from '../MessageBox/MessageBox';
import {
  CriteriaMinus,
  CriteriaPlus,
  HelpCircle,
  Check,
  CloseSmall,
} from '../../foundations/icons/Icons';

const CRITERIA_LIMIT = 25;

/**
 * Builds the criteria pattern expression from the current rows.
 * Wraps sub-expressions in parentheses whenever the connector type changes,
 * matching standard boolean precedence grouping (e.g. AND before OR).
 *
 * Examples:
 *   [AND, AND]       → "1 and 2 and 3"
 *   [AND, OR, AND]   → "( ( 1 and 2 ) or 3 ) and 4"
 */
function generatePattern(rows) {
  if (rows.length === 0) return '';
  if (rows.length === 1) return '1';

  let expr = '1';
  for (let i = 1; i < rows.length; i++) {
    const conn = rows[i - 1].connector.toLowerCase();
    expr = `( ${expr} ${conn} ${i + 1} )`;
  }
  return expr;
}

/** Sentinel values displayed when operator is "is empty" / "is not empty". */
const EMPTY_VALUE    = '${EMPTY}';
const NOTEMPTY_VALUE = '${NOTEMPTY}';

/**
 * Parses a criteria pattern such as "1 and ( 2 OR 3 )".
 * Returns normalised text, the highest criterion number, and the connector that
 * follows each criterion number (index 0 = between 1 and 2), or an error message.
 */
function parsePattern(text) {
  const tokens = text.toLowerCase().match(/\d+|and|or|\(|\)|\S+/g) ?? [];
  if (tokens.length === 0) return { error: 'Enter a criteria pattern' };
  const bad = tokens.find(t => !/^(\d+|and|or|\(|\))$/.test(t));
  if (bad) return { error: `"${bad}" is not allowed. Use numbers, and, or, ( )` };
  let depth = 0;
  for (const t of tokens) {
    if (t === '(') depth += 1;
    if (t === ')') depth -= 1;
    if (depth < 0) return { error: 'Brackets do not match' };
  }
  if (depth !== 0) return { error: 'Brackets do not match' };
  const flat = tokens.filter(t => t !== '(' && t !== ')');
  for (let i = 0; i < flat.length; i++) {
    const isNumber = /^\d+$/.test(flat[i]);
    if (isNumber !== (i % 2 === 0)) return { error: 'Use "and" / "or" between each number' };
  }
  if (flat.length % 2 === 0) return { error: 'The pattern must end with a number' };
  const numbers = flat.filter((_, i) => i % 2 === 0).map(Number);
  if (numbers.some(n => n < 1)) return { error: 'Numbers start from 1' };
  const max = Math.max(...numbers);
  const missing = Array.from({ length: max }, (_, i) => i + 1).find(n => !numbers.includes(n));
  if (missing) return { error: `Criterion ${missing} is missing from the pattern` };
  if (max > CRITERIA_LIMIT) return { error: `Use at most ${CRITERIA_LIMIT} criteria` };
  const connectors = {};
  for (let i = 0; i < flat.length - 1; i += 2) connectors[Number(flat[i])] = flat[i + 1].toUpperCase();
  return { text: tokens.join(' '), max, connectors };
}

const isPlaceholderOp = (op) => op === 'is_empty' || op === 'is_not_empty';

/** Derives the CriteriaRow type from field type + operator. */
function getRowType(fieldType, operator) {
  if (fieldType === 'date') {
    return (operator === 'between' || operator === 'not_between') ? 'date-range' : 'date';
  }
  return 'text';
}

export function CriteriaBuilder({
  rows,
  pattern,
  fieldOptions = [],
  operatorOptions = [],
  getOperatorOptions,
  getDefaultOperator,
  onChange,
  onPatternChange,
  placeholder = 'None',
  /** Placeholder for the field picker; falls back to `placeholder`. */
  fieldPlaceholder,
  /** Optional module picker shown before the field (e.g. cross-module criteria). Omit for the standard row. */
  moduleOptions,
  /** Fixed module name shown as plain text before the field (instead of a module picker). */
  moduleLabel,
  /** Width of the value column; defaults to the standard 390px. */
  valueWidth = 390,
  /** Show the minus on a single remaining row too, so the last row can be removed (off by default). */
  allowRemoveLast = false,
  /** Enable row reordering while keeping pattern numbers and connector positions fixed. */
  reorderable = false,
  /** Enable draggable criterion references when editing the pattern. */
  patternReorderable = reorderable,
}) {
  const [editingPattern, setEditingPattern] = useState(false);
  const [showPatternToast, setShowPatternToast] = useState(0);

  useEffect(() => {
    if (!editingPattern) {
      setShowPatternToast(0);
      return;
    }
    if (!showPatternToast) return;
    const timer = setTimeout(() => setShowPatternToast(0), 2500);
    return () => clearTimeout(timer);
  }, [editingPattern, showPatternToast]);
  const [patternDraft, setPatternDraft] = useState(pattern);
  const [showLimitToast, setShowLimitToast] = useState(false);
  const [patternError, setPatternError] = useState('');
  const [draggedPatternNumber, setDraggedPatternNumber] = useState(null);
  const [patternDropIndex, setPatternDropIndex] = useState(null);
  const patternEditorRef = useRef(null);
  const [patternDropGroup, setPatternDropGroup] = useState(null);

  // Highlight the innermost bracketed group around the live placeholder, not
  // the lifted number. Syntax stays stationary as references are reordered.
  useLayoutEffect(() => {
    const editor = patternEditorRef.current;
    if (!editor || draggedPatternNumber === null || patternDropIndex === null) {
      setPatternDropGroup(null);
      return;
    }
    const stack = [];
    let targetGroup = null;
    editor.querySelectorAll('.criteria-builder-pattern-bracket, .dragger-item--placeholder').forEach(element => {
      if (element.classList.contains('dragger-item--placeholder')) {
        stack.forEach(group => { group.containsDrop = true; });
      } else if (element.textContent === '(') {
        stack.push({ start: element, containsDrop: false });
      } else {
        const group = stack.pop();
        if (group?.containsDrop && !targetGroup) targetGroup = { start: group.start, end: element };
      }
    });
    if (!targetGroup) {
      setPatternDropGroup(null);
      return;
    }
    const bounds = editor.getBoundingClientRect();
    const start = targetGroup.start.getBoundingClientRect();
    const end = targetGroup.end.getBoundingClientRect();
    setPatternDropGroup({
      left: start.left - bounds.left + editor.scrollLeft - editor.clientLeft,
      width: end.right - start.left,
    });
  }, [draggedPatternNumber, patternDropIndex, patternDraft]);

  const [dragHeight, setDragHeight] = useState(null);
  const [slotHeights, setSlotHeights] = useState([]);
  const reorderRef = useRef(null);

  // Keep the stationary connector rail aligned before paint, including when
  // differently sized criteria swap places without resizing their DOM nodes.
  useLayoutEffect(() => {
    if (!reorderable || !reorderRef.current) return undefined;
    const items = [...reorderRef.current.querySelectorAll('.dragger > .dragger-item')];
    const measure = () => setSlotHeights(
      [...reorderRef.current.querySelectorAll('.dragger > .dragger-item')].map(item => item.offsetHeight)
    );
    const observer = new ResizeObserver(measure);
    items.forEach(item => observer.observe(item));
    measure();
    return () => observer.disconnect();
  }, [reorderable, rows]);

  const startReorder = () => {
    const listHeight = reorderRef.current.querySelector('.dragger').offsetHeight;
    flushSync(() => {
      setDragHeight({ list: listHeight });
    });
  };

  const updateRow = (id, updates) =>
    onChange(rows.map(r => (r.id === id ? { ...r, ...updates } : r)));

  const removeRow = (id) => {
    if (editingPattern) {
      setShowPatternToast(request => request + 1);
      return;
    }
    onChange(rows.filter(r => r.id !== id));
  };

  const newRow = (suffix = '') => ({
    id: `row-${Date.now()}${suffix}`, field: '', operator: '', value: '', type: 'text', connector: 'AND',
    ...(moduleOptions?.length ? { module: moduleOptions[0].value } : {}),
  });

  const addRow = () => {
    if (editingPattern) {
      setShowPatternToast(request => request + 1);
      return;
    }
    if (rows.length >= CRITERIA_LIMIT) {
      setShowLimitToast(true);
      return;
    }
    onChange([...rows, newRow()]);
  };

  // Auto-dismiss the limit toast after 3 seconds
  useEffect(() => {
    if (!showLimitToast) return;
    const t = setTimeout(() => setShowLimitToast(false), 3000);
    return () => clearTimeout(t);
  }, [showLimitToast]);

  // Re-generate the pattern whenever rows are added, removed, or a connector changes.
  // Skip the first render so a saved/loaded pattern is not overwritten on mount.
  // Also skip the update caused by saving an edited pattern, so the typed pattern is kept.
  const isFirstRender = useRef(true);
  const skipRegenerate = useRef(false);
  const connectorKey = rows.map(r => r.connector).join(',');
  useEffect(() => {
    if (isFirstRender.current) { isFirstRender.current = false; return; }
    if (skipRegenerate.current) { skipRegenerate.current = false; return; }
    if (!editingPattern) onPatternChange(generatePattern(rows));
  }, [rows.length, connectorKey]); // eslint-disable-line react-hooks/exhaustive-deps

  const toggleConnector = (id) => {
    const row = rows.find(r => r.id === id);
    if (row) updateRow(id, { connector: row.connector === 'AND' ? 'OR' : 'AND' });
  };

  /** Saving applies the pattern back to the rows: the highest number sets the row count
   *  (adding empty rows or dropping trailing ones) and each and/or sets that row's connector. */
  const savePattern = () => {
    const parsed = parsePattern(patternDraft);
    if (parsed.error) { setPatternError(parsed.error); return; }
    const sized = parsed.max > rows.length
      ? [...rows, ...Array.from({ length: parsed.max - rows.length }, (_, i) => newRow(`-${i}`))]
      : rows.slice(0, parsed.max);
    const references = parsed.text.match(/\d+/g).map(Number);
    // In the reorder editor, saving commits the token order to the criteria list.
    // Renumber references together so brackets and operators keep their meaning.
    const applyOrder = patternReorderable && new Set(references).size === references.length;
    const order = applyOrder ? references : sized.map((_, index) => index + 1);
    const nextRows = order.map(number => ({
      ...sized[number - 1],
      connector: parsed.connectors[number] ?? sized[number - 1].connector,
    }));
    const nextKey = nextRows.map(r => r.connector).join(',');
    const orderChanged = nextRows.some((row, index) => row.id !== rows[index]?.id);
    if (nextRows.length !== rows.length || nextKey !== connectorKey || orderChanged) {
      // The regeneration effect only runs for length/connector changes.
      skipRegenerate.current = nextRows.length !== rows.length || nextKey !== connectorKey;
      onChange(nextRows);
    }
    onPatternChange(applyOrder
      ? parsed.text.replace(/\d+/g, number => String(order.indexOf(Number(number)) + 1))
      : parsed.text);
    setPatternError('');
    setEditingPattern(false);
  };

  const cancelPattern = () => {
    setPatternDraft(pattern);
    setPatternError('');
    setEditingPattern(false);
  };

  const reorderRows = (ids) => {
    if (editingPattern || ids.every((id, index) => id === rows[index].id)) return;
    const nextRows = ids.map(id => rows.find(row => row.id === id));
    // Row moves change criterion data only, not the saved pattern expression.
    const nextPattern = pattern || generatePattern(rows);
    // Connectors stay at their existing positions; only criterion data moves.
    const connectedRows = nextRows.map((row, index) => ({
      ...row,
      connector: rows[index].connector,
    }));
    onChange(connectedRows);
    onPatternChange(nextPattern);
    setPatternDraft(nextPattern);
    setPatternError('');
  };

  const patternParts = (patternDraft || '').split(/(\d+)/);
  const patternNumbers = patternParts.filter((_, index) => index % 2 === 1);

  const changePatternTokens = (text) => {
    setPatternDraft(text);
    setPatternError('');
    // Pattern interactions remain a draft until explicitly saved.
  };

  const reorderPatternNumbers = (numbers) => {
    let index = 0;
    changePatternTokens(patternDraft.replace(/\d+/g, () => numbers[index++]));
  };

  const renderPatternSyntax = (text, partIndex) => text.split(/(and|or)/i).map((token, index) => (
    /^(and|or)$/i.test(token) ? (
      <button
        key={index}
        type="button"
        className="criteria-builder-pattern-operator"
        aria-label={`Toggle pattern operator ${(patternParts.slice(0, partIndex).join('').match(/\b(and|or)\b/gi)?.length ?? 0) + 1}, currently ${token}`}
        onClick={() => {
          const parts = [...patternParts];
          const syntax = text.split(/(and|or)/i);
          syntax[index] = token.toLowerCase() === 'and' ? 'or' : 'and';
          parts[partIndex] = syntax.join('');
          changePatternTokens(parts.join(''));
        }}
      >{token.toUpperCase()}</button>
    ) : <span key={index} aria-hidden="true">{[...token].map((character, offset) => {
      const prefix = patternParts.slice(0, partIndex).join('')
        + text.split(/(and|or)/i).slice(0, index).join('') + token.slice(0, offset);
      const depth = [...prefix].reduce((level, char) => level + (char === '(' ? 1 : char === ')' ? -1 : 0), 0);
      const bracket = character === '(' || character === ')';
      return <span
        key={offset}
        className={bracket ? 'criteria-builder-pattern-bracket' : undefined}
        data-bracket-color={bracket ? ((depth - (character === ')' ? 1 : 0)) % 6 + 6) % 6 : undefined}
      >{character}</span>;
    })}</span>
  ));

  const renderRow = (row, index) => (
        <div key={row.id} className='criteria-builder-row-content'>
          {/* ── Row ───────────────────────────────────────────────────────── */}
          <div className='criteria-builder-row'>
            {reorderable && rows.length > 1 && (
              <button
                type="button"
                className="criteria-builder-reorder-handle"
                data-drag-handle={editingPattern ? undefined : ''}
                aria-label={`Reorder criterion ${index + 1}`}
                title="Drag to reorder, or use Arrow Up and Arrow Down"
                disabled={editingPattern}
                onKeyDown={event => {
                  if (!['ArrowUp', 'ArrowDown'].includes(event.key)) return;
                  event.preventDefault();
                  const target = index + (event.key === 'ArrowUp' ? -1 : 1);
                  if (target < 0 || target >= rows.length) return;
                  const ids = rows.map(item => item.id);
                  [ids[index], ids[target]] = [ids[target], ids[index]];
                  reorderRows(ids);
                }}
              >
                <span className="criteria-builder-reorder-grip" aria-hidden="true"><Icon name="CrmMaskDrag" size={12} /></span>
                <span className="criteria-builder-circle criteria-builder-reorder-number" aria-hidden="true">
                  <span>{index + 1}</span>
                </span>
              </button>
            )}
            {/* Circle number + connecting lines */}
            {/* AND / OR sits right under the circle (top-aligned), so a tall row
                such as date-range doesn't push it down next to the following row. */}
            {!reorderable && <div className={`criteria-builder-circle-col${index < rows.length - 1 ? ' criteria-builder-circle-col--has-conn' : ''}`}>
              {index === 0
                ? <div className='criteria-builder-circle-top-spacer' />
                : <div className='criteria-builder-circle-top-line' />
              }
              <div className='criteria-builder-circle'>{index + 1}</div>
              {index < rows.length - 1 && (
                <>
                  <div className='criteria-builder-conn-lead' />
                  <button
                    className='criteria-builder-conn-btn'
                    onClick={() => toggleConnector(row.id)}
                    aria-label={`Toggle connector, currently ${row.connector}`}
                  >
                    {row.connector}
                  </button>
                  <div className='criteria-builder-circle-conn-line' />
                </>
              )}
            </div>}

            {/* Fields */}
            <div className='criteria-builder-fields'>
              {/* Fixed module name — plain text, when moduleLabel is provided */}
              {moduleLabel && !moduleOptions?.length && (
                <span className='criteria-builder-module-label'>{moduleLabel}</span>
              )}

              {/* Module — 150px, only when moduleOptions is provided */}
              {moduleOptions?.length > 0 && (
                <Dropdown
                  layout="vertical"
                  width={150}
                  placeholder={placeholder}
                  value={row.module ?? ''}
                  options={moduleOptions}
                  onChange={v => updateRow(row.id, { module: v })}
                />
              )}

              {/* Field — 200px */}
              <Dropdown
                layout="vertical"
                width={200}
                placeholder={fieldPlaceholder ?? placeholder}
                value={row.field}
                options={fieldOptions}
                error={!!row.errors?.field}
                helperText={row.errors?.field}
                onChange={v => {
                  const ft = fieldOptions.find(f => f.value === v)?.fieldType ?? 'text';
                  const defaultOp = getDefaultOperator?.(ft) ?? '';
                  updateRow(row.id, {
                    field: v,
                    operator: defaultOp,
                    type: getRowType(ft, defaultOp),
                    value: '', valueTime: '', valueTo: '', valueToTime: '',
                  });
                }}
              />

              {/* Operator — 150px */}
              {(() => {
                const ft = fieldOptions.find(f => f.value === row.field)?.fieldType ?? '';
                const rowOperatorOptions = getOperatorOptions ? getOperatorOptions(ft) : operatorOptions;
                return (
                  <Dropdown
                    layout="vertical"
                    width={150}
                    placeholder={placeholder}
                    value={row.operator}
                    options={rowOperatorOptions}
                    disabled={!row.field}
                    error={!!row.errors?.operator}
                    helperText={row.errors?.operator}
                    onChange={v => {
                      const newType = getRowType(ft, v);
                      const newValue =
                        v === 'is_empty'     ? EMPTY_VALUE :
                        v === 'is_not_empty' ? NOTEMPTY_VALUE :
                        isPlaceholderOp(row.operator) ? '' :
                        row.value;
                      updateRow(row.id, {
                        operator: v,
                        type: newType,
                        value: newValue,
                        ...(newType !== 'date-range' ? { valueTo: '', valueToTime: '' } : {}),
                      });
                    }}
                  />
                );
              })()}

              {/* Value — 390px total */}
              {row.type === 'text' && (
                isPlaceholderOp(row.operator) ? (
                  <div className='criteria-builder-empty-value-wrap'>
                    <Input
                      layout="vertical"
                      width={valueWidth}
                      value={row.value}
                      disabled
                    />
                  </div>
                ) : (
                  <Input
                    layout="vertical"
                    width={valueWidth}
                    value={row.value}
                    disabled={!row.operator}
                    error={!!row.errors?.value}
                    helperText={row.errors?.value}
                    onChange={e => updateRow(row.id, { value: e.target.value })}
                  />
                )
              )}

              {row.type === 'date' && (
                isPlaceholderOp(row.operator) ? (
                  <div className='criteria-builder-empty-value-wrap'>
                    <Input
                      layout="vertical"
                      width={valueWidth}
                      value={row.value}
                      disabled
                    />
                  </div>
                ) : (
                  <DateTimeInput
                    width={valueWidth}
                    dateValue={row.value}
                    timeValue={row.valueTime ?? ''}
                    onDateChange={v => updateRow(row.id, { value: v })}
                    onTimeChange={v => updateRow(row.id, { valueTime: v })}
                    error={!!row.errors?.value}
                    helperText={row.errors?.value}
                  />
                )
              )}

              {row.type === 'date-range' && (
                <div className='criteria-builder-date-rows'>
                  <DateTimeInput
                    width={valueWidth}
                    dateValue={row.value}
                    timeValue={row.valueTime ?? ''}
                    onDateChange={v => updateRow(row.id, { value: v })}
                    onTimeChange={v => updateRow(row.id, { valueTime: v })}
                    error={!!row.errors?.value}
                    helperText={row.errors?.value}
                  />
                  <DateTimeInput
                    width={valueWidth}
                    dateValue={row.valueTo ?? ''}
                    timeValue={row.valueToTime ?? ''}
                    onDateChange={v => updateRow(row.id, { valueTo: v })}
                    onTimeChange={v => updateRow(row.id, { valueToTime: v })}
                    error={!!row.errors?.valueTo}
                    helperText={row.errors?.valueTo}
                  />
                </div>
              )}

              {/* Action buttons */}
              <div className='criteria-builder-actions'>
                {(allowRemoveLast || rows.length > 1) && (
                  <button
                    className='criteria-builder-remove-btn'
                    onClick={() => removeRow(row.id)}
                    aria-label="Remove row"
                  >
                    <CriteriaMinus />
                  </button>
                )}
                {index === rows.length - 1 && (
                  <button
                    className='criteria-builder-add-btn'
                    onClick={addRow}
                    aria-label="Add row"
                  >
                    <CriteriaPlus />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* ── Connector (AND / OR) ─────────────────────────────────────── */}
          {!reorderable && index < rows.length - 1 && (
            /* Spacer only — the AND / OR button and its line live in the row's circle column above. */
            <div className='criteria-builder-connector' aria-hidden='true' />
          )}
        </div>
  );

  return (
    <div className={`criteria-builder-root${reorderable ? ' criteria-builder-root--reorderable' : ''}`}>
      {reorderable ? (
        <div
          ref={reorderRef}
          className="criteria-builder-reorder-layout"
          data-dragging={dragHeight !== null ? '' : undefined}
          style={dragHeight === null ? undefined : {
            '--criteria-drag-list-height': `${dragHeight.list}px`,
          }}
        >
          <div className="criteria-builder-reorder-rail">
            {rows.map((row, index) => (
              <div
                key={index}
                className={`criteria-builder-circle-col${index < rows.length - 1 ? ' criteria-builder-circle-col--has-conn' : ''}`}
                style={{ height: slotHeights[index] === undefined ? undefined : slotHeights[index] + (index < rows.length - 1 ? 38 : 0) }}
              >
                <div className={index === 0 ? 'criteria-builder-circle-top-spacer' : 'criteria-builder-circle-top-line'} />
                <div className="criteria-builder-circle" style={rows.length > 1 ? { visibility: 'hidden' } : undefined} aria-hidden={rows.length > 1 ? true : undefined}>{index + 1}</div>
                {index < rows.length - 1 && <>
                  <div className="criteria-builder-conn-lead" />
                  <button
                    className="criteria-builder-conn-btn"
                    onClick={() => toggleConnector(row.id)}
                    aria-label={`Toggle connector, currently ${row.connector}`}
                  >{row.connector}</button>
                  <div className="criteria-builder-circle-conn-line" />
                </>}
              </div>
            ))}
          </div>
          <Dragger
            items={rows.map(row => row.id)}
            onChange={reorderRows}
            onDragStart={startReorder}
            onDragEnd={() => setDragHeight(null)}
            onDragPositionChange={(index, preview) => {
              const number = preview.querySelector('.criteria-builder-reorder-number');
              if (number) number.textContent = String(index + 1);
            }}
            dragHandleOnly
            renderItem={id => renderRow(rows.find(row => row.id === id), rows.findIndex(row => row.id === id))}
          />
        </div>
      ) : rows.map(renderRow)}

      {editingPattern && showPatternToast > 0 && createPortal(
        <div key={showPatternToast} className='criteria-builder-limit-toast'>
          <MessageBox
            variant="info"
            message="Save the pattern before changing criteria."
            onClose={() => setShowPatternToast(0)}
          />
        </div>,
        document.body
      )}

      {/* ── Criteria limit toast (portal, fixed 100px from top, centered) ──── */}
      {showLimitToast && !editingPattern && createPortal(
        <div className='criteria-builder-limit-toast'>
          <MessageBox
            variant="info"
            message="Criteria limit exceeded"
            onClose={() => setShowLimitToast(false)}
          />
        </div>,
        document.body
      )}

      {/* ── Criteria Pattern — only shown when 2 or more rows exist ────────── */}
      {rows.length >= 2 && <div className='criteria-builder-pattern'>
        <div className='criteria-builder-pattern-header'>
          <span className='criteria-builder-pattern-label'>Criteria Pattern</span>
          <HelpCircle className='criteria-builder-help-icon' aria-hidden="true" />
        </div>

        {patternReorderable && editingPattern ? (
          <div className="criteria-builder-pattern-edit">
          <div ref={patternEditorRef} className="criteria-builder-pattern-token-input" role="group" aria-label="Criteria pattern editor" data-pattern-dragging={draggedPatternNumber !== null ? '' : undefined}>
            {patternDropGroup && <span className="criteria-builder-pattern-drop-group" aria-hidden="true" style={patternDropGroup} />}
            <Dragger
              orientation="horizontal"
              freeDragPreview
              dragPreviewClassName="criteria-builder-pattern-ghost"
              onDragStart={number => {
                setDraggedPatternNumber(number);
                setPatternDropIndex(null);
              }}
              onDragPositionChange={index => setPatternDropIndex(index)}
              onDragEnd={() => {
                setDraggedPatternNumber(null);
                setPatternDropIndex(null);
              }}
              items={patternNumbers}
              onChange={reorderPatternNumbers}
              renderBeforeItem={(_, index) => renderPatternSyntax(patternParts[index * 2], index * 2)}
              renderAfterItems={() => renderPatternSyntax(patternParts[patternParts.length - 1], patternParts.length - 1)}
              dragHandleOnly
              renderItem={number => {
                const index = patternNumbers.indexOf(number);
                return <>
                  <button
                    type="button"
                    className="criteria-builder-pattern-number"
                    data-drop-target={draggedPatternNumber === number && patternDropIndex !== null ? '' : undefined}
                    data-drag-handle
                    aria-label={`Move criterion ${number} in pattern`}
                    title="Drag to reorder, or use Arrow Left and Arrow Right"
                    onKeyDown={event => {
                      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
                      event.preventDefault();
                      const target = index + (event.key === 'ArrowLeft' ? -1 : 1);
                      if (target < 0 || target >= patternNumbers.length) return;
                      const numbers = [...patternNumbers];
                      [numbers[index], numbers[target]] = [numbers[target], numbers[index]];
                      reorderPatternNumbers(numbers);
                    }}
                  >{number}</button>
                </>;
              }}
            />
          </div>
          <button type="button" className="criteria-builder-pattern-save-btn" onClick={savePattern} aria-label="Save pattern">
            <Check />
          </button>
          <button type="button" className="criteria-builder-pattern-cancel-btn" onClick={cancelPattern} aria-label="Cancel">
            <CloseSmall />
          </button>
          </div>
        ) : editingPattern ? (
          <div className='criteria-builder-pattern-edit'>
            <div className='criteria-builder-pattern-input-wrap'>
              <Input
                layout="vertical"
                width="100%"
                value={patternDraft}
                error={!!patternError}
                helperText={patternError || undefined}
                aria-label="Criteria pattern"
                onChange={e => { setPatternDraft(e.target.value); setPatternError(''); }}
                onKeyDown={e => {
                  if (e.key === 'Enter') savePattern();
                  if (e.key === 'Escape') cancelPattern();
                }}
                autoFocus
              />
            </div>
            <button className='criteria-builder-pattern-save-btn' onClick={savePattern} aria-label="Save pattern">
              <Check />
            </button>
            <button className='criteria-builder-pattern-cancel-btn' onClick={cancelPattern} aria-label="Cancel">
              <CloseSmall />
            </button>
          </div>
        ) : (
          <div className='criteria-builder-pattern-view'>
            <span className='criteria-builder-pattern-text'>{pattern || '—'}</span>
            <button
              className='criteria-builder-edit-pattern-btn'
              onClick={() => { setPatternDraft(pattern); setEditingPattern(true); }}
            >
              Edit Pattern
            </button>
          </div>
        )}
      </div>}
    </div>
  );
}

export default CriteriaBuilder;

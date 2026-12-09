import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { Button } from '../components/Button/Button';
import { Modal } from '../components/Modal/Modal';
import { Dragger } from '../components/Dragger/Dragger';
import { LayoutEditorPage } from './CrmScreens.layoutEditor';
import './SortValuesForAllLayouts.css';

const meta = {
  title: 'Work Items/Sort values for all layouts',
  parameters: { layout: 'fullscreen', docs: { source: { type: 'code' }, description: { component: 'Reorder Salutation values across layouts, with Module Builder as context. Save commits the order locally; Cancel discards the draft. Drag a value row or focus a value and use the arrow keys.' } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const initialValues = ['Dr.', 'Mr.', 'Mrs.', 'Ms.', 'Prof.', 'tes', 'test', 'testing'];

function SortValuesPage() {
  const [values, setValues] = useState(initialValues);
  const [draft, setDraft] = useState(initialValues);
  const [open, setOpen] = useState(true);
  const [notice, setNotice] = useState('');
  const openSort = () => { setDraft([...values]); setNotice(''); setOpen(true); };
  const move = (value: string, direction: number) => {
    setDraft(current => {
      const index = current.indexOf(value);
      const target = index + direction;
      if (target < 0 || target >= current.length) return current;
      const next = [...current];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };
  return <div className="sort-layouts">
    <div className="sort-layouts__builder" inert={open}>
      <LayoutEditorPage initialView="create" />
      <div className="sort-layouts__actions">
        <Button variant="default" onClick={openSort}>Sort values for all layouts</Button>
        <span role="status">{notice || `Salutation order: ${values.join(', ')}`}</span>
      </div>
    </div>
    <Modal isOpen={open} title={'Sort values for all layouts - "Salutation"'} width={460} className="sort-layouts__modal" disableAutoFocus onClose={() => setOpen(false)} onSave={() => { setValues([...draft]); setOpen(false); setNotice('Salutation order saved for all layouts.'); }}>
      <div className="sort-layouts__sort-card" aria-label="Salutation sorting">
        <Dragger items={draft} onChange={setDraft} gripperOnHover dragPreviewClassName="sort-layouts__drag-preview" renderItem={(value: string) => <button type="button" className="sort-layouts__value" aria-label={`Reorder ${value}`} title="Drag the row or use Arrow Up and Arrow Down to reorder" onKeyDown={event => {
          if (event.key === 'ArrowUp' || event.key === 'ArrowDown') { event.preventDefault(); move(value, event.key === 'ArrowUp' ? -1 : 1); }
        }}>{value}</button>} />
      </div>
    </Modal>
  </div>;
}

export const Default: Story = {
  render: () => <SortValuesPage />,
  play: async ({ canvasElement }) => {
    const page = within(canvasElement.ownerDocument.body);
    const dialog = await page.findByRole('dialog', { name: 'Sort values for all layouts - "Salutation"' });
    const modal = within(dialog);
    await expect(modal.getAllByRole('button', { name: /^Reorder/ })).toHaveLength(8);
    await waitFor(() => {
      const title = modal.getByRole('heading', { name: 'Sort values for all layouts - "Salutation"' });
      const value = modal.getByRole('button', { name: 'Reorder Dr.' });
      expect(Math.abs(title.getBoundingClientRect().left - value.getBoundingClientRect().left)).toBeLessThanOrEqual(1);
    });
    await userEvent.click(modal.getByRole('button', { name: 'Reorder Dr.' }));
    await userEvent.keyboard('{ArrowDown}');
    await expect(modal.getAllByRole('button', { name: /^Reorder/ })[0]).toHaveTextContent('Mr.');
    await userEvent.click(modal.getByRole('button', { name: 'Cancel', exact: true }));
    await waitFor(() => expect(page.queryByRole('dialog')).not.toBeInTheDocument());
    await expect(page.getByRole('status')).toHaveTextContent('Salutation order: Dr., Mr.');
    await expect(page.getByRole('button', { name: 'Layout: Standard. Switch layout' })).toBeVisible();
    await userEvent.click(page.getByRole('button', { name: 'Sort values for all layouts', exact: true }));
    const reopened = within(await page.findByRole('dialog'));
    await expect(reopened.getAllByRole('button', { name: /^Reorder/ })[0]).toHaveTextContent('Dr.');
    await userEvent.click(reopened.getByRole('button', { name: 'Reorder Dr.' }));
    await userEvent.keyboard('{ArrowDown}');
    await userEvent.click(reopened.getByRole('button', { name: 'Save', exact: true }));
    await waitFor(() => expect(page.queryByRole('dialog')).not.toBeInTheDocument());
    await expect(page.getByRole('status')).toHaveTextContent('Salutation order saved for all layouts.');
    await userEvent.click(page.getByRole('button', { name: 'Sort values for all layouts', exact: true }));
    const saved = within(await page.findByRole('dialog'));
    await expect(saved.getAllByRole('button', { name: /^Reorder/ })[0]).toHaveTextContent('Mr.');
    const first = saved.getByRole('button', { name: 'Reorder Mr.' });
    const second = saved.getByRole('button', { name: 'Reorder Dr.' });
    const firstBox = first.getBoundingClientRect();
    const secondBox = second.getBoundingClientRect();
    const view = canvasElement.ownerDocument.defaultView!;
    const pointer = { bubbles: true, button: 0, pointerId: 1, clientX: firstBox.left + firstBox.width / 2 };
    first.dispatchEvent(new PointerEvent('pointerdown', { ...pointer, clientY: firstBox.top + firstBox.height / 2 }));
    view.dispatchEvent(new PointerEvent('pointermove', { ...pointer, clientY: secondBox.bottom - 1 }));
    view.dispatchEvent(new PointerEvent('pointermove', { ...pointer, clientY: secondBox.bottom - 1 }));
    view.dispatchEvent(new PointerEvent('pointerup', pointer));
    await waitFor(() => expect(saved.getAllByRole('button', { name: /^Reorder/ })[0]).toHaveTextContent('Dr.'));
  },
};

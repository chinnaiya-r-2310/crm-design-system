import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { Input } from '../components/Input/Input';
import reference from './tokens/reference-foundations.json';
import './ReferenceFoundations.css';

function ComponentVariablesPage() {
  const [query, setQuery] = useState('');
  return <main className="reference-foundations"><h1>Component Colors and Variables</h1>
    <p>Exact source component, group, variable and scope names. Scoped, renamed and unresolved entries are documented rather than silently flattened into the default theme. Approved color variants and states remain in Colors → Component colors.</p>
    <div className="reference-foundations__controls"><Input type="search" layout="vertical" width="100%" aria-label="Search component variables" value={query} onChange={(event: React.ChangeEvent<HTMLInputElement>) => setQuery(event.target.value)} placeholder="Search component, variable, scope or value" /></div>
    {reference.componentVariables.map(component => {
      const groups = component.groups.map(group => ({ ...group, items: group.items.filter(item => JSON.stringify([component.name, group.name, item]).toLowerCase().includes(query.toLowerCase())) })).filter(group => group.items.length);
      if (!groups.length) return null;
      return <section key={component.id}><h2>{component.name}</h2><p><code>{component.file}</code></p>
        {groups.map(group => <div key={group.name}><h3>{group.name}</h3><div className="reference-foundations__table"><table>
          <thead><tr><th>Variable</th><th>Final code value</th><th>Source expression</th><th>Scope / notes</th></tr></thead>
          <tbody>{group.items.map((item, index) => <tr key={`${item.name}-${index}`}><td><code>{item.name}</code></td><td><code>{item.value}</code></td><td><code>{item.raw}</code></td><td>{[item.scope || 'Default', item.rtl && 'RTL', item.unresolved && 'Unresolved', item.note].filter(Boolean).join(' · ')}</td></tr>)}</tbody>
        </table></div></div>)}
      </section>;
    })}
  </main>;
}
const meta: Meta = { title: 'Design System/Foundations/Component Colors', parameters: { layout: 'fullscreen' } };
export default meta;
export const AllVariables: StoryObj = {
  render: () => <ComponentVariablesPage />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByRole('searchbox'), '--buttonBorderRadius');
    await expect(canvas.getByText('--buttonBorderRadius', { exact: true })).toBeVisible();
    await expect(canvas.getByRole('heading', { name: 'Button' })).toBeVisible();
  },
};

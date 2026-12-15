import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { Input } from '../components/Input/Input';
import reference from './tokens/reference-foundations.json';
import issues from './tokens/reference-foundation-issues.json';
import './ReferenceFoundations.css';

type Declaration = { property: string; raw: string; value: string };
type Utility = { selectors?: string[]; declarations?: Declaration[]; family?: { patterns: string[]; from: number; to: number; step: number; property: string; first: { value: string }; last: { value: string } } };
type Group = { name: string; items: Utility[] };

function UtilityCatalog({ type }: { type: 'borders' | 'baseClasses' }) {
  const [query, setQuery] = useState('');
  const groups = reference[type] as Group[];
  const title = type === 'borders' ? 'Borders' : 'Base Classes';
  return <main className="reference-foundations" data-crm-utilities>
    <h1>{title}</h1>
    <p>Original CRM class names and final code values. Utilities are opt-in: place data-crm-utilities on a container or utility element. Source rem units are preserved; no root font-size reset is applied.</p>
    <div className="reference-foundations__controls"><Input type="search" layout="vertical" width="100%" aria-label={`Search ${title}`} value={query} onChange={(event: React.ChangeEvent<HTMLInputElement>) => setQuery(event.target.value)} placeholder="Search class, property or value" /></div>
    {groups.map(group => {
      const items = group.items.filter(item => JSON.stringify([group.name, item]).toLowerCase().includes(query.toLowerCase()));
      if (!items.length) return null;
      return <section key={group.name}><h2>{group.name}</h2><div className="reference-foundations__grid">
        {items.map((item, index) => <article key={index}>
          {item.family ? <>
            <h3>{item.family.patterns.join(', ')}</h3>
            <p>{item.family.from}–{item.family.to}, step {item.family.step}</p>
            <code>{item.family.property}: {item.family.first.value} → {item.family.last.value}</code>
          </> : <>
            <h3>{item.selectors?.join(', ')}</h3>
            {item.declarations?.map(declaration => <p key={declaration.property}><code>{declaration.property}: {declaration.raw.includes('var(--') ? declaration.raw : declaration.value}</code><br />Resolved: {declaration.value}</p>)}
            {type === 'borders' && <div className={item.selectors?.[0]?.slice(1)} style={{ padding: 'var(--ds-line-height-base)' }}>Border preview</div>}
          </>}
        </article>)}
      </div></section>;
    })}
    <h2>Source limitations</h2><p>Unavailable font aliases and external sprite declarations are retained in the source snapshot but not emitted. See reference-foundation-issues.json for the complete list.</p>
    <p>{issues.excluded.length} excluded declarations; existing application styles are not globally overridden by the utilities.</p>
  </main>;
}

const meta: Meta = { title: 'Design System/Foundations/Reference Utilities', parameters: { layout: 'fullscreen' } };
export default meta;
export const Borders: StoryObj = {
  render: () => <UtilityCatalog type="borders" />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('heading', { name: 'Borders' })).toBeVisible();
    await userEvent.type(canvas.getByRole('searchbox'), 'br_border1');
    await expect(canvas.getByRole('heading', { name: '.br_border1' })).toBeVisible();
    const preview = canvasElement.querySelector<HTMLElement>('.br_border1');
    await expect(getComputedStyle(preview!).borderTopWidth).toBe('1px');
  },
};
export const BaseClasses: StoryObj = {
  render: () => <UtilityCatalog type="baseClasses" />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByRole('searchbox'), 'flexAlignCenter');
    await expect(canvas.getByRole('heading', { name: '.flexAlignCenter' })).toBeVisible();
  },
};


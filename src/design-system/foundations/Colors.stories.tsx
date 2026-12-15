import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { Input } from '../components/Input/Input';
import { Tabs } from '../components/Tabs/Tabs';
import reference from './tokens/reference-colors.json';
import './Colors.css';

type ReferenceVariable = { value: string; raw: string; group: string; isColor: boolean };
type ComponentToken = { name: string; value: string };
type ReferenceComponent = {
  id: string; name: string; description: string;
  variants: { label: string; tokens: Record<string, Record<string, ComponentToken>> }[];
};
const components = reference.components as unknown as ReferenceComponent[];
const variables: Record<string, ReferenceVariable> = reference.variables;
const tabs = [
  { id: 'brand', label: 'Brand colors' },
  { id: 'components', label: 'Component colors' },
  { id: 'variables', label: 'All variables' },
];

// Gradients can include a transparent background layer or border-box suffixes.
// Preserve the source value in the label; CSS background accepts the whole value.
function previewBackground(value: string) {
  if (/^\s*\d+\s*,\s*\d+\s*,\s*\d+\s*$/.test(value)) return `rgb(${value})`;
  if (value === 'none') return 'transparent';
  return value;
}

function Swatch({ name, value, label, detail }: { name: string; value: string; label?: string; detail?: string }) {
  return (
    <article className="color-foundations__card" aria-label={label || name}>
      <div className="color-foundations__swatch" style={{ background: previewBackground(value) }} aria-hidden="true" />
      {label && <h3>{label}</h3>}
      <code>{name}</code>
      <p>{value}</p>
      {detail && <p>{detail}</p>}
    </article>
  );
}

function ColorFoundationsPage() {
  const [activeTab, setActiveTab] = useState('brand');
  const [query, setQuery] = useState('');
  const matches = (...values: (string | null | undefined)[]) => values.join(' ').toLowerCase().includes(query.trim().toLowerCase());
  const groups = [...new Set(Object.values(variables).map(token => token.group))];
  return (
    <main className="color-foundations">
      <h1>Color Foundations</h1>
      <p>Canonical CRM reference names and final resolved code values. Existing --ds-* names remain compatibility aliases.</p>
      <p><a href="https://ui-comp-prompt-pfxhmmoq.onslate.in/#/foundation">Source foundation</a> · {Object.keys(variables).length} variables · {reference.components.length} component groups</p>
      <div className="color-foundations__controls">
        <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
        <Input type="search" aria-label="Search colors" placeholder="Search names, variants, states or values" layout="vertical" width="min(100%, 480px)" value={query} onChange={(event: React.ChangeEvent<HTMLInputElement>) => setQuery(event.target.value)} />
      </div>
      <div role="tabpanel" aria-label={tabs.find(tab => tab.id === activeTab)?.label}>
        {activeTab === 'brand' && reference.palette.map(group => {
          const items = group.items.filter(item => matches(group.name, item.label, item.style, item.variable, item.variable ? variables[item.variable]?.value : item.swatch));
          if (!items.length) return null;
          return <section key={group.name}>
            <h2>{group.name}</h2>
            <div className="color-foundations__grid">{items.map((item, index) => {
              const canonical = item.variable ? variables[item.variable] : undefined;
              return <Swatch key={`${item.label}-${index}`} name={item.variable || item.style || item.label} label={item.label} value={canonical?.value || item.swatch || item.hex} detail={canonical ? 'Final code value' : 'Design-only swatch; no reference code variable'} />;
            })}</div>
          </section>;
        })}
        {activeTab === 'components' && components.map(component => {
          const variants = component.variants.filter(variant => matches(component.name, variant.label, ...Object.entries(variant.tokens).flatMap(([state, properties]) => [state, ...Object.values(properties).flatMap(token => [token.name, token.value])])));
          if (!variants.length) return null;
          return <section key={component.id}>
            <h2>{component.name}</h2><p>{component.description}</p>
            <div className="color-foundations__variants">{variants.map(variant => <div className="color-foundations__variant" key={variant.label}>
              <h3>{variant.label}</h3>
              <div className="color-foundations__grid">{Object.entries(variant.tokens).flatMap(([state, properties]) => Object.entries(properties).map(([property, token]) => <Swatch key={`${state}-${property}`} name={token.name} label={`${state} · ${property}`} value={variables[token.name]?.value || token.value} />))}</div>
            </div>)}</div>
          </section>;
        })}
        {activeTab === 'variables' && groups.map(group => {
          const items = Object.entries(variables).filter(([name, token]) => token.group === group && matches(group, name, token.value));
          if (!items.length) return null;
          return <section key={group}><h2>{group}</h2><div className="color-foundations__grid">{items.map(([name, token]) => <Swatch key={name} name={name} value={token.value} />)}</div></section>;
        })}
        {query && <p role="status">Showing matches for “{query}”. Clear search to show all colors.</p>}
      </div>
    </main>
  );
}

const meta: Meta = {
  title: 'Design System/Foundations/Colors',
  component: ColorFoundationsPage,
  parameters: { layout: 'fullscreen', docs: { description: { component: 'CRM source-of-truth color names, variants, states, and resolved code values. Refresh with node scripts/sync-reference-colors.mjs --refresh.' } } },
};
export default meta;
export const AllColors: StoryObj = {
  render: () => <ColorFoundationsPage />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const search = canvas.getByRole('searchbox', { name: 'Search colors' });
    await userEvent.click(canvas.getByRole('tab', { name: 'All variables' }));
    await userEvent.type(search, '--formBorder');
    await expect(canvas.getByText('--formBorder', { exact: true })).toBeVisible();
    await expect(canvas.getByText('#C5C4D3', { exact: true })).toBeVisible();
    await userEvent.clear(search);
    await userEvent.click(canvas.getByRole('tab', { name: 'Component colors' }));
    await userEvent.type(search, 'Outline primary');
    await expect(canvas.getByRole('heading', { name: 'Outline primary' })).toBeVisible();
    await expect(canvas.getByText('--oulinePrimaryBackground', { exact: true })).toBeVisible();
    await userEvent.clear(search);
    await userEvent.click(canvas.getByRole('tab', { name: 'Brand colors' }));
  },
};

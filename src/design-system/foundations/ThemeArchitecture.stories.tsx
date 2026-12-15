import { useEffect, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { Dropdown } from '../components/Dropdown/Dropdown';
import { Button } from '../components/Button/Button';
import { Input } from '../components/Input/Input';
import reference from './tokens/reference-foundations.json';
import issues from './tokens/reference-foundation-issues.json';
import { applyCrmTheme } from './reference-theme';
import './ReferenceFoundations.css';

const { themes, themeArchitecture } = reference;
function ThemeArchitecturePage() {
  const [theme, setTheme] = useState('default');
  const [mode, setMode] = useState('default');
  useEffect(() => applyCrmTheme(theme, mode), [theme, mode]);
  const activeIndex = themes.themes.findIndex(item => item.id === theme);
  const modeIndex = themes.modes.indexOf(mode);
  return <main className="reference-foundations"><h1>{themeArchitecture.title}</h1>
    <p>{themeArchitecture.lead}</p>
    <p>Theme and mode are independent attributes on the root html element. Source theme files map to data-theme; modes are default, lite, and dark. This preview changes the actual document attributes and restores them on leaving the story.</p>
    <div className="reference-foundations__grid reference-foundations__controls">
      <Dropdown label="Theme" layout="vertical" width="100%" value={theme} options={themes.themes.map(item => ({ value: item.id, label: item.name }))} onChange={setTheme} />
      <Dropdown label="Mode" layout="vertical" width="100%" value={mode} options={themes.modes.map(value => ({ value, label: value }))} onChange={setMode} />
    </div>
    <code>{`<html data-theme="${theme}" data-mode="${mode}">`}</code>
    <section className="reference-foundations__preview reference-foundations__theme-preview" aria-label="Live theme preview">
      <h2>Component preview</h2>
      <div className="reference-foundations__grid">
        <div className="reference-foundations__theme-menu" aria-label="Left menu theme sample">
          <h3>{themes.themes[activeIndex].name}</h3>
          <p>{mode} mode</p>
          <p className="reference-foundations__theme-active">Shipments</p>
        </div>
        <div className="reference-foundations__theme-components">
          <Input label="Shipment reference" layout="vertical" value="CSL-2026-0218" readOnly width="100%" />
          <Button variant="primary">Primary</Button> <Button variant="default">Default</Button>
        </div>
      </div>
    </section>
    <h2>Available Themes</h2><div className="reference-foundations__grid">{themes.themes.map(item => <article key={item.id}><h3>{item.name}</h3><p><code>data-theme="{item.id}"</code></p><p>{item.file}</p><span className="reference-foundations__swatch" style={{ background: item.primary }} /><span className="reference-foundations__swatch" style={{ background: item.secondary }} /></article>)}</div>
    <h2>Resolved values for this selection</h2>
    {themes.groups.map(group => <section key={group.name}><h3>{group.name}</h3><div className="reference-foundations__table"><table><thead><tr><th>Variable</th><th>Final value</th></tr></thead><tbody>{group.items.map(item => <tr key={item.name}><td><code>{item.name}</code></td><td><code>{item.v[activeIndex][modeIndex] ?? 'Not provided; inherits canonical default'}</code></td></tr>)}</tbody></table></div></section>)}
    <h2>Coverage and integration</h2><p>{themes.count} documented theme variables across {themes.themes.length} themes and {themes.modes.length} modes. {issues.missingThemeValues.length} cells lack source values and inherit the canonical default; no replacements are guessed.</p>
    <p>This imports the reference’s available scopes, not a claim that every existing component or hardcoded pattern is fully dark-mode compatible. The headless ThemeManager remains unchanged; use applyCrmTheme to bridge registered theme choices to these DOM attributes.</p>
    <p>Reference package loading is handled upstream by crm-left-menu-util.js / CRM_THEME_COLORS. In this React library the generated CSS is bundled statically, with no dependency on that upstream runtime.</p>
  </main>;
}
const meta: Meta = { title: 'Design System/Foundations/Theme Architecture', parameters: { layout: 'fullscreen' } };
export default meta;
export const ThemesAndModes: StoryObj = {
  render: () => <ThemeArchitecturePage />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvasElement.ownerDocument.documentElement;
    const menu = canvas.getByLabelText('Left menu theme sample');
    const primary = canvas.getByRole('button', { name: 'Primary', exact: true });
    const initialMenuColor = getComputedStyle(menu).backgroundColor;
    const initialPrimaryColor = getComputedStyle(primary).backgroundImage;
    await expect(canvas.getByRole('heading', { name: 'CRM Theme Architecture' })).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Default Blue' }));
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(body.getByRole('option', { name: 'Crimson' }));
    await expect(root.getAttribute('data-theme')).toBe('crimson');
    await expect(getComputedStyle(root).getPropertyValue('--crm-left-primary-bg').trim()).toBe('#5F222B');
    await expect(getComputedStyle(menu).backgroundColor).not.toBe(initialMenuColor);
    await expect(getComputedStyle(primary).backgroundImage).not.toBe(initialPrimaryColor);
    await userEvent.click(canvas.getByRole('button', { name: 'default' }));
    await userEvent.click(body.getByRole('option', { name: 'dark' }));
    await expect(root.getAttribute('data-mode')).toBe('dark');
    await expect(getComputedStyle(menu).backgroundColor).toBe('rgb(17, 18, 19)');
    await userEvent.click(canvas.getByRole('button', { name: 'dark', exact: true }));
    await userEvent.click(body.getByRole('option', { name: 'lite', exact: true }));
    await expect(getComputedStyle(menu).backgroundColor).toBe('rgb(169, 38, 58)');
    await userEvent.click(canvas.getByRole('button', { name: 'Crimson', exact: true }));
    await userEvent.click(body.getByRole('option', { name: 'Default Blue' }));
    await userEvent.click(canvas.getByRole('button', { name: 'lite', exact: true }));
    await userEvent.click(body.getByRole('option', { name: 'default', exact: true }));
    await expect(getComputedStyle(menu).backgroundColor).toBe(initialMenuColor);
    await expect(getComputedStyle(primary).backgroundImage).toBe(initialPrimaryColor);
  },
};

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import reference from './tokens/reference-foundations.json';
import './ReferenceFoundations.css';

const { typography } = reference;
const meta: Meta = {
  title: 'Design System/Foundations/Typography',
  parameters: { layout: 'fullscreen' },
};
export default meta;

export const AllTypography: StoryObj = {
  render: () => <main className="reference-foundations" data-crm-utilities>
    <h1>Typography</h1>
    <p>Exact CRM reference variables, utility names, and approved type styles. Code values take precedence over design-only annotations.</p>
    <h2>Font families</h2>
    <div className="reference-foundations__grid">{typography.fontFamilies.map(font => <article key={font.name}>
      <h3>{font.weight}</h3><code>{font.name}</code><p>{font.value}</p>
      <span className="reference-foundations__sample" style={{ fontFamily: `var(${font.name})` }}>{typography.design.sample}</span>
    </article>)}</div>
    <p>The historical variable “--crm-font-semibold” uses the Medium face; “--crm-font-bold” uses Semibold. Preserve these source names rather than inferring weight from the name.</p>
    {typography.design.groups.map(group => <section key={group.id}>
      <h2>{group.title}</h2>
      {'note' in group && <p>{group.note}</p>}
      <div className="reference-foundations__grid">{group.styles.map(style => <article key={style.tag}>
        <h3>{style.tag} · {style.name}</h3><code>{style.sizeVariable}</code>
        <p>{style.sizeInCode}px · line-height {style.lineHeight}px · {style.weights.join(' / ')}</p>
        <code>{style.sizeClass}</code>
        {style.weightVariables.map(weight => <div key={weight.variable}>
          <span className="reference-foundations__sample" style={{ fontSize: `var(${style.sizeVariable})`, lineHeight: `${style.lineHeight}px`, fontFamily: `var(${weight.variable})` }}>{typography.design.sample}</span>
          <code>{weight.variable} · {weight.className}</code>
        </div>)}
      </article>)}</div>
    </section>)}
    <h2>Code font and special sizes</h2>
    <p>Roboto Mono is reserved for code editors. Roboto is documented as an alternative family, not a replacement for Puvi.</p>
    <p>{typography.design.specialSizes.map(item => `${item.size}px: ${item.use}`).join(' · ')}</p>
    <h2>Reference size variables</h2>
    <div className="reference-foundations__table"><table><thead><tr><th>Variable</th><th>Final value</th><th>Utility class</th></tr></thead><tbody>
      {typography.fontSizes.map(item => <tr key={item.name}><td><code>{item.name}</code></td><td>{item.value}</td><td>{item.classes.join(', ')}</td></tr>)}
    </tbody></table></div>
    <p>Legacy .f&#123;n&#125; utilities preserve the reference’s rem values. They assume the upstream root size; this library does not change the host document’s root font size.</p>
  </main>,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('heading', { name: 'Typography' })).toBeVisible();
    await expect(canvas.getAllByText('--crm-base-font-size', { exact: true })[0]).toBeInTheDocument();
    const specimen = canvasElement.querySelector<HTMLElement>('.reference-foundations__sample');
    await expect(specimen).not.toBeNull();
    await expect(getComputedStyle(specimen!).fontFamily).toContain('Zoho_Puvi_Regular');
  },
};

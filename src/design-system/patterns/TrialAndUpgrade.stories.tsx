import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { TlsBanner } from './TlsBanner.stories';
import { NextGenTopBand } from '../components/NextGenTopBand/NextGenTopBand';
import { Button } from '../components/Button/Button';
import { Icon } from '../components/Icon/Icon';
import { Tooltip } from '../components/Tooltip/Tooltip';
import trialProfileStatus from '../foundations/icons/svg/utility/trial-profile-status.svg?url';
import './TrialAndUpgrade.css';

const profileStatus = <img className="trial-upgrade__profile-badge" src={trialProfileStatus} alt="Trial account attention" />;

const meta = {
  title: 'Work Items/Trial and Upgrade',
  decorators: [
    (Story, context) => (
      <>
        <Story />
        {context.parameters.showWatermark !== false && (
          <div className="trial-upgrade__watermark" aria-hidden="true">Visual Not Approved</div>
        )}
      </>
    ),
  ],
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'V1 reuses the CRM Screens Homepage with a rocket entry point before top-band search. This visual entry point does not initiate a purchase or change a subscription.' } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const topbandVariants = [
  { id: 'stacked', name: 'Upgrade-first stack', description: 'An upgrade-first headline with a quiet edition caption below.', action: 'UPGRADE ↗' },
  { id: 'inline', name: 'Accent rail', description: 'A slim blue rail groups the edition with an underlined upgrade action.', action: 'Upgrade' },
  { id: 'directional', name: 'Arrow-led invitation', description: 'A prominent arrow leads into an upgrade link beside the edition.', action: 'Upgrade' },
  { id: 'small-button', name: 'Small upgrade button', description: 'A compact blue outlined button emphasizes Upgrade beside the trial status.', action: 'Upgrade' },
  { id: 'outline-arrow', name: 'Outline with trailing arrow', description: 'The fourth treatment with a directional arrow inside the Upgrade action.', action: 'Upgrade', outlined: true, trailingArrow: true },
  { id: 'outline-pill', name: 'Rounded outline', description: 'The same small outlined action with pill-shaped corners.', action: 'Upgrade', outlined: true },
  { id: 'outline-tint', name: 'Soft-tinted outline', description: 'A quiet blue tint adds emphasis within the small outlined action.', action: 'Upgrade', outlined: true },
  { id: 'outline-leading', name: 'Outline with leading arrow', description: 'A leading upward arrow emphasizes the upgrade action without changing the trial status.', action: 'Upgrade', outlined: true, leadingArrow: true },
];

function renderTopbandTreatment(treatment: (typeof topbandVariants)[number]) {
  const { id, action } = treatment;
  const outlined = id === 'small-button' || ('outlined' in treatment && treatment.outlined);
  return (
    <div className="trial-upgrade__topband" data-treatment={id}>
      <div className="trial-upgrade__subscription">
        <span className="trial-upgrade__edition">Enterprise - Trial</span>
        <Button variant={outlined ? 'outline-green' : 'link-primary'} size={outlined ? 'sm' : 'md'} className={outlined ? 'trial-upgrade__outline-action' : 'trial-upgrade__text-action'} aria-label="Upgrade subscription">
          {id === 'directional' && <span className="trial-upgrade__action-arrow" aria-hidden="true">↗</span>}
          {'leadingArrow' in treatment && <span aria-hidden="true">↑ </span>}
          {action}
          {'trailingArrow' in treatment && <span aria-hidden="true"> ↗</span>}
        </Button>
      </div>
      <span className="trial-upgrade__divider" aria-hidden="true" />
      <Tooltip content="CRM Onboarding" placement="top" followCursor>
        <Button variant="ghost-blue" size="md" className="trial-upgrade__entry" aria-label="CRM Onboarding">
          <Icon name="CrmOnboarding" />
        </Button>
      </Tooltip>
    </div>
  );
}

export const V2: Story = {
  parameters: {
    showWatermark: false,
    docs: { description: { story: 'V2 shows the inline trial label and underlined upgrade action without a blue rail in the complete CRM homepage. Upgrade and onboarding are visual entry points only; search remains functional.' } },
  },
  render: () => <TlsBanner showBanner={false} topBandUserStatusIcon={profileStatus} topBandBeforeSearch={renderTopbandTreatment({ ...topbandVariants[1], id: 'inline-no-rail' })} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('heading', { name: 'Welcome Particia Boyle' })).toBeVisible();
    await expect(canvas.getByRole('region', { name: 'My open activities' })).toHaveTextContent('CA Lead Follow up');
    await expect(canvas.queryByRole('button', { name: 'Close banner' })).not.toBeInTheDocument();
    await expect(canvas.getByText('Enterprise - Trial')).toBeVisible();
    await expect(canvas.getByRole('img', { name: 'Trial account attention' })).toBeVisible();
    const upgrade = canvas.getByRole('button', { name: 'Upgrade subscription' });
    await expect(upgrade).toHaveAttribute('data-variant', 'link-primary');
    await expect(upgrade.closest('[data-treatment]')).toHaveAttribute('data-treatment', 'inline-no-rail');
    await expect(canvas.getByText('Enterprise - Trial').parentElement).toHaveStyle({ borderInlineStartWidth: '0px' });
    await expect(upgrade).toHaveStyle({ textDecorationLine: 'underline' });
    const onboarding = canvas.getByRole('button', { name: 'CRM Onboarding' });
    const search = canvas.getByRole('button', { name: 'Open search' });
    await expect(Boolean(upgrade.compareDocumentPosition(onboarding) & Node.DOCUMENT_POSITION_FOLLOWING)).toBe(true);
    await expect(Boolean(onboarding.compareDocumentPosition(search) & Node.DOCUMENT_POSITION_FOLLOWING)).toBe(true);
    await userEvent.click(search);
    await expect(within(document.body).getByPlaceholderText('Press # for specific search')).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await expect(within(document.body).queryByPlaceholderText('Press # for specific search')).not.toBeInTheDocument();
    await expect(onboarding).toBeVisible();
  },
};

export const TopbandVariations: Story = {
  parameters: {
    docs: { description: { story: 'Top-band-only comparisons. Upgrade and onboarding are visual entry points, not connected subscription flows. Search remains functional in each example.' } },
  },
  render: () => (
    <main className="trial-upgrade__gallery" aria-label="Trial and upgrade topband variations">
      <header>
        <h1>Trial and Upgrade</h1>
        <p>Topband variations · Enterprise - Trial</p>
      </header>
      {topbandVariants.map((treatment, index) => {
        const { id, name } = treatment;
        return (
        <section key={id} className="trial-upgrade__example" aria-labelledby={`trial-topband-${id}`}>
          <header className="trial-upgrade__example-heading">
            <h2 id={`trial-topband-${id}`}>{index + 1}. {name}</h2>
          </header>
          <div className="trial-upgrade__preview" role="region" aria-label={`${name} topband`} tabIndex={0}>
            <NextGenTopBand moduleLabel="Home" showTerritory={false} userStatusIcon={profileStatus} beforeSearch={renderTopbandTreatment(treatment)} />
          </div>
        </section>
        );
      })}
    </main>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByRole('region', { name: /topband$/ })).toHaveLength(8);
    for (const treatment of topbandVariants) {
      const { id, name } = treatment;
      const preview = within(canvas.getByRole('region', { name: `${name} topband` }));
      await expect(preview.getByText('Enterprise - Trial')).toBeVisible();
      await expect(preview.getByRole('img', { name: 'Trial account attention' })).toBeVisible();
      const upgrade = preview.getByRole('button', { name: 'Upgrade subscription' });
      await expect(upgrade).toBeVisible();
      if (id === 'small-button' || ('outlined' in treatment && treatment.outlined)) {
        await expect(upgrade).toHaveAttribute('data-variant', 'outline-green');
        await expect(upgrade).toHaveAttribute('data-size', 'sm');
        await expect(upgrade).not.toHaveClass('trial-upgrade__text-action');
      } else {
        await expect(upgrade).toHaveAttribute('data-variant', 'link-primary');
        await expect(upgrade).toHaveClass('trial-upgrade__text-action');
        await expect(upgrade).toHaveStyle({ backgroundColor: 'rgba(0, 0, 0, 0)', borderStyle: 'none' });
      }
      const onboarding = preview.getByRole('button', { name: 'CRM Onboarding' });
      const search = preview.getByRole('button', { name: 'Open search' });
      await expect(Boolean(onboarding.compareDocumentPosition(search) & Node.DOCUMENT_POSITION_FOLLOWING)).toBe(true);
      await userEvent.click(search);
      await expect(within(document.body).getByPlaceholderText('Press # for specific search')).toBeVisible();
      await userEvent.keyboard('{Escape}');
      await expect(within(document.body).queryByPlaceholderText('Press # for specific search')).not.toBeInTheDocument();
    }
    await expect(canvas.queryByRole('heading', { name: 'Welcome Particia Boyle' })).not.toBeInTheDocument();
  },
};

export const V1: Story = {
  render: () => <TlsBanner showBanner={false} topBandUserStatusIcon={profileStatus} topBandBeforeSearch={
    <div className="trial-upgrade__topband" data-treatment="outline-pill">
      <div className="trial-upgrade__subscription">
        <span className="trial-upgrade__edition">Enterprise - Trial</span>
        <Button variant="outline-green" size="sm" className="trial-upgrade__outline-action" aria-label="Upgrade subscription">Upgrade</Button>
      </div>
      <span className="trial-upgrade__divider" aria-hidden="true" />
      <Tooltip content="CRM Onboarding" placement="top" followCursor>
        <Button variant="ghost-blue" size="md" className="trial-upgrade__entry" aria-label="CRM Onboarding">
          <Icon name="CrmOnboarding" />
        </Button>
      </Tooltip>
    </div>
  } />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('heading', { name: 'Welcome Particia Boyle' })).toBeVisible();
    await expect(canvas.getByRole('region', { name: 'My open activities' })).toHaveTextContent('CA Lead Follow up');
    await expect(canvas.queryByRole('button', { name: 'Close banner' })).not.toBeInTheDocument();
    const entry = canvas.getByRole('button', { name: 'CRM Onboarding' });
    await expect(entry).toBeVisible();
    await expect(canvas.getByRole('img', { name: 'Trial account attention' })).toBeVisible();
    await expect(canvas.getByText('Enterprise - Trial')).toBeVisible();
    const upgrade = canvas.getByRole('button', { name: 'Upgrade subscription' });
    await expect(upgrade).toHaveTextContent('Upgrade');
    await expect(upgrade).toHaveAttribute('data-variant', 'outline-green');
    await expect(upgrade).toHaveAttribute('data-size', 'sm');
    await expect(upgrade.closest('[data-treatment]')).toHaveAttribute('data-treatment', 'outline-pill');
    await expect(upgrade).toBeVisible();
    await expect(Boolean(upgrade.compareDocumentPosition(entry) & Node.DOCUMENT_POSITION_FOLLOWING)).toBe(true);
    const search = canvas.getByRole('button', { name: 'Open search' });
    await expect(Boolean(upgrade.compareDocumentPosition(search) & Node.DOCUMENT_POSITION_FOLLOWING)).toBe(true);
    await expect(Boolean(entry.compareDocumentPosition(search) & Node.DOCUMENT_POSITION_FOLLOWING)).toBe(true);
    await userEvent.click(search);
    await expect(within(document.body).getByPlaceholderText('Press # for specific search')).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await expect(entry).toBeVisible();
  },
};

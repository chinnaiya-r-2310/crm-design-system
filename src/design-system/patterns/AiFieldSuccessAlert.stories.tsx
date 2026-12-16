import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { MessageBox } from '../components/MessageBox/MessageBox';
import { DetailPage } from './CrmScreens.page';
import { FieldHistorySection } from './FieldHistoryTracking.stories';
import './AiFieldSuccessAlert.css';

const message = 'AI summary field from IBM Enterprises updated successfully.';

const meta = {
  title: 'Work Items/AI field Success alert',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'A dismissible floating success alert over the existing CRM detail page. This demo shows a completed AI summary update; it does not perform an AI request or update a CRM record.',
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const DetailPageSuccess: Story = {
  name: 'Detail page',
  render: function AiFieldSuccessAlertStory() {
    const [visible, setVisible] = useState(true);

    return (
      <>
        <DetailPage
          variant="fieldHistory"
          showContacts
          historySection={<FieldHistorySection plainFirstColumn rowLimit={2} />}
        />
        {visible && (
          <div className="ai-field-success-alert">
            <MessageBox variant="success" message={message} onClose={() => setVisible(false)} />
          </div>
        )}
      </>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('heading', { name: 'HM Watches - $ 2,43,556.00' })).toBeVisible();
    const alert = canvas.getByRole('status');
    await expect(alert).toHaveTextContent(message);
    await expect(alert).toHaveClass('message-box-success');
    await waitFor(() => expect(alert).toBeVisible());
    const floating = alert.parentElement!;
    await expect(getComputedStyle(floating).position).toBe('fixed');
    const bounds = floating.getBoundingClientRect();
    await expect(bounds.top).toBeGreaterThanOrEqual(0);
    await expect(bounds.top).toBeLessThan(100);
    await expect(bounds.left).toBeGreaterThanOrEqual(0);
    await expect(bounds.right).toBeLessThanOrEqual(canvasElement.ownerDocument.defaultView!.innerWidth);
    await userEvent.click(within(alert).getByRole('button', { name: 'Dismiss' }));
    await expect(canvas.queryByText(message)).not.toBeInTheDocument();
    await expect(canvas.getByRole('heading', { name: 'HM Watches - $ 2,43,556.00' })).toBeVisible();
  },
};

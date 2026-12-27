import type { Meta, StoryObj } from '@storybook/react-vite';
import { AccountMenu } from './AccountMenu';

const meta = {
  title: 'Molecules/AccountMenu',
  component: AccountMenu,
  tags: ['autodocs'],
  args: {
    name: 'Alex Rivera',
    detail: 'alex@example.com',
    showName: true,
    items: [
      { id: 'profile', label: 'Profile', onSelect: () => {} },
      { id: 'logout', label: 'Sign out', tone: 'danger', onSelect: () => {} },
    ],
  },
} satisfies Meta<typeof AccountMenu>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};

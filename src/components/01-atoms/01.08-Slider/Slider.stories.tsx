import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Slider } from './Slider';

const meta = {
  title: 'Atoms/Slider',
  component: Slider,
  tags: ['autodocs'],
  args: {
    label: 'Volume',
    min: 0,
    max: 100,
    step: 1,
    defaultValue: 60,
    disabled: false,
  },
  argTypes: {
    tone: { control: 'select', options: ['primary', 'neutral', 'success', 'warning', 'danger'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    density: { control: 'select', options: ['compact', 'comfortable', 'spacious'] },
    motion: { control: 'select', options: ['none', 'reduced', 'expressive'] },
  },
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithStops: Story = {
  args: {
    label: 'Threshold',
    defaultValue: 50,
    stops: [0, 25, 50, 75, 100],
    format: (v) => `${v}%`,
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    defaultValue: 40,
  },
};

export const SizesAndDensity: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 24, maxWidth: 420 }}>
      <Slider label="Small" size="sm" defaultValue={30} format={(v) => `${v}%`} />
      <Slider label="Medium" size="md" defaultValue={55} format={(v) => `${v}%`} />
      <Slider label="Large" size="lg" defaultValue={80} format={(v) => `${v}%`} />
      <Slider label="Compact density" density="compact" defaultValue={25} />
      <Slider label="Spacious density" density="spacious" defaultValue={75} />
    </div>
  ),
};

export const Controlled: Story = {
  render: function ControlledSlider() {
    const [value, setValue] = useState(40);
    const [committed, setCommitted] = useState(40);
    return (
      <div style={{ display: 'grid', gap: 12, maxWidth: 420 }}>
        <Slider
          label="Sensitivity"
          value={value}
          onValueChange={setValue}
          onValueCommit={setCommitted}
          format={(v) => `${v} dB`}
        />
        <p style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
          Current: {value} dB | Last committed: {committed} dB
        </p>
      </div>
    );
  },
};

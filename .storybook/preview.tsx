import type { Preview } from '@storybook/react-vite';
import '../src/styles/index.css';
import { StoryFrame } from './StoryFrame';

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Color theme (data-theme)',
      toolbar: {
        title: 'Theme',
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
    density: {
      description: 'Layout density (data-density)',
      toolbar: {
        title: 'Density',
        icon: 'component',
        items: [
          { value: 'comfortable', title: 'Comfortable' },
          { value: 'compact', title: 'Compact' },
          { value: 'spacious', title: 'Spacious' },
        ],
        dynamicTitle: true,
      },
    },
    dir: {
      description: 'Text direction (dir)',
      toolbar: {
        title: 'Direction',
        icon: 'globe',
        items: [
          { value: 'ltr', title: 'LTR' },
          { value: 'rtl', title: 'RTL' },
        ],
        dynamicTitle: true,
      },
    },
    motion: {
      description: 'Motion preference (data-motion)',
      toolbar: {
        title: 'Motion',
        icon: 'play',
        items: [
          { value: 'full', title: 'Full' },
          { value: 'reduced', title: 'Reduced' },
          { value: 'off', title: 'Off' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: 'light',
    density: 'comfortable',
    dir: 'ltr',
    motion: 'full',
  },
  decorators: [
    (Story, context) => {
      const theme = String(context.globals.theme || 'light');
      const density = String(context.globals.density || 'comfortable');
      const dir = String(context.globals.dir || 'ltr');
      const motion = String(context.globals.motion || 'full');

      return (
        <StoryFrame theme={theme} density={density} dir={dir} motion={motion}>
          <Story />
        </StoryFrame>
      );
    },
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      test: 'todo',
    },
  },
};

export default preview;

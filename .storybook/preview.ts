import type { Preview } from '@storybook/nextjs-vite';
import '../src/styles/tokens.css';

const preview: Preview = {
  parameters: {
    backgrounds: {
      options: {
        app: { name: 'App', value: 'var(--color-background)' },
      },
    },
  },
  initialGlobals: {
    backgrounds: { value: 'app' },
  },
};

export default preview;

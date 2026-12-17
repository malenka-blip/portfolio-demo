import { definePreview } from '@storybook/nextjs-vite'
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';

import '../src/app/globals.css';
import { fontVariables } from '../src/app/fonts';

// Змінні шрифтів на <html>, як у layout сайту: так їх бачать і історії, і MDX-сторінки (Tokens).
document.documentElement.classList.add(...fontVariables.split(' '));

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  decorators: [
    (Story) => (
      <div className={fontVariables}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
  },
});

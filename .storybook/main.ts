import { defineMain } from '@storybook/nextjs-vite/node';
import tailwindcss from '@tailwindcss/vite';

export default defineMain({
  "stories": [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": [
    "@storybook/addon-a11y",
    "@storybook/addon-docs"
  ],
  "framework": {
    name: "@storybook/nextjs-vite",
    // Окремий vite.config лише з publicDir: false. Без нього збірка в public/storybook
    // копіює теку public у власну підтеку й падає з ERR_FS_CP_EINVAL.
    options: { builder: { viteConfigPath: ".storybook/vite.config.mts" } },
  },
  viteFinal: async (config) => {
    config.plugins = [...(config.plugins ?? []), tailwindcss()];
    return config;
  },
});

import { defineConfig } from "vite";

// Налаштування Vite лише для Storybook.
// publicDir вимкнено: Storybook збирається в public/storybook, і без цього він копіює
// теку public у власну підтеку й падає з ERR_FS_CP_EINVAL. Картинки компонентів — у src/assets.
export default defineConfig({
  publicDir: false,
});

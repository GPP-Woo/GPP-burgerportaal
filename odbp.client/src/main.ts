import "@utrecht/design-tokens/dist/font-family.js";
import "./assets/main.scss";

import { createApp } from "vue";
import App from "./App.vue";
import { registerComponents } from "@/components/register";
import { loadThemeResources } from "./resources";
import { initAnalytics } from "./analytics";
import { loadLijsten } from "./stores/lijsten";

const app = createApp(App);

registerComponents(app);

(async () => {
  // Load external theme resources before app mounts to prevent layout shifts
  const resources = await loadThemeResources(app);

  // Preload waardelijsten to be used in different app components
  await loadLijsten();

  // Load router after theme, to be able to use theme settings
  const { default: router } = await import("./router");

  initAnalytics(router, resources.analytics);

  app.use(router);

  // Await to prevent layout glitch
  await router.isReady();

  app.mount("#app");
})();

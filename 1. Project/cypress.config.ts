import { defineConfig } from "cypress";

export default defineConfig({
  allowCypressEnv: false,

  e2e: {
    baseUrl: 'https://uitestingplayground.com',
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },

  pageLoadTimeout: 60000,
  
});

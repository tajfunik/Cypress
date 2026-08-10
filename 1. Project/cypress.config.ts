import { defineConfig } from "cypress";

export default defineConfig({
  allowCypressEnv: false,

  e2e: {
    baseUrl: 'https://uitestingplayground.com',

    setupNodeEvents(on, config) {
      // implement node event listeners here
    },

    //Definovanie premennych
    env: {
      firstVariable: 'First variable',
      secondVariable: 'Nadefinuj spravne',
      demoqa: "https://demoqa.com/",
      herokuapp: "https://the-internet.herokuapp.com/",
      globalsqa: "https://www.globalsqa.com/",
    }
  },

  //Globalne konfiguracne hodnoty
  pageLoadTimeout: 60000,
  viewportWidth: 1500,
  viewportHeight: 1000,
  
});

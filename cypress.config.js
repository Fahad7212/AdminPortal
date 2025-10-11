const { defineConfig } = require("cypress");

module.exports = defineConfig({
  //viewportHeight: 1080,
  //viewportWidth: 1920, 
  defaultCommandTimeout: 10000,

  reporter: 'mochawesome', // Set Mocha reporter
  reporterOptions: {
    reportDir: 'cypress/reports', // Directory to save reports
    overwrite: false,
    html: true,
    json: true,
  },

  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    //baseUrl: "https://admin-test.mygatepass.com/",
  // baseUrl: "https://adminv2-test.mygatepass.com/",
    baseUrl: "https://mgpadminportal-ardsbzhjhvfpcxdx.uaenorth-01.azurewebsites.net/",   //Prod Temp URL
    
    chromeWebSecurity: false,
  },
});

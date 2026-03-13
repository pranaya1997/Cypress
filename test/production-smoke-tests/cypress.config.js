const { defineConfig } = require("cypress");

module.exports = defineConfig({
  defaultCommandTimeout: 20000,
  pageLoadTimeout: 20000,
  video: false,
  trashAssetsBeforeRuns: true, // If you do not want to clear your screenshots folder before a run, you can set this to false 
  viewportWidth: 1280,
  viewportHeight: 760,
  numTestsKeptInMemory: 0,
  env: {
    CES_PORTAL_URL: "https://portal-test.dwyergroup.com/Account/Login?ReturnUrl=%2f",
    USER_ID: "ck-automationtest-user@nbly.com",
    PASSWORD: "ycd0xjy9PNR7ndy!eyt"
  },
  e2e: {
    setupNodeEvents(on, config) {
      return require('./cypress/plugins/index.js')(on, config)
    },
    excludeSpecPattern: '*.js',
    specPattern: 'cypress/integration/**/*.{feature,features}',
    testIsolation: false,
  },
});

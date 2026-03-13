const { defineConfig } = require('cypress')

module.exports = defineConfig({
  env: {
    CES_PORTAL_URL:
      'https://portal-test.dwyergroup.com/Account/Login?ReturnUrl=%2f',
    USER_ID: 'ck-automationtest-user@nbly.com',
    FranchiseUser: 'franchiseroleuser@nbly.com',
    FranchiseeEmployeeUser: 'franchisee-employeeroleuser@nbly.com',
    FranchiseeCSRUser: 'franchisee-csrroleuser@nbly.com',
    ConceptManagerUser: 'conceptmanager.testuser@nbly.com',
    FranchiseConsultant: 'franchiseconsultant.testuser@nbly.com',
    CallCenterAdminUser: 'callcenteradmin.testuser@nbly.com',
    BroadlyAdminUser: 'broadly_admin.testuser@nbly.com',
    DigitalAdminUser: 'digital-admin@nbly.com',
    DigitalReadOnlyUser: 'digital.read.only_user@nbly.com',
    AdminButNoBroadlyAdminUserAccess: 'pranay.mishra@nbly.com',
    PASSWORD: 'ycd0xjy9PNR7ndy!eyt',
    CES_URL: 'https://portal-test.dwyergroup.com',
  },
  defaultCommandTimeout: 20000,
  pageLoadTimeout: 20000,
  responseTimeout: 14000,
  numTestsKeptInMemory: 0,
  video: false,
  retries: 0,
  e2e: {
    // We've imported your old cypress plugins here.
    // You may want to clean this up later by importing these.
    setupNodeEvents(on, config) {
      return require('./cypress/plugins/index.js')(on, config)
    },
    excludeSpecPattern: '*.js',
    specPattern: 'cypress/integration/**/*.feature',
    testIsolation: false
  },
})

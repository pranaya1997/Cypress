// Prepare folder structure
const fs = require('fs-extra');
const dir = './cypress/cucumberReports/html';

if (fs.existsSync(dir)){
    fs.removeSync(dir);
}
fs.mkdirSync(dir);

// Report configuration
const reporter = require('cucumber-html-reporter');
const options = {
    theme: 'bootstrap',
    jsonDir: 'cypress/cucumberReports',
    output: 'cypress/cucumberReports/html/cucumber_report.html',
    reportSuiteAsScenarios: true,
    scenarioTimestamp: true,
    launchReport: true,
    reportSuiteAsScenarios: true,
    ignoreBadJsonFile: true,
    metadata: {}
};

// Generate report
reporter.generate(options);
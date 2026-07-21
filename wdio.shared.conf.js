const fs = require('fs');
const path = require('path');
const os = require('os');
const { attachFailureScreenshot } = require('./test/support/helpers/screenshot.helper');

exports.config = {
  runner: 'local',

  specs: ['./test/features/**/specs/**/*.spec.js'],
  exclude: [],

  maxInstances: 1,
  logLevel: 'info',
  bail: 0,

  waitforTimeout: 10000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,

  framework: 'mocha',
  mochaOpts: {
    ui: 'bdd',
    timeout: 60000,
  },

  reporters: [
    'spec',
    [
      'allure',
      {
        outputDir: 'allure-results',
        disableWebdriverStepsReporting: false,
        disableWebdriverScreenshotsReporting: false,
      },
    ],
  ],

  // Grava um environment.properties para a aba "Environment" do Allure Report.
  before: function (capabilities) {
    const resultsDir = path.join(process.cwd(), 'allure-results');
    if (!fs.existsSync(resultsDir)) {
      fs.mkdirSync(resultsDir, { recursive: true });
    }

    const lines = [
      `Platform=${capabilities.platformName || 'unknown'}`,
      `Device=${capabilities['appium:deviceName'] || capabilities['appium:udid'] || 'unknown'}`,
      `AutomationName=${capabilities['appium:automationName'] || 'unknown'}`,
      `Node=${process.version}`,
      `OS=${os.type()} ${os.release()}`,
    ];

    fs.writeFileSync(path.join(resultsDir, 'environment.properties'), lines.join('\n'));
  },

  // Evidencia automatica de falha: screenshot anexado direto no resultado do Allure.
  afterTest: async function (test, context, { passed }) {
    if (!passed) {
      await attachFailureScreenshot(browser);
    }
  },
};

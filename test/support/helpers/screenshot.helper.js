const allureReporter = require('@wdio/allure-reporter').default;

async function attachFailureScreenshot(browserInstance, label = 'Screenshot on failure') {
  const screenshot = await browserInstance.takeScreenshot();
  allureReporter.addAttachment(label, Buffer.from(screenshot, 'base64'), 'image/png');
}

module.exports = { attachFailureScreenshot };

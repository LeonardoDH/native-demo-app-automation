// Config de referencia para iOS Simulator.
// Requer macOS com Xcode instalado - nao pode ser executada/validada em Windows.
const path = require('path');
const { config: sharedConfig } = require('./wdio.shared.conf');

const iosAppPath =
  process.env.IOS_APP_PATH ||
  path.join(__dirname, 'apps', 'ios', 'wdio-native-demo-app.app');

exports.config = {
  ...sharedConfig,

  services: [['appium', { logPath: './logs/' }]],

  capabilities: [
    {
      platformName: 'iOS',
      'appium:automationName': 'XCUITest',
      'appium:deviceName': process.env.IOS_DEVICE_NAME || 'iPhone 15',
      'appium:platformVersion': process.env.IOS_PLATFORM_VERSION || '17.5',
      'appium:app': iosAppPath,
      'appium:noReset': true,
      'appium:newCommandTimeout': 240,
    },
  ],
};

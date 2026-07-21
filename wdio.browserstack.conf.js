// Config opcional para execucao na nuvem via BrowserStack App Automate.
// Credenciais SEMPRE via variaveis de ambiente (nunca hardcoded):
//   BROWSERSTACK_USERNAME, BROWSERSTACK_ACCESS_KEY
// O app precisa ser enviado uma vez para o BrowserStack e o id retornado
// (bs://<hash>) informado via BROWSERSTACK_APP_ID:
//   curl -u "$BROWSERSTACK_USERNAME:$BROWSERSTACK_ACCESS_KEY" \
//     -X POST "https://api-cloud.browserstack.com/app-automate/upload" \
//     -F "file=@apps/android/wdio-native-demo-app.apk"
const { config: sharedConfig } = require('./wdio.shared.conf');
const { getEnv } = require('./test/support/helpers/env.helper');

exports.config = {
  ...sharedConfig,

  user: getEnv('BROWSERSTACK_USERNAME', { required: true }),
  key: getEnv('BROWSERSTACK_ACCESS_KEY', { required: true }),

  services: [
    [
      'browserstack',
      {
        browserstackLocal: false,
      },
    ],
  ],

  capabilities: [
    {
      platformName: 'Android',
      'appium:app': getEnv('BROWSERSTACK_APP_ID', { required: true }),
      'appium:autoGrantPermissions': false,
      'bstack:options': {
        deviceName: getEnv('BROWSERSTACK_DEVICE', { fallback: 'Google Pixel 7' }),
        osVersion: getEnv('BROWSERSTACK_OS_VERSION', { fallback: '13.0' }),
        projectName: 'native-demo-app',
        buildName: getEnv('CI_PIPELINE_ID', { fallback: 'local-build' }),
        sessionName: 'native-demo-app automation',
      },
    },
  ],
};

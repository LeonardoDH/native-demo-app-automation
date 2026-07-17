const fs = require('fs');
const path = require('path');
const { config: sharedConfig } = require('./wdio.shared.conf');

const androidAppPath =
  process.env.ANDROID_APP_PATH ||
  path.join(__dirname, 'apps', 'android', 'wdio-native-demo-app.apk');

// Se o .apk nao estiver presente (comum em dev local com o app ja
// instalado manualmente no emulador), cai para appPackage/appActivity em
// vez de exigir o arquivo. Em CI, onde o emulador nasce limpo, o .apk em
// apps/android/ (ou ANDROID_APP_PATH) e obrigatorio.
const appCapability = fs.existsSync(androidAppPath)
  ? { 'appium:app': androidAppPath }
  : {
      'appium:appPackage': 'com.wdiodemoapp',
      'appium:appActivity': '.MainActivity',
    };

exports.config = {
  ...sharedConfig,

  services: [['appium', { logPath: './logs/' }]],

  capabilities: [
    {
      platformName: 'Android',
      'appium:automationName': 'UiAutomator2',
      'appium:deviceName': process.env.ANDROID_DEVICE_NAME || 'Android',
      ...appCapability,
      // false de proposito: cada arquivo de spec (nova sessao) comeca com o
      // app limpo (adb pm clear), evitando reabrir numa tela onde a sessao
      // anterior ficou parada (ex.: dentro do menu lateral).
      'appium:noReset': false,
      // Mantido false de propósito: o cenário de permissões (câmera -> microfone)
      // valida o fluxo manual dos diálogos do sistema Android.
      'appium:autoGrantPermissions': false,
      'appium:newCommandTimeout': 240,
    },
  ],
};

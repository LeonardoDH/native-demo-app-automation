# Pasta apps/

Coloque aqui o binário do `native-demo-app` usado nos testes locais (Android):

- `android/wdio-native-demo-app.apk` (Android)
- `ios/wdio-native-demo-app.app` (iOS, apenas se for rodar em macOS)

Download oficial: [releases do repositório webdriverio/native-demo-app](https://github.com/webdriverio/native-demo-app/releases).

Os binários **não são versionados no git** (ver `.gitignore`). Para BrowserStack, o app é enviado via API e referenciado por `bs://<app_id>` nas configs — ver `wdio.browserstack.conf.js`.

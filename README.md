# native-demo-app - Automacao Mobile

Automacao E2E para o app [native-demo-app](https://github.com/webdriverio/native-demo-app) do WebdriverIO, usando WebdriverIO + Appium + Mocha + Chai + Allure Report, com Page Object Pattern e testes data-driven.


[native-demo-app-automation.webm](https://github.com/user-attachments/assets/2499408b-3789-48ca-b948-1fc6be105574)



## Pre-requisitos

- Node.js 18+ e npm
- Java JDK 11+ (necessario para o Appium/Android SDK)
- Android Studio com um AVD (emulador) criado e a variavel `ANDROID_HOME` configurada
- Appium 2 (instalado via `npm install`, nao precisa instalar globalmente)
- Para iOS: macOS com Xcode (a config `wdio.ios.conf.js` e apenas referencia, nao validada em Windows)

## Instalacao

```bash
npm install
```

## Configurando o app no emulador Android

O projeto detecta automaticamente qual estrategia usar:

- **App ja instalado no emulador** (uso local comum): nao precisa fazer nada, o config usa `appPackage`/`appActivity` (`com.wdiodemoapp` / `.MainActivity`) para atachar no app existente.
- **App via `.apk`** (necessario em CI, com emulador limpo): baixe o `.apk` em [releases do native-demo-app](https://github.com/webdriverio/native-demo-app/releases) e coloque em `apps/android/wdio-native-demo-app.apk` (ou aponte outro caminho via `ANDROID_APP_PATH`). Veja `apps/README.md`.

## Executando os testes localmente

Suba o emulador Android antes (`emulator -avd <nome-do-avd>` ou pelo Android Studio), depois:

```bash
npm run test:android
```

Rodar um unico arquivo de spec:

```bash
npx wdio run ./wdio.android.conf.js --spec ./test/features/login/specs/login.spec.js
```

## Executando no BrowserStack (opcional)

Nunca commitar credenciais. Configure via variaveis de ambiente (copie `.env.example` para `.env`):

```
BROWSERSTACK_USERNAME=...
BROWSERSTACK_ACCESS_KEY=...
BROWSERSTACK_APP_ID=bs://<hash-retornado-pelo-upload>
```

Envie o app para o BrowserStack uma vez para obter o `BROWSERSTACK_APP_ID`:

```bash
curl -u "$BROWSERSTACK_USERNAME:$BROWSERSTACK_ACCESS_KEY" \
  -X POST "https://api-cloud.browserstack.com/app-automate/upload" \
  -F "file=@apps/android/wdio-native-demo-app.apk"
```

Depois execute:

```bash
npm run test:browserstack
```

## Allure Report

Os testes geram resultados em `allure-results/` automaticamente (screenshot de falha, logs de comando e info do ambiente). Para gerar e abrir o relatorio HTML:

```bash
npm run report:generate
npm run report:open
```

## CI/CD

`.github/workflows/ci.yml` roda a suite completa em todo push/PR para `main`: sobe um emulador Android via `reactivecircus/android-emulator-runner`, baixa o `.apk` mais recente do native-demo-app automaticamente (via `gh release download`, sem depender de um arquivo versionado no repo), executa `npm run test:android` e publica o Allure Report como artefato do workflow (aba "Actions" > run > "Artifacts").

## Estrutura de pastas

Specs e Page Objects sao organizados por feature (nao por tipo de arquivo). Cada feature e
autocontida e traz seu proprio `README.md`; para adicionar um cenario novo (ex.: forgot-password),
basta criar a spec e o page object dentro da pasta da feature correspondente.

```
wdio.shared.conf.js       # config base: specs, Mocha, reporters, hooks de screenshot/environment
wdio.android.conf.js      # capabilities Android (UiAutomator2)
wdio.ios.conf.js          # capabilities iOS de referencia (XCUITest, requer macOS)
wdio.browserstack.conf.js # capabilities BrowserStack (credenciais via env vars)
apps/                     # onde entra o .apk/.app (nao versionado)
test/
  features/
    login/                # login.spec + signup.spec (mesmo formulario no app)
    forms/                # forms.spec
    navigation/            # navigation.spec (nav entre telas, permissoes)
  support/
    pageobjects/           # base.page.js (classe base compartilhada)
    fixtures/              # factories.js (UserFactory/FormFactory p/ dados aleatorios/em lote)
    helpers/               # screenshot.helper.js, env.helper.js
  data/                    # massa de dados fixa/data-driven (users.json, forms.json)
```

## Cenarios de teste

| # | Cenario | Spec |
|---|---|---|
| 1 | Login com usuario valido | `login.spec.js` |
| 2 | Login com e-mail em formato invalido | `login.spec.js` |
| 3 | Login com campos obrigatorios vazios | `login.spec.js` |
| 4 | Cadastro com dados validos | `signup.spec.js` |
| 5 | Cadastro com e-mail invalido | `signup.spec.js` |
| 6 | Cadastro com senha e confirmacao vazias | `signup.spec.js` |
| 7 | Navegacao entre as telas principais (Home, Login, Forms, Menu) | `navigation.spec.js` |
| 8 | Preenchimento de formulario com dados validos (texto, switch, dropdown) - data-driven | `forms.spec.js` |
| 9 | Validacao do comportamento esperado (Alert) apos clicar em "Active" | `forms.spec.js` |
| 10 | Validacao de erro em cadastro com multiplas combinacoes invalidas - data-driven | `signup.spec.js` |
| 11 (bonus) | Liberar permissao de camera antes da de microfone | `navigation.spec.js` |

Todos os cenarios foram validados em execucao real contra um emulador Android.

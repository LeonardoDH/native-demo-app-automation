// Classe base: nunca instanciada diretamente nos specs, apenas estendida
// pelas pages concretas (LoginPage, FormsPage, MenuPage, ...).
class BasePage {
  // Nav inferior do app. `~Login` e `~Drag` foram confirmados via Appium
  // Inspector (content-desc); os demais seguem o mesmo padrao e ficam
  // marcados como suposicao ate confirmacao.
  get homeNav() {
    return $('~Home'); // TODO: confirmar accessibility id no Inspector
  }

  get loginNav() {
    return $('~Login');
  }

  get formsNav() {
    return $('~Forms'); // TODO: confirmar accessibility id no Inspector
  }

  get menuNav() {
    return $('~Menu'); // TODO: confirmar accessibility id no Inspector
  }

  // Todas as telas observadas ate agora expoem um container com
  // content-desc="<Nome>-screen" (ex.: "Login-screen", "Forms-screen"),
  // o que funciona como um "e essa a tela X?" generico.
  screenContainer(screenName) {
    return $(`~${screenName}-screen`);
  }

  async isScreenDisplayed(screenName, timeout = 10000) {
    try {
      await this.screenContainer(screenName).waitForDisplayed({ timeout });
      return true;
    } catch {
      return false;
    }
  }

  // Helper generico para elementos identificados apenas pelo texto visivel
  // (mensagens de erro, opcoes de dropdown, labels de botao). Mantem o
  // seletor uiautomator centralizado aqui em vez de espalhado nos specs.
  elementByText(text) {
    return $(`android=new UiSelector().text("${text}")`);
  }

  // Dialogo nativo do Android (AlertDialog) usado tanto no pos-submit
  // de Login/Sign up quanto no botao Active/Inactive da tela Forms.
  // O titulo usa um resource-id do PROPRIO app (custom title view do
  // AlertDialog); message/button1 usam o namespace do sistema Android.
  // Confirmado via teste real no emulador - nao usar XPath aqui, o
  // UiAutomator2 nao resolve esses ids via XPath neste app.
  get alertTitle() {
    return $('android=new UiSelector().resourceId("com.wdiodemoapp:id/alert_title")');
  }

  get alertMessage() {
    return $('android=new UiSelector().resourceId("android:id/message")');
  }

  get alertOkButton() {
    return $('android=new UiSelector().resourceId("android:id/button1")');
  }

  async acceptAlert(timeout = 5000) {
    await this.alertOkButton.waitForDisplayed({ timeout });
    await this.alertOkButton.click();
  }
}

module.exports = BasePage;

// Login e Sign up sao abas do MESMO formulario no app (mesmos campos de
// email/senha, mesmo container de tela). Por isso os seletores de
// email/password/erros nao sao redeclarados aqui: SignupPage delega para
// a instancia de LoginPage, evitando seletores duplicados entre as duas pages.
const BasePage = require('../../../support/pageobjects/base.page');
const loginPage = require('./login.page');

class SignupPage extends BasePage {
  get emailInput() {
    return loginPage.emailInput;
  }

  get passwordInput() {
    return loginPage.passwordInput;
  }

  get invalidEmailError() {
    return loginPage.invalidEmailError;
  }

  get invalidPasswordError() {
    return loginPage.invalidPasswordError;
  }

  get signupTab() {
    return this.elementByText('Sign up');
  }

  get repeatPasswordInput() {
    return $('~input-repeat-password');
  }

  get signupButton() {
    return this.elementByText('SIGN UP');
  }

  async open() {
    await loginPage.open();
    await this.signupTab.click();
    await this.repeatPasswordInput.waitForDisplayed();
  }

  async signup(email, password, repeatPassword) {
    if (email !== undefined) {
      await this.emailInput.setValue(email);
    }
    if (password !== undefined) {
      await this.passwordInput.setValue(password);
    }
    if (repeatPassword !== undefined) {
      await this.repeatPasswordInput.setValue(repeatPassword);
    }
    await this.signupButton.click();
  }
}

module.exports = new SignupPage();

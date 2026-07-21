const BasePage = require('../../../support/pageobjects/base.page');

class LoginPage extends BasePage {
  get loginTab() {
    return $('android=new UiSelector().text("Login").instance(0)');
  }

  get emailInput() {
    return $('~input-email');
  }

  get passwordInput() {
    return $('~input-password');
  }

  get loginButton() {
    return this.elementByText('LOGIN');
  }

  get invalidEmailError() {
    return this.elementByText('Please enter a valid email address');
  }

  get invalidPasswordError() {
    return this.elementByText('Please enter at least 8 characters');
  }

  async open() {
    await this.loginNav.click();
    await this.loginTab.waitForDisplayed();
  }

  async login(email, password) {
    if (email !== undefined) {
      await this.emailInput.setValue(email);
    }
    if (password !== undefined) {
      await this.passwordInput.setValue(password);
    }
    await this.loginButton.click();
  }
}

module.exports = new LoginPage();

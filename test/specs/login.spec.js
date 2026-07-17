const { expect } = require('chai');
const loginPage = require('../pageobjects/login.page');
const { login: loginData } = require('../data/users.json');

describe('Login', () => {
  beforeEach(async () => {
    await loginPage.open();
  });

  it('Cenario 1 - deve logar com sucesso usando um usuario valido', async () => {
    await loginPage.login(loginData.valid.email, loginData.valid.password);

    // O app nao tem backend real: sucesso e sinalizado por um AlertDialog nativo.
    await loginPage.alertTitle.waitForDisplayed({ timeout: 8000 });
    expect(await loginPage.alertTitle.isDisplayed()).to.be.true;

    await loginPage.acceptAlert();
  });

  it('Cenario 2 - deve exibir erro ao logar com email em formato invalido', async () => {
    await loginPage.login(loginData.invalid.email, loginData.invalid.password);

    await loginPage.invalidEmailError.waitForDisplayed({ timeout: 5000 });
    expect(await loginPage.invalidEmailError.isDisplayed()).to.be.true;
  });

  it('Cenario 3 - deve exigir email e senha ao tentar logar com campos obrigatorios vazios', async () => {
    await loginPage.login(loginData.emptyFields.email, loginData.emptyFields.password);

    await loginPage.invalidEmailError.waitForDisplayed({ timeout: 5000 });
    expect(await loginPage.invalidEmailError.isDisplayed()).to.be.true;
    expect(await loginPage.invalidPasswordError.isDisplayed()).to.be.true;
  });
});

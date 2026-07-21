const { expect } = require('chai');
const signupPage = require('../pageobjects/signup.page');
const { signup: signupData } = require('../../../data/users.json');
const { UserFactory } = require('../../../support/fixtures/factories');

describe('Cadastro (Sign up)', () => {
  beforeEach(async () => {
    await signupPage.open();
  });

  it('Cenario 4 - deve cadastrar com dados validos', async () => {
    const { email, password, repeatPassword } = signupData.valid;
    await signupPage.signup(email, password, repeatPassword);

    // Assim como no Login, o sucesso e sinalizado por um AlertDialog nativo.
    await signupPage.expectAlertDisplayed();

    await signupPage.acceptAlert();
  });

  it('Cenario 5 - deve exibir erro ao cadastrar com email invalido', async () => {
    const { email, password, repeatPassword } = signupData.invalidEmail;
    await signupPage.signup(email, password, repeatPassword);

    await signupPage.invalidEmailError.waitForDisplayed({ timeout: 5000 });
    expect(await signupPage.invalidEmailError.isDisplayed()).to.be.true;
  });

  it('Cenario 6 - deve exibir erro ao cadastrar com senha e confirmacao vazias', async () => {
    const { email, password, repeatPassword } = signupData.invalidPasswordOrEmpty;
    await signupPage.signup(email, password, repeatPassword);

    await signupPage.invalidPasswordError.waitForDisplayed({ timeout: 5000 });
    expect(await signupPage.invalidPasswordError.isDisplayed()).to.be.true;
  });

  describe('Extra - cadastro com dados aleatorios via UserFactory', () => {
    UserFactory.createBatch(3).forEach((user, index) => {
      it(`deve cadastrar usuario aleatorio ${index + 1} (email unico gerado em runtime)`, async () => {
        await signupPage.signup(user.email, user.password, user.password);

        await signupPage.expectAlertDisplayed();

        await signupPage.acceptAlert();
      });
    });
  });

  describe('Cenario 10 - validacao de erro em cadastro com multiplas combinacoes invalidas (data-driven)', () => {
    signupData.invalidCombinations.forEach((data) => {
      it(`nao deve cadastrar quando ${data.case}`, async () => {
        await signupPage.signup(data.email, data.password, data.repeatPassword);

        const expectedErrorElement = signupPage.elementByText(data.expectedError);
        await expectedErrorElement.waitForDisplayed({ timeout: 5000 });
        expect(await expectedErrorElement.isDisplayed()).to.be.true;
      });
    });
  });
});

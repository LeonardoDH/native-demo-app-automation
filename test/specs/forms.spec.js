const { expect } = require('chai');
const formsPage = require('../pageobjects/forms.page');
const formsData = require('../data/forms.json');

describe('Formularios (tela Forms)', () => {
  beforeEach(async () => {
    await formsPage.open();
  });

  describe('Cenario 8 - deve preencher o formulario com dados validos (data-driven)', () => {
    formsData.textInput.valid.forEach((data) => {
      it(`deve preencher o campo de texto com ${data.case}`, async () => {
        await formsPage.fillTextInput(data.value);
        expect(await formsPage.textInput.getText()).to.equal(data.value);
      });
    });

    it('deve alternar o switch e selecionar uma opcao do dropdown', async () => {
      await formsPage.toggleSwitch();

      const option = formsData.dropdown.options[0];
      await formsPage.selectDropdownOption(option);

      await formsPage.dropdownChevron.waitForDisplayed({ timeout: 5000 });
    });
  });

  it('Cenario 9 - deve exibir o comportamento esperado (Alert) apos clicar no botao Active', async () => {
    const { expectedTitle, expectedMessage } = formsData.buttonAlert.active;

    await formsPage.clickActiveButton();

    await formsPage.alertTitle.waitForDisplayed({ timeout: 5000 });
    expect(await formsPage.alertTitle.getText()).to.equal(expectedTitle);
    expect(await formsPage.alertMessage.getText()).to.equal(expectedMessage);

    await formsPage.acceptAlert();
  });
});

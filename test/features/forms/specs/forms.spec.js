const { expect } = require('chai');
const formsPage = require('../pageobjects/forms.page');
const formsData = require('../../../data/forms.json');
const { FormFactory } = require('../../../support/fixtures/factories');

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

    it('deve preencher o campo de texto com dado aleatorio via FormFactory', async () => {
      const { name } = FormFactory.createFormWithRandomData();
      await formsPage.fillTextInput(name);
      expect(await formsPage.textInput.getText()).to.equal(name);
    });

    formsData.dropdown.options.forEach((option) => {
      it(`deve alternar o switch e selecionar a opcao "${option}" do dropdown`, async () => {
        await formsPage.toggleSwitch();
        expect(await formsPage.isSwitchOn()).to.be.true;

        await formsPage.selectDropdownOption(option);
        await formsPage.dropdownChevron.waitForDisplayed({ timeout: 5000 });

        expect(await formsPage.dropdownWrapper.getText()).to.include(option);
      });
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

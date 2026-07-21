const BasePage = require('../../../support/pageobjects/base.page');

class FormsPage extends BasePage {
  get textInput() {
    return $('~text-input');
  }

  get switchToggle() {
    return $('~switch');
  }

  get dropdownChevron() {
    return $('android=new UiSelector().resourceId("dropdown-chevron")');
  }

  // Wrapper touchable do RNPickerSelect (testID "Dropdown" no codigo-fonte do
  // native-demo-app). Engloba o texto que o proprio picker renderiza com a
  // opcao selecionada - nao ha um Text dedicado separado para o valor atual.
  // Confirmado lendo o source upstream; ainda nao re-executado num emulador
  // real nesta sessao, entao vale revalidar no Inspector antes de confiar 100%.
  get dropdownWrapper() {
    return $('~Dropdown');
  }

  get activeButton() {
    return this.elementByText('Active');
  }

  get inactiveButton() {
    return this.elementByText('Inactive');
  }

  dropdownOption(optionText) {
    return this.elementByText(optionText);
  }

  async open() {
    await this.formsNav.click();
    await this.textInput.waitForDisplayed();
  }

  async fillTextInput(value) {
    await this.textInput.setValue(value);
  }

  async toggleSwitch() {
    await this.switchToggle.click();
  }

  // Mesmo padrao usado em MenuPage#isPermissionGranted: o Switch do RN
  // renderiza como um widget nativo Android, cujo estado "checked" e exposto
  // via UiAutomator2 - nao precisa de testID proprio para isso.
  async isSwitchOn() {
    const checked = await this.switchToggle.getAttribute('checked');
    return checked === 'true';
  }

  async selectDropdownOption(optionText) {
    await this.dropdownChevron.click();
    await this.dropdownOption(optionText).click();
  }

  async clickActiveButton() {
    await this.activeButton.click();
  }

  async clickInactiveButton() {
    await this.inactiveButton.click();
  }
}

module.exports = new FormsPage();

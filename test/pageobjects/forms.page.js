const BasePage = require('./base.page');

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

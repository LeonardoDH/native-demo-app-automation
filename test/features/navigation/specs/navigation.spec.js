const { expect } = require('chai');
const loginPage = require('../../login/pageobjects/login.page');
const formsPage = require('../../forms/pageobjects/forms.page');
const menuPage = require('../pageobjects/menu.page');

describe('Navegacao entre telas', () => {
  it('Cenario 7 - deve navegar entre Home, Login, Forms e Menu pela nav inferior', async () => {
    await loginPage.homeNav.click();
    expect(await loginPage.isScreenDisplayed('Home')).to.be.true;

    await loginPage.open();
    expect(await loginPage.isScreenDisplayed('Login')).to.be.true;

    await formsPage.open();
    expect(await formsPage.isScreenDisplayed('Forms')).to.be.true;

    await menuPage.open();
    expect(await menuPage.permissionsMenuItem.isDisplayed()).to.be.true;
  });

  it('Cenario 11 (bonus) - deve liberar a permissao de camera antes da de microfone', async () => {
    menuPage.resetPermissions();

    await menuPage.open();
    await menuPage.openPermissions();

    await menuPage.cameraSwitch.waitForDisplayed({ timeout: 8000 });

    await menuPage.enableCameraThenMicrophone();

    expect(await menuPage.isPermissionGranted(menuPage.cameraSwitch)).to.be.true;
    expect(await menuPage.isPermissionGranted(menuPage.microphoneSwitch)).to.be.true;
  });
});

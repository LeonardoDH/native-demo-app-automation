const { execSync } = require('child_process');
const BasePage = require('../../../support/pageobjects/base.page');

class MenuPage extends BasePage {
  get permissionsMenuItem() {
    return $('~side-menu-item-permissions');
  }

  get cameraSwitch() {
    return $('~permission-switch-camera');
  }

  get microphoneSwitch() {
    return $('~permission-switch-microphone');
  }

  // Dialogo do sistema Android (com.android.permissioncontroller), fora do
  // app, exibido quando uma permissao runtime e solicitada. UiSelector, nao
  // XPath: XPath por resource-id nao resolveu de forma confiavel neste driver.
  get systemAllowButton() {
    return $(
      'android=new UiSelector().resourceId("com.android.permissioncontroller:id/permission_allow_button")'
    );
  }

  // Idempotente: se o menu lateral ja estiver aberto (ex.: teste anterior
  // deixou aberto), nao clica de novo no icone, pois isso fecharia o drawer.
  async open() {
    const alreadyOpen = await this.permissionsMenuItem.isDisplayed().catch(() => false);
    if (!alreadyOpen) {
      await this.menuNav.click();
    }
    await this.permissionsMenuItem.waitForDisplayed();
  }

  async openPermissions() {
    await this.permissionsMenuItem.click();
  }

  // Revoga as permissoes via adb para garantir que o dialogo do sistema
  // realmente apareca (se a permissao ja tiver sido concedida antes, o
  // Android nao pede de novo e o switch liga direto, sem dialogo).
  resetPermissions(packageName = 'com.wdiodemoapp') {
    try {
      execSync(`adb shell pm revoke ${packageName} android.permission.CAMERA`);
      execSync(`adb shell pm revoke ${packageName} android.permission.RECORD_AUDIO`);
    } catch (err) {
      const isAdbMissing = err.code === 'ENOENT';
      if (!isAdbMissing) {
        // adb existe mas o comando falhou por outro motivo (device errado,
        // pacote nao instalado, etc.) - nao deve ficar silencioso, senao o
        // cenario de permissoes pode "passar" sem ter revogado nada de fato.
        console.warn(`[menu.page] resetPermissions falhou de forma inesperada: ${err.message}`);
      }
    }
  }

  // Tolerante: clica em "Allow" se o dialogo aparecer; se a permissao ja
  // estiver concedida, nenhum dialogo surge e o metodo apenas segue.
  async grantSystemPermission(timeout = 4000) {
    try {
      await this.systemAllowButton.waitForDisplayed({ timeout });
      await this.systemAllowButton.click();
    } catch (err) {
      // Nao da pra distinguir com certeza "dialogo nao apareceu porque a
      // permissao ja estava concedida" de uma falha real (ex.: elemento
      // mudou de id). Loga para o caso ficar visivel no log/Allure em vez
      // de desaparecer por completo; quem revisar a run decide se e ruido.
      console.warn(`[menu.page] grantSystemPermission: dialogo nao tratado (${err.message})`);
    }
  }

  async isPermissionGranted(switchElement) {
    const checked = await switchElement.getAttribute('checked');
    return checked === 'true';
  }

  async enableCamera() {
    await this.cameraSwitch.click();
    await this.grantSystemPermission();
  }

  async enableMicrophone() {
    await this.microphoneSwitch.click();
    await this.grantSystemPermission();
  }

  // Ordem obrigatoria confirmada: camera antes do microfone.
  async enableCameraThenMicrophone() {
    await this.enableCamera();
    await this.enableMicrophone();
  }
}

module.exports = new MenuPage();

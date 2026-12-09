import { $ } from '@wdio/globals'
import Page from './page.js';

class SecurePage extends Page {

    get dashboardExpect () {
        return $('[data-testid="vert-nav-dashboard"]');
    }

    get forgotPasswordExpect () {
        return $('.fui-Subtitle1');
    }

    get termsOfServiceExpect () {
        return $('.___5d8ji20');
    }

    get termsOfServiceCloseButton () {
        return $('[data-testid="login-tos-close"]');
    }

    async clickTermsOfServiceCloseButton () {
        await this.termsOfServiceCloseButton.click();
    }

    get invalidLoginExpect () {
        return $('[data-testid="login-error-text"]');
    }

    get logoutButton () {
        return $('[data-testid="menu-logout-button"]');
    }

    async logout () {
        await this.logoutButton.click();
    }
}

export default new SecurePage();

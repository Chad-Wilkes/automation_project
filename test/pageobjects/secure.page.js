import { $ } from '@wdio/globals'
import Page from './page.js';

/**
 * sub page containing specific selectors and methods for a specific page
 */
class SecurePage extends Page {
    /**
     * define selectors using getter methods
     */
    get dashboardExpect () {
        // return $('#infolabel-r13__label');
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

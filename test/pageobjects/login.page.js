import { $ } from '@wdio/globals'
import Page from './page.js';

/**
 * sub page containing specific selectors and methods for a specific page
 */
class LoginPage extends Page {
    /**
     * define selectors using getter methods
     */
    get inputUsername () {
        return $('[name="username"]');
    }

    get inputPassword () {
        return $('[name="password"]');
    }

    get btnSubmit () {
        return $('[data-testid="login-submit"]');
    }

    get linkForgotPassword () {
        return $('[data-testid="login-forgot-password-link"]');
    }

    get linkTermsOfService () {
        return $('[data-testid="login-terms-of-service-link"]');
    }
    /**
     * a method to encapsule automation code to interact with the page
     * e.g. to login using username and password
     */
    async login (username, password) {
        await this.inputUsername.setValue(username);
        await this.inputPassword.setValue(password);
        await this.btnSubmit.click();
    }

    async clickForgotPassword () {
        await this.linkForgotPassword.click();
    }

    async clickTermsOfService () {
        await this.linkTermsOfService.click();
    }
    /**
     * overwrite specific options to adapt it to page object
     */
    open () {
        return super.open();
    }
}

export default new LoginPage();

import { $ } from '@wdio/globals'
import BasePage from './base.js';

class LoginPage extends BasePage {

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

    open () {
        return super.open();
    }
}

export default new LoginPage();

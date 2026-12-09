import { expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.page.js'
import SecurePage from '../pageobjects/secure.page.js'
import {TEST_USER, TEST_PASS} from '../pageobjects/creds.js'

describe('My Login application', () => {
    beforeEach(async () => {
        await LoginPage.open()
        await browser.pause(2000)
    })

    it('should take user to forgot password page', async () => {
        await LoginPage.clickForgotPassword()
        await browser.pause(2000)
        await expect(SecurePage.forgotPasswordExpect).toBeExisting()
        await expect(SecurePage.forgotPasswordExpect).toHaveText(
            expect.stringContaining('Forgot Password?'))
        await browser.back()
    })

    it('should take user to terms of service page', async () => {
        await browser.pause(2000)
        await LoginPage.clickTermsOfService()
        await browser.pause(2000)
        await expect(SecurePage.termsOfServiceExpect).toBeExisting()
        await expect(SecurePage.termsOfServiceExpect).toHaveText(
            expect.stringContaining('Terms of Service'))
        await browser.pause(2000)
        await SecurePage.clickTermsOfServiceCloseButton()
        await browser.pause(2000)
    })

    it('should login with invalid password', async () => {
        await LoginPage.login(TEST_USER, 'InvalidPassword')
        await browser.pause(2000)
        await expect(SecurePage.invalidLoginExpect).toBeExisting()
        await expect(SecurePage.invalidLoginExpect).toHaveText(
            expect.stringContaining('The username or password you entered is incorrect.'))
        await browser.pause(2000)
    })

    it('should login with invalid email', async () => {
        await LoginPage.login('fake@email.com', TEST_PASS)
        await browser.pause(2000)
        await expect(SecurePage.invalidLoginExpect).toBeExisting()
        await expect(SecurePage.invalidLoginExpect).toHaveText(
            expect.stringContaining('The username or password you entered is incorrect.'))
        await browser.pause(2000)
    })

    it('should disable the login button when both fields are blank', async () => {
        await LoginPage.login('', '')
        await expect(LoginPage.btnSubmit).toBeDisabled()
    })

    it('should disable the login button when username field is blank', async () => {
        await LoginPage.login('', TEST_PASS)
        await expect(LoginPage.btnSubmit).toBeDisabled()
    })

      it('should disable the login button when password field is blank', async () => {
        await LoginPage.login(TEST_USER, '')
        await expect(LoginPage.btnSubmit).toBeDisabled()
    })

    // it('should login with blank fields', async () => {
    //     await LoginPage.login('', '')
    //     await browser.pause(2000)
    //     await expect(SecurePage.loginDisabled).toBeExisting()
    //     await expect(SecurePage.loginDisabled).toHaveText(
    //         expect.stringContaining('Login'))
    //     await browser.pause(2000)
    // })

    // it('should login with valid credentials', async () => {
    //     await LoginPage.login('chad.wilkes1462@stu.mtec.edu', 'SoftwareQA#26')
    //     await expect(SecurePage.dashboardExpect).toBeExisting()
    //     await expect(SecurePage.dashboardExpect).toHaveText(
    //         expect.stringContaining('Dashboard'))
    // })
})
// describe('My Login application', () => {
//     it('should take user to forgot password page', async () => {
//         await LoginPage.open()
//         await browser.pause(3000)
//         await LoginPage.forgotPassword()
//         await browser.pause(3000)
//         await expect(browser).toHaveUrlContaining('forgot-password')
//     })

//     it('should take user to terms of service page', async () => {
//         await LoginPage.open()
//         await browser.pause(3000)
//         await LoginPage.termsOfService()
//         await browser.pause(3000)
//         await expect(browser).toHaveUrlContaining('terms-of-service')
//     })  

//     it('should login with valid credentials', async () => {
//         await LoginPage.open()
//         await browser.pause(3000)
//         await LoginPage.login('chad.wilkes1462@stu.mtec.edu', 'SoftwareQA#26')
//         await browser.pause(3000)
//         await expect(SecurePage.dashboard).toBeExisting()
//         await expect(SecurePage.dashboard).toHaveText(
//             expect.stringContaining('Dashboard'))
//     })
// })

import 'cypress-wait-until';

import LoginPage from '../support/page-objects/loginPage'

const loginPage = new LoginPage()

Cypress.Commands.add('login', (email, password) => {
    cy.waitUntil(() => loginPage.getUsernameTxtBox().should('be.visible')).then(function () {
        loginPage.getUsernameTxtBox().clear().type(email)
        loginPage.getPasswordTxtBox().clear().type(password, { log: false })
        loginPage.getLoginButton().click()
    })
})
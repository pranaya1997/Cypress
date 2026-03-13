class CesResetPasswordPage {

    getEmail() {
        return cy.xpath('//input[@type="text"]')
    }

    getPassword() {
        return cy.xpath("//input[@ng-model='$ctrl.password']")
    }

    visibleElement() {
        return cy.get('div.pure-u-1.dg-d-center')
    }

    clickResetPasswordLink() {
        return cy.xpath('//div[@class="pure-u-1 dg-t-center"] //a[text()="Forgot / Reset Password"]')
    }

    verifyUrl() {
        return cy.title()
    }

    getUserEmail() {
        return cy.xpath("//input[@name='email']")
    }

    clickResetpassword() {
        return cy.xpath("//button[@ng-click='$ctrl.SendReset()']")
    }

    getmessage() {
        return cy.get('[ng-show="$ctrl.isEmailSent"]')
    }
}

export default CesResetPasswordPage;
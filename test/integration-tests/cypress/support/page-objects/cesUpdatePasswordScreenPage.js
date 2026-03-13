class cesUpdatePasswordScreenPage {

    clickUserProfile() {

        //return cy.xpath('//*[@id="user-id"]')
        return cy.xpath('//div[@class="user-id-clickable"]')
    }

    updatePasswordButton() {
        
        return cy.xpath('//p[text()="Update Password"]')
    }

    oldPassword() {

        return cy.xpath("//div[@class='field-wrapper'] //label[normalize-space()='Old Password']")

           //return cy.xpath('//*[@id="theForm"]/div/div[2]/div/label')
    }

    newPassword() {

        return cy.xpath("//div[@class='field-wrapper'] //label[normalize-space()='New Password']")
       // return cy.xpath('//*[@id="theForm"]/div/div[3]/div/label')
    }

    conformPassword() {
 
        return cy.xpath("//div[@class='field-wrapper'] //label[normalize-space()='Confirm Password']")
        //return cy.xpath('//input[@ng-model="$ctrl.channgePasswordModel.ConfirmPassword"]')
        //return cy.xpath('//*[@id="theForm"]/div/div[4]/div/label')
    }

    updatePassword() {

        return cy.xpath('//button[@ng-click="$ctrl.updatePassword()"]')
    }


    skipPassword() {
        
        return cy.xpath("//p[@ng-click='$ctrl.closePopup()' and normalize-space()='Skip for now']")
        //return cy.xpath('//*[@id="theForm"]/div/div[5]/p[2]')
    }

    updatePasswordScreen() {

        return cy.xpath("//span[.='Update Password']")
        //return cy.xpath('/html/body/div[3]/div[1]/span')
    }

    oldPasswordUpdate() {
        return cy.get(':nth-child(2) > .field-wrapper > .k-textbox')

    }

    newPasswordUpdate() {
        return cy.get(':nth-child(3) > .field-wrapper > .k-textbox')

    }

    conformPasswordUpdate() {
        return cy.get(':nth-child(4) > .field-wrapper > .k-textbox')

    }



}

export default cesUpdatePasswordScreenPage
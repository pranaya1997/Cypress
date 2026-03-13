class cespasswordminrequirementPage{

    Clickuserprofile(){

       // return cy.xpath('//*[@id="user-id"]')
       return cy.xpath('//div[@class="user-id-clickable"]')
    }

    SelectAccount(){
        //return cy.xpath('//*[@id="menu-items"]/li[3]/a')
       return cy.xpath('//div[@id="user-dropdown-box"] //a[@href="/Account"]')

    }
    getMenuButton()
    {
        //return cy.get('#menuLink > div')

        
    }
    getAdministrationMenu()
        {
            return cy.get('a').contains('Administration')
        }

    ClickChangepassword(){

        //return cy.xpath('//*[@id="main"]/div[2]/account-resource-links/section/p[2]/a')

        return cy.xpath("//div[@class='content'] //p[.=' Change Password']")               
    }

    OldPassword(){
       // return cy.xpath('//*[@id="theForm"]/div/div[5]/input')

       return cy.xpath("//input[@ng-model='$ctrl.channgePasswordModel.OldPassword']")
    }

    NewPassword(){
      //  return cy.xpath('//*[@id="theForm"]/div/div[8]/input')
      return cy.xpath("//input[@ng-model='$ctrl.channgePasswordModel.NewPassword']")
    }

    ConfirmNewPassword(){

        //return cy.xpath('//*[@id="theForm"]/div/div[10]/input')
        return cy.xpath('//input[@ng-model="$ctrl.channgePasswordModel.ConfirmPassword"]')
    }

    Changepassword(){

    //return cy.xpath('//*[@id="theForm"]/div/div[12]/button')
    return cy.xpath('//button[@ng-disabled="passwordPopupForm.$invalid"]')

    }    
    GetPopUpMessage(){

        return cy.get('.error.ng-binding')
    }

}

export default cespasswordminrequirementPage

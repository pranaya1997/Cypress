class ManagedUsersPage {
    
    getHeader()
    {
        return cy.get('h1')
    }

    getSubTitle()
    {
        return cy.get('h2')
    }

    getInfoLink()
    {
        return cy.get('.section-information')
    }

    getAddNewUserBtn()
    {
        return cy.get('[ng-show="canAddUsers"] > .pure-button')
    }

    getUserTable()
    {
        return cy.get('#mainGrid')
    }

    selectUsersByRoleBtn() {
        return cy.xpath("//button[@ng-click='$ctrl.openExpirePasswordByRolePopup()']")
    }

    expireUserPasswordByRolePopupWindow() {
        return cy.xpath("//*[ text() = 'Expire User passwords by Role']")
    }

    seleceUserRolesInputBox() {
        return cy.xpath("//input[@class='k-input k-readonly']")
    }

    allUserList() {
        return cy.xpath("//ul[@aria-multiselectable='true']/li")
    }
}
export default ManagedUsersPage;
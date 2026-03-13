class MyAccountPage
{
    getHeader()
    {
        return cy.get('h1').contains('My Account')
    }

    getAccountLinksTitle()
    {
        return cy.get('account-resource-links.ng-isolate-scope > section > header')
    }

    getMapIcon()
    {
        return cy.get('.fan-map-link > img')
    }

    getFindMapLink()
    {
        return cy.get('.fan-map-link > span')
    }

    getChangePasswordLink()
    {
        //return cy.get('.change-password')
        return cy.xpath("//p[contains(text(),'Change Password')]")
    }

    getImgUploadTitle()
    {
        return cy.get('account-settings.ng-isolate-scope > section > header')
    }

}

export default MyAccountPage;
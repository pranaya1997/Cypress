class RBWCertsAndBGChecksPage
{
    getHeader()
    {
        return cy.get('h1').contains('RBW Certifications & Background Checks')
    }

    getDropDown()
    {
        //return cy.get('.k-input')
        return cy.get('[ng-show="$ctrl.franchisesLoaded"] > .pure-u-1')
    }

    getFranchiseCert()
    {
        return cy.get('[style="float:right; text-align:right"] > label')
    }

    getAddCertButton()
    {
        return cy.get('[style="float:right; text-align:right"] > .pure-button')
    }

    getCertTypeTableTitle()
    {
        //return cy.get('th[data-title="Cert Type"]')
        return cy.get('#franchiseCertificationGrid>table>thead>tr>th[data-title="Cert Type"]')
    }

    getCertTableTitle()
    {
        //return cy.get('th[data-title="Cert #"]')
        return cy.get('#franchiseCertificationGrid>table>thead>tr>th[data-title="Cert #"]')
    }

    getExpiresTableTitle()
    {
        //return cy.get('th[data-title="Expires"]')
        return cy.get('#franchiseCertificationGrid>table>thead>tr>th[data-title="Expires"]>a:nth-child(2)')
    }

    getStateTableTitle()
    {
        //return cy.get('th[data-title="State"]')
        return cy.get('#franchiseCertificationGrid>table>thead>tr>th[data-title="State"]')
    }

    getCountryTableTitle()
    {
        //return cy.get('th[data-title="Country"]')
        return cy.get('#franchiseCertificationGrid>table>thead>tr>th[data-title="Country"]')
    }

}

export default RBWCertsAndBGChecksPage;
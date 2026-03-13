class postalCodeSearchPage
{
    getHeader()
    {
        return cy.get('h1').contains('Franchise Postal Codes')
    }

    getDropdown()
    {
        return cy.get('.k-input')
    }

    getMollyMaid()
    {
        return cy.get('li').contains('Molly Maid')
    }

    getAddressTxtBox()
    {
        return cy.get('div[class="address"] input')
    }

    getRoundRobinChckBox()
    {
        return cy.get('div[class="round-robin"] input[type="checkbox"]')
    }

    getRequireAddressChckBox()
    {
        return cy.get('div[class="require-address"] input[type="checkbox"]')
    }

    getSearchButton()
    {
        return cy.get('.pure-button').contains('Search')
    }

    getTableID()
    {
        return cy.get('th').contains('Id')
    }

    getTableDBA()
    {
        return cy.get('th').contains('DBA')
    }

    getTableFranchisee()
    {
        return cy.get('th').contains('Franchisee')
    }

    getTableOpening()
    {
        return cy.get('th').contains('Opening')
    }

    getTableStatus()
    {
        return cy.get('th').contains('Status')
    }

    getTableTerritory()
    {
        return cy.get('th').contains('Territory')
    }

    selectConcept() {
        return cy.get('span[class="k-input ng-scope"]').contains('Select Concept...')
    }

    conceptList() {
        return cy.get('li[class="k-item ng-scope"]')
    }

    selectFranchise() {
        return cy.get('span[class="k-input ng-scope"]').contains('Select Franchise...')
    }

    FranchiseList() {
        return cy.get('li[class="k-item ng-scope"]')
    }

    searchFranchiseZipCodesBtn() {
        return cy.get('button[promise-btn]').contains("Search Franchise's Zip Codes")
    }

    tableHeadersName() {
        return cy.get('a[class="k-link"]')
    }

    postalCodes() {
        return cy.get('span[ng-bind="dataItem.PostalCode"]')
    }

    franchisesByPostalCodeInputBox() {
        return cy.get('input[class="k-textbox ng-valid ng-touched ng-dirty ng-valid-parse ng-empty"]')
    }

    findMatchingZipcodesBtn() {
        return cy.get('button[class="pure-button pure-u-1 ng-isolate-scope"]').contains('Find Matching Zip Codes')
    }

    franchises() {
        return cy.get('span[ng-bind="dataItem.Franchise.LicenseNumber"]')
    }
}

export default postalCodeSearchPage;
class TaxReturnAnalysesPage
{
    getHeader()
    {
        return cy.get('h1')
    }

    getConceptDropdown()
    {
        return cy.get('concept-selector.ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-input')
    }

    getFranchisorDropdown()
    {
        return cy.get('franchisor-selector.ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-input')
    }

    getFranchiseDropdown()
    {
        return cy.get('franchise-selector.ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-input')
    }

    getNewAnalysisButton()
    {
        return cy.xpath('//button[text()="New Analysis..."]')
    }

    getYearDropdown()
    {
        return cy.get('.k-edit-cell > .k-widget > .k-dropdown-wrap > .k-select')
    }

}

export default TaxReturnAnalysesPage;
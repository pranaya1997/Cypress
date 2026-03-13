class FranchisorRoyaltyManagementPage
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

    selectConcept(conceptName)
    {
       return cy.xpath('//div[text()="Select Concept..."]/following-sibling::div//ul//li[text()="'+conceptName+'"]')
    }

    selectFranchisor(franchisorName)
    {
       return cy.xpath('//div[text()="Select Franchisor..."]/following-sibling::div//ul//li[text()="'+franchisorName+'"]')
    }

    selectReportingTab()
    {
        return cy.get('.rpm-navbar>a').contains("Reporting Periods")
    }

    getAddButton()
    {
        return cy.get('.reportingPeriodRow > .pure-button')
    }

    getFrequencyDD()
    {
        return cy.get(':nth-child(1) > .k-widget > .k-dropdown-wrap > .k-input')
    }

    getPeriodEndDayDD()
    {
        return cy.get('#reportingPeriodEndDaySelect')
    }

    getBeginingDateDD()
    {
        return cy.get('#beginningReportingPeriodDate')
    }
    
    getEndDateDD()
    {
        return cy.get('#endReportingPeriodDate')
    }
    
    getYearTxtBox()
    {
        return cy.get('#year')
    }

    getLoadPeriodBtn()
    {
        return cy.get('.reportingPeriodDialogActionsLoadPeriod')
    }

    getSaveBtn()
    {
        return cy.get('.reportingPeriodDialogActionsSave')
    }

    getCancelBtn()
    {
        return cy.get('#addReportingPeriodCancelBtn')
    }

    getErrorMsg()
    {
        return cy.get('#addReportingPeriodDialog > .pure-form-message-inline')
    }

    getFrequencyItem(frequency)
    {
        return cy.get('#reportingFrequencySelect_listbox>li').contains(frequency)
    }

    getLoadedPeriodTable()
    {
        return cy.get('#loadedPeriodGrid')
    }
}

export default FranchisorRoyaltyManagementPage;
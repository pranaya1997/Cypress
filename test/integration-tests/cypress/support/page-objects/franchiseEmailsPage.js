class FranchiseEmailsPage
{
    getHeader()
    {
        return cy.get('h1').contains('Franchise Emails')
    }

    getCreateButton()
    {
        return cy.get('.k-grid-toolbar > .pure-button')
    }

    getTableID()
    {
        return cy.get('th').contains('Id')
    }

    getTableType()
    {
        return cy.get('th').contains('Type')
    }

    getTableConcept()
    {
        return cy.get('th').contains('Concept')
    }

    getTableFranchise()
    {
        return cy.get('th').contains('Franchise')
    }

    getTableEmail()
    {
        return cy.get('th').contains('Email')
    }

    getTableDescription()
    {
        return cy.get('th').contains('Description')
    }

    getTableBCC()
    {
        return cy.get('th').contains('BCC')
    }

    getIDFilter()
    {
        return cy.get('th[data-title="Id"] > a[aria-label="Filter"]')
    }

    getTypeFilter()
    {
        return cy.get('th[data-title="Type"] > a[aria-label="Filter"]')
    }
    getAssertion()
    {
        cy.get('[data-field="FranchiseEmailId"]');
    }
    getConceptFilter()
    {
        return cy.get('th[data-title="Concept"] > a[aria-label="Filter"]')
    }

    getFranchiseFilter()
    {
        return cy.get('th[data-title="Franchise"] > a[aria-label="Filter"]')
    }

    getEmailFilter()
    {
        return cy.get('th[data-title="Email"] > a[aria-label="Filter"]')
    }

    getDescriptionFilter()
    {
        return cy.get('th[data-title="Description"] > a[aria-label="Filter"]')
    }

    getBCCFilter()
    {
        return cy.get('th[data-title="BCC"] > a[aria-label="Filter"]')
    }

    getBCCtrue()
    {
        // return cy.get(':nth-child(2) > input')
        return cy.xpath("//input[@type='radio'][@value='true']")
    }

    getBCCfalse()
    {
        //return cy.get(':nth-child(3) > input')
        return cy.xpath("//input[@type='radio'][@value='false']")
    }

    getFilterMenu() 
    {
        return cy.get('.k-filter-menu')
    }

    applyFilter() 
    {
        return cy.get('[title="Value"]:visible')
    }
    applyFilterAlternative()
    {
        return cy.get(':nth-child(3) > .k-numeric-wrap > .k-formatted-value')
    }

    apply() 
    {
        return cy.get('.k-primary')
    }
}

export default FranchiseEmailsPage;
class rmsSearchPage
{

    
    getRms()
    {
        return cy.xpath('//a[contains(text(),"Royalty Management System")]')
    }

    clickRmsSearch()
    {
       //return cy.get(':nth-child(37) > .pure-menu-link')
       return cy.contains('RMS Search')
    }

    clickConceptDropDown()
    {
         return cy.get(':nth-child(2) > :nth-child(1) > .ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-input')
    }

    clickFranchiseDropDown()
    {
        return cy.get(':nth-child(2) > :nth-child(2) > .ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-input')
    }

    clickRoyaltySystemDropdown()
    {
        return cy.get(':nth-child(3) > .ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-input');
    }
    
    clickRoyaltyScale()
    {
        return cy.get(':nth-child(4) > .ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-input');
    }

    clickRoyaltySummary()
    {
        return cy.get(':nth-child(5) > .ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-input')
    }

    clickRoyaltyContract()
    {
        return cy.get(':nth-child(6) > .ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-input')
    }

    clickRoyaltyContractSrc()
    {
        return cy.get(':nth-child(7) > .ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-input')
    }
    clickFDDYear()
    {
        return cy.get(':nth-child(8) > .ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-input')
    }



    clickFranchiseLocation()
    {
        return cy.get(':nth-child(9) > .ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-input')
    }

    clickRoyaltyScaleBased()
    {
        return cy.get(':nth-child(10) > .ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-input')
    }

    clickRoyaltyPeriod()
    {
        return cy.get(':nth-child(11) > .ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-input')
    }

    clickContractEndDateFrom()
    {
        return cy.get(':nth-child(13) > .k-widget > .k-picker-wrap > .rpm-datepicker')
    }

    clickContractEndDateTo()
    {
        return cy.get(':nth-child(14) > .k-widget > .k-picker-wrap > .rpm-datepicker')
    }

    clickRoyaltyEndDateFrom()
    {
        return cy.get(':nth-child(16) > .k-widget > .k-picker-wrap > .rpm-datepicker')
    }

    clickRoyaltyEndDateTo()
    {
        return cy.get(':nth-child(17) > .k-widget > .k-picker-wrap > .rpm-datepicker')
    }

    clickRoyaltyFee()
    {
        return cy.get(':nth-child(19) > .ng-pristine')
    }

    clickRoyaltyAdFee()
    {
        return cy.get(':nth-child(20) > .ng-pristine')
    }

    clickRoyaltyTechFee()
    {
        return cy.get(':nth-child(6) > .ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-input')
    }

    clickSearch()
    {
        return cy.get('.btn-accept')
    }

    clickReset()
    {
        return cy.get('.btn-reset')
    }
}
export default rmsSearchPage;
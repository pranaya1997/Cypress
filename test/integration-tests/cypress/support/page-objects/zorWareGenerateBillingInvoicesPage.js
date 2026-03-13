import { ReturnValueToken } from "tedious/lib/token/token"

 class zorWareGenerateBillingInvoicesPage
{
    clickSelectConcept()
    {
        return cy.xpath("(//div[@class='k-multiselect-wrap k-floatwrap'])[1]")
    }

    clickSelectInvoice()
    {
        return cy.xpath("(//span[contains(text(),'Select...')])[1]")
    }

    clickSelectMonth()
    {
        return cy.xpath("(//span[@class='k-input ng-scope'])[2]")
    }

    clickGenerateBillingBatch()
    {
        return cy.xpath("//button[contains(text(),'Generate Billing Batch')]")
    }

    clickComplete()
    {
        return cy.xpath("//button[contains(text(),'Continue')]")
    }

    clickCancel()
    {
        return cy.xpath("//button[contains(text(),'Cancel')]")
    }

    verifymessage()
    {
        return cy.xpath("//p[contains(text(),'Processing Billing Invoices for selected Concepts.')]")
    }

    clickConcept()
    {
        return cy.xpath("//span[contains(text(),'Select Concept...')]")
    }

    clickFranchisor()
    {
        return cy.xpath("//span[contains(text(),'Select Franchisor...')]")
    }

    clickFranchisors()
    {
        return cy.xpath("(//div[@class='k-widget k-multiselect k-multiselect-clearable'])[3]")

    
    }

    clickBillingDateFrom()
    {
        return cy.xpath("(//span[@class='k-icon k-i-calendar'])[1]")

    }

    clickBillingDateTo()
    {
        return cy.xpath("(//span[@class='k-icon k-i-calendar'])[2]]")
    }

    clickGenerateEmail()
    {
        return cy.get('[ng-click="$ctrl.GenerateEmail()"]')
    }

    clickReset()
    {
        return cy.xpath("//button[contains(text(),'Reset')]")
    }


    getGenerateBillingInvoice()
    {
        return cy.xpath("//a[contains(text(),'Generate Billing Invoices')]")
    }

    getYear()
    {
        return cy.xpath("(//span[@class='k-input ng-scope'])[1]")
    }

    getYearDropDownValues()
    {
        return cy.get('.k-list-container');
    }

    selectDropDownValues()
    {
        return cy.get('(//li[contains(text(),"Dryer Vent Wizard")])[2]')
    }


    selectConcept(concept)
    {
        return cy.xpath('//li[contains(@class, "k-item ng-scope") and text()="'+concept+'"]');
        

    }

    selectFranchisor(franchisor)
    {
       return cy.xpath('//div[text()="Select Franchisor..."]/following-sibling::div//ul//li[text()="'+franchisor+'"]')
    }

    selectFranchise(franchise)
    {
       return cy.xpath('//div[@class="k-list-container k-popup k-group k-reset"]/following-sibling::div//ul//li[contains(@class, "k-item ng-scope k-state-focused") and text()="'+franchise+'"]')
    }
    
    getBillingDateFrom()
    {
        return cy.get(':nth-child(4) > .k-widget > .k-picker-wrap > .rpm-datepicker')
    }

    getBillingDateTo()
    {
        return cy.get(':nth-child(5) > .k-widget > .k-picker-wrap > .rpm-datepicker')
    }

    getSuccessMsg()
    {
        return cy.get('.generateCopyInvoiceEmailStatusContainer')
    }

}
 export default zorWareGenerateBillingInvoicesPage;
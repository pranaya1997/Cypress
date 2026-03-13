class zorWareBillingPage{

    clickGenerateInvoice()
    {
        return cy.get('billing-invoice-generator.ng-isolate-scope > .pure-button')
    }

    clickZeeMailFranchisor()
    {
        return cy.xpath("(//*[contains(text(),'Select Franchisor...')])[1]")
    }

    clickBillingMonth()
    {
        return cy.get('.pure-g > :nth-child(2) > .k-widget > .k-dropdown-wrap > .k-input') 
    }

    clickBillingYear()
    {
        return cy.get(':nth-child(3) > .ng-pristine')
    }

    clickBillingType()
    {
        return cy.get('div.pure-u-1 > .k-widget > .k-dropdown-wrap > .k-input')
    }

    clickGenerateInvoice()
    {
        return cy.get('.pure-g > .pure-button')
    }


    clickSelectConcept()
    {
        return cy.xpath("//span[contains(text(),'Select Concept...')]")
    }

    clickSelectFranchisor()
    {
        return cy.get('franchisor-selector.ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-input')
    }

    selectZeeMailCheckBox()
    {
        return cy.xpath("body:nth-child(2) div.k-widget.k-window:nth-child(14) div.k-window-content:nth-child(2) button.pure-button > i.fa.fa-square-o")
    }

    clickClosePopUp()
    {
        return cy.xpath("body:nth-child(2) div.k-widget.k-window:nth-child(14) div.k-window-titlebar:nth-child(1) div.k-window-actions > a.k-button.k-flat.k-button-icon.k-window-action.k-state-hover")

    
    }
    clickClearFilter()
    {
        return cy.xpath("//button[contains(text(),'Clear Filters')]")
    }

    clickEditFranchise()
    {
        return cy.xpath("(//a[contains(text(),'Edit: ')])[1]")
    }

    pencilEditIcon()
    {
        return cy.get('[ng-click="$ctrl.EditBillingSubscription(dataItem)"]')
    }

    disabledPencilEditIcon()
    {
        return cy.get('td button[disabled="disabled"]')
    }

    increaseUnitAndQuantity()
    {
        return cy.get('[aria-label="Increase value"]')
    }

    updateButton()
    {
        return cy.get('[ng-click="$ctrl.SaveSelectedSubscription()"]')
    }


    clickZorwareBilling()
    {
        //return cy.xpath("(//*[@class='pure-menu-link indented'])[12]")
        return cy.get("a[href='/Billing']")
    }

    selectConcept(concept)
    {
       return cy.xpath('//div[text()="Select Concept..."]/following-sibling::div//ul//li[text()="'+concept+'"]')
    }

    selectFranchisor(franchisor)
    {
       return cy.xpath('//div[text()="Select Franchisor..."]/following-sibling::div//ul//li[text()="'+franchisor+'"]')
    }

    conceptColumnSort()
    {
        return cy.xpath('//a[text()="Concept"]')
    }

    licenseNumberColumnSort()
    {
        return cy.xpath('//a[text()="License Number"]')
    }

    dbaColumnSort()
    {
        return cy.xpath('//a[text()="DBA"]')
    }

    franchiseeColumnSort()
    {
        return cy.xpath('//a[text()="Franchisee"]')
    }
    
    ascSortIcon()
    {
        return cy.get('span.k-i-sort-asc-sm')
    }

    conceptFilterIcon()
    {
        return cy.get('[title="Filter"]').first()
    }

    firstFilterTextBox()
    {
        return cy.get('[data-bind="value:filters[0].value"]')
    }

    secondFilterTextBox()
    {
        return cy.get('[data-bind="value: filters[1].value"]')
    }

    filterButton()
    {
        return cy.get('button[title="Filter"]').last()
    }

    serviceCodeFiltetredValue()
    {
        return cy.xpath('//span[contains(text(),"000")]').first()
    }

    servicePriceFiltetredValue()
    {
        return cy.xpath('//td[contains(text(),"$-")]').first()
    }

    serviceDescriptionfiltetredValue()
    {
        return cy.xpath('//span[contains(text(),"Add")]').first()
    }

    greatPlainsCodeFiltetredValue()
    {
        return cy.xpath('//td[contains(text(),"CORE")]').first()
    }

    activeSubscripitonFilteredValue()
    {
        return cy.xpath('//span[text()="0"]').first()
    }

    filtetredValue()
    {
        return cy.get('td[data-field="Concept.ConceptCode"]').first()
    }

    billOpsActiveDisabled()
    {
        return cy.get('[ng-disabled="!$ctrl.selectedSubscription.IsContiguous"]')
    }
    

}

export default  zorWareBillingPage
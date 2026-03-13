class zorWareBillingServicesManagamentPage{

    getHeaderTitle()
    {
        return cy.xpath("//h1[contains(text(),'Billing Services')]")
    }

    

    getAddBillingService()
    {
        return cy.xpath("//button[contains(text(),'Add Billing Service')]")
    }

    getAddBillingSerivcePopup()
    {
        return cy.xpath("//span[contains(text(),'Add Billing Service')]")
    }

    clickSelectGreatPlainsCode()
    {
        return cy.xpath("//span[contains(text(),'Select Great Plains Code')]")

    }

    selectPlainCode()
    {
        return cy.xpath("//li[contains(text(),'TECH')]")

    }

    getServiceCode()
    {
        return cy.get('.addBillingServiceInput')
    }

    clickServicePrice()
    {
        return cy.get('.k-formatted-value')
    }

    clickServiceDescription()
    {
        return cy.get('#addBillingServiceDialog > :nth-child(3) > :nth-child(1) > .ng-pristine')
    }

    clickInternalDescription()
    {
        return cy.get(':nth-child(3) > :nth-child(2) > .ng-pristine')
    }

    clickCancelBtn()
    {

    return cy.xpath("(//button[contains(text(), 'Cancel')])[4]")
    }

    clickSubmitBtn()
    {
        return cy.xpath("//button[contains(text(),'Submit')]")
    }


    getZorWare()
    {
        return cy.xpath("//a[contains(text(),'ZorWare')]")
    }

    getBillingServiceManagement()
    {
        //return cy.xpath("//a[contains(text(),'Billing Services Management')]")
        return cy.get('a[href="/BillingServices"]')
    }


    getSearchBox()
    {
        return cy.xpath('(//input[@class="k-textbox"])[2]')
    }

    getSearchedValue()
    {
        return cy.xpath('//li[contains(text(),"SSET")]')
    }
    getBillingServiceAddedSuccesfully()
    {
        return cy.xpath("//*[contains(text(),'Billing service added successfully!']")
    }

    getDeactivateBillingService()
    {
        return cy.xpath("//button[contains(text(),'Deactivate billing service')]")
    }

    getActivateBillingService()
    {
        return cy.xpath("//button[contains(text(),'Activate Billing Service')]")
    }

    getCheckBox()
    {
        return cy.xpath("(//input[@class='billingServiceActiveCheckBox'])[1]")
    }

    serviceCodeColumnSort()
    {
        return cy.xpath('//a[text()="Service Code"]')
    }
    servicePriceColumnSort()
    {
        return cy.xpath('//a[text()="Service Price"]')
    }
    serviceDescriptionColumnSort()
    {
        return cy.xpath('//a[text()="Service Description"]')
    }
    internalDescriptionColumnSort()
    {
        return cy.xpath('//a[text()="Internal Description"]')
    }
    greatPlainsCodeColumnSort()
    {
        return cy.xpath('//a[text()="Great Plains Code"]')
    }
    activeSubscriptionColumnSort()
    {
        return cy.xpath('//a[text()="Active Subscriptions"]')
    }
    ascSortIcon()
    {
        return cy.get('span.k-i-sort-asc-sm')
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

    clickClearFilter()
    {
        return cy.xpath("//button[contains(text(),'Clear Filters')]")
    }

    filterIcon()
    {
        return cy.get('span.k-i-filter')
    }

    filterTextBox()
    {
        return cy.get('[data-bind="value:filters[0].value"]')
    }
    servicePriceFilteredTextBox()
    {
        return cy.get('input.k-formatted-value')
    }

    serviceCodeFilterTextBoxvValue()
    {
        return cy.get('td[data-field="serviceCode"]')
    }
    servicePriceFilterTextBoxValue()
    {
        return cy.get('td[data-field="servicePrice"]').first()
    }
    serviceDescTextBoxValue()
    {
        return cy.get('td[data-field="serviceDescription"]')
    }
    internalDescTextBoxValue()
    {
        return cy.get('td[data-field="internalDescription"]')
    }
    greatPlainsCodeTextBoxValue()
    {
        return cy.get('td[data-field="billingGreatPlainsCodeId"]')
    }
    activeSubscriptionTextBoxValue()
    {
        return cy.get('td[data-field="activeSubscriptions"]')
    }
    filterButton()
    {
        return cy.get('button[title="Filter"]')
    }
}

export default zorWareBillingServicesManagamentPage;
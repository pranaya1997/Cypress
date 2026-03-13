class AdminSectionPage {

    pageTitle(){
        return cy.xpath("//div[@id='main']//h1")
    }

    adminSectionTabs(){
        return cy.xpath("//span[@class='k-link']")
    }

    adminControlsTab(){
        return cy.xpath("//li[@tab-id='adminConfig'] [@aria-selected='true']")
    }

    broadlyConfigTab(){
        return cy.xpath("//li[@tab-id='broadlyConfig']")
    }

    createNewBroadlyConfigBtn(){
        return cy.xpath("//button[contains(@ng-click,'createNewBroadlyRules')]")
    }

    createNewBroadlyRulesPopupCloseBtn(){
        return cy.get('[style="visibility: visible; padding-top: 34px; min-width: 90px; min-height: 50px; top: 215px; left: 0px; display: block; width: 1000px; z-index: 10003; opacity: 1; transform: scale(1);"] > .k-window-titlebar > .k-window-actions > .k-button')
    }

    broadlyConfigGridHeaders(){
        return cy.xpath("//div[@kendo-grid='$ctrl.broadlyConfigGrid']//a[@class='k-link']")
    }

    conceptId(){
        return cy.xpath("//div[@class='k-grid-content-locked']//strong")
    }

    broadlyConfigEditBtn(){
        return cy.xpath("//div[@kendo-grid='$ctrl.broadlyConfigGrid']//div[@class='k-grid-content k-auto-scrollable']//a")
    }

    EditWindowPopup(){
        return cy.xpath("//div[@class='k-widget k-window']//span[contains(text(),'Edit')]/../..")
    }

    broadlyConfigUpdateBtn(){
        return cy.xpath("//div[@class='k-popup-edit-form k-window-content']//a[contains(@class,'k-grid-update')]")
    }

    broadlyConfigCancelBtn(){
        return cy.xpath("//div[@class='k-popup-edit-form k-window-content']//a[contains(@class,'k-grid-cancel')]")
    }

    minJobAmountCheckTextField(){
        return cy.xpath("//input[@class='k-formatted-value k-input'] [@title='minJobAmountCheck']")
    }

    increaseValue(){
        return cy.xpath("//span[@class='k-widget k-numerictextbox']//span[@aria-label='Increase value']")
    }

    decreaseValue(){
        return cy.xpath("//span[@class='k-widget k-numerictextbox']//span[@class='k-select']/span[@aria-label='Decrease value']")
    }

    checkbox(){
        return cy.xpath("//input[@class='k-checkbox']")
    }

    toasterMsg(){
        return cy.xpath("//div[@class='save-success']")
    }

    vendorConfigTab(){
        return cy.xpath("//li[@tab-id='Vendor']")
    }

    vendorConfigGridHeaders(){
        return cy.xpath("//div[@kendo-grid='$ctrl.VendorConfigGrid']//a[@class='k-link']")
    }

    createNewVendorConfigBtn(){
        return cy.xpath("//button[contains(@ng-click,'createNewVendorRules')]")
    }

    createNewVendorRulesPopupCloseBtn(){
        return cy.get('[style="visibility: visible; padding-top: 34px; min-width: 90px; min-height: 50px; top: 253.445px; left: 0px; width: 1000px; display: block; z-index: 10005; opacity: 1; transform: scale(1);"] > .k-window-titlebar > .k-window-actions > .k-button')
    }

    vendorName(){
        return cy.xpath("//div[@kendo-grid='$ctrl.VendorConfigGrid']//div[@class='k-grid-content k-auto-scrollable']//td[@data-field='name']")
    }

    vendorConfigEditBtn(){
        return cy.xpath("//div[@kendo-grid='$ctrl.VendorConfigGrid']//div[@class='k-grid-content k-auto-scrollable']//a")
    }

    descriptionTextbox(){
        return cy.xpath("//div[@data-container-for='description']/input")
    }

    displayNameTextbox(){
        return cy.xpath("//div[@data-container-for='displayName']/input")
    }

    tagNameTextbox(){
        return cy.xpath("//div[@data-container-for='tagName']/input")
    }

    vendorAdminPopupUpdateBtn(){
        return cy.get('#vendorAdminForm > .k-edit-form-container > .k-edit-buttons > .k-primary')
    }

    vendorAdminPopupCancelBtn(){
        return cy.xpath("//div[@kendo-window='$ctrl.vendorAdminPopup']//a[contains(@class,'k-grid-cancel')]")
    }

}

export default AdminSectionPage
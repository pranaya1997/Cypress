class CESServicesPage {

    pageName() {
        return cy.get("div[class='header']>h1")
    }

    availableTabs() {
        return cy.get('services-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('label')
    }

    selectProtypeName() {
        return cy.get('services-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-protypes-tab.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find('div[row-index="0"]')
            .find('div[col-id="proTypeName"]')
    }

    getTextOfSelectedProtypeName() {
        return cy.get('services-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-protypes-tab.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find('div[row-index="0"]')
            .find('div[col-id="proTypeName"]')
            .find('div[ref="eWrapper"] > input')
    }

    userInProtypes() {
        return cy.get('services-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-protypes-tab.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find('div[row-index="0"]')
            .find('div[col-id="user"]')
    }

    lastUpdatedInProtypes() {
        return cy.get('services-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-protypes-tab.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find('div[row-index="0"]')
            .find('div[col-id="sysStartDateTime"]')
    }

    proTypeSaveBtn() {
        return cy.get('services-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-protypes-tab.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find('div[row-index="0"]')
            .find('div[col-id="0"]')
            .find('button').contains('Save')
    }

    toasterMessage() {
        return cy.get('services-admin-tab-strip')
            .shadow()
            .find('nbly-toast-notifications.hydrated')
            .shadow()
            .find('p[class="notification-title"]').contains('Operation Successful')
    }

    // ============================================================

    servicesHorizontalScrollBar() {
        return cy.get('services-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-service-tab.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find('div[class="ag-body-horizontal-scroll-viewport"]')
    }

    getTextOfSelectedServiceName() {
        return cy.get('services-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-service-tab.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find('div[row-index="0"]')
            .find('div[col-id="name"]')
    }

    serviceEditButton() {
        return cy.get('services-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-service-tab.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find('div[row-index="0"]')
            .find('div[col-id="0"]')
            .find('button').contains('Edit')
    }

    selectedServicePopupWindow() {
        return cy.get('services-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-service-tab.hydrated')
            .shadow()
            .find('nbly-modal.hydrated')
            .shadow()
            .find('span[style="float: left;"]')
    }

    serviceNameTextbox() {
        return cy.get('services-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-service-tab.hydrated')
            .shadow()
            .find('input[name="serviceName"]')
    }

    serviceTypeInputBox() {
        return cy.get('services-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-service-tab.hydrated')
            .shadow()
            .find('input[name="multiSelectServiceType"]')
    }

    applyBtn() {
        return cy.get('services-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-service-tab.hydrated')
            .shadow()
            .find('button[class="ok"]').contains('Apply')
    }

    popupWindowCloseBtn() {
        return cy.get('services-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-service-tab.hydrated')
            .shadow()
            .find('nbly-modal.hydrated')
            .shadow()
            .find('span[style="float: right; cursor: pointer;"]').contains('x')
    }

    userInServices() {
        return cy.get('services-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-service-tab.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find('div[row-index="0"]')
            .find('div[col-id="user"]')
    }

    lastUpdatedInServices() {
        return cy.get('services-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-service-tab.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find('div[row-index="0"]')
            .find('div[col-id="modifiedDateTime"]')
    }

    // ============================================================

    selectCatagoryName() {
        return cy.get('services-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-categories-tab.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find('div[row-index="0"]')
            .find('div[col-id="categoryName"]')
    }

    getTextOfSelectedCatagoryName() {
        return cy.get('services-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-categories-tab.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find('div[row-index="0"]')
            .find('div[col-id="categoryName"]')
            .find('div[ref="eWrapper"] > input')
    }

    catagorySaveBtn() {
        return cy.get('services-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-categories-tab.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find('div[row-index="0"]')
            .find('div[col-id="0"]')
            .find('button').contains('Save')
    }

    userInCatagories() {
        return cy.get('services-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-categories-tab.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find('div[row-index="0"]')
            .find('div[col-id="user"]')
    }

    lastUpdatedInCatagories() {
        return cy.get('services-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-categories-tab.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find('div[row-index="0"]')
            .find('div[col-id="sysStartDateTime"]')
    }

    // ============================================================

    selectConceptDropdown() {
        return cy.get('services-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-brand-assignments-tab.hydrated')
            .shadow()
            .find('select')
    }

    getTextOfSelectedServiceNameInBrandAssignment() {
        return cy.get('services-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-brand-assignments-tab.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find('div[row-index="0"]')
            .find('div[col-id="serviceName"]')
    }

    editButtonInBrandAssignments() {
        return cy.get('services-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-brand-assignments-tab.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find('div[row-index="0"]')
            .find('div[col-id="0"]')
            .find('button').contains('Edit')
    }

    selectedServicePopupWindowInBrandAssignment() {
        return cy.get('services-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-brand-assignments-tab.hydrated')
            .shadow()
            .find('nbly-modal.hydrated')
            .shadow()
            .find('span[style="float: left;"]')
    }

    tabsInsidePopupWindow() {
        return cy.get('services-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-brand-assignments-tab.hydrated')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('label')
    }

    webCatagoryNameInputBox() {
        return cy.get('services-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-brand-assignments-tab.hydrated')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('service-brand-assignment-popup.hydrated')
            .shadow()
            .find('input[name="webCategory"]')
    }

    webCatagoryNameList() {
        return cy.get('vaadin-combo-box-scroller')
    }

    updateBrandAssignmentBtn() {
        return cy.get('services-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-brand-assignments-tab.hydrated')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('service-brand-assignment-popup.hydrated')
            .shadow()
            .find('button[class="ok"]').contains('Update Brand Assignment')
    }

    selectSearchTermName() {
        return cy.get('services-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-brand-assignments-tab.hydrated')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-search-terms-tab.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find('div[row-index="0"]')
            .find('div[col-id="searchTerm"]')
    }

    getTextOfSelectedSearchTermName() {
        return cy.get('services-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-brand-assignments-tab.hydrated')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-search-terms-tab.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find('div[row-index="0"]')
            .find('div[col-id="searchTerm"]')
            .find('div[ref="eWrapper"] > input')
    }

    searchTermNameSaveBtn() {
        return cy.get('services-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-brand-assignments-tab.hydrated')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-search-terms-tab.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find('div[row-index="0"]')
            .find('button').contains('Save')
    }

    userInSearchTerms() {
        return cy.get('services-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-brand-assignments-tab.hydrated')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-search-terms-tab.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find('div[row-index="0"]')
            .find('div[col-id="user"]')
    }

    lastUpdatedInSearchTerms() {
        return cy.get('services-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-brand-assignments-tab.hydrated')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-search-terms-tab.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find('div[row-index="0"]')
            .find('div[col-id="modifiedDateTime"]')
    }

    closeBtn() {
        return cy.get('services-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-brand-assignments-tab.hydrated')
            .shadow()
            .find('button[class="closeModalButton"]').contains('Close')
    }

    userInBrandAssignments() {
        return cy.get('services-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-brand-assignments-tab.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find('div[row-index="0"]')
            .find('div[col-id="user"]')
    }

    lastUpdatedInBrandAssignments() {
        return cy.get('services-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('services-brand-assignments-tab.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find('div[row-index="0"]')
            .find('div[col-id="modifiedDateTime"]')
    }
}

export default CESServicesPage;
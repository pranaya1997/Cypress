class FranchiseprofileFeesPage {

    feeName() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('franchise-web-location-fee-type-admin.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find("div[col-id='name']").contains('(Set Name...)')
    }

    fee() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('franchise-web-location-fee-type-admin.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find("div[col-id='defaultFee'][aria-colindex='2']").last().contains('$0.00')
    }

    feeAfterHours() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('franchise-web-location-fee-type-admin.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find("div[col-id='defaultAfterHoursFee'][aria-colindex='4']").last().contains('$0.00')
    }

    feeTypeScrollbar() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('franchise-web-location-fee-type-admin.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find('.ag-body-horizontal-scroll-viewport')
    }

    minimumFeeToogleBtnForFeeType() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('franchise-web-location-fee-type-admin.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find('div[aria-colindex="7"]')
            .find('nbly-toggle-checkbox.hydrated')
    }

    feeTypeCreateBtn() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('franchise-web-location-fee-type-admin.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find("button[class='button-save']")
    }

    updateFeeName() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('franchise-web-location-fee-type-admin.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find("div[col-id='name']")
    }

    updateFee() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('franchise-web-location-fee-type-admin.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find("div[col-id='defaultFee'][aria-colindex='2']")
    }

    updateFeeAfterHours() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('franchise-web-location-fee-type-admin.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find("div[col-id='defaultAfterHoursFee'][aria-colindex='4']")
    }

    feeTypeSaveBtn() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('franchise-web-location-fee-type-admin.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find("[aria-colindex='8']").contains('Save')
    }

    deleteFeeTypeBtn() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('franchise-web-location-fee-type-admin.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find("[aria-colindex='9']").contains('X')
    }

    feeTypesRecords(){
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('franchise-web-location-fee-type-admin.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find('div[ref="eCenterViewport"]')
    }

    managedByNCSTeamToggleIcon() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('franchise-web-location-fee-type-admin.hydrated')
            .shadow()
            .find('nbly-toggle-checkbox.hydrated')
    }

    managedByNCSTeamToggleBtn() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('franchise-web-location-fee-type-admin.hydrated')
            .shadow()
            .find('nbly-toggle-checkbox.hydrated')
            .shadow()
            .find('input[class="toggle-checkbox"]')
    }

    managedByNCSTeamToolTipSvgIcon() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('franchise-web-location-fee-type-admin.hydrated')
            .shadow()
            .find('font-awesome-svg.hydrated')
            .shadow()
            .find('svg[fill="#267DBF"]')
    }

    managedByNCSTeamToolTipContent() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('franchise-web-location-fee-type-admin.hydrated')
            .shadow()
            .find('p[class="tooltipContent]')
    }

    // --------------------------------------------------

    selectFeeType(){
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('franchise-web-location-fee-type-admin.hydrated')
            .shadow()
            .find('franchise-web-location-postal-code-fee-admin.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find('franchise-web-location-fee-type-selector.hydrated')
            .shadow()
            .find('nbly-drop-down-list.hydrated')
            .shadow()
            .find('select')
    }

    selectPostalCode(){
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('franchise-web-location-fee-type-admin.hydrated')
            .shadow()
            .find('franchise-web-location-postal-code-fee-admin.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find('franchise-postal-code-selector.hydrated')
            .shadow()
            .find('nbly-drop-down-list.hydrated')
            .shadow()
            .find('select')
    }

    selectFee(){
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('franchise-web-location-fee-type-admin.hydrated')
            .shadow()
            .find('franchise-web-location-postal-code-fee-admin.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find("div[col-id='fee'][aria-colindex='3']").last().contains('$0.00')
    }

    selectFeeAfterHours(){
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('franchise-web-location-fee-type-admin.hydrated')
            .shadow()
            .find('franchise-web-location-postal-code-fee-admin.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find("div[col-id='afterHoursFee'][aria-colindex='5']").last().contains('$0.00')
    }

    minimumFeeToogleBtnForPostalCodeFees(){
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('franchise-web-location-fee-type-admin.hydrated')
            .shadow()
            .find('franchise-web-location-postal-code-fee-admin.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find('div[aria-colindex="8"]')
            .find('nbly-toggle-checkbox.hydrated')
    }

    postalCodeFeesScrollbar(){
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('franchise-web-location-fee-type-admin.hydrated')
            .shadow()
            .find('franchise-web-location-postal-code-fee-admin.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find('.ag-body-horizontal-scroll-viewport')
    }

    postalCodeFeeCreateBtn(){
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('franchise-web-location-fee-type-admin.hydrated')
            .shadow()
            .find('franchise-web-location-postal-code-fee-admin.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find("button[class='button-save']")
    }

    updatePostalCodeFee() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('franchise-web-location-fee-type-admin.hydrated')
            .shadow()
            .find('franchise-web-location-postal-code-fee-admin.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find("div[col-id='fee'][aria-colindex='3']")
    }

    updatePostalCodeFeeAfterHours() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('franchise-web-location-fee-type-admin.hydrated')
            .shadow()
            .find('franchise-web-location-postal-code-fee-admin.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find("div[col-id='afterHoursFee'][aria-colindex='5']")
    }

    postalCodeFeeSaveBtn(){
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('franchise-web-location-fee-type-admin.hydrated')
            .shadow()
            .find('franchise-web-location-postal-code-fee-admin.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find("[aria-colindex='9']").contains('Save')
    }

    postalCodeFeeDeleteBtn(){
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('franchise-web-location-fee-type-admin.hydrated')
            .shadow()
            .find('franchise-web-location-postal-code-fee-admin.hydrated')
            .shadow()
            .find('nbly-data-grid.hydrated')
            .shadow()
            .find("[aria-colindex='10']").contains('X')
    }

}

export default FranchiseprofileFeesPage;
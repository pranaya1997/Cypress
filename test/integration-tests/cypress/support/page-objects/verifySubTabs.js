class VerifySubTabs{

    //---------------verifying subtabs-----------
    //------------subtabs of Website Business Info-------------------
    selectWebLocationInfo()
    {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('tab-strip')
        .then((item) => {
            cy.wrap(item)
            .shadow()
            .find('label[for="web-location"]')
        });
    }

    selectLicenses()
    {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('tab-strip')
        .then((item) => {
            cy.wrap(item)
            .shadow()
            .find('label[for="license"]')
        });
    }

    selectCustomProperties()
    {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('tab-strip')
        .then((item) => {
            cy.wrap(item)
            .shadow()
            .find('label[for="custom-property"]')
        });
    }

    selectCities()
    {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('tab-strip')
        .then((item) => {
            cy.wrap(item)
            .shadow()
            .find('label[for="cities"]')
        });
    }

    selectManufacturer()
    {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('tab-strip')
        .then((item) => {
            cy.wrap(item)
            .shadow()
            .find('label[for="manufacturer"]')
        });
    }

    selectCallTracking()
    {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('tab-strip')
        .then((item) => {
            cy.wrap(item)
            .shadow()
            .find('label[for="call-tracking"]')
        });
    }

    selectSocialMedia()
    {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('tab-strip')
        .then((item) => {
            cy.wrap(item)
            .shadow()
            .find('label[for="social-media"]')
        });
    }

    selectRegions()
    {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('tab-strip')
        .then((item) => {
            cy.wrap(item)
            .shadow()
            .find('label[for="marketing-regions"]')
        });
    }

    //-----------subtabs of Call Center---------------------
    selectTimeZone()
    {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-call-center-admin.hydrated')
        .then((item) => {
            cy.wrap(item)
            .shadow()
            .find('label[for="timeZoneId"]')
        });
    }

    selectTimeZoneDropdown(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-call-center-admin.hydrated')
        .shadow()
        .find('#timeZoneId')
        .shadow()
        .find('nbly-drop-down-list[class="hydrated"]')
    }

    selectOverrideBusinessPhone()
    {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-call-center-admin.hydrated')
        .then((item) => {
            cy.wrap(item)
            .shadow()
            .find('label[for="overrideBusinessPhone"]')
        });
    }

    selectOverrideBusinessPhoneInput(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-call-center-admin.hydrated')
        .shadow()
        .find('#overrideBusinessPhone')
    }

    selectLeadRoutingEmail()
    {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-call-center-admin.hydrated')
        .then((item) => {
            cy.wrap(item)
            .shadow()
            .find('label[for="callCenterLeadRoutingEmail"]')
        });
    }

    selectLeadRoutingEmailInput(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-call-center-admin.hydrated')
        .shadow()
        .find('#callCenterLeadRoutingEmail')
    }

    selectPromotions()
    {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-call-center-admin.hydrated')
        .then((item) => {
            cy.wrap(item)
            .shadow()
            .find('label[for="promotionsForCallCenter"]')
        });
    }

    selectAdditionalInformation(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-call-center-admin.hydrated')
        .shadow()
        .find('#additionalInfoForCallCenter')
    }

    //---------------subtabs for Fees------------
    selectFeeTypes(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('div[class="tab"] h3')
    }

    selectFeeTypesTable(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-fee-type-admin[class="hydrated"]')
    }

    selectPostalCodeTable(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-postal-code-fee-admin[class="hydrated"]')
    }

    //------------------subtab for Services Offered-------------
    selectServiceTable(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-services-offered-tabs.hydrated')
        .shadow()
        .find('div[class="servicesOfferedMainContainer"]')
    }

    //----------------subtab for Website Message--------------
    selectAddWebsiteMsgBtn(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-website-message-tabs.hydrated')
        .shadow()
        .find('button[id="add-btn"]').contains('Add Website Message')
    }

    selectSaveWebsiteMsgBtn(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-website-message-tabs.hydrated')
        .shadow()
        .find('button[id="save-btn"]').contains('Save Website Message')
    }

    //--------------subtab for OptinOptions--------------
    gridContainer(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-opt-in-options.hydrated')
        .shadow()
        .find('div[class="grid-container"]')
    }

    //-----------subtab for Hours of Operation-----------
    selectHoursofTable(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-hours-of-operation.hydrated')
        .shadow()
        .find('div[id="hoursOfOperation"]')
    }

    //-------------subtab for Lead State-----------------
    selectRadioBtn1(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-lead-state-admin.hydrated')
        .shadow()
        .find('.radio-wrap.radio-wrap-G')
    }

    selectRadioBtn2(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-lead-state-admin.hydrated')
        .shadow()
        .find('.radio-wrap.radio-wrap-Y')
    }

    selectRadioBtn3(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-lead-state-admin.hydrated')
        .shadow()
        .find('.radio-wrap.radio-wrap-R')
    }

    selectStartDate(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-lead-state-admin.hydrated')
        .shadow()
        .find('input[name="start-throttle"]')
    }

    selectEndDate(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-lead-state-admin.hydrated')
        .shadow()
        .find('input[name="end-throttle"]')
    }

    selectBlackOutDates(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-lead-state-admin.hydrated')
        .shadow()
        .find('.hydrated')
        .shadow()
        .find('div[class="blackOutDatesWrapper"]')
    }

    //-----------subtab for Contacts-----
    selectContactAssignement(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-contacts.hydrated')
        .shadow()
        .find('div[class="franchiseWebLocationContactsContainer"]')
    }

    selectServiceCallDropdown(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-contacts.hydrated')
        .shadow()
        .find('div:nth-child(1) > nbly-drop-down-list:nth-child(3)')
    }

    selectNotificationContactDropdown(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-contacts.hydrated')
        .shadow()
        .find('div:nth-child(1) > div:nth-child(6) > nbly-drop-down-list:nth-child(2)')
        .shadow()
        .find('select')
    }


    //----------subtab for Vendor Routing-------------
    selectVendorsSubTab(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-vendor-routing.hydrated')
        .shadow()
        .find('div[class="heading"]')
    }

    //-----------subtab for ZeeMail-------------
    selectZeeMailTable(){
        return cy.get('zee-mail-franchise-emails[slot="zeemail"]').find('div[class="k-grid-header"]')
    }

    //----------subtab for Subscriptions---------
    selectSubscriptionTable(){
        return cy.get('franchise-web-location-page.hydrated')
                 .find('franchise-profile-billing-subscriptions.ng-isolate-scope')
                 .find('div[kendo-grid="$ctrl.subscriptionsGrid"]')
    }

    //------employee bios
    selectCreateNewBioBtn(){
        return cy.get('button[class="pure-button ng-isolate-scope"][ng-click="$ctrl.CreateNewEmployeeBio()"]')
    }

    //------PhotoGallery--------
    selectPhotoBtn(){
        return cy.xpath("//div[@class='photo-gallery']//span[contains(text(),'Select Photo')]")
    }

    selectDisplayMsg(){
        return cy.xpath('//div[@class="tooltip"]//span')
    }

    //--------MeeththeTeam
    selectCreateNewRecordBtn(){
        return cy.get('button[class="pure-button ng-isolate-scope"][ng-click="$ctrl.createNewMeetTheTeamRecord()"]')
    }

    //------subtabs for Website Business Info
    selectPermanentlyClosedBtn(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-admin.hydrated')

    }

    selectFirstName(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-admin.hydrated')
        .shadow()
        .find('input[name="contactFirstName"]')
    }

    //-----subtabs for Licenses--------
    selectLicenseNo(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-license-admin[class="hydrated"]')
    }


}

export default VerifySubTabs;
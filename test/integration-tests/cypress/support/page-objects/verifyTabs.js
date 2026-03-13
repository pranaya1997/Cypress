class VerifyTabs {

    pageTitle() {
        return cy.xpath('//div[@class="header"]/h1')
    }

    franconnectdataWebsiteURL() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('div[class="info-cell"]')
    }

    selectFranchiseWebLocation() {
        return cy.get('#main > div.wide-content.content > franchise-web-location-page')
            .shadow()
            .find('#selector > div:nth-child(1) > franchise-web-location-selector')
            .each((item, i) => {
                cy.wrap(item)
                    .shadow()
                    // .find('selectBox')
                    // .select('40101')
                    .wait(10000)
            });
    }

    selectFranchiseWeblocation() {
        return cy.get('franchise-web-location-page.hydrated').
            shadow()
            .find('franchise-web-location-selector.hydrated')
            .shadow()
            .find('.selectBox')
    }

    selectOption() {
        return cy.get('franchise-web-location-page.hydrated').
            shadow()
            .find('franchise-web-location-selector.hydrated')
            .shadow()
            .find('div:nth-child(1) > div:nth-child(2) > ul:nth-child(1) > li:nth-child(1) > span:nth-child(1)')
    }

    selectFranchiseWebClick() {
        // return cy.get('div:nth-child(1) > div:nth-child(1) > span:nth-child(1)')
        return cy.get('franchise-web-location-page.hydrated').
            shadow()
            .find('franchise-web-location-selector.hydrated')
            .shadow()
            .find('select')
    }

    selectScroll() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-selector.hydrated')
    }

    selectManufacture() {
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

    //--------------verify the Top tabs-------------------------
    selectWebsiteBusinessInfo() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .then((item) => {
                cy.wrap(item)
                    .shadow()
                    .find('label[for="website-business-info"]')
            });
    }

    selectCallCenter() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .then((elem) => {
                cy.wrap(elem)
                    .shadow()
                    .find('label[for="call-center"]')
            });
    }

    selectFees() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .then((item) => {
                cy.wrap(item)
                    .shadow()
                    .find('label[for="fees"]')
            });
    }

    selectServicesOffered() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .then((item) => {
                cy.wrap(item)
                    .shadow()
                    .find('label[for="services"]')
            });
    }

    selectWebsiteMessage() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .then((item) => {
                cy.wrap(item)
                    .shadow()
                    .find('label[for="website"]')
            });
    }

    selectOptinOptions() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .then((item) => {
                cy.wrap(item)
                    .shadow()
                    .find('label[for="options"]')
            });
    }

    selectHoursofOperation() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .then((item) => {
                cy.wrap(item)
                    .shadow()
                    .find('label[for="hours"]')
            });
    }

    selectLeadState() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .then((item) => {
                cy.wrap(item)
                    .shadow()
                    .find('label[for="lead-state"]')
            });
    }

    selectContacts() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .then((item) => {
                cy.wrap(item)
                    .shadow()
                    .find('label[for="contacts"]')
            });
    }

    selectPosAuth() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .then((item) => {
                cy.wrap(item)
                    .shadow()
                    .find('label[for="pos-auth-tab"]')
            });
    }

    selectPOSDestCompId() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .then((item) => {
                cy.wrap(item)
                    .shadow()
                    .find('label[for="pos-destcompid-tab"]')
            });
    }

    selectVendorRouting() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .then((item) => {
                cy.wrap(item)
                    .shadow()
                    .find('label[for="vendor-routing"]')
            });
    }

    selectAudits() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .then((item) => {
                cy.wrap(item)
                    .shadow()
                    .find('label[for="audit-tab"]')
            });
    }

    selectSMSAuthorization() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .then((item) => {
                cy.wrap(item)
                    .shadow()
                    .find('label[for="consent-tab"]')
            });
    }

    selectZeeMail() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .then((item) => {
                cy.wrap(item)
                    .shadow()
                    .find('label[for="zeemail"]')
            });
    }

    selectSubscriptions() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .then((item) => {
                cy.wrap(item)
                    .shadow()
                    .find('label[for="subscriptions"]')
            });
    }

    selectEmployeeBios() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .then((item) => {
                cy.wrap(item)
                    .shadow()
                    .find('label[for="employee-bios"]')
            });
    }

    selectPhotoGallery() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .then((item) => {
                cy.wrap(item)
                    .shadow()
                    .find('label[for="photos-tab"]')
            });
    }

    selectMeettheTeam() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .then((item) => {
                cy.wrap(item)
                    .shadow()
                    .find('label[for="meet-the-team-tab"]')
            });
    }

    //------------verifying svg element------------
    selectCallCenterSvg() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('tab-strip.font-awesome-svg')
            .then((elem) => {
                cy.wrap(elem)
                    .shadow()
                    .find('label[for="call-center"]')
            });
    }

}

export default VerifyTabs;
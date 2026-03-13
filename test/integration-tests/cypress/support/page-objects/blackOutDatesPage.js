class BlackOutDatesPage {

    getShadow() {
        return cy.get('#main > div.wide-content.content > franchise-web-location-page')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('div:nth-child(24) > franchise-web-location-lead-state-admin')
            .shadow()
            .find('div:nth-child(2) > franchise-web-location-lead-state-blackout-dates')
            .then((item) => {
                cy.wrap(item)
                    .shadow()
            });

    }

    selectFranchiseWebLocation() {
        cy.get('#main > div.wide-content.content > franchise-web-location-page')
            .shadow()
            .find('#selector > div:nth-child(1) > franchise-web-location-selector')
            .shadow()
            .find('div > div.selectContainer > ul > li:nth-child(1) > span').click({ force: true })

    }

    clickLeadState() {
        return cy.get('#main > div.wide-content.content > franchise-web-location-page')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .then((item) => {
                cy.wrap(item)
                    .shadow()
                    .find('label[for="lead-state"]')
                    .click()
                    .wait(10000)
            });
    }

}
export default BlackOutDatesPage;
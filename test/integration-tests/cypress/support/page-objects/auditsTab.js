class AuditsTab {

    refreshBtn() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('weblocation-audit-tab.hydrated')
            .shadow()
            .find('button[id="refresh-btn"]')
    }

    insideAuditTabSections() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('weblocation-audit-tab.hydrated')
            .shadow()
            .find('div[class="section"]')
    }
}

export default AuditsTab;
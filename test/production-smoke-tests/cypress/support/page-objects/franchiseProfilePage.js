class FranchiseProfilePage {

    getHeader()
    {
        return cy.get('h1')
    }

    getSubTitle()
    {
        return cy.get('h2')
    }

    getFranchiseProfileTable()
    {
        return cy.get('#mainGrid')
    }

    getInfoLink()
    {
        return cy.get('div[class="pure-u-1 section-information"]')
    }

    conceptFilter() {
        return cy.get('th[data-title="Concept"] > a[aria-label="Filter"]')
    }

    licenceNumberFilter() {
        return cy.get('th[data-title="License Number"] > a[aria-label="Filter"]')
    }

    contractBusinessNameFilter() {
        return cy.get('th[data-title="Contract Business Name"] > a[aria-label="Filter"]')
    }

    firstNameFilter() {
        return cy.get('th[data-title="First Name"] > a[aria-label="Filter"]')
    }

    lastNameFilter() {
        return cy.get('th[data-title="Last Name"] > a[aria-label="Filter"]')
    }

    applyFilter() {
        return cy.get('[title="Value"]')
    }

    apply() {
        return cy.get('.k-primary')
    }

    editProfile() {
        return cy.get('#mainGrid > div.k-grid-content.k-auto-scrollable > table > tbody > tr:nth-child(1) > td:nth-child(9) > div > a')
    }

    businessName() {
        return cy.xpath('//*[@id="main"]/div[2]/franchise-web-location-page//franchise-business-display-details//div[1]/div')
    }

    accountCode() {
        return cy.get('#main > div.wide-content.content > franchise-profile-edit > form > div > div:nth-child(2) > div > div:nth-child(2) > div > span');
    }

    businessOwner() {
        return cy.get('#main > div.wide-content.content > franchise-profile-edit > form > div > div:nth-child(2) > div > div:nth-child(3) > div > span')
    }

    address() {
        return cy.get('#main > div.wide-content.content > franchise-profile-edit > form > div > div:nth-child(2) > div > div:nth-child(4) > div > span')
    }

    phone() {
        return cy.get('#main > div.wide-content.content > franchise-profile-edit > form > div > div:nth-child(2) > div > div:nth-child(5) > div > span > span:nth-child(1) > input')
    }

    email() {
        return cy.get('#main > div.wide-content.content > franchise-profile-edit > form > div > div:nth-child(2) > div > div:nth-child(6) > span')
    }

    websiteUrl() {
        return cy.get('#main > div.wide-content.content > franchise-profile-edit > form > div > div:nth-child(2) > div > div:nth-child(7) > span > a')
    }
  
    selectFranchiseWeblocation()
    {
        return cy.get('franchise-web-location-page.hydrated').
        shadow()
        .find('franchise-web-location-selector.hydrated')
        .shadow()
        .find('.selectBox')
    }

    
    selectOption()
    {
        return cy.get('franchise-web-location-page.hydrated').
        shadow()
        .find('franchise-web-location-selector.hydrated')
        .shadow()
        .find('div:nth-child(1) > div:nth-child(2) > ul:nth-child(1) > li:nth-child(1) > span:nth-child(1)')
    }
    
    selectTAB(tabName)
    {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow().contains(tabName)


    }

    selectScroll(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-selector.hydrated')
    }
}
export default FranchiseProfilePage;
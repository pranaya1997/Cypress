class ManufacturePage {

  selectCustomPropertyTypeDropdown() {
    return cy.get('franchise-web-location-page.hydrated')
    .shadow()
    .find('franchise-web-location-main-tab-strip')
    .shadow()
    .find('tab-strip')
    .shadow()
    .find('tab-strip')
    .shadow()
    .find('franchise-web-location-product-admin.hydrated')
    .shadow()
    .find('franchise-web-location-product-type-selector.hydrated')
    .shadow()
    .find('select')
  }

  addBtn() {
    return cy.get('franchise-web-location-page.hydrated')
    .shadow()
    .find('franchise-web-location-main-tab-strip')
    .shadow()
    .find('tab-strip')
    .shadow()
    .find('tab-strip')
    .shadow()
    .find('franchise-web-location-product-admin.hydrated')
    .shadow()
    .find('button[class="pure-button"]')
  }

  addedCustomerProperty() {
    return cy.get('franchise-web-location-page.hydrated')
    .shadow()
    .find('franchise-web-location-main-tab-strip')
    .shadow()
    .find('tab-strip')
    .shadow()
    .find('tab-strip')
    .shadow()
    .find('franchise-web-location-product-admin.hydrated')
    .shadow()
    .find('div[class="product"]')
  }

  deleteCustomerProperty() {
    return cy.get('franchise-web-location-page.hydrated')
    .shadow()
    .find('franchise-web-location-main-tab-strip')
    .shadow()
    .find('tab-strip')
    .shadow()
    .find('tab-strip')
    .shadow()
    .find('franchise-web-location-product-admin.hydrated')
    .shadow()
    .find('button[class="delete-button"]')
  }
}

module.exports = ManufacturePage;

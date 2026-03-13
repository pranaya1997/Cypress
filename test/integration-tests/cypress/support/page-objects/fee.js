class Fees{
    selectTripFeeBtn1(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('.hydrated')
        .shadow()
        .find('franchise-web-location-fee-type-admin.hydrated')
        .shadow()
        .find('.hydrated')
        .shadow()
        .find('div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(3) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > nbly-toggle-checkbox:nth-child(1)')
    }

    selectTripFeeBtn2(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('.hydrated')
        .shadow()
        .find('franchise-web-location-fee-type-admin.hydrated')
        .shadow()
        .find('.hydrated')
        .shadow()
        .find('div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(3) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > nbly-toggle-checkbox:nth-child(1)')
    }
 
    selectPostalFeeBtn1(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('.hydrated')
        .shadow()
        .find('franchise-web-location-postal-code-fee-admin.hydrated')
        .shadow()
        .find('.hydrated')
        .shadow()
        .find('div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(4) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > nbly-toggle-checkbox:nth-child(1)')
    }

    selectPostalFeeBtn2(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('.hydrated')
        .shadow()
        .find('franchise-web-location-postal-code-fee-admin.hydrated')
        .shadow()
        .find('.hydrated')
        .shadow()
        .find('div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(4) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > nbly-toggle-checkbox:nth-child(1)')
    }

    selectSaveBtn(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('.hydrated')
        .shadow()
        .find('franchise-web-location-fee-type-admin.hydrated')
        .shadow()
        .find('.hydrated')
        .shadow()
        .find('div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(3) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > button:nth-child(1)')
    }

    selectFeeType(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('.hydrated')
        .shadow()
        .find('franchise-web-location-postal-code-fee-admin.hydrated')
        .shadow()
        .find('.hydrated')
        .shadow()
        .find('franchise-web-location-fee-type-selector.hydrated')
        .shadow()
        .find('.hydrated')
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
        .find('franchise-web-location-postal-code-fee-admin.hydrated')
        .shadow()
        .find('.hydrated')
        .shadow()
        .find('franchise-postal-code-selector.hydrated')
        .shadow()
        .find('.hydrated')
        .shadow()
        .find('select')
    }

    selectCreateBtn(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('.hydrated')
        .shadow()
        .find('franchise-web-location-postal-code-fee-admin.hydrated')
        .shadow()
        .find('.hydrated')
        .shadow()
        .find('.button-save')
    }

    selectDeleteBtn(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('.hydrated')
        .shadow()
        .find('franchise-web-location-postal-code-fee-admin.hydrated')
        .shadow()
        .find('.hydrated')
        .shadow()
        .find('.button-error')
    }

    selectScrollElement(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('.hydrated')
        .shadow()
        .find('franchise-web-location-postal-code-fee-admin.hydrated')
        .shadow()
        .find('.hydrated')
        .shadow()
        .find('.ag-center-cols-viewport')
    }

};

export default Fees;

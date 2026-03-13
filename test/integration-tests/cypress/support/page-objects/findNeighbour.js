class findNeighbour {
    clickFindANeighbour() {
        return cy.xpath("//a[@class='pure-menu-link' and contains(text(),'Find A Neighbor')]")
    }

    clickOptions() {
        return cy.xpath('//label[@class="tab-label"]')
    }

    getLayers() {
          return cy.xpath('//p[normalize-space()="Layers"]') 
    }

    getPins() {
         return cy.xpath('//label[normalize-space()="Pins"]')
    }

    getPinscheckbox() {
          return cy.xpath('//div[normalize-space()="Pins"] //input[@type="checkbox"]')
    }

    getMap() {
        return cy.xpath("//div[contains(@class,'find-a-neighbor')]")
    }

    getFilters() {
         return cy.xpath('//p[normalize-space()="Filters"]')
    }

    getTerritories() {
         return cy.xpath('//label[normalize-space()="All Territories"]')
    }

    getTerritoriescheckbox() {
        return cy.xpath('//div[normalize-space()="All Territories"] //input[@type="checkbox"]')
    }

    getResale() {
        return cy.xpath('//label[normalize-space()="Resale"]')
    }

    getResalecheckbox() {
        return cy.xpath('//div[normalize-space()="Resale"] //input[@type="checkbox"]')
    }

    getDark() {
        return cy.xpath('//label[normalize-space()="Dark Mode"]')
    }

    clickExport() {
        return cy.xpath('//button[normalize-space()="Export"]')
    }

    // getExport() {
    //     return cy.get('#main > div.wide-content.content > div > div > find-a-neighbor-component > div > div > div.row > div > div > div > div > div > div > div.layersAndFiltersContainer > div:nth-child(3) > button')
    
    // }

    getSelectbrands() {
        return cy.xpath('//div[@class="field-wrapper"] //p[@class="filterHeading"]')
    }

    getServiceBrand(ServiceBrandName) {
        return cy.xpath(`//span[normalize-space()='${ServiceBrandName}']`)
    }
    
    // clickMly(ServiceBrandName) {
    //     //return cy.get('#main > div.wide-content.content > div > div > find-a-neighbor-component > div > div > div.row > div > div > div > div > div > div > div.map-brands.brands > div.pure-u-1-1 > div.ng-scope > div.brands-container.pure-u-1-24.pure-u-md-1-24.pure-u-sm-1-6.map-icon-1.active > div')
        // }
    // clickMhm() {
    //     return cy.get('#main > div.wide-content.content > div > div > find-a-neighbor-component > div > div > div.row > div > div > div > div > div > div > div.map-brands.brands > div.pure-u-1-1 > div.ng-scope > div.brands-container.pure-u-1-24.pure-u-md-1-24.pure-u-sm-1-6.map-icon-2.active > div')
    // }

    // clickAsv() {
    //     return cy.get('#main > div.wide-content.content > div > div > find-a-neighbor-component > div > div > div.row > div > div > div > div > div > div > div.map-brands.brands > div.pure-u-1-1 > div.ng-scope > div.brands-container.pure-u-1-24.pure-u-md-1-24.pure-u-sm-1-6.map-icon-3.active > div')
    // }

    // clickFsp() {
    //     return cy.get('#main > div.wide-content.content > div > div > find-a-neighbor-component > div > div > div.row > div > div > div > div > div > div > div.map-brands.brands > div.pure-u-1-1 > div.ng-scope > div.brands-container.pure-u-1-24.pure-u-md-1-24.pure-u-sm-1-6.map-icon-4.active > div')
    // }
    // clickMdg() {
    //     return cy.get('#main > div.wide-content.content > div > div > find-a-neighbor-component > div > div > div.row > div > div > div > div > div > div > div.map-brands.brands > div.pure-u-1-1 > div.ng-scope > div.brands-container.pure-u-1-24.pure-u-md-1-24.pure-u-sm-1-6.map-icon-5.active > div')
    // }
    // clickGuy() {
    //     return cy.get('#main > div.wide-content.content > div > div > find-a-neighbor-component > div > div > div.row > div > div > div > div > div > div > div.map-brands.brands > div.pure-u-1-1 > div.ng-scope > div.brands-container.pure-u-1-24.pure-u-md-1-24.pure-u-sm-1-6.map-icon-6.active > div')
    // }
    // clickMra() {
    //     return cy.get('#main > div.wide-content.content > div > div > find-a-neighbor-component > div > div > div.row > div > div > div > div > div > div > div.map-brands.brands > div.pure-u-1-1 > div.ng-scope > div.brands-container.pure-u-1-24.pure-u-md-1-24.pure-u-sm-1-6.map-icon-8.active > div')
    // }
    // clickMre() {
    //     return cy.get('#main > div.wide-content.content > div > div > find-a-neighbor-component > div > div > div.row > div > div > div > div > div > div > div.map-brands.brands > div.pure-u-1-1 > div.ng-scope > div.brands-container.pure-u-1-24.pure-u-md-1-24.pure-u-sm-1-6.map-icon-9.active > div')
    // }
    // clickMrr() {
    //     return cy.get('#main > div.wide-content.content > div > div > find-a-neighbor-component > div > div > div.row > div > div > div > div > div > div > div.map-brands.brands > div.pure-u-1-1 > div.ng-scope > div.brands-container.pure-u-1-24.pure-u-md-1-24.pure-u-sm-1-6.map-icon-10.active > div')
    // }
    // clickRbw() {
    //     return cy.get('#main > div.wide-content.content > div > div > find-a-neighbor-component > div > div > div.row > div > div > div > div > div > div > div.map-brands.brands > div.pure-u-1-1 > div.ng-scope > div.brands-container.pure-u-1-24.pure-u-md-1-24.pure-u-sm-1-6.map-icon-11.active > div')
    // }
    // clickPtp() {
    //     return cy.get('#main > div.wide-content.content > div > div > find-a-neighbor-component > div > div > div.row > div > div > div > div > div > div > div.map-brands.brands > div.pure-u-1-1 > div.ng-scope > div.brands-container.pure-u-1-24.pure-u-md-1-24.pure-u-sm-1-6.map-icon-15.active > div')
    // }
    // clickWdg() {
    //     return cy.get('#main > div.wide-content.content > div > div > find-a-neighbor-component > div > div > div.row > div > div > div > div > div > div > div.map-brands.brands > div.pure-u-1-1 > div.ng-scope > div.brands-container.pure-u-1-24.pure-u-md-1-24.pure-u-sm-1-6.map-icon-16.active > div')
    // }
    // clickRpm() {
    //     return cy.get('#main > div.wide-content.content > div > div > find-a-neighbor-component > div > div > div.row > div > div > div > div > div > div > div.map-brands.brands > div.pure-u-1-1 > div.ng-scope > div.brands-container.pure-u-1-24.pure-u-md-1-24.pure-u-sm-1-6.map-icon-17.active > div')
    // }
    // clickMoj() {
    //     return cy.get('#main > div.wide-content.content > div > div > find-a-neighbor-component > div > div > div.row > div > div > div > div > div > div > div.map-brands.brands > div.pure-u-1-1 > div.ng-scope > div.brands-container.pure-u-1-24.pure-u-md-1-24.pure-u-sm-1-6.map-icon-18.active > div')
    // }
    // clickDvw() {
    //     return cy.get('#main > div.wide-content.content > div > div > find-a-neighbor-component > div > div > div.row > div > div > div > div > div > div > div.map-brands.brands > div.pure-u-1-1 > div.ng-scope > div.brands-container.pure-u-1-24.pure-u-md-1-24.pure-u-sm-1-6.map-icon-24.active > div')
    // }

    // clickHms() {
    //     return cy.get('#main > div.wide-content.content > div > div > find-a-neighbor-component > div > div > div.row > div > div > div > div > div > div > div.map-brands.brands > div.pure-u-1-1 > div.ng-scope > div.brands-container.pure-u-1-24.pure-u-md-1-24.pure-u-sm-1-6.map-icon-25.active > div')
    // }

    // clickShg() {
    //     return cy.get('#main > div.wide-content.content > div > div > find-a-neighbor-component > div > div > div.row > div > div > div > div > div > div > div.map-brands.brands > div.pure-u-1-1 > div.ng-scope > div.brands-container.pure-u-1-24.pure-u-md-1-24.pure-u-sm-1-6.map-icon-26.active > div')
    // }

    // clickPds() {
    //     return cy.get('#main > div.wide-content.content > div > div > find-a-neighbor-component > div > div > div.row > div > div > div > div > div > div > div.map-brands.brands > div.pure-u-1-1 > div.ng-scope > div.brands-container.pure-u-1-24.pure-u-md-1-24.pure-u-sm-1-6.map-icon-27.active > div')
    // }
    getSelectallbrands() {
        return cy.xpath('//label[normalize-space()="Select All"]')
    }

    clickpostalCodeBox() {
        return cy.get('#FANMap')
    }

    enterFranchiseOwnerName() {
        return cy.get('input[id="ownerSearch"]')
    }

    searchToggleDropdown() {
        return cy.get('span[ng-click="$ctrl.toggleDropdown()"]')
    }

    searchByAddress() {
        return cy.get('a[href="#"]').contains('Search by Address')
    }

    searchByOwner() {
        return cy.get('a[href="#"]').contains('Search by Owner')
    }

    FranchiseOwnersNameList() {
        return cy.get('div#ownerSearch-list li')
    }

    clickSearch() {
         return cy.xpath('//button[@ng-click="$ctrl.searchButtonClicked()"]')
    }

    getPinscount() {
       return cy.get('#maps > div:nth-child(1) > div > div:nth-child(2) > div:nth-child(2) > div > div:nth-child(3) > div:nth-child(2)')
    }

    getPinsMra() {
        return cy.get('#maps > div > div > div:nth-child(2) > div:nth-child(2) > div > div:nth-child(3) > div:nth-child(2)')
    }

    specificBrand(){
        return cy.xpath('//div[contains(@class,"map-icon brand-")][not(contains(@style, "display: none"))]')
    }

    mapPopup(){
        return cy.xpath("//div[@class='map-popup']")
    }

    googleReview(){
        return cy.xpath("//div[contains(text(),'Google Review')]")
    }

    facebookReview(){
        return cy.xpath("//div[contains(text(),'Facebook Review')]")
    }

    NPSReview(){
        return cy.xpath("//div[contains(text(),'NPS Review')]")
    }
}

export default findNeighbour;
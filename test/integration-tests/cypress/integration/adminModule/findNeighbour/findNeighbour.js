/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import HomePage from '../../../support/page-objects/homePage';
import SideBar from '../../../support/page-objects/sideBar';
import FindNeighbour from '../../../support/page-objects/findNeighbour';


const homePage = new HomePage();
const sideBar = new SideBar();
const findNeighbour = new FindNeighbour();

let data = {};

beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })
    cy.fixture('findNeighbourData').then(function (jsonData) {
        data = jsonData
    })
})
/*
* Verify map is loading
*/

Given('User clicks on profile at the top left', () => {
    cy.waitUntil(() => sideBar.getMenuButton().click())
    cy.wait(2000)
});

When('User clicks on Find A Neighbour Option', () => {
    cy.waitUntil(() => findNeighbour.clickFindANeighbour().click())
    cy.wait(20000)
});

And('The map loads properly and is visible', () => {
    cy.waitUntil(() => findNeighbour.getMap().should('be.visible'))
    cy.wait(3000)
});

/*
* Verify when user clicks on option button, all the below Elements are visible
*/


Given('User clicks on profile at the top left', () => {
    cy.waitUntil(() => sideBar.getMenuButton().click())

});

When('User clicks on Find A Neighbour Option', () => {
    cy.waitUntil(() => findNeighbour.clickFindANeighbour().click())
    cy.wait(3000)
});
And('User clicks on option Headers', () => {
    cy.waitUntil(() => findNeighbour.clickOptions().click())
    cy.wait(3000)
});

And('I should be able to see the Layers option', () => {
    cy.waitUntil(() => findNeighbour.getLayers().should('have.text', 'Layers'))
});

And('I should be able to see the Filter option', () => {
    cy.waitUntil(() => findNeighbour.getFilters().should('have.text', 'Filters'))
    cy.wait(3000)
});

And('I should be able to see Pins checkbox', () => {
    cy.waitUntil(() => findNeighbour.getPins().should('have.text', 'Pins'))
    cy.wait(3000)
});

And('I should be able to see Territories checkbox', () => {
    cy.waitUntil(() => findNeighbour.getTerritories().should('have.text', 'All Territories'))
    cy.wait(3000)
});

And('I should be able to see Resale checkbox', () => {
    cy.waitUntil(() => findNeighbour.getResale().should('have.text', 'Resale'))
    cy.wait(3000)
});

And('I should be able to see Dark Mode checkbox', () => {
    cy.waitUntil(() => findNeighbour.getDark().should('have.text', 'Dark Mode'))
    cy.wait(3000)
});

And('I should be able to see Export option', () => {
    cy.waitUntil(() => findNeighbour.clickExport().should('be.visible'))
    cy.wait(3000)
});

And('I should be able to see Select brands to locate services option', () => {
    cy.waitUntil(() => findNeighbour.getSelectbrands().should('have.text', 'Select brands to locate services (Ctrl+Click for multiselect)'))
    cy.wait(3000)
});

And('I should be able to see All Brands Service icons', () => {
    cy.waitUntil(() => findNeighbour.getServiceBrand(data.BrandName[0]).should('be.visible'))
    cy.waitUntil(() => findNeighbour.getServiceBrand(data.BrandName[1]).should('be.visible'))
    cy.waitUntil(() => findNeighbour.getServiceBrand(data.BrandName[2]).should('be.visible'))
    cy.waitUntil(() => findNeighbour.getServiceBrand(data.BrandName[3]).should('be.visible'))
    cy.waitUntil(() => findNeighbour.getServiceBrand(data.BrandName[4]).should('be.visible'))
    cy.waitUntil(() => findNeighbour.getServiceBrand(data.BrandName[5]).should('be.visible'))
    cy.waitUntil(() => findNeighbour.getServiceBrand(data.BrandName[6]).should('be.visible'))
    cy.waitUntil(() => findNeighbour.getServiceBrand(data.BrandName[7]).should('be.visible'))
    cy.waitUntil(() => findNeighbour.getServiceBrand(data.BrandName[8]).should('be.visible'))
    cy.waitUntil(() => findNeighbour.getServiceBrand(data.BrandName[9]).should('be.visible'))
    cy.waitUntil(() => findNeighbour.getServiceBrand(data.BrandName[10]).should('be.visible'))
    cy.waitUntil(() => findNeighbour.getServiceBrand(data.BrandName[11]).should('be.visible'))
    cy.waitUntil(() => findNeighbour.getServiceBrand(data.BrandName[12]).should('be.visible'))
    cy.waitUntil(() => findNeighbour.getServiceBrand(data.BrandName[13]).should('be.visible'))
    cy.waitUntil(() => findNeighbour.getServiceBrand(data.BrandName[14]).should('be.visible'))
    cy.waitUntil(() => findNeighbour.getServiceBrand(data.BrandName[15]).should('be.visible'))
    cy.waitUntil(() => findNeighbour.getServiceBrand(data.BrandName[16]).should('be.visible'))
    cy.waitUntil(() => findNeighbour.getServiceBrand(data.BrandName[17]).should('be.visible'))

});

// And('I should be able to see MHM Service icons', () => {
//     cy.waitUntil(() => findNeighbour.clickMhm().should('be.visible'))

// });

// And('I should be able to see ASV Service icons', () => {
//     cy.waitUntil(() => findNeighbour.clickAsv().should('be.visible'))

// });

// And('I should be able to see FSP Service icons', () => {
//     cy.waitUntil(() => findNeighbour.clickFsp().should('be.visible'))

// });

// And('I should be able to see MDG Service icons', () => {
//     cy.waitUntil(() => findNeighbour.clickMdg().should('be.visible'))

// });

// And('I should be able to see GUY Service icons', () => {
//     cy.waitUntil(() => findNeighbour.clickGuy().should('be.visible'))

// });

// And('I should be able to see MRA Service icons', () => {
//     cy.waitUntil(() => findNeighbour.clickMra().should('be.visible'))

// });

// And('I should be able to see MRE Service icons', () => {
//     cy.waitUntil(() => findNeighbour.clickMre().should('be.visible'))

// });

// And('I should be able to see MRR Service icons', () => {
//     cy.waitUntil(() => findNeighbour.clickMrr().should('be.visible'))

// });

// And('I should be able to see RBW Service icons', () => {
//     cy.waitUntil(() => findNeighbour.clickRbw().should('be.visible'))

// });

// And('I should be able to see PTP Service icons', () => {
//     cy.waitUntil(() => findNeighbour.clickPtp().should('be.visible'))

// });

// And('I should be able to see WDG Service icons', () => {
//     cy.waitUntil(() => findNeighbour.clickWdg().should('be.visible'))

// });

// And('I should be able to see RPM Service icons', () => {
//     cy.waitUntil(() => findNeighbour.clickRpm().should('be.visible'))

// });

// And('I should be able to see MOJ Service icons', () => {
//     cy.waitUntil(() => findNeighbour.clickMoj().should('be.visible'))

// });

// And('I should be able to see DVW Service icons', () => {
//     cy.waitUntil(() => findNeighbour.clickDvw().should('be.visible'))

// });

// And('I should be able to see HMS Service icons', () => {
//     cy.waitUntil(() => findNeighbour.clickHms().should('be.visible'))

// });

// And('I should be able to see SHG Service icons', () => {
//     cy.waitUntil(() => findNeighbour.clickShg().should('be.visible'))

// });

// And('I should be able to see PDS Service icons', () => {
//     cy.waitUntil(() => findNeighbour.clickPds().should('be.visible'))

// });

And('I should be able to see select all brands button', () => {
    cy.waitUntil(() => findNeighbour.getSelectallbrands().should('be.visible'))

});

And('I should be able to see Postalcode Location box', () => {
    cy.waitUntil(() => findNeighbour.clickpostalCodeBox().should('be.visible'))
    cy.wait(3000)
});

And('I should be able to see Search option', () => {
    cy.waitUntil(() => findNeighbour.clickSearch().should('be.visible'))
    cy.wait(3000)
});

/*
*Verify user able to click on Pins,Territories & Resale checkboxes
*/

Given('User clicks on profile at the top left', () => {
    cy.waitUntil(() => sideBar.getMenuButton().click())

});

When('User clicks on Find A Neighbour Option', () => {
    cy.waitUntil(() => findNeighbour.clickFindANeighbour().click())
    cy.wait(3000)
});

And('User clicks on option Headers', () => {
    cy.waitUntil(() => findNeighbour.clickOptions().click())
    cy.wait(3000)
});

And('I should be able to see pins check box & check for the present state', () => {
    cy.waitUntil(() => findNeighbour.getPinscheckbox().should('be.visible').check({
        force: true
    }).should('be.checked'))
    cy.wait(3000)
});

And('I click on pins checkbox', () => {
    cy.waitUntil(() => findNeighbour.getPinscheckbox().click())
    cy.wait(3000)
});

And('I check current state pincheck box', () => {
    cy.waitUntil(() => findNeighbour.getPinscheckbox().should('be.visible').check({
        force: true
    }).should('be.checked'))
    cy.wait(3000)
});

And('I should be able to see Territories check box & check for the present state', () => {
    cy.waitUntil(() => findNeighbour.getTerritoriescheckbox().should('be.visible').check({ force: true }).should('be.checked'))
    cy.wait(3000)
});

And('I click on Territories checkbox', () => {
    cy.waitUntil(() => findNeighbour.getTerritoriescheckbox().click())
    cy.wait(3000)
});

And('I check current state Territories checkbox', () => {
    cy.waitUntil(() => findNeighbour.getTerritoriescheckbox().should('be.visible').check({
        force: true
    }).should('be.checked'))
    cy.wait(3000)
});

And('I should be able to see Resale check box & check for the present state', () => {
    cy.waitUntil(() => findNeighbour.getResalecheckbox().should('be.visible').check({
        force: true
    }).should('be.checked'))
    cy.wait(3000)
});

And('I click on Resale checkbox', () => {
    cy.waitUntil(() => findNeighbour.getResalecheckbox().click())
    cy.wait(3000)
});

And('I check current state Resale checkbox', () => {
    cy.waitUntil(() => findNeighbour.getResalecheckbox().should('be.visible').check({
        force: true
    }).should('be.checked'))
    cy.wait(3000)
});

/*
*Verify user Should be able to click on Export Button
*/

Given('User clicks on profile at the top left', () => {
    cy.waitUntil(() => sideBar.getMenuButton().click())

});

When('User clicks on Find A Neighbour Option', () => {
    cy.waitUntil(() => findNeighbour.clickFindANeighbour().click())
    cy.wait(3000)
});
And('User clicks on option Headers', () => {
    cy.waitUntil(() => findNeighbour.clickOptions().click())
    cy.wait(3000)
});


And('I click on Export', () => {
    cy.waitUntil(() => findNeighbour.clickExport().click())

});

And('I check file to be  downloaded or not', () => {
    // cy.readFile('cypress/downlaods/NearbyFranchises.csv', { timeout: 10000 })
});

/*
*Verify user Should be able to enter location address
*/

Given('User clicks on profile at the top left', () => {
    cy.waitUntil(() => sideBar.getMenuButton().click())
    cy.wait(3000)
});

When('User clicks on Find A Neighbour Option', () => {
    cy.waitUntil(() => findNeighbour.clickFindANeighbour().click())
    cy.wait(10000)
});

And('User clicks on option Headers', () => {
    cy.waitUntil(() => findNeighbour.clickOptions().focus().click())
    cy.wait(3000)
});

And('Enter Postalcode Location box', () => {
    cy.waitUntil(() => findNeighbour.clickpostalCodeBox().type(data.zipcode))
    cy.wait(3000)
});

And('User clicks on Search option', () => {
    cy.waitUntil(() => findNeighbour.clickSearch().click())
    cy.wait(3000)
});

When("User select a particular franchise from the map", () => {
    cy.waitUntil(() => findNeighbour.specificBrand().first().click())
    cy.wait(1000)
    cy.waitUntil(() => findNeighbour.mapPopup().should('be.visible'))
})

Then("Verify user can see list of available review types", () => {
    cy.waitUntil(() => findNeighbour.googleReview().should('be.visible'))
    cy.waitUntil(() => findNeighbour.facebookReview().should('be.visible'))
    cy.waitUntil(() => findNeighbour.NPSReview().should('be.visible'))
})

Then('Verify user can see Address is the default in the search textbox for service locations search',()=> {
    cy.waitUntil(() => findNeighbour.clickpostalCodeBox().should('not.have.class', 'ng-hide'))
})

Then('User clicks on searchToggleDropdown option',()=> {
    cy.waitUntil(() => findNeighbour.searchToggleDropdown().click())
})

And('User select Search by Owner from the dropdown option',()=> {
    cy.waitUntil(() => findNeighbour.searchByOwner().click())
})

When('User enters partial name of a Franchise Owner in search box',()=> {
    cy.waitUntil(() => findNeighbour.enterFranchiseOwnerName().type('John'))
    cy.wait(3000)
})

Then('Verify list of availble Franchsie owners dropdown will display',()=> {
    cy.waitUntil(() => findNeighbour.FranchiseOwnersNameList().should('have.length.greaterThan', 1))
})

When('User enters Franchise Owner name in search box',()=> {
    cy.waitUntil(() => findNeighbour.enterFranchiseOwnerName().type(data.franchiseOwnerName))
})

Then('Verify user can see franchise location on map',()=> {
    cy.waitUntil(() => findNeighbour.specificBrand().should('be.visible'))
})
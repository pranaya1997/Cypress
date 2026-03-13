/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import SideBar from '../../../support/page-objects/sideBar';
import FranchiseProfilePage from '../../../support/page-objects/franchiseProfilePage';
import OptInOptionsPage from '../../../support/page-objects/optInOptionsPage';
import VerifyTabs from '../../../support/page-objects/verifyTabs';

const verifyTabs = new VerifyTabs();
const sideBar = new SideBar();
const franchiseProfilePage = new FranchiseProfilePage();
const optInOptionsPage = new OptInOptionsPage();

let data = {};
let data1 = {};

beforeEach(() => {
    cy.fixture('franchiseProfileData').then(function (jsonData) {
        data = jsonData
    })

    cy.fixture('optInOptionsData').then(function (jsonData) {
        data1 = jsonData
    })
});

Given('User login to CES as Admin user', () => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })
})

And('User navigates to Opt in Options tab present in Web Location Franchise Profile page', () => {
    cy.waitUntil(() => sideBar.getMenuButton().click())
    cy.waitUntil(() => sideBar.getAdministrationMenu().click())
    cy.waitUntil(() => sideBar.getFranchiseProfileMenu().click({ force: true }))

    // Select Franchise Profile by filtering License
    const locations = ["SHG00571"] // Web Location for SHG brand
    function getRandomLocation() {
        const randomIndex = Math.floor(Math.random() * locations.length);
        return locations[randomIndex];
    }
    const randomLocation = getRandomLocation();
    cy.wait(3000)
    franchiseProfilePage.licenceNumberFilter().click().wait(2000)
    franchiseProfilePage.applyFilter().type(randomLocation)
    franchiseProfilePage.apply().click();
    cy.wait(3000)
    franchiseProfilePage.editProfile().click({ force: true })
    Cypress.on('uncaught:exception', (err, runnable) => { //used to handle exception arising after the click
        return false
    })
    cy.wait(20000)
    verifyTabs.selectOptinOptions().should('be.visible').click({ force: true })
})

Then('Verify user can see Opt In For POS Scheduling toggle', () => {
    if (cy.waitUntil(() => optInOptionsPage.mainOptionsList().contains("Opt In For POS Scheduling").should('be.visible'))) {
        cy.log("OptInOption is present")
    }
    else {
        cy.log("OptInOption is not present")
    }
});

And ('User can be able to enable and disable the options', () => {
    cy.waitUntil(() => optInOptionsPage.mainOptionsList().contains("Opt In For POS Scheduling").click())
    cy.waitUntil(() => optInOptionsPage.mainOptionsList().contains("Opt In For POS Scheduling").click())
});

Given('User login to CES with Admin or CallCenterAdmin or FranchiseConsultant role access', () => {
    const userList = ['ck-automationtest-user@nbly.com', 'conceptmanager.testuser@nbly.com', 'franchiseconsultant.testuser@nbly.com'];
    const randomIndex = Math.floor(Math.random() * userList.length);
    const specificUserName = userList[randomIndex];

    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(specificUserName, Cypress.env('PASSWORD'))
    })
})

Then('Verify a new toggle Offers Closet Appointments is displaying',()=> {
    cy.waitUntil(() => optInOptionsPage.mainOptionsList().each((options,index)=> {
        const mainOptionsName = options.text();
        if(mainOptionsName.includes('Offers Closet Appointments')){
            optInOptionsPage.mainOptionsList().eq(index).should('be.visible')
        }
    }))
})

When('User enable or disable Offers Closet Appointments toggle button',()=> {
    cy.waitUntil(() => optInOptionsPage.mainOptionsList().each((options,index)=> {
        const mainOptionsName = options.text();
        if(mainOptionsName.includes('Offers Closet Appointments')){
            optInOptionsPage.mainOptionsList().eq(index).click()
        }
    }))
})

Then('Verify a successful toaster message should display',()=> {
    cy.waitUntil(() => optInOptionsPage.toasterMessage().should('have.text', data.toastermessage))
})

And('User navigates to Opt in Options tab for MOJ or GUY locations',()=> {
    cy.waitUntil(() => sideBar.getMenuButton().click())
    cy.waitUntil(() => sideBar.getAdministrationMenu().click())
    cy.waitUntil(() => sideBar.getFranchiseProfileMenu().click({ force: true }))

    // Select Franchise Profile by filtering License
    const locations = ["GUY20110","MOJNY018"] 
    function getRandomLocation() {
        const randomIndex = Math.floor(Math.random() * locations.length);
        return locations[randomIndex];
    }
    const randomLocation = getRandomLocation();
    cy.wait(3000)
    franchiseProfilePage.licenceNumberFilter().click().wait(2000)
    franchiseProfilePage.applyFilter().type(randomLocation)
    franchiseProfilePage.apply().click();
    cy.wait(3000)
    franchiseProfilePage.editProfile().click({ force: true })
    Cypress.on('uncaught:exception', (err, runnable) => { //used to handle exception arising after the click
        return false
    })

    // Select Franchise Web Location
    verifyTabs.selectFranchiseWeblocation().click({ force: true })
    cy.wait(3000)
    cy.waitUntil(() => verifyTabs.selectOption().click({ force: true })
        .then(option => {
            option[0].click({ force: true });
        })
    )

    cy.wait(20000)
    verifyTabs.selectOptinOptions().should('be.visible').click({ force: true })
})

Then('Verify a new toggle Include in ETL is displaying',()=> {
    cy.waitUntil(() => optInOptionsPage.mainOptionsList().each((options,index)=> {
        const mainOptionsName = options.text();
        if(mainOptionsName.includes('Include in ETL')){
            optInOptionsPage.mainOptionsList().eq(index).should('be.visible')
        }
    }))
})

Given('User login to CES with Admin or DigitalAdmin user role access',()=> {
    const userList = ['ck-automationtest-user@nbly.com', 'digital-admin@nbly.com'];
    const randomIndex = Math.floor(Math.random() * userList.length);
    const specificUserName = userList[randomIndex];

    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(specificUserName, Cypress.env('PASSWORD'))
    })
})

And('Verify user have access to enable or disable it',()=> {
    cy.scrollTo('bottom')
    cy.wait(3000)
    cy.waitUntil(() => optInOptionsPage.mainOptionsList().each((options,index)=> {
        const mainOptionsName = options.text();
        if(mainOptionsName.includes('Include in ETL')){
            optInOptionsPage.mainOptionsList().eq(index).click()
            cy.wait(2000)
            optInOptionsPage.mainOptionsList().eq(index).click()
        }
    }))
})

Then('Verify Google Reserve Integration toggle should display',()=> {
    cy.waitUntil(() => optInOptionsPage.mainOptionsList().each((options,index)=> {
        const mainOptionsName = options.text();
        if(mainOptionsName.includes('Google Reserve Integration')){
            optInOptionsPage.mainOptionsList().eq(index).should('be.visible')
        }
    }))
})

And('User navigates to Opt in Options tab for MLY locations',()=> {
    cy.waitUntil(() => sideBar.getMenuButton().click())
    cy.waitUntil(() => sideBar.getAdministrationMenu().click())
    cy.waitUntil(() => sideBar.getFranchiseProfileMenu().click({ force: true }))

    // Select Franchise Profile by filtering License
    const locations = ["MLY11995"] 
    function getRandomLocation() {
        const randomIndex = Math.floor(Math.random() * locations.length);
        return locations[randomIndex];
    }
    const randomLocation = getRandomLocation();
    cy.wait(3000)
    franchiseProfilePage.licenceNumberFilter().click().wait(2000)
    franchiseProfilePage.applyFilter().type(randomLocation)
    franchiseProfilePage.apply().click();
    cy.wait(3000)
    franchiseProfilePage.editProfile().click({ force: true })
    Cypress.on('uncaught:exception', (err, runnable) => { //used to handle exception arising after the click
        return false
    })

    // Select Franchise Web Location
    verifyTabs.selectFranchiseWeblocation().click({ force: true })
    cy.wait(3000)
    cy.waitUntil(() => verifyTabs.selectOption().click({ force: true })
        .then(option => {
            option[0].click({ force: true });
        })
    )

    cy.wait(20000)
    verifyTabs.selectOptinOptions().should('be.visible').click({ force: true })
})

Then('Verify user can see only MLY specific options',()=> {
    cy.scrollTo('bottom')
    cy.wait(3000)

    cy.waitUntil(() => optInOptionsPage.mainOptionsList().each((options,index)=> {
        const mainOptionsName = options.text();
        expect(mainOptionsName).to.include(data1.mainOptionsForMLY[index]);
    }))

    cy.waitUntil(() => optInOptionsPage.subOptionsList().each((options,index)=> {
        const subOptionsName = options.text();
        expect(subOptionsName).to.include(data1.subOptionsForMLY[index]);
    }))
})

Then('Verify user can edit MLY specific options',()=> {
    cy.waitUntil(() => 
        optInOptionsPage.mainOptionsList().each((options, index) => {
            const mainOptionsName = options.text();
            if (mainOptionsName.includes(data1.mainOptionsForMLY[index])) {
                cy.wrap(options).click();
                cy.wait(2000);
                cy.wrap(options).click();
            }
        })
    );

    cy.waitUntil(() => 
        optInOptionsPage.subOptionsList().each((options, index) => {
            const subOptionsName = options.text();
            if (subOptionsName.includes(data1.subOptionsForMLY[index])) {
                cy.wrap(options).click();
                cy.wait(2000);
                cy.wrap(options).click();
            }
        })
    );
})

Given('User login to CES with ConceptLeader or FranchiseConsultant or Franchisee role access', () => {
    const userList = ['conceptmanager.testuser@nbly.com', 'franchiseconsultant.testuser@nbly.com', 'franchiseroleuser@nbly.com'];
    const randomIndex = Math.floor(Math.random() * userList.length);
    const specificUserName = userList[randomIndex];

    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(specificUserName, Cypress.env('PASSWORD'))
    })
})

Then('Verify Opt In For Out Of Area Notification toggle should display in disable state',()=> {
    cy.waitUntil(() => optInOptionsPage.mainOptionsList().each((options,index)=> {
        const mainOptionsName = options.text();
        if(mainOptionsName.includes('Opt In For Out Of Area Notification')){
            optInOptionsPage.mainOptionsList().eq(index).should('be.visible')
            .parent() // Navigate to the immediate parent element
            .should('have.class', 'toggle disabled');
        }
    }))
})

And('User navigates to Opt in Options tab for WDG locations',()=> {
    cy.waitUntil(() => sideBar.getMenuButton().click())
    cy.waitUntil(() => sideBar.getAdministrationMenu().click())
    cy.waitUntil(() => sideBar.getFranchiseProfileMenu().click({ force: true }))

    // Select Franchise Profile by filtering License
    const locations = ["WDG99999"] 
    function getRandomLocation() {
        const randomIndex = Math.floor(Math.random() * locations.length);
        return locations[randomIndex];
    }
    const randomLocation = getRandomLocation();
    cy.wait(3000)
    franchiseProfilePage.licenceNumberFilter().click().wait(2000)
    franchiseProfilePage.applyFilter().type(randomLocation)
    franchiseProfilePage.apply().click();
    cy.wait(3000)
    franchiseProfilePage.editProfile().click({ force: true })
    Cypress.on('uncaught:exception', (err, runnable) => { //used to handle exception arising after the click
        return false
    })

    // Select Franchise Web Location
    verifyTabs.selectFranchiseWeblocation().click({ force: true })
    cy.wait(3000)
    cy.waitUntil(() => verifyTabs.selectOption().click({ force: true })
        .then(option => {
            option[0].click({ force: true });
        })
    )

    cy.wait(20000)
    verifyTabs.selectOptinOptions().should('be.visible').click({ force: true })
})

Then('Verify OptInForPriceQuoteEstimate toggle should display',()=> {
    cy.waitUntil(() => optInOptionsPage.mainOptionsList().each((options,index)=> {
        const mainOptionsName = options.text();
        if(mainOptionsName.includes('Opt In For Price Quote Estimate')){
            optInOptionsPage.mainOptionsList().eq(index).should('be.visible')
        }
    }))
})

And('User navigates to Opt in Options tab for any random location',()=> {
    cy.waitUntil(() => sideBar.getMenuButton().click())
    cy.waitUntil(() => sideBar.getAdministrationMenu().click())
    cy.waitUntil(() => sideBar.getFranchiseProfileMenu().click({ force: true }))

    // Select Franchise Profile by filtering License
    const locations = ["SHG00571","WDG99999","MLY11995","GUY20110","MOJNY018"] 
    function getRandomLocation() {
        const randomIndex = Math.floor(Math.random() * locations.length);
        return locations[randomIndex];
    }
    const randomLocation = getRandomLocation();
    cy.wait(3000)
    franchiseProfilePage.licenceNumberFilter().click().wait(2000)
    franchiseProfilePage.applyFilter().type(randomLocation)
    franchiseProfilePage.apply().click();
    cy.wait(3000)
    franchiseProfilePage.editProfile().click({ force: true })
    Cypress.on('uncaught:exception', (err, runnable) => { //used to handle exception arising after the click
        return false
    })

    // Select Franchise Web Location
    verifyTabs.selectFranchiseWeblocation().click({ force: true })
    cy.wait(3000)
    cy.waitUntil(() => verifyTabs.selectOption().click({ force: true })
        .then(option => {
            option[0].click({ force: true });
        })
    )

    cy.wait(20000)
    verifyTabs.selectOptinOptions().should('be.visible').click({ force: true })
})

Then('Verify OptInForLeadFlowAutomation toggle should display',()=> {
    cy.waitUntil(() => optInOptionsPage.mainOptionsList().each((options,index)=> {
        const mainOptionsName = options.text();
        if(mainOptionsName.includes('opt In For Lead Flow Automation')){
            optInOptionsPage.mainOptionsList().eq(index).should('be.visible')
        }
    }))
})
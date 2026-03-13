import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';
import '../../../support/commands'

import SideBar from '../../../support/page-objects/sideBar';
import FranchiseProfilePage from '../../../support/page-objects/franchiseProfilePage';
import VerifyTabs from '../../../support/page-objects/verifyTabs';
import OptInOptionPage from '../../../support/page-objects/optInOptionsPage';

const sideBar = new SideBar();
const franchiseProfilePage = new FranchiseProfilePage();
const verifyTabs = new VerifyTabs();
const optInOptionPage = new OptInOptionPage();

let data = {}
var randomBroadlyId

before(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })

    cy.waitUntil(() => sideBar.getAdministrationMenu().click())
    cy.waitUntil(() => sideBar.getFranchiseProfileMenu().click({ force: true }))

    // Select Franchise Profile by filtering License
    const locations = ["MRR99999"]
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
    cy.waitUntil(() => verifyTabs.selectOption().click({ force: true })
        .then(option => {
            option[0].click({ force: true });
        })
    )
})

beforeEach(() => {
    cy.fixture('optInOptionsData').then(function (jsonData) {
        data = jsonData
    })
});

Given('User can see Website Message tab on Web Location Franchise Profile page', () => {
    cy.waitUntil(() => verifyTabs.selectOptinOptions().should('be.visible'))
})

When('User clicks on Opt in Options tab', () => {
    cy.waitUntil(() => verifyTabs.selectOptinOptions().click({ force: true }))
    cy.wait(2000)
})

Then('Verify user can see list of available options',()=> {
    cy.waitUntil(() => optInOptionPage.mainOptionsList().each((options,index)=> {
        const mainOptionsName = options.text();
        expect(mainOptionsName).to.include(data.mainOptions[index]);
    }))

    cy.waitUntil(() => optInOptionPage.subOptionsList().each((options,index)=> {
        const subOptionsName = options.text();
        expect(subOptionsName).to.include(data.subOptions[index]);
    }))
})

When('User clicks on Same Day Scheduling toggle to turn on',()=> {
    cy.waitUntil(() => optInOptionPage.mainOptionsList().each((options,index)=> {
        const mainOptionsName = options.text();
        if(mainOptionsName.includes('Has Same Day Scheduling')){
            optInOptionPage.mainOptionsList().eq(index).click()
        }
    }))
})

Then('Verify a successful toaster message should display',()=> {
    cy.waitUntil(() => optInOptionPage.toasterMessage().should('have.text', data.toastermessage))
})

When('User clicks on Same Day Scheduling toggle to turn off',()=> {
    cy.waitUntil(() => optInOptionPage.mainOptionsList().each((options,index)=> {
        const mainOptionsName = options.text();
        if(mainOptionsName.includes('Has Same Day Scheduling')){
            optInOptionPage.mainOptionsList().eq(index).click()
        }
    }))
})

Given('User clicks on Opt In For Text A Neighbor toggle button',()=> {
    cy.waitUntil(() => optInOptionPage.subOptionsList().each((options,index)=> {
        const subOptionsName = options.text();
        if(subOptionsName.includes('Opt In For Text A Neighbor')){
            optInOptionPage.subOptionsList().eq(index).click()
        }
    }))
})

And('User set the value of Schedule dropdown to Morning or Afternoon',()=> {
    cy.wait(3000)
    cy.waitUntil(() => optInOptionPage.scheduleDropDownList().select('Morning/Afternoon'))
})

And('User set the value of Service Pro Assigned dropdown to 2 Hour Window from Schedule Time',()=> {
    cy.waitUntil(() => optInOptionPage.serviceProAssignedDropDownList().select('2 Hour Window from Schedule Time'))
})

And('User set the value of Scheduled Reminder dropdown to Not Shown',()=> {
    cy.waitUntil(() => optInOptionPage.scheduleReminderDropDownList().select('Not Shown'))
})

And('User set the value of Schedule dropdown to 2 Hour Window from Schedule Time',()=> {
    cy.waitUntil(() => optInOptionPage.scheduleDropDownList().select('2 Hour Window from Schedule Time'))
})

And('User set the value of Service Pro Assigned dropdown to Not Shown',()=> {
    cy.waitUntil(() => optInOptionPage.serviceProAssignedDropDownList().select('Not Shown'))
})

And('User set the value of Scheduled Reminder dropdown to Morning or Afternoon',()=> {
    cy.waitUntil(() => optInOptionPage.scheduleReminderDropDownList().select('Morning/Afternoon'))
})

When('User clicks on BroadlyOnOff toggle button to turn it on',()=> {
    cy.waitUntil(() => optInOptionPage.subOptionsList().each((options,index)=> {
        const subOptionsName = options.text();
        if(subOptionsName.includes('Broadly OnOff')){
            optInOptionPage.subOptionsList().eq(index).click()
        }
    }))
})

When('User clicks on BroadlyOnOff toggle button to turn it off',()=> {
    cy.waitUntil(() => optInOptionPage.subOptionsList().each((options,index)=> {
        const subOptionsName = options.text();
        if(subOptionsName.includes('Broadly OnOff')){
            optInOptionPage.subOptionsList().eq(index).click()
        }
    }))
})

And('User added Broadly Id',()=> {
    randomBroadlyId = Math.floor(Math.random()* 10000 + 1) 
    cy.waitUntil(() => optInOptionPage.broadlyIdInputTextField().clear().type(randomBroadlyId))
})
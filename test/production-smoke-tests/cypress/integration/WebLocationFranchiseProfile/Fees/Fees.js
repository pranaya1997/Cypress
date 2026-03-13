import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';
import '../../../support/commands'

import SideBar from '../../../support/page-objects/sideBar';
import FranchiseProfilePage from '../../../support/page-objects/franchiseProfilePage';
import VerifyTabs from '../../../support/page-objects/verifyTabs';
import FeesPage from '../../../support/page-objects/feesPage';

const sideBar = new SideBar();
const franchiseProfilePage = new FranchiseProfilePage();
const verifyTabs = new VerifyTabs();
const feesPage = new FeesPage();

let data = {}
var firstFee;
var secondFee;
var firstUpdatedFee;
var secondUpdatedFee;
var firstPostacodeFee;
var firstUpdatedPostalCodeFee;
var secondPostaCodeFee;
var secondUpdatedPostalCodeFee;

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
    cy.wait(3000)
    cy.waitUntil(() => verifyTabs.selectOption().click({ force: true })
        .then(option => {
            option[0].click({ force: true });
        })
    )
})

beforeEach(() => {
    cy.fixture('feesData').then(function (jsonData) {
        data = jsonData
    })
});

Given('User can see Fees tab on Web Location Franchise Profile page and clicks on Fees tab',()=> {
    cy.waitUntil(() => verifyTabs.selectFees().should('be.visible').click({ force: true }))
})

When('User enters Fee name, Fees and Fee-After Hours for creating first Fee type',()=> {
    firstFee = Math.floor(Math.random()*100) + 1;
    cy.waitUntil(() => feesPage.feeName().dblclick().type(data.FeeName[0]))
    cy.waitUntil(() => feesPage.fee().dblclick().type(firstFee))
    cy.waitUntil(() => feesPage.feeAfterHours().dblclick().type(firstFee))
})

And('User makes sure toggle switches are enabled at the time of Fee Type creation',()=> {
    cy.waitUntil(() => feesPage.toggleCheckbox().each(($el)=> {
        cy.wrap($el).click().should('have.attr', 'checked');
    }))
})

And('User clicks on Fees Type Create Button',()=> {
    cy.waitUntil(() => feesPage.scrollbar().scrollTo('right', { ensureScrollable: false }));
    cy.waitUntil(() => feesPage.createBtn().click())
    cy.wait(2000)
})

Then('Verify a successful toaster message should display',()=> {
    cy.on('window:alert', (str) => {
        expect(str).to.equal('Operation Successful')  
    })  
})

When('User update Fee Name, Normal hours amount, After hours amount for first Fee type',()=> {
    firstUpdatedFee = Math.floor(Math.random()*100) + 1;
    cy.waitUntil(() => feesPage.scrollbar().scrollTo('left', { ensureScrollable: false }));
    cy.wait(2000)
    cy.waitUntil(() => feesPage.updateFeeName().contains(data.FeeName[0]).dblclick().type('{backspace}').type(data.UpdatedFeeName[0]))
    cy.waitUntil(() => feesPage.updateFee().contains(firstFee).dblclick().type('{backspace}').type(firstUpdatedFee))
    cy.waitUntil(() => feesPage.updateFeeAfterHours().contains(firstFee).dblclick().type('{backspace}').type(firstUpdatedFee))
})

And('User clicks on Fee Types Save Button',()=> {
    cy.waitUntil(() => feesPage.scrollbar().scrollTo('right', { ensureScrollable: false }))
    cy.waitUntil(() => feesPage.saveBtn().click())
    cy.wait(2000)
})

When('User select Fee type, Postal Code, Fees and Fee-After Hours for creating first Postal Code Fees',()=> {
    firstPostacodeFee = Math.floor(Math.random()*100) + 1;
    cy.waitUntil(() => feesPage.selectFeeType().select(data.UpdatedFeeName[0]))
    cy.waitUntil(() => feesPage.selectPostalCode().select(1))
    cy.waitUntil(() => feesPage.selectFee().dblclick().type(firstPostacodeFee))
    cy.waitUntil(() => feesPage.selectFeeAfterHours().dblclick().type(firstPostacodeFee))
})

And('User makes sure toggle switches are enabled at the time of Postal Code Fees creation',()=> {
    cy.waitUntil(() => feesPage.postalCodeToggleCheckbox().each(($el)=> {
        cy.wrap($el).click().should('have.attr', 'checked');
    }))
})

And('User clicks on Postal Code Fees Create Button',()=> {
    cy.waitUntil(() => feesPage.postalCodeFeesScrollbar().scrollTo('right', { ensureScrollable: false }))
    cy.waitUntil(() => feesPage.selectCreateBtn().click())
    cy.wait(2000)
})

When('User update Normal hours amount, After hours amount for Postal Code Fee-1',()=> {
    firstUpdatedPostalCodeFee = Math.floor(Math.random()*100) + 1;
    cy.waitUntil(() => feesPage.postalCodeFeesScrollbar().scrollTo('left', { ensureScrollable: false }));
    cy.wait(2000)
    cy.waitUntil(() => feesPage.updatePostalCodeFee().contains(firstPostacodeFee).dblclick().type('{backspace}').type(firstUpdatedPostalCodeFee))
    cy.waitUntil(() => feesPage.updatePostalCodeFeeAfterHours().contains(firstPostacodeFee).dblclick().type('{backspace}').type(firstUpdatedPostalCodeFee))
    cy.waitUntil(() => feesPage.postalCodeFeesScrollbar().scrollTo('right', { ensureScrollable: false }))
    cy.viewport(1800,600)
})

And('User clicks on Postal Code Save Button',()=> {
    cy.waitUntil(() => feesPage.postalCodeFeesScrollbar().scrollTo('right', { ensureScrollable: false }))
    cy.waitUntil(() => feesPage.postalCodeFeeSaveBtn().click())
    cy.wait(2000)
})

When('User clicks on Delete Fee type button',()=> {
    cy.waitUntil(() => feesPage.deleteFeeType().click())
    cy.wait(3000)
})

Then('Verify Fee Type-1 is successfully deleted',()=> {
    cy.get('body').should('not.include.text', data.UpdatedFeeName[0]);
})

When('User clicks on delete button of Postal Code Fee',()=> {
    cy.waitUntil(() => feesPage.postalCodeFeesScrollbar().scrollTo('right', { ensureScrollable: false }))
    cy.waitUntil(() => feesPage.postalCodeFeeDeleteBtn().click())
    cy.wait(3000)
    cy.viewport(1280,760)
})

Then('Verify Postal Code Fee-1 is successfully deleted',()=> {
    cy.get('body').should('not.include.text', data.UpdatedFeeName[0]);
})

When('User enters Fee name, Fees and Fee-After Hours for creating second Fee type',()=> {
    cy.waitUntil(() => feesPage.scrollbar().scrollTo('left', { ensureScrollable: false }));
    secondFee = Math.floor(Math.random()*100) + 1;
    cy.waitUntil(() => feesPage.feeName().dblclick().type(data.FeeName[1]))
    cy.waitUntil(() => feesPage.fee().dblclick().type(secondFee))
    cy.waitUntil(() => feesPage.feeAfterHours().dblclick().type(secondFee))
})

And('User makes sure toggle switches are disabled at the time of Fee Type creation',()=> {
    cy.waitUntil(() => feesPage.toggleCheckbox().each(($el)=> {
        cy.wrap($el).should('not.have.attr', 'checked')
    }))
})

When('User update Fee Name, Normal hours amount, After hours amount for second Fee type',()=> {
    secondUpdatedFee = Math.floor(Math.random()*100) + 1;
    cy.waitUntil(() => feesPage.scrollbar().scrollTo('left', { ensureScrollable: false }));
    cy.wait(2000)
    cy.waitUntil(() => feesPage.updateFeeName().contains(data.FeeName[1]).dblclick().type('{backspace}').type(data.UpdatedFeeName[1]))
    cy.waitUntil(() => feesPage.updateFee().contains(secondFee).dblclick().type('{backspace}').type(secondUpdatedFee))
    cy.waitUntil(() => feesPage.updateFeeAfterHours().contains(secondFee).dblclick().type('{backspace}').type(secondUpdatedFee))
})

When('User select Fee type, Postal Code, Fees and Fee-After Hours for creating second Postal Code Fees',()=>{
    cy.waitUntil(() => feesPage.postalCodeFeesScrollbar().scrollTo('left', { ensureScrollable: false }))
    secondPostaCodeFee = Math.floor(Math.random()*100) + 1;
    cy.waitUntil(() => feesPage.selectFeeType().select(data.UpdatedFeeName[1]))
    cy.waitUntil(() => feesPage.selectPostalCode().select(1))
    cy.waitUntil(() => feesPage.selectFee().dblclick().type(secondPostaCodeFee))
    cy.waitUntil(() => feesPage.selectFeeAfterHours().dblclick().type(secondPostaCodeFee))
})

And('User makes sure toggle switches are disabled at the time of Postal Code Fees creation',()=> {
    cy.waitUntil(() => feesPage.postalCodeToggleCheckbox().each(($el)=> {
        cy.wrap($el).should('not.have.attr', 'checked');
    }))
})

When('User update Normal hours amount, After hours amount for Postal Code Fee-2',()=> {
    secondUpdatedPostalCodeFee = Math.floor(Math.random()*100) + 1;
    cy.waitUntil(() => feesPage.postalCodeFeesScrollbar().scrollTo('left', { ensureScrollable: false }));
    cy.wait(2000)
    cy.waitUntil(() => feesPage.updatePostalCodeFee().contains(secondPostaCodeFee).dblclick().type('{backspace}').type(secondUpdatedPostalCodeFee))
    cy.waitUntil(() => feesPage.updatePostalCodeFeeAfterHours().contains(secondPostaCodeFee).dblclick().type('{backspace}').type(secondUpdatedPostalCodeFee))
    cy.waitUntil(() => feesPage.postalCodeFeesScrollbar().scrollTo('right', { ensureScrollable: false }))
    cy.viewport(1800,600)
})

Then('Verify Fee Type-2 is successfully deleted',()=> {
    cy.get('body').should('not.include.text', data.UpdatedFeeName[1]);
})

Then('Verify Postal Code Fee-2 is successfully deleted',()=> {
    cy.get('body').should('not.include.text', data.UpdatedFeeName[1]);
})
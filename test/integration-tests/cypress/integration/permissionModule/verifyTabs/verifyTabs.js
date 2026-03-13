// / <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';
import SideBar from '../../../support/page-objects/sideBar';
import FranchiseProfilePage from '../../../support/page-objects/franchiseProfilePage';
import VerifyTabs from '../../../support/page-objects/verifyTabs';
import VerifySubTabs from '../../../support/page-objects/verifySubTabs';

const sideBar = new SideBar();
const franchiseProfilePage = new FranchiseProfilePage();
const verifyTabs = new VerifyTabs();
const verifySubTabs = new VerifySubTabs();

let data = {};

beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })
    cy.fixture('verifyTabsData').then(function (jsondata) {
        data = jsondata
    })
})

Given('Visible Menu Items', () => {
    cy.waitUntil(() => sideBar.getMenuButton().click())
    cy.waitUntil(() => sideBar.getAdministrationMenu().click())
});

When('I click on Franchise Profiles Option', () => {
    cy.waitUntil(() => sideBar.getFranchiseProfileMenu().click({ force: true }))
});

And('Filter is applied', () => {
    cy.wait(3000)
    franchiseProfilePage.licenceNumberFilter().click().wait(2000)
    franchiseProfilePage.applyFilter().type(data.EmployeeBioAccountCodes[0])
    franchiseProfilePage.apply().click();
    cy.wait(3000)
    franchiseProfilePage.editProfile().click({ force: true })
});

And('Select any one of the franchise weblocation', () => {
    verifyTabs.selectFranchiseWeblocation().click({ force: true })
    cy.waitUntil(() => verifyTabs.selectOption().click({ force: true })
    .then(option => {
            option[0].click({ force: true });        
        }) 
    )
});

//scenario 1
Then('Verify if the Website Business Info tab is visible', () => {
    cy.waitUntil(() => verifyTabs.selectWebsiteBusinessInfo().should('be.visible'))
});

And('Verify if the Call Center tab is visible', () => {
    cy.waitUntil(() => verifyTabs.selectCallCenter().should('be.visible'))
});

And('Verify if the Fees tab is visible', () => {
    cy.waitUntil(() => verifyTabs.selectFees().should('be.visible'))
});

And('Verify if the Services Offered tab is visible', () => {
    cy.waitUntil(() => verifyTabs.selectServicesOffered().should('be.visible'))
});

And('Verify if the Opt in Options tab is visible', () => {
    cy.waitUntil(() => verifyTabs.selectOptinOptions().should('be.visible'))
});

And('Verify if the Hours of Operation tab is visible', () => {
    cy.waitUntil(() => verifyTabs.selectHoursofOperation().should('be.visible'))
});

And('Verify if the Contacts tab is visible', () => {
    cy.waitUntil(() => verifyTabs.selectContacts().should('be.visible'))
});

And('Verify if the ZeeMail tab is visible', () => {
    cy.waitUntil(() => verifyTabs.selectZeeMail().should('be.visible'))
});

And('Verify if the Subscriptions tab is visible', () => {
    cy.waitUntil(() => verifyTabs.selectSubscriptions().should('be.visible'))
});

And('Verify if the Employee Bios tab is visible', () => {
    cy.waitUntil(() => verifyTabs.selectEmployeeBios().should('be.visible'))
});

And('Verify if the Photo Gallery tab is visible', () => {
    cy.waitUntil(() => verifyTabs.selectPhotoGallery().should('be.visible'))
});

And('Verify if the Meet the Team tab is visible', () => {
    cy.waitUntil(() => verifyTabs.selectMeettheTeam().should('be.visible'))
});


//scenario 2
Then('Verify the subtabs of WebsiteBusinessInfo tab', () => {
    cy.waitUntil(() => verifyTabs.selectWebsiteBusinessInfo().click());
    cy.waitUntil(() => verifySubTabs.selectWebLocationInfo().should('be.visible'))   
    cy.waitUntil(() => verifySubTabs.selectLicenses().should('be.visible'))
    cy.waitUntil(() => verifySubTabs.selectCustomProperties().should('be.visible'))
    cy.waitUntil(() => verifySubTabs.selectCities().should('be.visible'))
    cy.waitUntil(() => verifySubTabs.selectManufacturer().should('be.visible'))
    cy.waitUntil(() => verifySubTabs.selectCallTracking().should('be.visible'))
    cy.waitUntil(() => verifySubTabs.selectSocialMedia().should('be.visible'))
    cy.waitUntil(() => verifySubTabs.selectRegions().should('be.visible'))     
})

And('Verify the subtabs of CallCenter tab', () => {
    cy.waitUntil(() => verifyTabs.selectCallCenter().click());
    cy.waitUntil(() => verifySubTabs.selectTimeZone().should('be.visible') ) 
    cy.waitUntil(() => verifySubTabs.selectTimeZoneDropdown().should('be.visible') ) 
    cy.waitUntil(() => verifySubTabs.selectOverrideBusinessPhone().should('be.visible') )
    cy.waitUntil(() => verifySubTabs.selectOverrideBusinessPhoneInput().should('be.visible') )
    cy.waitUntil(() => verifySubTabs.selectLeadRoutingEmail().should('be.visible') )
    cy.waitUntil(() => verifySubTabs.selectLeadRoutingEmailInput().should('be.visible') )
    cy.waitUntil(() => verifySubTabs.selectPromotions().should('be.visible') )
    cy.waitUntil(() => verifySubTabs.selectAdditionalInformation().should('be.visible') )
})

And('Verify the subtabs of Fees tab', () => {
    cy.waitUntil(() => verifyTabs.selectFees().click());
    cy.waitUntil(() => verifySubTabs.selectFeeTypes().should('be.visible'))
    cy.waitUntil(() => verifySubTabs.selectFeeTypesTable().should('be.visible'))
    cy.waitUntil(() => verifySubTabs.selectPostalCodeTable().should('be.visible'))
})

And('Verify the subtabs of ServicesOffered tab', () => {
    cy.waitUntil(() => verifyTabs.selectServicesOffered().click());
    cy.waitUntil(() => verifySubTabs.selectServiceTable().should('be.visible'))
})

And('Verify the subtabs of WebsiteMessage tab', () => {
    cy.waitUntil(() => verifyTabs.selectWebsiteMessage().click());
    cy.waitUntil(() => verifySubTabs.selectAddWebsiteMsgBtn().should('be.visible'))   
    cy.waitUntil(() => verifySubTabs.selectSaveWebsiteMsgBtn().should('be.visible'))   
})

And('Verify the subtabs of OptinOptions tab', () => {
    cy.waitUntil(() => verifyTabs.selectOptinOptions().click());
    cy.waitUntil(() => verifySubTabs.gridContainer().should('be.visible'))   
})

And('Verify the subtabs of HoursofOperation tab', () => {
    cy.waitUntil(() => verifyTabs.selectHoursofOperation().click());
    cy.waitUntil(() => verifySubTabs.selectHoursofTable().should('be.visible'))   
})

And('Verify the subtabs of LeadState tab', () => {
    cy.waitUntil(() => verifyTabs.selectLeadState().click());
    cy.waitUntil(() => verifySubTabs.selectRadioBtn1().should('be.visible'))  
    cy.waitUntil(() => verifySubTabs.selectRadioBtn2().should('be.visible'))  
    cy.waitUntil(() => verifySubTabs.selectRadioBtn3().should('be.visible'))  
    cy.waitUntil(() => verifySubTabs.selectStartDate().should('be.visible'))  
    cy.waitUntil(() => verifySubTabs.selectEndDate().should('be.visible'))  
    cy.waitUntil(() => verifySubTabs.selectBlackOutDates().should('be.visible'))     
})

And('Verify the subtabs of Contacts tab', () => {
    cy.waitUntil(() => verifyTabs.selectContacts().click());
    cy.waitUntil(() => verifySubTabs.selectContactAssignement().should('be.visible'))
    cy.waitUntil(() => verifySubTabs.selectServiceCallDropdown().should('be.visible'))
    cy.waitUntil(() => verifySubTabs.selectNotificationContactDropdown().should('be.visible'))   
})

And('Verify the subtabs of VendorRouting tab', () => {
    cy.waitUntil(() => verifyTabs.selectVendorRouting().click());
    cy.waitUntil(() => verifySubTabs.selectVendorsSubTab().should('be.visible'))   
})

And('Verify the subtabs of ZeeMail tab', () => {
    cy.waitUntil(() => verifyTabs.selectZeeMail().click());
    cy.waitUntil(() => verifySubTabs.selectZeeMailTable().should('be.visible'))
})

And('Verify the subtabs of Subscriptions tab', () => {
    cy.waitUntil(() => verifyTabs.selectSubscriptions().click());
    cy.waitUntil(() => verifySubTabs.selectSubscriptionTable().should('be.visible'))
})

And('Verify the subtabs of EmployeeBios tab', () => {
    cy.waitUntil(() => verifyTabs.selectEmployeeBios().click());
    cy.waitUntil(() => verifySubTabs.selectCreateNewBioBtn().should('be.visible'))   
})

And('Verify the subtabs of PhotoGallery tab', () => {
    cy.waitUntil(() => verifyTabs.selectPhotoGallery().click());
    cy.waitUntil(() => verifySubTabs.selectPhotoBtn().should('be.visible'))
    cy.waitUntil(() => verifySubTabs.selectDisplayMsg().should('be.visible'))
})

And('Verify the subtabs of MeettheTeam tab', () => {
    cy.waitUntil(() => verifyTabs.selectMeettheTeam().click());
    cy.waitUntil(() => verifySubTabs.selectCreateNewRecordBtn().should('be.visible'))   
})











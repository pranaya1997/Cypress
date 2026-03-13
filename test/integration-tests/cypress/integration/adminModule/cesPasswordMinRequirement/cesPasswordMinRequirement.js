/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import HomePage from '../../../support/page-objects/homePage';
//import SideBar from '../../../support/page-objects/sideBar';
import CesPasswordMinRequirement from '../../../support/page-objects/cesPasswordMinRequirementPage';

//import FranchiseProfilePage from '../../../support/page-objects/franchiseProfilePage';
//import BlackOutDatesPage from '../../../support/page-objects/blackOutDatesPage';

const homePage = new HomePage();
//const sideBar = new SideBar();
const cesPasswordMinRequirement = new CesPasswordMinRequirement();
// const franchiseProfilePage = new FranchiseProfilePage();
// const blackOutDatesPage = new BlackOutDatesPage();

let data = {};

beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })
    cy.fixture('cesPasswordMinRequirementData').then(function (jsonData) {
        data = jsonData
    })
});


//** Verify that the system allows you to update the password with 12 characterstic include upper cases,lower cases,numberic,special character */


Given('Click user profile at the top right', () => {
    //cy.waitUntil(() => cesPasswordMinRequirement.getMenuButton().click())
    //cy.waitUntil(() => cesPasswordMinRequirement.getAdministrationMenu().click())
    // cy.wait(2000)

    cy.waitUntil(() => cesPasswordMinRequirement.Clickuserprofile().click())
 
    
});

When ('Select Account tab',() => {
    //cy.waitUntil(() => cesPasswordMinRequirement.SelectAccount().click())
    // cy.wait(2000)
    cy.waitUntil(() => cesPasswordMinRequirement.SelectAccount().click({force: true}))

});
Then ('Click Change Password menu',() => {

    cy.waitUntil(() => cesPasswordMinRequirement.ClickChangepassword().click())
    cy.wait(2000)
});

/**
 * description: changePassword is commanded when need to kindly Uncommand that
 */

And ('Update 12 characterstic in new password field',() => {
    cy.waitUntil(()=>cesPasswordMinRequirement.OldPassword().type(data.OldPassword))
    cy.waitUntil(()=>cesPasswordMinRequirement.NewPassword().type(data.NewPassword))
    cy.waitUntil(()=>cesPasswordMinRequirement.ConfirmNewPassword().type(data.ConfirmNewPassword))
   // cy.waitUntil(()=>cesPasswordMinRequirement.Changepassword().click())
    cy.wait(2000)
});



//****Verfiy that the system allows you to update the password more than 12 characterstic include upper cases,lower cases,numberic,special character **
//***************************************************************************************

Given('Click user profile at the top right', () => {
    //cy.waitUntil(() => cesPasswordMinRequirement.getMenuButton().click())
    //cy.waitUntil(() => cesPasswordMinRequirement.getAdministrationMenu().click())
    // cy.wait(2000)

    cy.waitUntil(() => cesPasswordMinRequirement.Clickuserprofile().click())
 
    
});

When ('Select Account tab',() => {
    //cy.waitUntil(() => cesPasswordMinRequirement.SelectAccount().click())
    // cy.wait(2000)
    cy.waitUntil(() => cesPasswordMinRequirement.SelectAccount().click())

});
Then ('Click Change Password menu',() => {

    cy.waitUntil(() => cesPasswordMinRequirement.ClickChangepassword().click())
    cy.wait(2000)
});

/**
 * description: changePassword is commanded when need to kindly Uncommand that
 */

And ('Update more than 12 characterstic in new password field',() => {
    cy.waitUntil(()=>cesPasswordMinRequirement.OldPassword().type(data.MaxOldPassword))
    cy.waitUntil(()=>cesPasswordMinRequirement.NewPassword().type(data.MaxNewPassword))
    cy.waitUntil(()=>cesPasswordMinRequirement.ConfirmNewPassword().type(data.MaxConfirmNewPassword))
   // cy.waitUntil(()=>cesPasswordMinRequirement.Changepassword().click())
    cy.wait(2000)
});


//*************************************************************************//////////////
//**Validate that when the user enters less than 12 characters in password in his/her password, the system should not allow to save the password. */

Given('Click user profile at the top right', () => {
    //cy.waitUntil(() => cesPasswordMinRequirement.getMenuButton().click())
    //cy.waitUntil(() => cesPasswordMinRequirement.getAdministrationMenu().click())
    // cy.wait(2000)

    cy.waitUntil(() => cesPasswordMinRequirement.Clickuserprofile().click({ force : true}))
 
    
});

When ('Select Account tab',() => {
    //cy.waitUntil(() => cesPasswordMinRequirement.SelectAccount().click())
    // cy.wait(2000)
    cy.waitUntil(() => cesPasswordMinRequirement.SelectAccount().click({force: true}))

});

Then ('Click Change Password menu',() => {

    cy.waitUntil(() => cesPasswordMinRequirement.ClickChangepassword().click())
    cy.wait(2000)
});


And ('Update 11 characterstic in new password field',() => {
    cy.waitUntil(()=>cesPasswordMinRequirement.OldPassword().type(data.LevendigitOldPassword))
    cy.waitUntil(()=>cesPasswordMinRequirement.NewPassword().type(data.LevendigitNewPassword))
    cy.waitUntil(()=>cesPasswordMinRequirement.ConfirmNewPassword().type(data.LevendigitConfirmNewPassword))
    cy.waitUntil(()=>cesPasswordMinRequirement.Changepassword().click())
    cy.waitUntil(()=>cesPasswordMinRequirement.GetPopUpMessage().contains('The New password must be at least 12 characters long.'))
    // cy.wait(4000)
    // cy.on('window:alert', (PasswwordAlertMsg) => {

    //     expect(PasswwordAlertMsg).to.equal('Could not change password.')
    
    //   })
    
    
});


/////*********************************************************************//////////////////
//** Confirm that the system should not allow to save the password, when there is no special case on it. */

Given('Click user profile at the top right', () => {
    //cy.waitUntil(() => cesPasswordMinRequirement.getMenuButton().click())
    //cy.waitUntil(() => cesPasswordMinRequirement.getAdministrationMenu().click())
    // cy.wait(2000)

    cy.waitUntil(() => cesPasswordMinRequirement.Clickuserprofile().click())
 
    
});

When ('Select Account tab',() => {
    //cy.waitUntil(() => cesPasswordMinRequirement.SelectAccount().click())
    // cy.wait(2000)
    cy.waitUntil(() => cesPasswordMinRequirement.SelectAccount().click({force: true}))

});
Then ('Click Change Password menu',() => {

    cy.waitUntil(() => cesPasswordMinRequirement.ClickChangepassword().click())
    cy.wait(2000)
});

And ('Update the password without special case',() => {
    cy.waitUntil(()=>cesPasswordMinRequirement.OldPassword().type(data.SkipSpecialCaseOldPassword))
    cy.waitUntil(()=>cesPasswordMinRequirement.NewPassword().type(data.SkipSpecialCaseNewPassword))
    cy.waitUntil(()=>cesPasswordMinRequirement.ConfirmNewPassword().type(data.SkipSpecialCaseConfirmNewPassword))
    cy.waitUntil(()=>cesPasswordMinRequirement.Changepassword().click())
    cy.wait(4000)
    cy.waitUntil(()=>cesPasswordMinRequirement.GetPopUpMessage().contains('Incorrect password'))
    cy.on('window:alert', (PasswwordAlertMsg) => {

        expect(PasswwordAlertMsg).to.equal('Could not change password.')
    
      })
   
});


//***************************************************************/////////////
//** Confirm that the system should not allow to save the password, when there is no upper case on it. */

Given('Click user profile at the top right', () => {
    //cy.waitUntil(() => cesPasswordMinRequirement.getMenuButton().click())
    //cy.waitUntil(() => cesPasswordMinRequirement.getAdministrationMenu().click())
    // cy.wait(2000)

    cy.waitUntil(() => cesPasswordMinRequirement.Clickuserprofile().click())
 
    
});

When ('Select Account tab',() => {
    //cy.waitUntil(() => cesPasswordMinRequirement.SelectAccount().click())
    // cy.wait(2000)
    cy.waitUntil(() => cesPasswordMinRequirement.SelectAccount().click({force: true}))

});

Then ('Click Change Password menu',() => {

    cy.waitUntil(() => cesPasswordMinRequirement.ClickChangepassword().click())
    cy.wait(2000)
});


And ('Update the password without upper case',() => {
    cy.waitUntil(()=>cesPasswordMinRequirement.OldPassword().type(data.SkipupperCaseOldPassword))
    cy.waitUntil(()=>cesPasswordMinRequirement.NewPassword().type(data.SkipupperCaseNewPassword))
    cy.waitUntil(()=>cesPasswordMinRequirement.ConfirmNewPassword().type(data.SkipupperCaseConfirmNewPassword))
    cy.waitUntil(()=>cesPasswordMinRequirement.Changepassword().click())
    cy.wait(4000)
    cy.waitUntil(()=>cesPasswordMinRequirement.GetPopUpMessage().contains('Incorrect password'))
    cy.on('window:alert', (PasswwordAlertMsg) => {

        expect(PasswwordAlertMsg).to.equal('Could not change password.')
    
      })
});

//************************************************************//////////////////
//** Confirm that the system should not allow to save the password, when there is no lower case on it. */

Given('Click user profile at the top right', () => {
    //cy.waitUntil(() => cesPasswordMinRequirement.getMenuButton().click())
    //cy.waitUntil(() => cesPasswordMinRequirement.getAdministrationMenu().click())
    // cy.wait(2000)

    cy.waitUntil(() => cesPasswordMinRequirement.Clickuserprofile().click())
 
    
});

When ('Select Account tab',() => {
    //cy.waitUntil(() => cesPasswordMinRequirement.SelectAccount().click())
    // cy.wait(2000)
    cy.waitUntil(() => cesPasswordMinRequirement.SelectAccount().click({force: true}))

});
Then ('Click Change Password menu',() => {

    cy.waitUntil(() => cesPasswordMinRequirement.ClickChangepassword().click())
    cy.wait(2000)
});


And ('Update the password without lower case',() => {
    cy.waitUntil(()=>cesPasswordMinRequirement.OldPassword().type(data.SkiplowerCaseOldPassword))
    cy.waitUntil(()=>cesPasswordMinRequirement.NewPassword().type(data.SkiplowerCaseNewPassword))
    cy.waitUntil(()=>cesPasswordMinRequirement.ConfirmNewPassword().type(data.SkiplowerCaseConfirmNewPassword))
    cy.waitUntil(()=>cesPasswordMinRequirement.Changepassword().click())
    cy.wait(4000)
    cy.waitUntil(()=>cesPasswordMinRequirement.GetPopUpMessage().contains('Incorrect password'))
    cy.on('window:alert', (PasswwordAlertMsg) => {

        expect(PasswwordAlertMsg).to.equal('Could not change password.')
    
      })
});


//*************************************************************************////////////
//**The system should not allow to save the password, when there is no numeric. */

Given('Click user profile at the top right', () => {
    //cy.waitUntil(() => cesPasswordMinRequirement.getMenuButton().click())
    //cy.waitUntil(() => cesPasswordMinRequirement.getAdministrationMenu().click())
    // cy.wait(2000)

    cy.waitUntil(() => cesPasswordMinRequirement.Clickuserprofile().click())
 
    
});

When ('Select Account tab',() => {
    //cy.waitUntil(() => cesPasswordMinRequirement.SelectAccount().click())
    // cy.wait(2000)
    cy.waitUntil(() => cesPasswordMinRequirement.SelectAccount().click({force: true}))

});

Then ('Click Change Password menu',() => {

    cy.waitUntil(() => cesPasswordMinRequirement.ClickChangepassword().click())
    cy.wait(2000)
});


And ('Update the password without Numberic',() => {
    cy.waitUntil(()=>cesPasswordMinRequirement.OldPassword().type(data.SkipnumberOldPassword))
    cy.waitUntil(()=>cesPasswordMinRequirement.NewPassword().type(data.SkipnumberNewPassword))
    cy.waitUntil(()=>cesPasswordMinRequirement.ConfirmNewPassword().type(data.SkipnumberConfirmNewPassword))
    cy.waitUntil(()=>cesPasswordMinRequirement.Changepassword().click())
    cy.wait(4000)
    cy.waitUntil(()=>cesPasswordMinRequirement.GetPopUpMessage().contains('The New password must be at least 12 characters long.'))
    cy.on('window:alert', (PasswwordAlertMsg) => {

        expect(PasswwordAlertMsg).to.equal('Could not change password.')
    
      })
});

//*************************************************************************//////////////////
//**The system should not allow to change the password, when the new & confirm password are not same. */

Given('Click user profile at the top right', () => {
    //cy.waitUntil(() => cesPasswordMinRequirement.getMenuButton().click())
    //cy.waitUntil(() => cesPasswordMinRequirement.getAdministrationMenu().click())
    // cy.wait(2000)

    cy.waitUntil(() => cesPasswordMinRequirement.Clickuserprofile().click())
 
    
});

When ('Select Account tab',() => {
    //cy.waitUntil(() => cesPasswordMinRequirement.SelectAccount().click())
    // cy.wait(2000)
    cy.waitUntil(() => cesPasswordMinRequirement.SelectAccount().click({force: true}))

});

Then ('Click Change Password menu',() => {

    cy.waitUntil(() => cesPasswordMinRequirement.ClickChangepassword().click())
    cy.wait(2000)
});


And ('Update the password new & confirm password are not same',() => {
    cy.waitUntil(()=>cesPasswordMinRequirement.OldPassword().type(data.NotsameOldPassword))
    cy.waitUntil(()=>cesPasswordMinRequirement.NewPassword().type(data.NotsameNewPassword))
    cy.waitUntil(()=>cesPasswordMinRequirement.ConfirmNewPassword().type(data.NotsameConfirmNewPassword))
    cy.waitUntil(()=>cesPasswordMinRequirement.Changepassword().click())
    cy.wait(4000)
    cy.waitUntil(()=>cesPasswordMinRequirement.GetPopUpMessage().contains('The new password and confirmation password do not match'))
    cy.on('window:alert', (PasswwordAlertMsg) => {

        expect(PasswwordAlertMsg).to.equal('Could not change password.')
    
      })
});







/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import HomePage from '../../../support/page-objects/homePage';
import SideBar from '../../../support/page-objects/sideBar';
import FranchiseProfilePage from '../../../support/page-objects/franchiseProfilePage';
import BlackOutDatesPage from '../../../support/page-objects/blackOutDatesPage';
import MeetTheTeamPage from '../../../support/page-objects/meetTheTeamPage';
import PhotoGalleryPage from '../../../support/page-objects/photoGalleryPage';
import VerifyTabs from '../../../support/page-objects/verifyTabs';
const verifyTabs = new VerifyTabs();
const homePage = new HomePage();
const sideBar = new SideBar();
const franchiseProfilePage = new FranchiseProfilePage();
const blackOutDatesPage = new BlackOutDatesPage();
const meetTheTeamPage = new MeetTheTeamPage();
const photoGalleryPage = new PhotoGalleryPage();


let data = {};
let data1 = {};

beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })
    cy.fixture('franchiseProfileData').then(function (jsonData) {
        data = jsonData
    })
    cy.fixture('meetTheTeamImageData').then(function (jsonData) {
        data1 = jsonData
    })

});

/*
*Descrption:Verify whether the user able to access Meet The Team
*/

Given('Select Franchise web Location', () => {
    cy.waitUntil(() => sideBar.getMenuButton().click())
    cy.waitUntil(() => sideBar.getAdministrationMenu().click())
    cy.waitUntil(() => sideBar.getFranchiseProfileMenu().click({ force: true }))
    cy.wait(3000)
    franchiseProfilePage.licenceNumberFilter().click().wait(2000)
    franchiseProfilePage.applyFilter().type(data.EmployeeBioAccountCodes[0])
    franchiseProfilePage.apply().click();
    cy.wait(3000)
    franchiseProfilePage.editProfile().click({ force: true })
    // photoGalleryPage.selectFranchiseWebLocation()
    cy.wait(10000)
    verifyTabs.selectFranchiseWeblocation().click({ force: true })
    cy.waitUntil(() => verifyTabs.selectOption().click({ force: true })
        .then(option => {
            option[0].click({ force: true });
        })
    )
});

When('I Click on Meet The Team', () => {
    meetTheTeamPage.meetTheTeamTab().click(
        cy.wait(3000)
    )
});

Then('If I see image already present I should delete', () => {
    var image = Cypress.$('div.meet-the-team-grid-container.ng-scope div.card')
    if (image.length) {
        cy.waitUntil(() => meetTheTeamPage.deleteExistingTeamImage().click({ multiple: true }))
        cy.wait(5000)
    }
    else {
        cy.log('No image is exist under Team')
    }
});

Then('I should be able to see Create New Record option', () => {
    cy.waitUntil(() => meetTheTeamPage.createNewRecordButton().should('be.visible'))
});

/*
*Description:  Verify whether the user able to delete image if it is already present and upload new Team record and Save it
*/

Then('I should be able to click Create New Record option and upload image', () => {
    var imageName = data1.image1
    cy.log('Click new record button')
    cy.waitUntil(() => meetTheTeamPage.createNewRecordButton().click())
    cy.get("meet-the-team-popup-component #uploadImages").attachFile(imageName, 'image/jpeg')
});

And('I should be able to save both square and circle photos', () => {
    cy.waitUntil(() => meetTheTeamPage.squareImgSaveButton().click())
    cy.waitUntil(() => meetTheTeamPage.circleImgSaveButton().click())
    cy.wait(2000)
});

Then('I should be able to select Photo type for Team', () => {
    //cy.waitUntil(() => meetTheTeamPage.photoType().dblclick().type('{downarrow}').type('{enter}'))
    cy.waitUntil(() => meetTheTeamPage.photoType().dblclick().type('{downarrow}').wait(1000))
    cy.waitUntil(() => meetTheTeamPage.selectType(data1.PhotoType[0]).click({force: true}))
});

And('I should be able to enter meta data text for team', () => {
    var teamPhotoName = data1.teamPhotoName
    var teamPhotoDescription = data1.teamPhotoDescription
    cy.waitUntil(() => meetTheTeamPage.photoName().click({ multiple: true }).type(teamPhotoName))
    cy.waitUntil(() => meetTheTeamPage.photoDescription().click({ multiple: true }).type(teamPhotoDescription))
    //  cy.waitUntil(() => meetTheTeamPage.webLocationDeleteButton(data1.WebLocations2[0]).should('be.visible').click())
    // cy.waitUntil(() => meetTheTeamPage.webLocationDropdown().should('be.visible').click())
    // cy.waitUntil(() => meetTheTeamPage.webLocationListOption(data1.WebLocations2[0]).should('be.visible').click())

})

And('I should be able to verify save or update image is enabled and the image is saved', () => {
    if (cy.waitUntil(() => meetTheTeamPage.saveRecord().should('be.visible'))) {
        cy.log("Save Image is enabled")
        meetTheTeamPage.saveRecord().click({ force: true }).then(function () {
            cy.log("Image is saved successfully!")
            cy.wait(5000)
        })
    }
    else {
        cy.log("Image is not enabled")
    }

    cy.waitUntil(() => meetTheTeamPage.closeMeetTheTeamPage().click({ force: true }))
    cy.wait(3000)
});

Then('I should be able to see the saved image on meet the team page', () => {
    if (cy.waitUntil(() => meetTheTeamPage.teamImage(data1.teamPhotoName).should('be.visible'))) {
        cy.log("Image is present")
    }
    else {
        cy.log("Image is not present")
    }

});


/**
 * Description:  Verify whether the user able to edit the Team Photo
 */

And('I should be able to edit the meta data for team', () => {
    var teamPhotoName = data1.teamPhotoName
    var teamPhotoDescription = data1.teamPhotoDescription
    cy.waitUntil(() => meetTheTeamPage.photoName().click({ multiple: true }).clear().type(teamPhotoName))
    cy.waitUntil(() => meetTheTeamPage.photoDescription().click({ multiple: true }).clear().type(teamPhotoDescription))

})


Then('Select the Team Photo to be edited and click on edit button', () => {
    if (cy.waitUntil(() => meetTheTeamPage.editButton(data1.teamPhotoName).should('be.visible'))) {
        cy.log("Image is present")
        meetTheTeamPage.editButton(data1.teamPhotoName).click().then(function () {
            cy.log("Edit is clicked successfully!")
            cy.wait(3000)
        })
    }
    else {
        cy.log("Image is not present")
    }

});

Then('I should be able to upload new image', () => {
    var imageName = data1.image2
    cy.get("meet-the-team-popup-component #uploadImages").attachFile(imageName, 'image/jpeg')
});

/**
 * Verify whether the user should not able to upload Team Photo when one image is already present and delete the image
 */

And('I should be able to verify Team option is not present', () => {
    cy.waitUntil(() => meetTheTeamPage.photoType().dblclick().type('{downarrow}').wait(2000))
    if (meetTheTeamPage.type().should('not.contain', data1.PhotoType[0])) {
        cy.log("Team option is not present")
    }
    else {
        cy.log("Team Option is present")
    }
});

And('I should be able to close the page', () => {
    cy.waitUntil(() => meetTheTeamPage.closeMeetTheTeamPage().scrollIntoView().dblclick({ force: true }))
});

/**
 * 
 * Verify whether the user able to upload Staff Photo and Save it
 */

And('I should be able to delete the team record', () => {
    cy.wait(3000)
    cy.waitUntil(() => meetTheTeamPage.deleteRecord(data1.teamPhotoName).click())
    cy.wait(3000)
});

Then('I should be able to select Staff Photo type', () => {
    cy.waitUntil(() => meetTheTeamPage.photoType().dblclick().type('{downarrow}').wait(2000))
    cy.waitUntil(() => meetTheTeamPage.selectType(data1.PhotoType[1]).click({force: true}))
});

And('I should be able to enter meta data text for Staff', () => {
    var staffPhotoName = data1.staffPhotoName
    var staffPhotoDescription = data1.staffPhotoDescription
    var staffPhotoTitle = data1.staffPhotoTitle
    cy.waitUntil(() => meetTheTeamPage.staffPhotoName().click().type(staffPhotoName))
    cy.wait(2000)
    cy.waitUntil(() => meetTheTeamPage.photoTitle().click().type(staffPhotoTitle))
    cy.wait(2000)
    cy.waitUntil(() => meetTheTeamPage.staffPhotoDescription().click().type(staffPhotoDescription))
    // cy.waitUntil(() => meetTheTeamPage.webLocationDeleteButton(data1.WebLocations2[0]).should('be.visible').click())
    // cy.waitUntil(() => meetTheTeamPage.webLocationDropdown().should('be.visible').click())
    // cy.waitUntil(() => meetTheTeamPage.webLocationListOption(data1.WebLocations2[0]).should('be.visible').click())

});

Then('I should be able to see the saved staff image on meet the team page', () => {
    if (cy.waitUntil(() => meetTheTeamPage.teamImage(data1.staffPhotoName).should('be.visible'))) {
        cy.log("Image is present")
    }
    else {
        cy.log("Image is not present")
    }

});


/**
 * 
 * Verify whether the user able to edit the Staff Photo and delete the image on meet the team page
 */

Then('Select the Staff Photo to be edited and click on edit button', () => {
    if (cy.waitUntil(() => meetTheTeamPage.editButton(data1.staffPhotoName).should('be.visible'))) {
        cy.log("Image is present")
        meetTheTeamPage.editButton(data1.staffPhotoName).click().then(function () {
            cy.log("Edit is clicked successfully!")
            cy.wait(3000)
        })
    }
    else {
        cy.log("Image is not present")
    }

});

And('I should be able to edit the meta data for Staff', () => {
    var staffPhotoName = data1.staffPhotoName
    var staffPhotoDescription = data1.staffPhotoDescription
    var staffPhotoTitle = data1.staffPhotoTitle
    cy.waitUntil(() => meetTheTeamPage.staffPhotoName().clear().type(staffPhotoName))
    cy.waitUntil(() => meetTheTeamPage.photoTitle().clear().type(staffPhotoTitle))
    cy.waitUntil(() => meetTheTeamPage.editPhotoDescription().clear().type(staffPhotoDescription))
    // cy.waitUntil(() => meetTheTeamPage.webLocationDeleteButton(data1.WebLocations2[0]).should('be.visible').click())
    //meetTheTeamPage.webLocationDropdown().should('be.visible').click().type('{downarrow}').type('{enter}')
    //cy.waitUntil(() => meetTheTeamPage.webLocationListOption(data1.WebLocations2[0]).should('be.visible').click())

});

And('I should be able to delete the staff record', () => {
    cy.waitUntil(() => meetTheTeamPage.deleteRecord(data1.staffPhotoName).click({ force: true }))
    cy.wait(5000)
});

Then('I should verify whether staff image is deleted or not', () => {
    if (meetTheTeamPage.teamImage(data1.staffPhotoName).should('not.exist')) {
        cy.log("Image is successfully deleted..!!")
    }
    else {
        cy.log("Image is not deleted")
    }
});
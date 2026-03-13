import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';
import '../../../support/commands'

import SideBar from '../../../support/page-objects/sideBar';
import FranchiseProfilePage from '../../../support/page-objects/franchiseProfilePage';
import VerifyTabs from '../../../support/page-objects/verifyTabs';
import MeetTheTeamPage from '../../../support/page-objects/meetTheTeamPage';

const sideBar = new SideBar();
const franchiseProfilePage = new FranchiseProfilePage();
const verifyTabs = new VerifyTabs();
const meetTheTeamPage = new MeetTheTeamPage();

let data = {}

before(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })

    cy.waitUntil(() => sideBar.getAdministrationMenu().click())
    cy.waitUntil(() => sideBar.getFranchiseProfileMenu().click({ force: true }))

    // Select Franchise Profile by filtering License
    const locations = ["DVW99999"]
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
    cy.wait(15000)
})

beforeEach(() => {
    cy.fixture('meetTheTeamImageData').then(function (jsonData) {
        data = jsonData
    })
});

Given('User can see Meet the Team tab on Web Location Franchise Profile page', () => {
    cy.waitUntil(() => verifyTabs.selectMeettheTeam().should('be.visible'))
})

And('User clicks on Meet the Team tab', () => {
    cy.waitUntil(() => verifyTabs.selectMeettheTeam().click({ force: true }))
})

Then('Verify user can see Create New Record button', () => {
    cy.waitUntil(() => meetTheTeamPage.createNewRecordButton().should('be.visible'))
})

And('Verify user can delete if any record already exist',()=> {
    var image = Cypress.$('div.meet-the-team-grid-container.ng-scope div.card')
    if (image.length) {
        cy.waitUntil(() => meetTheTeamPage.deleteExistingTeamImage().click({ multiple: true }))
        cy.wait(5000)
    }
    else {
        cy.log('No image is exist under Team')
    }
})

When('User clicks on Create New Record button',()=> {
    cy.waitUntil(() => meetTheTeamPage.createNewRecordButton().click())
    cy.wait(2000)
})

Then('Verify a popup window will display',()=> {
    cy.waitUntil(() => meetTheTeamPage.meetTheTeamWindow().should('be.visible'))
})

Then('User upload an image',()=> {
    var imageName = data.image
    meetTheTeamPage.selectPhotoButton().attachFile(imageName)
})

And('User save both circular and square image',()=> {
    cy.waitUntil(() => meetTheTeamPage.squareImgSaveButton().click())
    cy.waitUntil(() => meetTheTeamPage.circleImgSaveButton().click())
    cy.wait(2000)
})

And('User enters meta info for team record',()=> {
    cy.waitUntil(() => meetTheTeamPage.photoType().dblclick().type('{downarrow}').wait(1000))
    cy.waitUntil(() => meetTheTeamPage.selectType(data.PhotoType[0]).click({force:true}))
    cy.waitUntil(() => meetTheTeamPage.photoName().click({ multiple: true }).type(data.teamPhotoName))
    cy.waitUntil(() => meetTheTeamPage.photoDescription().click({ multiple: true }).type(data.teamPhotoDescription))
})

Then('User should be able to verify save or update image is enabled and the image is saved',()=> {
    if (cy.waitUntil(() => meetTheTeamPage.saveRecord().should('be.visible'))) {
        meetTheTeamPage.saveRecord().click({ force: true })
    }
    else {
        cy.log("Save button is disabled")
    }
    cy.waitUntil(() => meetTheTeamPage.closeMeetTheTeamPage().click({force:true}))
    cy.wait(3000)
})

And('User should be able to see the saved Team image on meet the team page',()=> {
    if (cy.waitUntil(() => meetTheTeamPage.teamImage(data.teamPhotoName).should('be.visible'))) {
        cy.log("Image is present")
    }
    else {
        cy.log("Image is not present")
    }
})

When('User clicks on edit button for created team record',()=> {
    if (cy.waitUntil(() => meetTheTeamPage.editButton(data.teamPhotoName).should('be.visible'))) {
        cy.log("Image is present")
        meetTheTeamPage.editButton(data.teamPhotoName).click().then(function () {
            cy.log("Edit is clicked successfully!")
            cy.wait(3000)
        })
    }
    else {
        cy.log("Image is not present")
    }
})

And('Verify user can edit meta info for Team record',()=> {
    cy.waitUntil(() => meetTheTeamPage.photoName().click({ multiple: true }).clear().type(data.editedTeamPhotoName))
    cy.waitUntil(() => meetTheTeamPage.photoDescription().click({ multiple: true }).clear().type(data.editedTeamPhotoDescription))
})

And('Verify Team record is successfully edited',()=> {
    if (cy.waitUntil(() => meetTheTeamPage.teamImage(data.editedTeamPhotoName).should('be.visible'))) {
        cy.log("Team record is edited successfully")
    }
    else {
        cy.log("Edited team record is not present")
    }
})

And('User enters meta info for staff record',()=> {
    cy.waitUntil(() => meetTheTeamPage.photoType().dblclick().type('{downarrow}').wait(2000))
    cy.waitUntil(() => meetTheTeamPage.selectType(data.PhotoType[1]).click({force: true}))
    cy.waitUntil(() => meetTheTeamPage.staffPhotoName().click().type(data.staffPhotoName))
    cy.waitUntil(() => meetTheTeamPage.photoTitle().click().type(data.staffPhotoTitle))
    cy.waitUntil(() => meetTheTeamPage.staffPhotoDescription().click().type(data.staffPhotoDescription))
})

And('User should be able to see the saved Staff image on meet the team page',()=> {
    if (cy.waitUntil(() => meetTheTeamPage.teamImage(data.staffPhotoName).should('be.visible'))) {
        cy.log("Image is present")
    }
    else {
        cy.log("Image is not present")
    }
})

When('User clicks on edit button for created Staff record',()=> {
    if (cy.waitUntil(() => meetTheTeamPage.editButton(data.staffPhotoName).should('be.visible'))) {
        cy.log("Image is present")
        meetTheTeamPage.editButton(data.staffPhotoName).click().then(function () {
            cy.log("Edit is clicked successfully!")
            cy.wait(3000)
        })
    }
    else {
        cy.log("Image is not present")
    }
})

And('Verify user can edit meta info for Staff record',()=> {
    cy.waitUntil(() => meetTheTeamPage.staffPhotoName().clear().type(data.editedStaffPhotoName))
    cy.waitUntil(() => meetTheTeamPage.photoTitle().clear().type(data.editedStaffPhotoTitle))
    cy.waitUntil(() => meetTheTeamPage.editPhotoDescription().clear().type(data.editedStaffPhotoDescription))
})

And('Verify Staff record is successfully edited',()=> {
    if (cy.waitUntil(() => meetTheTeamPage.teamImage(data.editedStaffPhotoName).should('be.visible'))) {
        cy.log("Satff record is edited successfully")
    }
    else {
        cy.log("Edited Staff record is not present")
    }
})
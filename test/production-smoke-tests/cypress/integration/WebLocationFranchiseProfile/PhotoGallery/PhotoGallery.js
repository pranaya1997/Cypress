import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';
import '../../../support/commands'

import SideBar from '../../../support/page-objects/sideBar';
import FranchiseProfilePage from '../../../support/page-objects/franchiseProfilePage';
import VerifyTabs from '../../../support/page-objects/verifyTabs';
import PhotoGalleryPage from '../../../support/page-objects/photoGalleryPage';

const sideBar = new SideBar();
const franchiseProfilePage = new FranchiseProfilePage();
const verifyTabs = new VerifyTabs();
const photoGalleryPage = new PhotoGalleryPage();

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
    cy.fixture('photoGalleryImageData').then(function (jsonData) {
        data = jsonData
    })
});

Given('User can see Photo Gallery tab on Web Location Franchise Profile page', () => {
    cy.waitUntil(() => verifyTabs.selectPhotoGallery().should('be.visible'))
})

And('User clicks on Photo Gallery tab', () => {
    cy.waitUntil(() => verifyTabs.selectPhotoGallery().click({ force: true }))
})

Then('Verify user can see Select Photo button', () => {
    cy.waitUntil(() => photoGalleryPage.selectPhotoButton().should('be.visible'))
})

And('Verify user can delete if any photo already exist',()=> {
    cy.get('body').then((body) => {
        if (body.find('button[ng-click="$ctrl.deletePhoto({photo})"]').length > 0) {
            photoGalleryPage.deleteButton().click({ multiple: true });
            cy.wait(2000);
        } else {
            cy.log('No Photo exist')
        }
    });
})

Given('User upload an image',()=> {
    var imageName = data.image
    cy.get('#uploadImages').attachFile(imageName)
})

When('User save Thumbnail and Main image',()=> {
    cy.waitUntil(() => photoGalleryPage.thumbNailSave().click())
    cy.waitUntil(() => photoGalleryPage.editMainImageButton().click())
    cy.waitUntil(() => photoGalleryPage.saveMainImage().click())
    cy.waitUntil(() => photoGalleryPage.thumbNailSave().click())
})

And('User fills the meta info',()=> {
    cy.waitUntil(() => photoGalleryPage.shortCaption().type(data.shortCaptionValue))
    cy.waitUntil(() => photoGalleryPage.longCaption().type(data.longCaptionValue))
    cy.waitUntil(() => photoGalleryPage.altText().type(data.altTextValue))
    cy.waitUntil(() => photoGalleryPage.selectCategory().click().type('{downarrow}').type('{enter}'))
    cy.waitUntil(() => photoGalleryPage.nationalWebsiteCheckBox().click())
    cy.waitUntil(() => photoGalleryPage.legalDisclaimerCheckBox().click())
    cy.waitUntil(() => photoGalleryPage.closeTermAndCondition().click())
})

And('User clicks on Save button',()=> {
    if (cy.waitUntil(() => photoGalleryPage.saveImage().should('be.visible'))) {
        cy.log("Save Image is enabled")
        photoGalleryPage.saveImage().click().then(function () {
            cy.log("Image is saved successfully!")
            cy.wait(3000)
        })
    }
    else {
        cy.log("Image is not enabled")
    }
    cy.waitUntil(() => photoGalleryPage.closePhotoEditor().click())
})

Then('Verify image is saved in Photo Gallery page',()=> {
    if (cy.waitUntil(() => photoGalleryPage.photoGalleryImage().should('be.visible'))) {
        cy.log("Image is present")
    }
    else {
        cy.log("Image is not present")
    }
})

Given('User clicks on edit button for an uploaded image',()=> {
    cy.waitUntil(() => photoGalleryPage.editButton().first().click())
})

When('User edits Main and Thumbnail image',()=> {
    cy.waitUntil(() => photoGalleryPage.editMainImageButton().click())
    cy.waitUntil(() => photoGalleryPage.rotateLeftButton().click())
    cy.waitUntil(() => photoGalleryPage.rotateRightButton().click())
    cy.waitUntil(() => photoGalleryPage.flipXButton().click())
    cy.waitUntil(() => photoGalleryPage.flipYButton().click())
    cy.wait(3000)
    cy.waitUntil(() => photoGalleryPage.saveMainImage().click())
    cy.waitUntil(() => photoGalleryPage.thumbNailSave().scrollIntoView().click())
})

And('User edits the meta info',()=> {
    cy.waitUntil(() => photoGalleryPage.shortCaption().clear().type(data.editShortCaptionValue))
    cy.waitUntil(() => photoGalleryPage.longCaption().clear().type(data.editLongCaptionValue))
    cy.waitUntil(() => photoGalleryPage.altText().clear().type(data.editAltTextValue))
    cy.waitUntil(() => photoGalleryPage.nationalWebsiteCheckBox().click())
})

And('User clicks on update button',()=> {
    cy.waitUntil(() => photoGalleryPage.updateImage().click())
    cy.waitUntil(() => photoGalleryPage.closePhotoEditor().click())
})
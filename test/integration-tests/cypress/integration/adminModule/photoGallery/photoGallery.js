// / <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import HomePage from '../../../support/page-objects/homePage';
import SideBar from '../../../support/page-objects/sideBar';
import FranchiseProfilePage from '../../../support/page-objects/franchiseProfilePage';
import BlackOutDatesPage from '../../../support/page-objects/blackOutDatesPage';
import PhotoGalleryPage from '../../../support/page-objects/photoGalleryPage';
import VerifyTabs from '../../../support/page-objects/verifyTabs';

const homePage = new HomePage();
const sideBar = new SideBar();
const franchiseProfilePage = new FranchiseProfilePage();
const blackOutDatesPage = new BlackOutDatesPage();
const photoGalleryPage = new PhotoGalleryPage();
const verifyTabs = new VerifyTabs();

let data = {};
let data1 = {};

beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })
    cy.fixture('franchiseProfileData').then(function (jsonData) {
        data = jsonData
    })
    cy.fixture('photoGalleryImageData').then(function (jsonData) {
        data1 = jsonData
    })

});

Given('Select Franchise web Location', () => {
    cy.waitUntil(() => sideBar.getMenuButton().click())
    cy.wait(3000)
    cy.waitUntil(() => sideBar.getAdministrationMenu().click())
    cy.waitUntil(() => sideBar.getFranchiseProfileMenu().click({ force: true }))
    cy.wait(3000)
    franchiseProfilePage.licenceNumberFilter().click().wait(2000)
    franchiseProfilePage.applyFilter().type(data.EmployeeBioAccountCodes[0])
    franchiseProfilePage.apply().click();
    cy.wait(3000)
    franchiseProfilePage.editProfile().click({ force: true })
    verifyTabs.selectFranchiseWeblocation().click({ force: true })
    cy.wait(3000)
    cy.waitUntil(() => verifyTabs.selectOption().click({ force: true })
        .then(option => {
            option[0].click({ force: true });
        })
    )
});

When('I Click on Photo Gallery', () => {
    photoGalleryPage.clickPhotoGallery()
});

Then('I should be able to see select photo option', () => {
    cy.waitUntil(() => photoGalleryPage.selectPhotoButton().should('be.visible'))
});

And('I can delete if any photo already exist', () => {
    cy.get('body').then((body) => {
        if (body.find('button[ng-click="$ctrl.deletePhoto({photo})"]').length > 0) {
            photoGalleryPage.deleteButton().click({ multiple: true });
            cy.wait(2000);
        } else {
            cy.log('No Photo exist')
        }
    });
});

Then('I should be able to click selectphoto and uploadimage', () => {
    var imageName = data1.image1
    cy.get('#uploadImages').attachFile(imageName, 'image/jpeg')
});

And('I should be able to save photo', () => {
    cy.waitUntil(() => photoGalleryPage.thumbNailSave().click())
});

And('I should be able to select web location', () => {
    cy.waitUntil(() => photoGalleryPage.selectWebLocation().click())
});
And('I should be able to enter meta data text', () => {
    var shortCaption = data1.shortCaptionValue
    var longCaption = data1.longCaptionValue
    var altText = data1.altTextValue
    cy.waitUntil(() => photoGalleryPage.shortCaption().type(shortCaption))
    cy.waitUntil(() => photoGalleryPage.longCaption().type(longCaption))
    cy.waitUntil(() => photoGalleryPage.altText().type(altText))
});

Then('I should be able to select category', () => {
    cy.waitUntil(() => photoGalleryPage.selectCategory().click().type('{downarrow}').type('{enter}'))

});
Then('I should be able to check the checkboxes', () => {
    cy.waitUntil(() => photoGalleryPage.nationalWebsiteCheckBox().click())
    cy.waitUntil(() => photoGalleryPage.legalDisclaimerCheckBox().click())
    cy.waitUntil(() => photoGalleryPage.closelegalDisclaimer().click())
});

And('I should be able to verify save image is enabled and the image is saved', () => {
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
    cy.waitUntil(() => photoGalleryPage.closePhotoEditor().click({force:true}))
});

Then('I should be able to see the saved image on photogallery page', () => {
    if (cy.waitUntil(() => photoGalleryPage.photoGalleryImage().should('be.visible'))) {
        cy.log("Image is present")
    }
    else {
        cy.log("Image is not present")
    }
});

Then('I should be able to click edit and change the meta info', () => {
    var shortCaption = data1.editShortCaptionValue
    var longCaption = data1.editLongCaptionValue
    var altText = data1.editAltTextValue

    cy.waitUntil(() => photoGalleryPage.editButton().first().click())
    cy.waitUntil(() => photoGalleryPage.shortCaption().clear().type(shortCaption))
    cy.waitUntil(() => photoGalleryPage.longCaption().clear().type(longCaption))
    cy.waitUntil(() => photoGalleryPage.altText().clear().type(altText))
    cy.waitUntil(() => photoGalleryPage.nationalWebsiteCheckBox().click())
});

And('I should be able to verify update image is enabled and the image is saved', () => {
    if (cy.waitUntil(() => photoGalleryPage.updateImage().should('be.visible'))) {
        cy.log("Update Image is enabled")
        photoGalleryPage.updateImage().click({force:true}).then(function () {
            cy.log("Image is saved successfully!")
            cy.wait(3000)
        })
    }
    else {
        cy.log("Image is not enabled")
    }
    cy.waitUntil(() => photoGalleryPage.closePhotoEditor().click({force:true}))
});

Then('I should be able to click edit and upload new image', () => {
    var imageName = data1.image2
    cy.waitUntil(() => photoGalleryPage.editButton().first().click())
    cy.waitUntil(() => photoGalleryPage.clickNewButton().click())
    cy.get('#uploadNewImage').attachFile(imageName, 'image/jpeg')
    cy.waitUntil(() => photoGalleryPage.thumbNailSave().click())
    photoGalleryPage.updateImage().click()
});

Then('I should be able to click edit and change the image', () => {
    cy.waitUntil(() => photoGalleryPage.editButton().first().click())
    cy.waitUntil(() => photoGalleryPage.editMainImageButton().click())
    cy.waitUntil(() => photoGalleryPage.rotateLeftButton().click())
    cy.waitUntil(() => photoGalleryPage.rotateRightButton().click())
    cy.waitUntil(() => photoGalleryPage.flipXButton().click())
    cy.waitUntil(() => photoGalleryPage.flipYButton().click())
    cy.wait(3000)
    cy.waitUntil(() => photoGalleryPage.saveMainImage().click())
    cy.waitUntil(() => photoGalleryPage.thumbNailSave().scrollIntoView().click())
    photoGalleryPage.updateImage().click()
    cy.waitUntil(() => photoGalleryPage.closePhotoEditor().click({ force: true }))
});

Then('I should be able to delete the image', () => {
    cy.waitUntil(() => photoGalleryPage.deleteButton().first().click())
    cy.wait(3000)
});


And('I should be able to verify whether the image is deleted or not', () => {
    photoGalleryPage.photoGalleryImage().should('not.exist')
});

Then('I should be able to click select photo and upload image having size less than 243 x 243 Pixels', () => {
    var imageName = data1.image4
    cy.get('#uploadImages').attachFile(imageName)
    cy.wait(5000)
})

And('Verify it should display an alert message', () => {
    cy.on('window:alert', (alertText) => {
        cy.log('Alert Message', alertText)
        expect(alertText).to.equal(data1.imageUploadAlertMessage);
        cy.window().then((win) => {
            win.alert('OK');
        });
    });
})

And('I should be able to enter meta data having spcial char in short caption', () => {
    var shortCaptionWithSpecialChar = data1.shortCaptionValueWithSpecialChars
    var longCaption = data1.longCaptionValue
    var altText = data1.altTextValue
    cy.waitUntil(() => photoGalleryPage.shortCaption().type(shortCaptionWithSpecialChar))
    cy.waitUntil(() => photoGalleryPage.longCaption().type(longCaption))
    cy.waitUntil(() => photoGalleryPage.altText().type(altText))
});

Then("Verify special charcaters should not display in Main image name",()=> {
    cy.waitUntil(() => photoGalleryPage.mainImageFileName().invoke("text").then((mainImageFileName) => {
        cy.log(mainImageFileName)
        var anySpecialCharacter= data1.specialCharacters;
        var doesNotContainSpecialChars = !mainImageFileName.includes(anySpecialCharacter);
        cy.wrap(doesNotContainSpecialChars).should('be.true')
      }));
})








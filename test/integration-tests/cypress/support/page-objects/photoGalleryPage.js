class PhotoGalleryPage {

    getShadow() {
        return cy.get('#main > div.wide-content.content > franchise-web-location-page')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('div:nth-child(24) > franchise-web-location-lead-state-admin')
            .then((item) => {
                cy.wrap(item)
                    .shadow()
            });
    }

    selectFranchiseWebLocation() {
        cy.get('#main > div.wide-content.content > franchise-web-location-page')
            .shadow()
            .find('#selector > div:nth-child(1) > franchise-web-location-selector')
            .each((item) => {
                cy.wrap(item)
                    .shadow()
                    .find('.selectBox')
            });
    }

    clickPhotoGallery() {
        return cy.get('#main > div.wide-content.content > franchise-web-location-page')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .then((item) => {
                cy.wrap(item)
                    .shadow()
                    .find('label[for="photos-tab"]')
                    .click()
                    .wait(10000)
            });
    }

    selectPhotoButton() {
        return cy.xpath("//div[@class='photo-gallery']//span[contains(text(),'Select Photo')]")
    }

    thumbNailSave() {
        return cy.xpath('//button[@ng-disabled="!$ctrl.inThumbnailImageEditMode"]')
    }

    saveImage() {
        return cy.xpath('//button[normalize-space()="Save Image"]')
    }

    shortCaption() {
        return cy.get('input[ng-model="$ctrl.photoGalleryInfoDto.short_caption"]')
    }

    longCaption() {
        return cy.get('textarea[ng-model="$ctrl.photoGalleryInfoDto.long_caption"]')
    }

    altText() {
        return cy.get('input[ng-model="$ctrl.photoGalleryInfoDto.alt_text"]')
    }

    selectWebLocation() {
        return cy.get('.k-multiselect-wrap')
    }

    selectCategory() {
        return cy.get('.field-wrapper > .k-widget > .k-dropdown-wrap > .k-select > .k-icon')
    }

    nationalWebsiteCheckBox() {
        return cy.get('.pure-u-1-5.ng-scope > .field-wrapper > .pure-button > .fa')
    }

    legalDisclaimerCheckBox() {
        return cy.get(':nth-child(7) > .field-wrapper > .pure-button > .fa')
    }

    closelegalDisclaimer() {
        return cy.xpath('//span[text()="Terms and Conditions"]/..//a')
    }

    closePhotoEditor() {
        return cy.xpath('//span[text()="Photo Editor"]/..//a')
    }

    photoGalleryImage() {
        return cy.get('#main > div.wide-content.content > franchise-web-location-page > franchise-profile-photos > div > div.ng-scope > photo-editor-grid-view-component > div:nth-child(2) > div > div > img')
    }

    editButton() {
        return cy.get('button[ng-click="$ctrl.openPhotoEditorPopup({photo})"]')
    }

    updateImage() {
        return cy.xpath('//button[normalize-space()="Update Image"]')
    }

    // closeupdateImagePage() {
    //     return cy.get('body > div:nth-child(12) > div:nth-child(1) > div:nth-child(2) > a:nth-child(1)')
    // }

    rotateLeftButton() {
        return cy.get('[ng-click="$ctrl.RotateLeft()"]')
    }

    rotateRightButton() {
        return cy.get('[ng-click="$ctrl.RotateRight()"]')
    }

    flipXButton() {
        return cy.get('[ng-click="$ctrl.flipX()"]')
    }

    flipYButton() {
        return cy.get('[ng-click="$ctrl.flipY()"]')
    }

    saveMainImage() {
        return cy.get('[ng-click="$ctrl.save()"]')
    }

    editMainImageButton() {
        return cy.get('.pure-u-3-5 > .container > .image-editor-component > .ng-binding.pure-button')
    }

    deleteButton() {
        return cy.xpath("//button[@ng-click='$ctrl.deletePhoto({photo})']")
    }

    clickNewButton() {
        return cy.xpath('//button[@class="pure-button button-success" and normalize-space()="New"]')
    }

    mainImageFileName() {
        return cy.get("[ng-if='$ctrl.imageFileName']")
    }
    
}
export default PhotoGalleryPage;
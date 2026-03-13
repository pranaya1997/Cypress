class MarketingAdminContactAssignmentPage {

    clickContactAssignments() {
        return cy.get('#main > div.wide-content.content > marketing-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .then((item) => {
                cy.wrap(item)
                    .shadow()
                    .find('label[for="contact-assignments"]')
                    .wait(1000)
            });
    }

    contactAssginmentName() {
        return cy.get('#main > div.wide-content.content > marketing-admin-tab-strip')
            .shadow()
            .find('tab-strip').shadow().find('div:nth-child(12) > contact-assignments-tab').then((item) => {
                cy.wrap(item)
                    .shadow().find('div.formContainer').then((item) => {
                        cy.wrap(item).find('#contactAssignmentTypeForm').then((item) => {
                            cy.wrap(item).find('div.fieldContainer').then((item) => {
                                cy.wrap(item).find('#displayName')
                            })
                        })
                    })
            });
    }

    contactAssginmentEmail() {
        return cy.get('#main > div.wide-content.content > marketing-admin-tab-strip')
            .shadow()
            .find('tab-strip').shadow().find('div:nth-child(12) > contact-assignments-tab').then((item) => {
                cy.wrap(item)
                    .shadow().find('div.formContainer').then((item) => {
                        cy.wrap(item).find('#contactAssignmentTypeForm').then((item) => {
                            cy.wrap(item).find('div.fieldContainer').then((item) => {
                                cy.wrap(item).find('#emailSubject')
                            })
                        })
                    })
            });
    }

    contactAssginmentBrandsDropdown() {
        return cy.get('marketing-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('contact-assignments-tab.hydrated')
            .shadow()
            .find('vaadin-multi-select-combo-box#comboBox')
            .shadow()
            .find('vaadin-multi-select-combo-box-internal#comboBox')
            .find('div[id="toggleButton"]')
    }

    selectBrand() {
        return cy.get('vaadin-multi-select-combo-box-item')
    }

    AddEmailmsg() {
        return cy.get('#main > div.wide-content.content > marketing-admin-tab-strip')
            .shadow()
            .find('tab-strip').shadow().find('div:nth-child(12) > contact-assignments-tab').then((item) => {
                cy.wrap(item)
                    .shadow().find('div.formContainer').then((item) => {
                        cy.wrap(item).find('#contactAssignmentTypeForm').then((item) => {
                            cy.wrap(item).find('#emailBody').shadow().find('#suneditor_editor').then((item) => {
                                cy.wrap(item).find('div.se-container').then((item) => {
                                    cy.wrap(item).find('div.se-wrapper').then((item) => {
                                        cy.wrap(item).find('div[contenteditable="true"]')
                                    })
                                })
                            })
                        })
                    })
            })
    }

    ClickCreateNew() {
        return cy.get('#main > div.wide-content.content > marketing-admin-tab-strip')
            .shadow()
            .find('tab-strip').shadow().find('div:nth-child(12) > contact-assignments-tab').then((item) => {
                cy.wrap(item)
                    .shadow().find('div.formContainer').then((item) => {
                        cy.wrap(item).find('#button-row').then((item) => {
                            cy.wrap(item).find('button[class="saveButton"]').click({ force: true }).wait(10000)
                        })
                    })
            })
    }

    SelectContactAssignmentType() {
        return cy.get('marketing-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('contact-assignments-tab.hydrated')
            .shadow()
            .find('select')
    }

    updatecontactAssginmentName() {
        return cy.get('#main > div.wide-content.content > marketing-admin-tab-strip')
            .shadow()
            .find('tab-strip').shadow().find('div:nth-child(12) > contact-assignments-tab').then((item) => {
                cy.wrap(item)
                    .shadow().find('div.formContainer').then((item) => {
                        cy.wrap(item).find('#contactAssignmentTypeForm').then((item) => {
                            cy.wrap(item).find('div.fieldContainer').then((item) => {
                                cy.wrap(item).find('#displayName')
                            })
                        })
                    })
            });


    }

    updatecontactAssginmentEmail() {
        return cy.get('#main > div.wide-content.content > marketing-admin-tab-strip')
            .shadow()
            .find('tab-strip').shadow().find('div:nth-child(12) > contact-assignments-tab').then((item) => {
                cy.wrap(item)
                    .shadow().find('div.formContainer').then((item) => {
                        cy.wrap(item).find('#contactAssignmentTypeForm').then((item) => {
                            cy.wrap(item).find('div.fieldContainer').then((item) => {
                                cy.wrap(item).find('#emailSubject')
                            })
                        })
                    })
            });
    }

    updateAddEmailmsg() {
        return cy.get('#main > div.wide-content.content > marketing-admin-tab-strip')
            .shadow()
            .find('tab-strip').shadow().find('div:nth-child(12) > contact-assignments-tab').then((item) => {
                cy.wrap(item)
                    .shadow().find('div.formContainer').then((item) => {
                        cy.wrap(item).find('#contactAssignmentTypeForm').then((item) => {
                            cy.wrap(item).find('#emailBody').shadow().find('#suneditor_editor').then((item) => {
                                cy.wrap(item).find('div.se-container').then((item) => {
                                    cy.wrap(item).find('div.se-wrapper').then((item) => {
                                        cy.wrap(item).find('div[contenteditable="true"]')

                                    })
                                })
                            })
                        })
                    })
            })
    }

    ClickupdatecontactAssginmentName() {
        return cy.get('#main > div.wide-content.content > marketing-admin-tab-strip')
            .shadow()
            .find('tab-strip').shadow().find('div:nth-child(12) > contact-assignments-tab').then((item) => {
                cy.wrap(item)
                    .shadow().find('div.formContainer').then((item) => {
                        cy.wrap(item).find('#button-row').then((item) => {
                            cy.wrap(item).find('button[class="saveButton"]').click()
                        })
                    })
            })
    }

}
export default MarketingAdminContactAssignmentPage;
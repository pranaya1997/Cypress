class ConceptDefaults {
   getHeader() {
      return cy.get('h1').contains('CES Concept Defaults Management')
   }

   arrowButton() {
      return cy.xpath('//*[@id="conceptProfileTabs"]/span[2]')
   }

   corporateEmail() {
      return cy.xpath('//*[@id="conceptProfileTabs"]/ul/li[9]/span[2]')
   }

   leadState() {
      return cy.xpath('//*[@id="conceptProfileTabs"]/ul/li[5]/span[2]')
   }

   leadPauseTime() {
      return cy.get('concept-lead-pause-time')
   }

   contactUsEmailTextBox() {
      return cy.xpath('//input[@id="contactUsEmailAddress"]')
   }

   commercialEmailTextBox() {
      return cy.xpath('//input[@id="commercialLeadEmailNotifications"]')
   }

   brandownerAccountCreationNotificationEmailTextBox() {
      return cy.xpath('//input[@id="brandOwnerAccountCreateNotificationEmail"]')
   }

   brandCallCenterEmailTextBox() {
      return cy.xpath('//input[@id="brandCallCenterEmail"]')
   }

   saveButton() {
      return cy.xpath("(//div[@class='pure-u-1-4']//button)[1]")
   }

   photoCatogories() {
      return cy.xpath('//*[@id="conceptProfileTabs"]/ul/li[10]/span[2]')
   }

   categoryTitle() {
      return cy.xpath('//*[@id="conceptProfileTabs-10"]/concept-photo-gallery-categories/div/fieldset/legend')
   }
}

export default ConceptDefaults;
class zorWareSubscriptionImport
{

getZorWareSubscriptionImport()
{
    return cy.xpath("//a[contains(text(),'Subscription Import')]")
}
clickImportFile()
{
    return cy.get("#uploadSubscriptionFile")
}

clickImport()
{
    return cy.get(".billingSubscriptionImportBtn")
}

invalidFileErrorMsg()
{
    return cy.xpath('//span[text()="File type not allowed."]')
}

importCloseIcon()
{
    return cy.get('button.k-upload-action')
}

}

export default zorWareSubscriptionImport;
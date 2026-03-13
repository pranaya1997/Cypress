class FranchiseeManagementPage
{
    getHeader()
    {
        return cy.get('h1')
    }

    getConceptDropdown()
    {
        return cy.get('concept-selector.ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-input')
    }

    getFranchisorDropdown()
    {
        return cy.get('franchisor-selector.ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-input')
    }

    getFranchiseDropdown()
    {
        return cy.get('franchise-selector.ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-input')
    }

    selectContractsMenu()
    {
        return cy.get('a:nth-child(3)').contains('Contracts')
    }

    createContractLink()
    {
        return cy.get('a').contains('Create Contract...')
    }

    getFDDropdown()
    {
        ///return cy.xpath('//div[@class="fdd"]//span[@class="k-widget k-dropdown"]')
        return cy.get('.fdd > .k-widget > .k-dropdown-wrap > .k-input')
    }

    selectFDDOption(fddValue)
    {
        return cy.xpath('//div[contains(text(),"Select Fdd...")]/..//li').contains(fddValue)
        //return cy.get('html>body>div:nth-child(6)>div>div:nth-child(3)>ul>li').contains(fddValue)
    }

    getRatePlanDropdown()
    {
        return cy.get('.rate-plan > .k-widget > .k-dropdown-wrap > .k-input')
        //return cy.xpath('//div[@class="rate-plan"]//span[@class="k-widget k-dropdown"]')
    }

    selectRatePlanOption(ratePlan)
    {
        return cy.xpath('//div[contains(text(),"Select Rate Plan...")]/..//li').contains(ratePlan)
        // return cy.get('html>body>div:nth-child(7)>div>div:nth-child(3)>ul>li').contains(ratePlan)
    }

    getContractSourceDropdown()
    {
        return cy.get('.contract-source > .k-widget > .k-dropdown-wrap > .k-input')
        //return cy.xpath('//div[@class="contract-source"]//span[@class="k-widget k-dropdown"]')
    }

    selectContractSourceOption(contractSource)
    {
        return cy.xpath('//div[contains(text(),"Select Contract Source...")]/..//li').contains(contractSource)
        //return cy.get('html>body>div:nth-child(9)>div>div:nth-child(3)>ul>li').contains(contractSource)
    }

    contractSignedDate()
    {
        return cy.xpath('//div[@class="signed-date"]//span[@class="k-select"]')   
    }

    contractBeginDate()
    {
        return cy.xpath('//div[@class="contract-begin"]//span[@class="k-select"]')   
    }

    contractEndDate()
    {
        return cy.xpath('//div[@class="contract-end"]//span[@class="k-select"]')   
    }

    royaltyBeginDate()
    {
        return cy.xpath('//div[@class="royalty-begin"]//span[@class="k-select"]')   
    }

    royaltyEndDate()
    {
        return cy.xpath('//div[@class="royalty-end"]//span[@class="k-select"]')   
    }

    annualRoleInAmount()
    {
        return cy.get('.roll-in-yearly > .k-widget > .k-numeric-wrap > .k-formatted-value')
        //return cy.xpath('//div[@class="roll-in-yearly"]//input[class="k-input"]')   
    }
    annualRoleInAmountTxtBox()
    {
        return cy.get('.roll-in-yearly > .k-widget > .k-numeric-wrap > .k-input:visible')
        //return cy.xpath('//div[@class="roll-in-yearly"]//input[class="k-formatted-value k-input ng-scope"]')   
        //return cy.get('.roll-in-yearly>span>span>input:visible')
    }

    monthlyRoleInAmount()
    {
        return cy.get('.roll-in-monthly > .k-widget > .k-numeric-wrap')
        //return cy.xpath('//div[@class="roll-in-monthly"]//input[class="k-input"]')   
    }
    monthlyRoleInAmountTxtBox()
    {
        return cy.get('.roll-in-monthly > .k-widget > .k-numeric-wrap > .k-input:visible')
        //return cy.xpath('//div[@class="roll-in-monthly"]//input[class="k-input"]')   
    }

    weeklyRoleInAmount()
    {
        return cy.get('.roll-in-weekly > .k-widget > .k-numeric-wrap > .k-formatted-value')
        //return cy.xpath('//div[@class="roll-in-weekly"]//input[class="k-input"]')   
    }
    weeklyRoleInAmountTxtBox()
    {
        return cy.get('.roll-in-weekly > .k-widget > .k-numeric-wrap > .k-input:visible')
        //return cy.xpath('//div[@class="roll-in-weekly"]//input[class="k-input"]')   
    }

    ownedTerritoryPopulation()
    {
        return cy.get('.territory-owned > .k-widget > .k-numeric-wrap > .k-formatted-value')
        //return cy.xpath('//div[@class="territory-owned"]//input[class="k-input"]')   
    }
    ownedTerritoryPopulationTxtBox()
    {
        return cy.get('.territory-owned > .k-widget > .k-numeric-wrap > .k-input:visible')
        //return cy.xpath('//div[@class="territory-owned"]//input[class="k-input"]')   
    }

    totalTerritoryPopulation()
    {
        return cy.get('.territory-total > .k-widget > .k-numeric-wrap > .k-formatted-value')
        //return cy.xpath('//div[@class="territory-total"]//input[class="k-input"]')   
    }
    totalTerritoryPopulationTxtBox()
    {
        return cy.get('.territory-total > .k-widget > .k-numeric-wrap > .k-input:visible')
        //return cy.xpath('//div[@class="territory-total"]//input[class="k-input"]')   
    }

    createNewContractButton()
    {
        return cy.get('.create-button')
    }

    getIdValue(rowCount)
    {
        return cy.get('#contractsGrid>table>tbody>tr:nth-child('+rowCount+')>td:nth-child(1)>span')
    }

    getNewContractWindow()
    {
        return cy.get('div[class="fm-contracts-create-window"]')
    }

    getStatusTableHeader()
    {
        return cy.get('th[data-field="Status"]>a:nth-child(2)')
    }

    getContractTerritoryTypeDropdown()
    {
        //return cy.xpath('//div[@class="fdd"]//span[@class="k-widget k-dropdown"]')
        return cy.get('.pure-u-1 > .ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-input')
    }

    selectContractTerritoryTypeOption(contractTerritorType)
    {
        return cy.xpath('//div[contains(text(),"Select ContractTerritoryType...")]/..//li').contains(contractTerritorType)
        //return cy.get('body > div:nth-child(14) > div:nth-child(1) > div:nth-child(3) > ul>li').contains(contractTerritorType)
    }

    thvThh()
    {
        return cy.get('.thv_thh > .k-widget > .k-numeric-wrap > .k-formatted-value') 
    }

    thvThhTxtBox()
    {
        return cy.get('.thv_thh> .k-widget > .k-numeric-wrap > .k-input:visible')
    }

    totalTargetedValue()
    {
        return cy.get('.totalTargetedValue > .k-widget > .k-numeric-wrap > .k-formatted-value') 
    }
    
    totalTargetedValueTxtBox()
    {
        return cy.get('.totalTargetedValue> .k-widget > .k-numeric-wrap > .k-input:visible')   
    }

    royaltySystemDropdown() {
        return cy.get('div.pure-u-md-1 .ng-valid')
    }

    dateClick() {
        return cy.xpath('//a[@class="k-link k-nav-fast"]')
    }

    datePreviousIcon() {
        return cy.get('a.k-link.k-nav-prev')
    }

    dateNextIcon() {
        return cy.get('[data-action="next"]')
    }

    selectCurrentCalendarDate() {
        return cy.get('td.k-state-focused')
    }

    addDescription() {
        return cy.get('textarea.ng-pristine')
    }

    saveButton(){
        return cy.get('[ng-click="$ctrl.SaveChanges()"]')
    }

    saveNewContract(){
        return cy.get('[ng-click="$ctrl.CreateContract()"]')
    }

    royaltyTab() {
        return cy.xpath('//a[text()="royalties"]')
    }

    royaltyRatePlanId() {
        return cy.get('button.pure-button.grid-edit-button')
    }

    minimumSales() {
        return cy.xpath('//h1[contains(text(),"Minimum Sales")]')
    }

    contractViewEditButton() {
        return cy.get('a.pure-button')
    }
    
    doNotCopyRatePlanCheckbox() {
        return cy.get('[ng-model="$ctrl.dontCopyRatePlanItems"]')
    }

    getPOSTenantIdReadOnlyField()
    {
        return cy.xpath("//input[@ng-model='$ctrl.franchisePos.externalId' and @readonly='readOnly']")
    }
}

export default FranchiseeManagementPage;
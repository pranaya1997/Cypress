class ContractManagementPage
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

    getLicenseNumberDropDown()
    {
        return cy.get('ces-reports-franchise-selector.ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-input')
    }

    selectLicenseNumberDropDown(franchiseLicNum)
    {
        return cy.xpath('//div[text()="Select Franchise..."]/following-sibling::div//ul//li[text()="'+franchiseLicNum+'"]')
    }

    selectConcept(conceptName)
    {
       return cy.xpath('//div[text()="Select Concept..."]/following-sibling::div//ul//li[text()="'+conceptName+'"]')
    }

    selectFranchisor(franchisorName)
    {
       return cy.xpath('//div[text()="Select Franchisor..."]/following-sibling::div//ul//li[text()="'+franchisorName+'"]')
    }

    selectFranchise(franchiseName)
    {
       return cy.xpath('//div[text()="Select Franchise..."]/following-sibling::div//ul//li[text()="'+franchiseName+'"]')
    }

    getCopyToNewContractButton()
    {
        return cy.xpath('//button[contains(text(),"Copy To New Contract")]')
    }

    getContinueToCopyButton()
    {
        return cy.contains("Continue To Copy")
    }
        
    getCancelDoNotCopyButton()
    {
        return cy.get('[ng-click="$ctrl.window.close()"]')
        
    }
    
    getContractRowID(royaltyContractId)
    {
        return cy.get('td[data-field="RoyaltyContractId"]').contains(royaltyContractId)
    }
    getAlertMessage(alertMessage)
    {
        return cy.xpath('//div[text()="'+alertMessage+'"]')
    }

    getLicenceNumberDropdown(){
        return cy.get(':nth-child(3) > :nth-child(2) > .ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-select > .k-icon')
    }

    getStatus()
    {
        return cy.get(':nth-child(4) > :nth-child(1) > .ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-input')
    }

    getRoyaltiesTab()
    {
        return cy.get('a').contains('royalties')
    }

    getAddRRPItemsBtn()
    {
        //return cy.get('cm-royalties-rate-plans>div>div>a').contains('Add new record')
        //return cy.get('cm-royalties-rate-plan-items.ng-isolate-scope > .pure-u-1 > .k-grid-toolbar > .k-grid-add')
        return cy.xpath('(//*[@class="rpm-card"]//a[@class="k-button k-button-icontext k-grid-add"])[1]')
    }

    getRatePlanItemTypeCell(eqRow)
    {
        //return cy.get('.ng-binding.ng-scope')
        return cy.get('#rpit-table>table>tbody>tr:eq('+eqRow+')>td:nth-child(3)')
        //return cy.get('div[ng-show="$ctrl.ratePlanItemsController && $ctrl.selectedRatePlanId"] > cm-royalties-rate-plan-items[class="ng-isolate-scope"] > div[class="pure-u-1 ng-pristine ng-valid"] > div[id="rpit-table"] > table[class="k-selectable"] > tbody[role="rowgroup"] > tr[class="k-master-row ng-scope"] > td:nth-child(3)')
    }
    getRatePlanItemTypeDD()
    {
        return cy.xpath('//*[@id="rpit-table_active_cell"]/span/span/span[1]')
    }

    getAddRoyaltyRatePlanBtn()
    {
        return cy.get('cm-royalties-rate-plans.ng-isolate-scope>.pure-u-1>.k-header>a[ng-click="$ctrl.AddNewRecord() ; $event.preventDefault()"]')
    }

    getRRPTable()
    {
        return cy.get('#rrp-table')
    }

    getPlanTypeNewRow(rowCount)
    {
        return cy.get('#rrp-table>table>tbody>tr:nth-child('+rowCount+')>td:nth-child(2)')
    }

    getPlanTypeDD()
    {
        return cy.xpath('//*[@id="rrp-table_active_cell"]/span/span/span[1]')
    }

    getSaveBtn()
    {
       return cy.get('[style="text-align: right;"] > .btn-accept')
        //return cy.xpath('//*[@class="button-row"]//button[contains(text(),"Save")]')
    }

    getPlanID(rowCount)
    {
        return cy.get('#rrp-table>table>tbody>tr:nth-child('+rowCount+')>td:nth-child(1)>button>span')
    }

    getliItem(item)
    {
        return cy.xpath('//li[text()="'+item+'"]').eq(0)
    }

    getWIBStartCell(eqRow)
    {
        //return cy.get('#rpit-table>table>tbody>tr:eq('+eqRow+')>td:nth-child(4)')
        return cy.get('#rpit-table>table>tbody>tr:nth-child('+eqRow+')>td:nth-child(4)')
    }
    getWIBStartTxtBox()
    {
        return cy.get('input[name="WeeksInBusinessStart"]')
    }

    getWIBEndCell(eqRow)
    {
        //return cy.get('#rpit-table>table>tbody>tr:eq('+eqRow+')>td:nth-child(5)')
        return cy.get('#rpit-table>table>tbody>tr:nth-child('+eqRow+')>td:nth-child(5)')
    }
    getWIBEndTxtBox()
    {
        return cy.get('input[name="WeeksInBusinessEnd"]')
    }

    getScaleBeginsCell(eqRow)
    {
        return cy.get('#rpit-table>table>tbody>tr:eq('+eqRow+')>td:nth-child(6)')
    }
    getScaleBeginsTxtBox()
    {
        return cy.get('#GrossSalesRangeLow')
    }

    getScaleEndsCell(eqRow)
    {
        return cy.get('#rpit-table>table>tbody>tr:eq('+eqRow+')>td:nth-child(7)')
    }
    getScaleEndsTxtBox()
    {
        return cy.get('#GrossSalesRangeHigh')
    }

    getGrossSalesMinAmtCell()
    {
        //return cy.xpath('//*[@id="cm-royalties"]/div/div[2]/cm-royalty-contract-rate-plan-minimums/div/table/tbody/tr[1]/td[9]')
        return cy.xpath('(//td[@data-field="GrossSalesMinimumAmount"])[1]')
    }
    getGrossSalesMinAmtTxtBox()
    {
        return cy.get('#GrossSalesMinimumAmount')
    }

    getRRPID(eqRowRRP)
    {
        //return cy.get('button[ng-show="dataItem.ContractRatePlanItemId && $ctrl.isMethodologySpecial"]>span:eq(-1)')
        return cy.get('#rpit-table > table > tbody > tr:nth-child('+eqRowRRP+') > td:nth-child(2) > button')
    }

    getRRPIDService(eqRowRRP)
    {
        return cy.get('#rpit-table > .k-selectable > tbody > tr:eq('+eqRowRRP+') > td:nth-child(2)>button')
    }
        
    getAddServiceCatGridBtn()
    {
        //return cy.get('cm-royalties-service-categories>div>div>a:nth-child(1)')
      //dynamicFee=true
      //  return cy.get('#rpit-table > table > tbody > tr.k-detail-row.ng-scope > td.k-detail-cell > div > div:nth-child(4) > div.k-header.k-grid-toolbar.ng-scope > a.k-button.k-button-icontext.k-grid-add')
    //dynamicFee=false
        return cy.xpath('//*[contains(@ng-click,"AddNewServiceCategory")]')
    }

    getAddAllServiceCatGridBtn()
    {
        //return cy.get('[class="k-button"]:visible')
        return cy.contains('Add All Categories')
    }

    getSaveChangesBtnInAddAllServiceCatPopUp()
    {
        return cy.xpath('//*[contains(text(),"Save Changes")]')
    }

    getResetChangesBtnInAddAllServiceCatPopUp()
    {
        return cy.xpath('//*[@class="cm-add-all-categories"]//a[contains(@class,"cancel-changes")]')
    }

    getCloseBtnInAddAllServiceCatPopUp()
    {
        return cy.xpath('(//*[@kendo-window="$ctrl.addAllCategoriesWindow"]/preceding-sibling::div/div/a)[1]')
    }

    getAdFeeRateComInAddAllServiceCatPopUp()
    {
        return cy.get('div.k-window-content > div > div > div.k-grid-content.k-auto-scrollable > table > tbody > tr:nth-child(1) > td:nth-child(3)')
        //return cy.xpath('//*[@data-field="feeTypeId" and text()="AdFee"]/..//td[@data-field="RateCommercial"]')
    }

    getAdFeeRateResInAddAllServiceCatPopUp()
    {
        return cy.get('div.k-window-content > div > div > div.k-grid-content.k-auto-scrollable > table > tbody > tr:nth-child(1) > td:nth-child(4)')
    }

    getRoyaltyFeeRateComInAddAllServiceCatPopUp()
    {
        return cy.get('div.k-window-content > div > div > div.k-grid-content.k-auto-scrollable > table > tbody > tr:nth-child(2) > td:nth-child(3)')
    }

    getRoyaltyFeeRateResInAddAllServiceCatPopUp()
    {
        return cy.get('div.k-window-content > div > div > div.k-grid-content.k-auto-scrollable > table > tbody > tr:nth-child(2) > td:nth-child(4)')
    }

    getTafsFeeRateComInAddAllServiceCatPopUp()
    {
        return cy.get('div.k-window-content > div > div > div.k-grid-content.k-auto-scrollable > table > tbody > tr:nth-child(3) > td:nth-child(3)')
    }

    getTafsFeeRateResInAddAllServiceCatPopUp()
    {
        return cy.get('div.k-window-content > div > div > div.k-grid-content.k-auto-scrollable > table > tbody > tr:nth-child(3) > td:nth-child(4)')
    }

    getTechFeeRateComInAddAllServiceCatPopUp()
    {
        return cy.get('div.k-window-content > div > div > div.k-grid-content.k-auto-scrollable > table > tbody > tr:nth-child(4) > td:nth-child(3)')
    }

    getTechFeeRateResInAddAllServiceCatPopUp()
    {
        return cy.get('div.k-window-content > div > div > div.k-grid-content.k-auto-scrollable > table > tbody > tr:nth-child(4) > td:nth-child(4)')
    }


    getCancelServiceCatGridBtn()
    {
        return cy.get('cm-royalties-service-categories>div>div>a:nth-child(2)')
    }

    getServiceCatTypeCell()
    {
        return cy.get('#sc-table>table>tbody>tr>td:nth-child(3)')
    }
    getServiceCatTypeDD()
    {
        return cy.get('#sc-table_active_cell > .k-widget > .k-dropdown-wrap > .k-input')
    }

    getResRoyaltyFeeRateCell()
    {
        return cy.get('#sc-table>table>tbody>tr>td:nth-child(4)')
    }
    getResRoyaltyFeeRateTxtBox()
    {
        return cy.get('input[name="RoyaltyFeeRateResidential"]')
    }

    getComRoyaltyFeeRateCell()
    {
        return cy.get('#sc-table>table>tbody>tr>td:nth-child(5)')
    }
    getComRoyaltyFeeRateTxtBox()
    {
        return cy.get('input[name="RoyaltyFeeRateCommercial"]')
    }

    getResAddFeeRateCell()
    {
        return cy.get('#sc-table>table>tbody>tr>td:nth-child(6)')
    }
    getResAddFeeRateTxtBox()
    {
        return cy.get('input[name="AdFeeRateResidential"]')
    }

    getComAddFeeRateCell()
    {
        return cy.get('#sc-table>table>tbody>tr>td:nth-child(7)')
    }
    getComAddFeeRateTxtBox()
    {
        return cy.get('input[name="AdFeeRateCommercial"]')
    }

    getSaveBtnByGet()
    {
        return cy.get(':nth-child(1) > [style="text-align: right;"] > .btn-accept')
    }

    getAddMinSales()
    {
       // return cy.get('cm-royalty-contract-rate-plan-minimums.ng-isolate-scope > .k-grid > .k-grid-toolbar > button')
        return cy.get('cm-royalty-contract-rate-plan-minimums > div > div > div.k-header.k-grid-toolbar.ng-scope > button')
    }

    getFeeTypeDD()
    {
        return cy.get('.k-edit-cell > .k-widget > .k-dropdown-wrap > .k-input')
        //return cy.xpath('//*[@id="aria_active_cell"]/span/span/span[2]')
    }

    getMinFeeFrequencyCell()
    {
        return cy.get('table>tbody>tr:nth-child(1)>[data-field="RoyaltyPeriodFrequencyId"]')
        //return cy.xpath('//*[@id="cm-royalties"]/div/div[2]/cm-royalty-contract-rate-plan-minimums/div/table/tbody/tr[1]/td[4]')
    }
    getMinFeeFrequencyDD()
    {
        return cy.xpath('//*[@id="aria_active_cell"]/span/span/span[1]')
    }

    getMinScaleBasedOnCell()
    {
        return cy.get('table>tbody>tr:nth-child(1)>[data-field="FindScaleBasedOnId"]')
        //return cy.xpath('//*[@id="cm-royalties"]/div/div[2]/cm-royalty-contract-rate-plan-minimums/div/table/tbody/tr[1]/td[5]')
    }
    getMinScaleBasedOnDD()
    {
        return cy.xpath('//*[@id="aria_active_cell"]/span[1]/span/span[1]')
    }

    getMinWIBStartCell()
    {
        return cy.get('table>tbody>tr:nth-child(1)>[data-field="WeeksInBusinessStart"]')
        //return cy.xpath('//*[@id="cm-royalties"]/div/div[2]/cm-royalty-contract-rate-plan-minimums/div/table/tbody/tr[1]/td[6]')
    }
    getMinWIBStartTxtBox()
    {
        return cy.get('#WeeksInBusinessStart')
    }

    getMinWIBEndCell()
    {
        return cy.get('table>tbody>tr:nth-child(1)>[data-field="WeeksInBusinessEnd"]')
        //return cy.xpath('//*[@id="cm-royalties"]/div/div[2]/cm-royalty-contract-rate-plan-minimums/div/table/tbody/tr[1]/td[7]')
    }
    getMinWIBEndTxtBox()
    {
        return cy.get('#WeeksInBusinessEnd')
    }

    getMinFeeCell()
    {
        //return cy.get('table>tbody>tr:nth-child(1)>[data-field="FeeFixedRateAmount"]')
        return cy.xpath('(//td[@data-field="FeeFixedRateAmount"])[1]')
    }
    getMinFeeTxtBox()
    {
        //return cy.get('span > input.k-formatted-value.k-input.k-valid')
        return cy.get('#FeeFixedRateAmount')
    }

    getAddLegacyBtn()
    {
        return cy.get(':nth-child(3) > .k-grid-toolbar > .k-grid-add')
    }
    getLegacyWIBStartCell()
    {
        return cy.get('#ms-table > .k-selectable > tbody > tr:eq(-1)>td:nth-child(3)')
    }
    getLegacyWIBEndCell()
    {
        return cy.get('#ms-table > .k-selectable > tbody > tr:eq(-1)>td:nth-child(4)')
    }
    getLegacyMinRoyaltyFeeCell()
    {
        return cy.get('#ms-table > .k-selectable > tbody > tr:eq(-1)>td:nth-child(5)')
    }
    getLegacyMinAdFeeCell()
    {
        return cy.get('#ms-table > .k-selectable > tbody > tr:eq(-1)>td:nth-child(6)')
    }
    getLegacyMinFeeFreqCell()
    {
        return cy.get('#ms-table > .k-selectable > tbody > tr:eq(-1)>td:nth-child(10)')
    }
    getLegacyMinScaleBasedOnCell()
    {
        return cy.get('#ms-table > .k-selectable > tbody > tr:eq(-1)>td:nth-child(11)')
    }
    getLegacyWIBStartTxtBox()
    {
        return cy.get('input[name="WeeksInBusinessStart"]')
    }
    getLegacyWIBEndTxtBox()
    {
        return cy.get('input[name="WeeksInBusinessEnd"]')
    }
    getLegacyMinRoyaltyFeeTxtBox()
    {
        return cy.get('#RoyaltyFeeMinimumFixedRateAmount')
    }
    getLegacyMinAdFeeTxtBox()
    {
        return cy.get('#AdFeeMinimumFixedRateAmount')
    }
    getLegacyMinFeeFreqDD()
    {
        return cy.xpath('//*[@id="ms-table_active_cell"]/span[1]/span/span[1]')
    }
    getLegacyMinScaleBasedOnDD()
    {
        return cy.xpath('//*[@id="ms-table_active_cell"]/span[1]/span/span[1]')
    }
    getRoyaltyScaleCalTypeLabel()
    {
        return cy.get('h2').contains('Royalty Scale Calculation Type')
    }
    getRoyaltyScaleCalType()
    {
        return cy.get(':nth-child(6) > div > .ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-input')
    }

    getTechFeeRateCell()
    {
        return cy.get('#sc-table>table>tbody>tr>td:nth-child(9)')
    }
    getTechFeeRateTxtBox()
    {
        return cy.get('input[name="TechnologyFeeRate"]')
    }

    getIsExceptionCheckBox()
    {
        return cy.get('#AdCapFeeIsException')
    }

    getAddFeeCapAmountTxtBox()
    {
       // return cy.get('td[data-field=AdFeeCap]')
        return cy.get('#AdFeeCap')
    }

    getAddFeeCapAmountValue()
    {
        return cy.get('td[data-field=AdFeeCap]')
        
    }


    getCommentTextBox()
    {
        return cy.get('textarea[ng-model="$ctrl.royaltyContract.Notes"]')
    }

    getSelectOtherContractBtn()
    {
        return cy.get('button[ng-click="$ctrl.GoToNewContractSelection()"]')
    }

    getSaveAllBtn()
    {
        return cy.get('button[ng-click="$ctrl.SaveAll()"]')
    }

    getSaveBtnTerritoryTab()
    {
        return cy.xpath('//*[@class="territory-set-totals"]//button[contains(@ng-click,"Save")]')
    }

    getSaveBtnRoyatiesTab()
    {
        return cy.get('div.pure-u-1 > button.pure-button.btn-accept')
    }

    getGeneralTab()
    {
        return cy.get('a').contains('general')
    }

    getYTDSalesOverrideAmountTxtBox()
    {
        return cy.xpath('(//*[@class="cm_general_ytd_sales_prev_year_container"]//span/span/input)[1]')
       //return cy.get('.cm_general_ytd_sales_fields_container > :nth-child(1) > div > .k-widget > .k-numeric-wrap > .k-formatted-value')
    }

    getYTDSalesEffectiveDate()
    {
        return cy.get('#effective-date')
    }

    getGeneralTabSaveBtn()
    {
        return cy.xpath('//*[@class="button-row"]//button[contains(text(),"Save")]')
    }

    getReportLateDayHeaderText()
    {
        return cy.xpath('//*[@class="rpm-contract-general rpm-card"]/..//h2[text()="Report Late Days"]')
    }
    getReportLateDays()
    {
        return cy.get('input[name="reportLateDays"]')
    }

    getLateFeeAmount()
    {
        //return cy.xpath('//*[text()="Late Fee Amount"]/..//input[contains(@class,"k-input ng-scope")]')
        return cy.xpath('(//*[text()="Late Fee Amount"]/..//input)[1]')
    }

    getOriginalAccountCode()
    {
        return cy.xpath('//*[contains(@ng-model,"OriginalRoyaltyContractID")]')
    }

    getPreviousYearSales()
    {
        return cy.xpath('//*[text()="Previous Year Sales"]/..//input[contains(@class,"k-input ng-scope")]')
    }

    getPreviousYearDropDown()
    {
        return cy.get('year-selector.ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-input')
    }

    selectPreviousYear(year)
    {
        return cy.xpath('//div[text()="Select..."]/following-sibling::div//ul//li[text()="'+year+'"]')
    }

    getResaleFromDropDown()
    {
        return cy.xpath('//*[contains(@franchise-id,"ResaleFromFranchiseId")]//span[contains(@class,"k-input")]')
    }

    selectResaleFromDropDown()
    {
        return cy.xpath('//*[contains(@franchise-id,"ResaleFromFranchiseId")]//span[contains(@class,"k-input")]')
    }

    getContractSignedDate()
    {
        return cy.xpath('//*[contains(@ng-model,"ContractSignedDate")]')
    }

    getContractAmmendedDate()
    {
        return cy.xpath('//*[contains(@ng-model,"UpdatedDateTime")]')
    }

    getContractBeginDate()
    {
        return cy.xpath('//*[contains(@ng-model,"ContractBeginsDate")]')
    }

    getContractEndDate()
    {
        return cy.xpath('//*[contains(@ng-model,"ContractEndsDate")]')
    }

    
    getRoyaltyBeginDate()
    {
        return cy.xpath('//*[contains(@ng-model,"RoyaltyBeginsDate")]')
    }

    getRoyaltyEndDate()
    {
        return cy.xpath('//*[contains(@ng-model,"RoyaltyEndsDate")]')
    }

    getRoyaltyKey()
    {
        return cy.get('td[data-field="RoyaltyKeyValuePairId"]')
    }

    getRoyaltyKeyDescription()
    {
        return cy.xpath('//td[@data-field="RoyaltyKeyValuePairId"]/following-sibling::td[1]')
    }

    getRoyaltyKeyValue()
    {
        return cy.get('td[data-field="Value"]')
    }

    getRoyaltyRatePlanDeleteBtn()
    {
        return cy.xpath('//*[contains(@kendo-grid,"ctrl.royaltyRatePlanGrid")]//td[6]/a')
    }

    getRoyaltyRatePlanWibStart()
    {
        return cy.xpath('//*[contains(@kendo-grid,"ctrl.royaltyRatePlanGrid")]//td[4]')
    }

    getRoyaltyRatePlanWibEnd()
    {
        return cy.xpath('//*[contains(@kendo-grid,"ctrl.royaltyRatePlanGrid")]//td[5]')
    }

    getContractTerritoryTypeDropDown()
    {
        return cy.xpath('//select[contains(@kendo-drop-down-list,"contractTerritoryDropDown")]')
    }

    getContractTerritoryTypeCell()
    {
        cy.get('contract-territory-type-selector > span > span')
    }
    getOwnedattimeOfContractCreation()
    {
        return cy.xpath('//*[text()="Owned -at time of contract creation:"]/..//input[1]')
    }

    getTotalAttimeOfContractCreation()
    {
        return cy.xpath('//*[text()="Total -at the time of contract creation:"]/..//input[1]')
    }


    getTVHTHH()
    {
        return cy.xpath('//*[text()="THV/THH:"]/..//input[1]')
    }

    getTotalTargetedValue()
    {
        return cy.xpath('//*[text()="Total Targeted Values:"]/..//input[1]')
    }

    getGrossSalesYearlyRollIn()
    {
        return cy.xpath('//*[text()="Gross Sales Yearly Roll-In"]/..//input[1]')
    }

    getGrossSalesMonthlyRollIn()
    {
        return cy.xpath('//*[text()="Gross Sales Monthly Roll-In"]/..//input[1]')
    }

    getGrossSalesWeeklyRollIn()
    {
        return cy.xpath('//*[text()="Gross Sales Weekly Roll-In"]/..//input[1]')
    }

    getRoyaltyScaleBasedOn()
    {
        return cy.get('select[name="royaltyScalBasedOn"]')
    }

    getRollInRoyaltyFeeRate()
    {
        return cy.xpath('//*[contains(@kendo-grid,"rollInRateGrids")]//td[3]')
    }

    getRollInRoyaltyFeeFixedRateAmount()
    {
        return cy.xpath('//*[contains(@kendo-grid,"rollInRateGrids")]//td[4]')
    }

    getRollInAdFeeRate()
    {
        return cy.xpath('//*[contains(@kendo-grid,"rollInRateGrids")]//td[5]')
    }

    getRollInAdFeeFixedRateAmount()
    {
        return cy.xpath('//*[contains(@kendo-grid,"rollInRateGrids")]//td[6]')
    }

    getMinimumFeeTypeDropDown()
    {
        return cy.xpath('(//td[@data-field="RoyaltyFeeTypeId"])[1]')
    }

    selectMinimumFeeTypeDropDown(feeType)
    {
        return cy.xpath('//li[contains(@class,"k-item") and text()="'+feeType+'"]')
    }

    getMinimumFeeFrequencyDropDown()
    {
        return cy.xpath('(//td[@data-field="RoyaltyPeriodFrequencyId"])[1]')
    }

    selectMinimumFeeFrequencyDropDown(frequency)
    {
        return cy.xpath('//li[contains(@class,"k-item") and text()="'+frequency+'"]')
    }

    getMinimumScaleBasedOnDropDown()
    {
        return cy.xpath('(//td[@data-field="FindScaleBasedOnId"])[1]')
    }

    selectMinimumScaleBasedOnDropDown(minScale)
    {
        return cy.xpath('//li[contains(@class,"k-item") and text()="'+minScale+'"]')
    }

    getTerritoryTab()
    {
        return cy.get('a').contains('territory')
    }

    getContractTerritoryTypeDropDown()
    {
        return cy.xpath('//*[contains(@contract-territory-type-id,"ContractTerritoryTypeId")]')
    }

    selectContractTerritoryTypeDropDown(territoryType)
    {
        return cy.xpath('//li[contains(@class,"k-item") and text()="'+territoryType+'"]')
    }

    getTHHTHV()
    {
        return cy.xpath('//*[contains(text(),"THV/THH:")]/..//span/span/input[1]')
    }

    getOwnedAtContractCreation()
    {
        return cy.xpath('//*[contains(text(),"Owned -at time of contract creation:")]/..//span/span/input[1]')
    }

    getTotalAtContractCreation()
    {
        return cy.xpath('//*[contains(text(),"Total -at the time of contract creation:")]/..//span/span/input[1]')
    }

    getTotalTargetedValue()
    {
        return cy.xpath('//*[contains(text(),"Total Targeted Values:")]/..//span/span/input[1]')
    }

    getFDDInGeneralTab()
    {
        return cy.get('rms-disclosure-document-selector > span > span > span.k-input.ng-scope')
    }

    getRoyaltyMethodologyInGeneralTab()
    {
        return cy.get('rms-methodology-type-selector > span > span > span.k-input.ng-scope')
    }

    getStatusInGeneralTab()
    {
        return cy.get('rms-contract-status-selector > span > span > span.k-input.ng-scope')
    }

    getContractSourceInGeneralTab()
    {
        return cy.get('rms-contract-source-selector > span > span > span.k-input.ng-scope')
    }

    getReportWeekEndingDayInGeneralTab()
    {
        return cy.get('day-of-week-selector > span > span > span.k-input.ng-scope')
    }

    getRoyaltyScaleCalculatnTypeInGeneralTab()
    {
        return cy.get('rms-royalty-scale-calculation-selector > span > span > span.k-input.ng-scope')
    }

    getRoyaltySummaryInvoiceDisplayInGeneralTab()
    {
        return cy.get('rms-royalty-summary-invoice-display-type-selector > span > span > span.k-input.ng-scope')
    }

    SelectRoyaltySummaryInvoiceDisplayInGeneralTab(invoiceDisplayType)
    {
        return cy.xpath('//li[contains(@class,"k-item") and text()="'+invoiceDisplayType+'"]')
    }

    getCalculateRoyaltyFeeCheckbx()
    {
        return cy.get('#cb_crof')
    }

    getCalculateAdFeeCheckbx()
    {
        return cy.get('#cb_cadf')
    }

    getCalculateTafsFeeCheckbx()
    {
        return cy.get('#cb_ctaf')
    }

    getCalculateTechnologyFeeCheckbx()
    {
        return cy.get('#cb_ctef')
    }

    getRoyaltyFeeFrequencyInRoyaltyTab()
    {
        return cy.get('select[name="royaltyFeeFrequency"]')
    }

    getAdFeeFrequencyInRoyaltyTab()
    {
        return cy.get('select[name="adFeeFrequency"]')
    }

    getTafsFeeFrequencyInRoyaltyTab()
    {
        return cy.get('select[name="tafsFeeFrequency"]')
    }

    getTechFeeFrequencyInRoyaltyTab()
    {
        return cy.get('select[name="techFeeFrequency"]')
    }

    getValidationPopUpCloseBtn()
    {
        return cy.xpath('//*[@class="k-window-titlebar"]//a[@aria-label="close"]')
    }

    getValidationErrorPopupCloseBtn()
    {
        return cy.xpath('(//*[@class="k-widget k-window"]//*[@class="k-window-actions"]/a)[2]')
    }
    getValidationPopUpErrorMsg(errMsg)
    {
        return cy.xpath('//*[@kendo-window="$ctrl.validationErrorsKendoWindow"]//*[contains(text(),'+errMsg+')]')
    }

    getViewFrequencyUpdateLink()
    {
        return cy.xpath('//a[text()="View Frequency History"]')
    }

    getFranchiseLicenseTextFromHeader()
    {
        return cy.get('#rpm-body > cm-sections > business-info-display > div.franchise-display.ng-binding')
    }

    getAddAllResidentRoyRate(){
        return cy.xpath('//*[contains(text(),"Residential Royalty Fee Rate")]/..//input[@class="k-formatted-value k-input ng-scope"]')
    }

    getAddAllCommercialRoyRate(){
        return cy.xpath('//*[contains(text(),"Commercial Royalty Fee Rate")]/..//input[@class="k-formatted-value k-input ng-scope"]')
    }

    getAddAllResidentAdfeeRate(){
        return cy.xpath('//*[contains(text(),"Residential Ad Fee Rate")]/..//input[@class="k-formatted-value k-input ng-scope"]')
    }

    getAddAllCommercialAdfeeRate(){
        return cy.xpath('//*[contains(text(),"Commercial Ad Fee Rate")]/..//input[@class="k-formatted-value k-input ng-scope"]')
    }

    getAddAllTafsRate(){
        return cy.xpath('//*[contains(text(),"TAFS Fee Rate")]/..//input[@class="k-formatted-value k-input ng-scope"]')
    }


    getAddAllTechRate(){
        return cy.xpath('//*[contains(text(),"Tech Fee Rate")]/..//input[@class="k-formatted-value k-input ng-scope"]')
    }

    

}


export default ContractManagementPage;
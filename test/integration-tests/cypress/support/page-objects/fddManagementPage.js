class FDDManagementPage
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

    getliItem(item)
    {
        return cy.xpath('//li[text()="'+item+'"]').eq(0)
    }

    getFranchisorOption(franchisor)
    {
        return cy.xpath('//div[@class="k-list-scroller"]/ul[@class="k-list k-reset"]/li[@class="k-item ng-scope" and text()="'+franchisor+'"]')
    }

    getRow(value)
    {
        //return cy.xpath('//td[@data-field="Year" and text()="'+value+'"]')
        return cy.get('td[data-field="Year"]').contains(value)
    }

    getAddRollsBtn()
    {
        return cy.get(':nth-child(3) > .ng-isolate-scope > .ng-pristine > .k-grid > .k-grid-toolbar > button')
    }
    getRangeNameTxtBox()
    {
        return cy.get('#RollInRangeName')
    }

    getSaveBtn()
    {
        return cy.get('#saveBtn')
    }
    getCancelBtn()
    {
        return cy.get('#fdd-general > [style="text-align: right;"] > .btn-cancel')
    }

    getToggleMonth(toggleMonth)
    {
        return cy.get('span[ng-bind="monthEnabled.month.name"]').contains(toggleMonth)
    }

    getGeneralTab()
    {
        return cy.get('a').contains('General')
    }

    getRoyaltiesTab()
    {
        return cy.get('a').contains('Royalties')
    }

    getMinimumsTab()
    {
        return cy.get('a').contains('Minimums')
    }
    
    getFindScaleBasedOnDD()
    {
        return cy.get(':nth-child(2) > .find-scale > .ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-input')
    }
    getRoyaltyScaleBasedOnLabel()
    {
        return cy.get('h2').contains('Royalty Scale Based On:')
    }
    getRoyaltyScaleBasedOnDD()
    {
        return cy.get('select[name="royaltyScaleBasedOn"]')
    }
    getRoyaltyScaleBasedOnDDValue()
    {
        return cy.get('select[name="royaltyScaleBasedOn"]>option[selected="selected"]')
    }
    getPlanIDCell(rowCount)
    {
        return cy.get('#rrp-table>table>tbody>tr:nth-child('+rowCount+')>td:nth-child(1)>button[ng-show="dataItem.DisclosureDocumentRatePlanId"]')
    }

    save()
    {
        return cy.get('div.tab-end > button')
    }
    getSaveAllButton()
    {
        //return cy.get('.tab-end > .pure-button')
        return cy.get('#saveAllBtn')
    }

    getDDText()
    {
        return cy.get(':nth-child(2) > .royalty-scale-calculation > .ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-input')
    }
    getRoyaltyScaleCalTypeDD()
    {
        return cy.get(':nth-child(2) > .royalty-scale-calculation > .ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-input')
    }

    getDDTextnew()
    {
        return cy.get(':nth-child(3) > .royalty-scale-calculation > .ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-input')
    }
    getRoyaltyScaleCalTypeDDnew()
    {
        return cy.get(':nth-child(3) > .royalty-scale-calculation > .ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-input')
    }

    clickMinimumTab() 
    {
        return cy.get('div[ng-class="{"tab-selected":$ctrl.tab === "minimums"}"] > button')
    }
    getRateSelectorDropdown()
    {
        return cy.get('div.fdd-minimums-wrap > fdd-royalty-minimums > fdd-royalties-rate-plan-selector  >span > span')
    }
    // getSelectRatePlanDD()
    // {
    //     return cy.xpath('//*[@id="main"]/fdd-sections/div[2]/div[4]/fdd-royalty-minimums/fdd-royalties-rate-plan-selector/span/span/span[1]')
    // }
    selectRatePlan(ratePlan)
    {
        return cy.get('div.k-animation-container > div.k-list-container  > div > ul[data-role="staticlist"]> li').contains(ratePlan)
    }

    addRow()
    {
        return cy.get('div[ng-show = "$ctrl.showGrids"] > fdd-royalties-rate-plan-minimums > div>div>button')
    }
    addFeeType()
    {
        //return cy.get('#main > fdd-sections > div:nth-child(2) > div.fdd-minimums-wrap > fdd-royalty-minimums > div:nth-child(2) > fdd-royalties-rate-plan-minimums > div > table >tbody >tr>td:nth-child(3) > span > span')
        return cy.xpath("(//span[@class='k-icon k-i-arrow-60-down'])[14]")
    }
    selectMinimumFeeFrequency()
    {
        //return cy.get('.k-state-selected > [data-field="RoyaltyPeriodFrequencyId"]')
        return cy.xpath("(//td[@data-field='RoyaltyPeriodFrequencyId'][normalize-space()='--'])[1]")
    }

    getliItemMinFee(item)
    {
        return cy.xpath('//li[text()="'+item+'"]').eq(0)
    }
    getliItemMinScale(item)
    {
        return cy.xpath('//li[text()="'+item+'" and @class="k-item"]').eq(0)
    }
    selectMinimumScaleBasedOn()
    {
        return cy.get('.k-state-selected > [data-field="FindScaleBasedOnId"]')
        //return cy.get('#main > fdd-sections > div:nth-child(2) > div.fdd-minimums-wrap > fdd-royalty-minimums > div:nth-child(2) > fdd-royalties-rate-plan-minimums > div > table >tbody >tr>td:nth-child(5)')
    }

    // addMinimumScaleBasedOn()
    // {
    //     return cy.get('body > div:nth-child(25) >div >div.k-list-scroller > ul > li:nth-child(1)')
    // }

    selectWIBStart()
    {
        return cy.get('.k-state-selected > [data-field="WeeksInBusinessStart"]')
        //return cy.get('#main > fdd-sections > div:nth-child(2) > div.fdd-minimums-wrap > fdd-royalty-minimums > div:nth-child(2) > fdd-royalties-rate-plan-minimums > div > table >tbody >tr>td:nth-child(6)')
    }
    addWIBStartValue()
    {
        return cy.get('input#WeeksInBusinessStart')
    }
    selectWIBEnd()
    {
        return cy.get('.k-state-selected > [data-field="WeeksInBusinessEnd"]')
        //return cy.get('#main > fdd-sections > div:nth-child(2) > div.fdd-minimums-wrap > fdd-royalty-minimums > div:nth-child(2) > fdd-royalties-rate-plan-minimums > div > table >tbody >tr>td:nth-child(7)')
    }
    addWIBEndValue()
    {
        return cy.get('input#WeeksInBusinessEnd')
    }
    selectMinimumRoyaltyFee()
    {
        return cy.get('.k-state-selected > [data-field="FeeFixedRateAmount"]')
        //return cy.get('#main > fdd-sections > div:nth-child(2) > div.fdd-minimums-wrap > fdd-royalty-minimums > div:nth-child(2) > fdd-royalties-rate-plan-minimums > div > table >tbody >tr>td:nth-child(8)')
    }
    addMRFValue()
    {
        return cy.get('input#FeeFixedRateAmount')
    }
    selectFeeRate()
    {
        return cy.get('.k-state-selected > [data-field="FeeRate"]')
        //return cy.get('#main > fdd-sections > div:nth-child(2) > div.fdd-minimums-wrap > fdd-royalty-minimums > div:nth-child(2) > fdd-royalties-rate-plan-minimums > div > table >tbody >tr>td:nth-child(9)')
    }
    selectFeeRateTxtBox()
    {
       // return cy.get('input#FeeRate')

        return cy.get('input[name="FeeRate"]')
    }
    selectMinimumScaleBasedOnDD()
    {
        return cy.get('#aria_active_cell > .k-widget > .k-dropdown-wrap > .k-input')
    }
    selectGrossSalesCell()
    {
        return cy.get('.k-state-selected > [data-field="GrossSalesMinimumAmount"]')
        //return cy.get('.k-master-row > [data-field="GrossSalesMinimumAmount"]')
    }
    selectGrossSalesTxtBox()
    {
        return cy.get('#GrossSalesMinimumAmount')
    }

    getAddRollsMinBtn()
    {
        return cy.get(':nth-child(4) > .ng-isolate-scope > .ng-pristine > .k-grid > .k-grid-toolbar > button')
    }
    getRollInRangeDD()
    {
        return cy.get('.k-edit-cell > .k-widget > .k-dropdown-wrap > .k-input')
    }
    getFeeTypeCell()
    {
        return cy.get('div.ng-pristine > .k-grid > .k-selectable > tbody > .k-state-selected > [data-field="RoyaltyFeeTypeId"]')
        //return cy.get('div.ng-pristine > .k-grid > .k-selectable > tbody > .k-master-row > [data-field="RoyaltyFeeTypeId"]')
    }
    getFeeTypeDD()
    {
        //return cy.xpath('//*[@id="aria_active_cell"]/span/span/span[1]')
        return cy.xpath('//fdd-royalties-roll-in-minimums//*[@data-field="RoyaltyFeeTypeId" and @id="aria_active_cell"]//span[@class="k-input"]')
    }
    getRollsMinFeeFreqCell()
    {
        return cy.get('div.ng-pristine > .k-grid > .k-selectable > tbody > .k-state-selected > [data-field="RoyaltyPeriodFrequencyId"]')
        //return cy.get('div.ng-pristine > .k-grid > .k-selectable > tbody > .k-master-row > [data-field="RoyaltyPeriodFrequencyId"]')
    }
    getRollsMinFeeFreqDD()
    {
        return cy.xpath('//*[@id="aria_active_cell"]/span/span/span[1]')
    }
    getRollsMinScaleBasedOnCell()
    {
        return cy.get('div.ng-pristine > .k-grid > .k-selectable > tbody > .k-state-selected > [data-field="FindScaleBasedOnId"]')
        //return cy.get('div.ng-pristine > .k-grid > .k-selectable > tbody > .k-master-row > [data-field="FindScaleBasedOnId"]')
    }
    getRollsMinScaleBasedOnDD()
    {
        return cy.get('#aria_active_cell > .k-widget > .k-dropdown-wrap > .k-input')
    }
    getRollsWIBStartCell()
    {
        return cy.get('fdd-royalties-roll-in-minimums>div>div>table>tbody>tr[aria-selected="true"]>td[data-field="WeeksInBusinessStart"]')
        //return cy.get('div.ng-pristine > .k-grid > .k-selectable > tbody > .k-master-row > [data-field="WeeksInBusinessStart"]')
    }
    getRollsWIBStartTxtBBox()
    {
        return cy.get('#WeeksInBusinessStart')
    }
    getRollsWIBEndCell()
    {
        return cy.get('div.ng-pristine > .k-grid > .k-selectable > tbody > .k-state-selected > [data-field="WeeksInBusinessEnd"]')
        //return cy.get('div.ng-pristine > .k-grid > .k-selectable > tbody > .k-master-row > [data-field="WeeksInBusinessEnd"]')
    }
    getRollsWIBEndTxtBox()
    {
        return cy.get('#WeeksInBusinessEnd')
    }
    getRollsMinRoyaltyFeeCell()
    {
        return cy.get('div.ng-pristine > .k-grid > .k-selectable > tbody > .k-state-selected > [data-field="FeeFixedRateAmount"]')
        //return cy.get('div.ng-pristine > .k-grid > .k-selectable > tbody > .k-master-row > [data-field="FeeFixedRateAmount"]')
    }
    getRollsMinRoyaltyFeeTxtBox()
    {
        return cy.get('#FeeFixedRateAmount')
    }
    getRollsFeeRateCell()
    {
        return cy.get('div.ng-pristine > .k-grid > .k-selectable > tbody > .k-state-selected > [data-field="FeeRate"]')
        //return cy.get('div.ng-pristine > .k-grid > .k-selectable > tbody > .k-master-row > [data-field="FeeRate"]')
    }
    getRollsFeeRateTxtBox()
    {
        //return cy.get('#FeeRate')
        return cy.xpath('//*[contains(@kendo-grid,"rollInMinimumGrid")]//input[@data-bind="value:FeeRate"]')
    }
    getRollsGrossSalesCell()
    {
        return cy.get('div.ng-pristine > .k-grid > .k-selectable > tbody > .k-state-selected > [data-field="GrossSalesMinimumAmount"]')
        //return cy.get('div.ng-pristine > .k-grid > .k-selectable > tbody > .k-master-row > [data-field="GrossSalesMinimumAmount"]')
    }
    getRollsGrossSalesTxtBox()
    {
        return cy.get('#GrossSalesMinimumAmount')
    }

    getRatePlanMinimumsTable()
    {
        return cy.get('fdd-royalties-rate-plan-minimums.ng-isolate-scope > .k-grid > table > tbody')
    }
    getRollInMinimumsTable()
    {
        return cy.get('fdd-royalties-roll-in-minimums.ng-isolate-scope > div.ng-pristine > .k-grid > table >tbody')
    }

    getPlanIDBtn(planRowCount)
    {
        //return cy.get('button[ng-show="dataItem.DisclosureDocumentRatePlanId"]')
        return cy.xpath('//*[@id="rrp-table"]/table/tbody/tr['+planRowCount+']/td[1]/button')
    }
    
    getPlanID(rowCount)
    {
        return cy.get('#rrp-table>table>tbody>tr:nth-child('+rowCount+')>td:nth-child(1)>button>span')
    }

    getPlanIDNum(planRowCount)
    {
        return cy.xpath('//*[@id="rrp-table"]/table/tbody/tr['+planRowCount+']/td[1]/button/span')
    }

    getAddNewRatePlanLink()
    {
        return cy.get('fdd-royalties-rate-plan-items[class="ng-isolate-scope"] > div[class="pure-u-1 ng-pristine ng-valid"] > div[class="k-header k-grid-toolbar ng-scope"] > a[class="k-button k-button-icontext k-grid-add"]')
    }

    getRatePlanItemsTable()
    {
        return cy.get('#rpit-table > table > tbody')
    }
    getRatePlanItemsTableRows()
    {
        return cy.get('#rpit-table>table>tbody>tr')
    }

    getMinimumSalesTable()
    {
        return cy.get('#ms-table>table>tbody')
    }
    getMinimumSalesTableRows()
    {
        return cy.get('#ms-table>table>tbody>tr')
    }

    getRatePlanItemType()
    {
        //return cy.xpath('/html/body/div[2]/div[2]/fdd-sections/div[2]/div[3]/fdd-royalties/form/div[1]/fdd-royalties-rate-plan-items/div/div[2]/table/tbody/tr[1]/td[3]')
        return cy.get('div[ng-show="$ctrl.ratePlanItemsController && $ctrl.selectedRatePlanId"] > fdd-royalties-rate-plan-items[class="ng-isolate-scope"] > div[class="pure-u-1 ng-pristine ng-valid"] > div[id="rpit-table"] > table[class="k-selectable"] > tbody[role="rowgroup"]>tr:nth-child(1)>td:nth-child(3)')
    }

    getRatePlanItemTypeCell()
    {
        return cy.get('.ng-binding.ng-scope')
    }
    getRatePlanItemTypeDD()
    {
        return cy.get('#rpit-table_active_cell > .k-widget > .k-dropdown-wrap > .k-input')
    }

    getWIBStartCell()
    {
        return cy.get('div[ng-show="$ctrl.ratePlanItemsController && $ctrl.selectedRatePlanId"] > fdd-royalties-rate-plan-items[class="ng-isolate-scope"] > div[class="pure-u-1 ng-pristine ng-valid"] > div[id="rpit-table"] > table[class="k-selectable"] > tbody[role="rowgroup"]>tr:nth-child(1)>td:nth-child(4)')
    }
    getWIBStartTxtBx()
    {
        return cy.get('#WeeksInBusinessStart')
    }

    getWIBEndCell()
    {
        return cy.get('div[ng-show="$ctrl.ratePlanItemsController && $ctrl.selectedRatePlanId"] > fdd-royalties-rate-plan-items[class="ng-isolate-scope"] > div[class="pure-u-1 ng-pristine ng-valid"] > div[id="rpit-table"] > table[class="k-selectable"] > tbody[role="rowgroup"]>tr:nth-child(1)>td:nth-child(5)')
    }
    getWIBEndTxtBx()
    {
        return cy.get('#WeeksInBusinessEnd')
    }

    getCapitaCell()
    {
        return cy.get('div[ng-show="$ctrl.ratePlanItemsController && $ctrl.selectedRatePlanId"] > fdd-royalties-rate-plan-items[class="ng-isolate-scope"] > div[class="pure-u-1 ng-pristine ng-valid"] > div[id="rpit-table"] > table[class="k-selectable"] > tbody[role="rowgroup"]>tr:nth-child(1)>td:nth-child(6)')
    }
    getCapitaTxtBx()
    {
        return cy.get('#PerCapitaLow')
    }

    getBeginsCell()
    {
        return cy.get('div[ng-show="$ctrl.ratePlanItemsController && $ctrl.selectedRatePlanId"] > fdd-royalties-rate-plan-items[class="ng-isolate-scope"] > div[class="pure-u-1 ng-pristine ng-valid"] > div[id="rpit-table"] > table[class="k-selectable"] > tbody[role="rowgroup"]>tr:nth-child(1)>td:nth-child(7)')
    }
    getBeginsTxtBx()
    {
        return cy.get('#GrossSalesRangeLow')
    }

    getEndsCell()
    {
        return cy.get('div[ng-show="$ctrl.ratePlanItemsController && $ctrl.selectedRatePlanId"] > fdd-royalties-rate-plan-items[class="ng-isolate-scope"] > div[class="pure-u-1 ng-pristine ng-valid"] > div[id="rpit-table"] > table[class="k-selectable"] > tbody[role="rowgroup"]>tr:nth-child(1)>td:nth-child(8)')
    }
    getEndsTxtBx()
    {
        return cy.get('#GrossSalesRangeHigh')
    }

    getResRoyaltyFeeRateCell()
    {
        return cy.get('div[ng-show="$ctrl.ratePlanItemsController && $ctrl.selectedRatePlanId"] > fdd-royalties-rate-plan-items[class="ng-isolate-scope"] > div[class="pure-u-1 ng-pristine ng-valid"] > div[id="rpit-table"] > table[class="k-selectable"] > tbody[role="rowgroup"]>tr:nth-child(1)>td:nth-child(9)')
    }
    getResRoyaltyFeeRateTxtBx()
    {
        return cy.get('input[name="RoyaltyFeeRateResidential"]')
    }

    getResRoyaltyFixedAmountCell()
    {
        return cy.get('div[ng-show="$ctrl.ratePlanItemsController && $ctrl.selectedRatePlanId"] > fdd-royalties-rate-plan-items[class="ng-isolate-scope"] > div[class="pure-u-1 ng-pristine ng-valid"] > div[id="rpit-table"] > table[class="k-selectable"] > tbody[role="rowgroup"]>tr:nth-child(1)>td:nth-child(10)')
    }
    getResRoyaltyFixedAmountTxtBx()
    {
        return cy.get('#RoyaltyFeeFixedRateAmountResidential')
    }

    getComRoyaltyFeeRateCell()
    {
        return cy.get('div[ng-show="$ctrl.ratePlanItemsController && $ctrl.selectedRatePlanId"] > fdd-royalties-rate-plan-items[class="ng-isolate-scope"] > div[class="pure-u-1 ng-pristine ng-valid"] > div[id="rpit-table"] > table[class="k-selectable"] > tbody[role="rowgroup"]>tr:nth-child(1)>td:nth-child(11)')
    }
    getComRoyaltyFeeRateTxtBx()
    {
        return cy.get('input[name="RoyaltyFeeRateCommercial"]')
    }

    getComRoyaltyFixedAmountCell()
    {
        return cy.get('div[ng-show="$ctrl.ratePlanItemsController && $ctrl.selectedRatePlanId"] > fdd-royalties-rate-plan-items[class="ng-isolate-scope"] > div[class="pure-u-1 ng-pristine ng-valid"] > div[id="rpit-table"] > table[class="k-selectable"] > tbody[role="rowgroup"]>tr:nth-child(1)>td:nth-child(12)')
    }
    getComRoyaltyFixedAmountTxtBx()
    {
        return cy.get('#RoyaltyFeeFixedRateAmountCommercial')
    }

    getResAdFeeRateCell()
    {
        return cy.get('div[ng-show="$ctrl.ratePlanItemsController && $ctrl.selectedRatePlanId"] > fdd-royalties-rate-plan-items[class="ng-isolate-scope"] > div[class="pure-u-1 ng-pristine ng-valid"] > div[id="rpit-table"] > table[class="k-selectable"] > tbody[role="rowgroup"]>tr:nth-child(1)>td:nth-child(13)')
    }
    getResAdFeeRateTxtBx()
    {
        return cy.get('input[name="AdFeeRateResidential"]')
    }

    getResAdFixedAmountCell()
    {
        return cy.get('div[ng-show="$ctrl.ratePlanItemsController && $ctrl.selectedRatePlanId"] > fdd-royalties-rate-plan-items[class="ng-isolate-scope"] > div[class="pure-u-1 ng-pristine ng-valid"] > div[id="rpit-table"] > table[class="k-selectable"] > tbody[role="rowgroup"]>tr:nth-child(1)>td:nth-child(14)')
    }
    getResAdFixedAmountTxtBx()
    {
        return cy.get('#AdFeeFixedRateAmountResidential')
    }

    getComAdFeeRateCell()
    {
        return cy.get('div[ng-show="$ctrl.ratePlanItemsController && $ctrl.selectedRatePlanId"] > fdd-royalties-rate-plan-items[class="ng-isolate-scope"] > div[class="pure-u-1 ng-pristine ng-valid"] > div[id="rpit-table"] > table[class="k-selectable"] > tbody[role="rowgroup"]>tr:nth-child(1)>td:nth-child(15)')
    }
    getComAdFeeRateTxtBx()
    {
        return cy.get('input[name="AdFeeRateCommercial"]')
    }

    getComAdFixedAmountCell()
    {
        return cy.get('div[ng-show="$ctrl.ratePlanItemsController && $ctrl.selectedRatePlanId"] > fdd-royalties-rate-plan-items[class="ng-isolate-scope"] > div[class="pure-u-1 ng-pristine ng-valid"] > div[id="rpit-table"] > table[class="k-selectable"] > tbody[role="rowgroup"]>tr:nth-child(1)>td:nth-child(16)')
    }
    getComAdFixedAmountTxtBx()
    {
        return cy.get('#AdFeeFixedRateAmountCommercial')
    }
    getTAFSFeeRateCell()
    {
        return cy.get('div[ng-show="$ctrl.ratePlanItemsController && $ctrl.selectedRatePlanId"] > fdd-royalties-rate-plan-items[class="ng-isolate-scope"] > div[class="pure-u-1 ng-pristine ng-valid"] > div[id="rpit-table"] > table[class="k-selectable"] > tbody[role="rowgroup"]>tr:nth-child(1)>td:nth-child(17)')
    }
    getTAFSFeeRateTxtBx()
    {
        return cy.get('input[name="TAFSFeeRate"]')
    }
    getTAFSFixedAmountCell()
    {
        return cy.get('div[ng-show="$ctrl.ratePlanItemsController && $ctrl.selectedRatePlanId"] > fdd-royalties-rate-plan-items[class="ng-isolate-scope"] > div[class="pure-u-1 ng-pristine ng-valid"] > div[id="rpit-table"] > table[class="k-selectable"] > tbody[role="rowgroup"]>tr:nth-child(1)>td:nth-child(18)')
    }
    getTAFSFixedAmountTxtBx()
    {
        return cy.get('#TAFSFeeFixedRateAmount')
    }
    getTechFeeRateCell()
    {
        return cy.get('div[ng-show="$ctrl.ratePlanItemsController && $ctrl.selectedRatePlanId"] > fdd-royalties-rate-plan-items[class="ng-isolate-scope"] > div[class="pure-u-1 ng-pristine ng-valid"] > div[id="rpit-table"] > table[class="k-selectable"] > tbody[role="rowgroup"]>tr:nth-child(1)>td:nth-child(19)')
    }
    getTechFeeRateTxtBx()
    {
        return cy.get('input[name="TechnologyFeeRate"]')
    }
    getTechFeeFixedAmountCell()
    {
        return cy.get('div[ng-show="$ctrl.ratePlanItemsController && $ctrl.selectedRatePlanId"] > fdd-royalties-rate-plan-items[class="ng-isolate-scope"] > div[class="pure-u-1 ng-pristine ng-valid"] > div[id="rpit-table"] > table[class="k-selectable"] > tbody[role="rowgroup"]>tr:nth-child(1)>td:nth-child(20)')
    }
    getTechFeeFixedAmountTxtBx()
    {
        return cy.get('#TechnologyFeeFixedRateAmount')
    }
    getRatePlanInitialIdCell()
    {
        return cy.xpath('/html/body/div[2]/div[2]/fdd-sections/div[2]/div[3]/fdd-royalties/form/div[1]/fdd-royalties-rate-plan-items/div/div[2]/table/tbody/tr[1]/td[2]')
    }
    getNewRowRatePlanItemTable()
    {
        return cy.xpath('/html/body/div[2]/div[2]/fdd-sections/div[2]/div[3]/fdd-royalties/form/div[1]/fdd-royalties-rate-plan-items/div/div[2]/table/tbody/tr[1]')
    }

    getMinSalesAddRowBtn()
    {
        return cy.get(':nth-child(2) > .k-grid-toolbar > .k-grid-add')
    }

    getMinWIBStartCell(rowIndex)
    {
        return cy.xpath('//*[@id="ms-table"]/table/tbody/tr['+rowIndex+']/td[3]')
    }
    getMinWIBStartTxtBox()
    {
        return cy.get('#WeeksInBusinessStart')
    }

    getMinWIBEndCell(rowIndex)
    {
        return cy.xpath('//*[@id="ms-table"]/table/tbody/tr['+rowIndex+']/td[4]')
    }
    getMinWIBEndTxtBox()
    {
        return cy.get('#WeeksInBusinessEnd')
    }

    getMinRoyaltyFeeCell(rowIndex)
    {
        return cy.xpath('//*[@id="ms-table"]/table/tbody/tr['+rowIndex+']/td[5]')
    }
    getMinRoyaltyFeeTxtBox()
    {
        return cy.get('#RoyaltyFeeMinimumFixedRateAmount')
    }

    getMinAddFeeCell(rowIndex)
    {
        return cy.xpath('//*[@id="ms-table"]/table/tbody/tr['+rowIndex+']/td[6]')
    }
    getMinAddFeeTxtBox()
    {
        return cy.get('#AdFeeMinimumFixedRateAmount')
    }

    getGrossSalesMinAmtCell(rowIndex)
    {
        return cy.xpath('//*[@id="ms-table"]/table/tbody/tr['+rowIndex+']/td[7]')
    }
    getGrossSalesMinAmtTxtBox()
    {
        return cy.get('#NetSalesMinimumAmount')
    }

    getMinFeeFreqCell(rowIndex)
    {
        return cy.xpath('//*[@id="ms-table"]/table/tbody/tr['+rowIndex+']/td[8]')
    }
    getMinFeeFreqDD()
    {
        return cy.get('td[id="ms-table_active_cell"] > span[class="k-widget k-dropdown"]')
    }

    getMinScaleBasedCell(rowIndex)
    {
        return cy.xpath('//*[@id="ms-table"]/table/tbody/tr['+rowIndex+']/td[9]')
    }
    getMinScaleBasedDD()
    {
        return cy.get('td[id="ms-table_active_cell"] > span[class="k-widget k-dropdown"]')
    }
    getRatePlanItemsTableFirstRecord(){
        return cy.get('#rpit-table>table>tbody>tr:nth-child(1)>td:nth-child(1)')
    }
    getTableHeaderResRoyaltyFixedAmount()
    {
        return cy.get('div[kendo-grid="$ctrl.rollInRateGrids[dataItem.uid]"]>table>thead>tr>th:nth-child(6)')
        
    }

    getTableHeaderComRoyaltyFeeRate()
    {
       return cy.xpath('//*[@id="rpit-table"]//*[@data-field="RoyaltyFeeRateCommercial"]')
        // return cy.get('div[kendo-grid="$ctrl.serviceCategoryGrid[dataItem.uid]"]>table>thead>tr>th:nth-child(6)')
    }

    getTableHeaderFeeRate()
    {
        return cy.get('div>fdd-royalties-rate-plan-minimums>div>table>thead>tr>th>.k-link')
    }

    getRatePlanMinAddRowBtn()
    {
        return cy.get('fdd-royalties-rate-plan-minimums > div >div > button')
    }
    
}

export default FDDManagementPage;
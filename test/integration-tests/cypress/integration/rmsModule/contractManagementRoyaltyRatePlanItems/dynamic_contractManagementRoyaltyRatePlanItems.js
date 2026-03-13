/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import SideBar from '../../../support/page-objects/sideBar';
import ContractManagementPage from '../../../support/page-objects/contractManagementPage';

const sideBar = new SideBar();
const contractManagementPage = new ContractManagementPage();

let data = {};
let dataId=null

beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function()
    {
        cy.login(Cypress.env('USER_ID'),Cypress.env('PASSWORD'))
    })
    cy.fixture('contractManagementCopyContractData').then(function(jsonData)
    {
        data = jsonData
    })
    
});

Given('Navigate to Royalty Rate plan Items Grid', () => {
    sideBar.getMenuButton().click()
    sideBar.getRMSMenu().click({force:true}) 
    sideBar.getContractMMenu().click({ force: true}).wait(5000) 

    var concept = data.concept
    var franchisor = data.franchisor
    var franchise = data.franchise
    var royaltyContractId = data.royaltyContractId

    cy.selectContract(concept,franchisor,franchise).then(function() 
    {
       // cy.wait(5000)
        contractManagementPage.getContractRowID(royaltyContractId).click({force:true}).wait(3000)
        contractManagementPage.getRoyaltiesTab().click()
        contractManagementPage.getPlanID(1).click()
    })
});
  
When('Add new rate plan Item', () => {
    var ratePlanItemType = data.ratePlanItemType
    var wibStart = data.WIBStart
    var wibEnd = data.WIBEnd
    var scaleBegins = data.scaleBegins
    var scaleEnds = data.scaleEnds

    cy.wait(5000)
    contractManagementPage.getAddRRPItemsBtn().click({force:true}).wait(3000)
    
    cy.get('#rrp-table > table > tbody > tr').then(rows=>{
    const index=rows.length

       //RoyaltyPlanItemType
    cy.SelectRoyaltyPlanItemType(ratePlanItemType, index)
       //WIB Start.
    cy.AddRoyaltyItemWIB("WIB Start",index,"weeksInBusinessStart",wibStart)
       //WIB End
    cy.AddRoyaltyItemWIB("WIB End",index,"weeksInBusinessEnd",wibEnd)
        //Sales Scale Begins
    cy.AddRoyaltyItemSalesScaleAmount("Sales Scale Begins",index,'#grossSalesRangeLow',scaleBegins)
        //Sales Scale Ends
    cy.AddRoyaltyItemSalesScaleAmount("Sales Scale Ends",index,'#grossSalesRangeHigh',scaleEnds)
    contractManagementPage.getSaveBtnRoyatiesTab().click({force:true}).wait(8000)
    })
});

Then('Verify Royalty Rate plan Item added successfully', () => {
    var expRatePlanItemType = data.ratePlanItemType
    var expWIBStart = data.WIBStart
    var expWIBEnd = data.WIBEnd
    var expSalesScaleBegin = data.scaleBegins
    var expSalesScaleEnd = data.scaleEnds
    cy.reload()
    contractManagementPage.getPlanID(1).click()
    cy.get('#rpit-table > table').scrollIntoView()
    
    cy.get('#rpit-table > table > tbody > tr').then(rows=>{
    const index=rows.length    
        //Rate plan Item Type
    cy.VerifyRoyaltyPlanItemType("Rate Plan Item Type",index, expRatePlanItemType)
        //WIB Start
    cy.VerifyWIBStartEndValue("WIB Start",index,expWIBStart)
         //WIB End
    cy.VerifyWIBStartEndValue("WIB End",index,expWIBEnd)
        //Sales Scale Begins
    cy.VerifySalesScaleValue("Sales Scale Begins",index,expSalesScaleBegin)
         //Sales Scale Ends
    cy.VerifySalesScaleValue("Sales Scale Ends",index,expSalesScaleEnd)
    })
});

  
When('Update existing rate plan Item', () => {
        
    cy.wait(5000)
    cy.get('#rpit-table > table > tbody > tr').then(rows=>{
    const index=rows.length
    var ratePlanItemType = data.newRatePlanItemType
    var wibStart = data.newWIBStart
    var wibEnd = data.newWIBEnd
    var scaleBegins = data.newscaleBegins
    var scaleEnds = data.newscaleEnds

    cy.get('#rpit-table > table').scrollIntoView()
       //Rate plan Item Type
    cy.SelectRoyaltyPlanItemType(ratePlanItemType, index)
       //WIB Start.
    cy.AddRoyaltyItemWIB("WIB Start",index,"weeksInBusinessStart",wibStart)
        //WIB End
    cy.AddRoyaltyItemWIB("WIB End",index,"weeksInBusinessEnd",wibEnd)
        //Sales Scale Begins
    cy.AddRoyaltyItemSalesScaleAmount("Sales Scale Begins",index,'#grossSalesRangeLow',scaleBegins)
       //Sales Scale Ends
    cy.AddRoyaltyItemSalesScaleAmount("Sales Scale Ends",index,'#grossSalesRangeHigh',scaleEnds)
    contractManagementPage.getSaveBtnRoyatiesTab().click({force:true}).wait(6000)
    })
});

Then('Verify Royalty Rate plan Items are Updated successfully', () => {
    var expRatePlanItemType = data.newRatePlanItemType
    var expWIBStart = data.newWIBStart
    var expWIBEnd = data.newWIBEnd
    var expSalesScaleBegin = data.newscaleBegins
    var expSalesScaleEnd = data.expnewscaleEnds

    cy.reload()
    contractManagementPage.getPlanID(1).click()
    cy.get('#rpit-table > table').scrollIntoView()
    
    cy.get('#rpit-table > table > tbody > tr').then(rows=>{
    const index=rows.length    
        //Rate plan Item Type
    cy.VerifyRoyaltyPlanItemType("Rate Plan Item Type",index, expRatePlanItemType)
        //WIB Start
    cy.VerifyWIBStartEndValue("WIB Start",index,expWIBStart)
         //WIB End
    cy.VerifyWIBStartEndValue("WIB End",index,expWIBEnd)
        //Sales Scale Begins
    cy.VerifySalesScaleValue("Sales Scale Begins",index,expSalesScaleBegin)
         //Sales Scale Ends
    cy.VerifySalesScaleValue("Sales Scale Ends",index,expSalesScaleEnd)
         
    })
});



Then('Delete and Verify Royalty Rate plan Item is deleted successfully', () => {
        
    cy.wait(5000)
    cy.get('#rpit-table > table > tbody > tr').then(rows=>{
    const index=rows.length
    cy.get('#rpit-table > table').scrollIntoView()
    cy.get('#rpit-table > table > thead > tr > th').contains("ID").invoke('index').then(colID=>{
    cy.get("#rpit-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).then(id=>{
    dataId=id.text()
    cy.log(dataId)
        //Click Delete 
    cy.get("#rpit-table > table > tbody > tr:nth-child("+index+")").find('td').last().click()
    contractManagementPage.getSaveBtnRoyatiesTab().click({force:true}).wait(6000)
        //Verify rate plan is deleted or not
    cy.reload()
    contractManagementPage.getPlanID(1).click()
    cy.get("#rpit-table > table > tbody > tr")
        Cypress.on('fail', (error, runnable)=>{
            if(error.message.includes('Expected to find element: tr, but never found it')){
                cy.log("Row delete successfully")
                    }
                    else
                        cy.get("#rpit-table > table > tbody > tr").last().find('td').eq(colID).should('not.contain',dataId)
                    }) 
                cy.get("#rpit-table > table > tbody > tr").last().find('td').eq(colID).should('not.contain',dataId)
                })
            })
        })
    });

When('invalid {string} and {string} is added to the {string} and {string} in {string} and {string}', (wibInvaliddata,saleInvalidData,wibField,saleField,wibLocator,saleLocator) => {
    var expRatePlanItemType = data.ratePlanItemType
    
    cy.reload()
    contractManagementPage.getPlanID(1).click()
    cy.get('#rpit-table > table').scrollIntoView()
        
    cy.get('#rpit-table > table > tbody > tr').then(rows=>{
    const index=rows.length 
    cy.wait(2000)   
    cy.AddRoyaltyItemWIB(wibField,index,wibLocator,wibInvaliddata)
    cy.wait(2000)
    cy.AddRoyaltyItemSalesScaleAmount(saleField,index,saleLocator,saleInvalidData)
    contractManagementPage.getSaveBtnRoyatiesTab().click({force:true}).wait(6000)
    });
});

And('invalid {string} and {string} is added',(invalidRoyaltyFixedRateAmount,invalidAdFeeFixedRateAmount)=>{
    cy.get('#rpit-table > table > tbody > tr').then(rows=>{
        const index=rows.length
    //get the royalty rate plan item id
        cy.get('#rpit-table > table > thead > tr > th').contains("ID").invoke('index').then(colID=>{
            cy.get("#rpit-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).then(id=>{
                cy.log(id)
                dataId=id.text()
                cy.log(dataId) 
                cy.wait(2000) 
                cy.get('#rpit-table > table > tbody > tr:nth-child('+index+') > td.k-hierarchy-cell >a').click({force:true})
                cy.wait(2000) 
    contractManagementPage.getRollInRoyaltyFeeFixedRateAmount().type('{selectall}{backspace}').focused().type(invalidRoyaltyFixedRateAmount,{force:true})
    contractManagementPage.getRollInAdFeeFixedRateAmount().type('{selectall}{backspace}').focused().type(invalidAdFeeFixedRateAmount,{force:true})
            })
        })
    })
})
    
Then('Proper {string} and {string} and {string} and {string} is displayed', (wibValidationMsg,salesValidationMsg,rollInRoylatyValidationMsg,rollInAdFeeValidationMsg) => {
    cy.on('window:alert',(t)=>{
        expect(t).to.contains(wibValidationMsg)
    });
    cy.on('window:alert',(t)=>{
        expect(t).to.contains(salesValidationMsg)
    });
    cy.on('window:alert',(t)=>{
        expect(t).to.contains(rollInRoylatyValidationMsg)
    });
    cy.on('window:alert',(t2)=>{
        expect(t).to.contains(rollInAdFeeValidationMsg)
    });
});

When('New service category is added', () => {
    var serviceCategory = data.serviceCategory
    var serviceCategoryType = data.serviceCategoryType
    var resRoyaltyFeeRate = data.resRoyaltyFeeRate
    var comRoyaltyFeeRate = data.comRoyaltyFeeRate
    var resAddFeeRate = data.resAddFeeRate
    var comAddFeeRate = data.comAddFeeRate
    var tafsFeeRate = data.tafsFeeRate
    var techFeeRate = data.techFeeRate

    cy.reload()
    contractManagementPage.getPlanID(1).click()
    cy.get('#rpit-table > table').scrollIntoView()
    cy.get('#rpit-table > table > tbody > tr').then(rows=>{
        const index=rows.length
    //get the royalty rate plan item id
        cy.get('#rpit-table > table > thead > tr > th').contains("ID").invoke('index').then(colID=>{
            cy.get("#rpit-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).then(id=>{
                cy.log(id)
                dataId=id.text()
                cy.log(dataId) 
                cy.wait(2000)
                    //click on royalty rate plan item id
               // contractManagementPage.getRRPID(index).click()  
                cy.get('#rpit-table > table > tbody > tr:nth-child('+index+') > td.k-hierarchy-cell >a').click({force:true}).wait(1000)
                cy.waitUntil(() =>contractManagementPage.getAddServiceCatGridBtn().should('be.visible'))
                cy.wait(5000)                
                contractManagementPage.getAddServiceCatGridBtn().click({force:true}).wait(3000)
                /* cy.get('#sc-table > table > tbody > tr').then(rows=>{
                    const index1=rows.length
                    cy.log(index1) */
                    // select service category 
                    cy.SelectServiceCategory("Service Category", 1, serviceCategory)
                    // select service category type
                    cy.SelectServiceCategoryType("Service Category Type", 1, serviceCategoryType)
                    // add res royalty fee rate
                    cy.AddServiceFeeRate("Res Royalty Fee Rate", 1, "royaltyFeeRateResidential",resRoyaltyFeeRate)
                    // add com royalty fee rate
                    cy.AddServiceFeeRate("Com Royalty Fee Rate", 1, "royaltyFeeRateCommercial",comRoyaltyFeeRate)
                    // add res add fee rate
                    cy.AddServiceFeeRate("Res Ad Fee Rate", 1, "adFeeRateResidential",resAddFeeRate)
                    // add com add fee rate
                    cy.AddServiceFeeRate("Com Ad Fee Rate", 1, "adFeeRateCommercial",comAddFeeRate)
                    // add tafs fee rate
                    cy.AddServiceFeeRate("TAFS Fee Rate", 1, "tafsFeeRate",tafsFeeRate)
                    // add tech fee rate
                    cy.AddServiceFeeRate("Tech Fee Rate", 1, "technologyFeeRate",techFeeRate)
                    contractManagementPage.getSaveBtnRoyatiesTab().click().wait(8000)
                    })
                })
            })                              
    });

Then('Verify Service category added successfully', () => {
    var serviceCategory = data.serviceCategory
    var serviceCategoryType = data.serviceCategoryType
    var resRoyaltyFeeRate = data.resRoyaltyFeeRate
    var comRoyaltyFeeRate = data.comRoyaltyFeeRate
    var resAddFeeRate = data.resAddFeeRate
    var comAddFeeRate = data.comAddFeeRate
    var tafsFeeRate = data.tafsFeeRate
    var techFeeRate = data.techFeeRate
    var expserviceCategory = data.expserviceCategory
    var expserviceCategoryType = data.expserviceCategoryType
    var expresRoyaltyFeeRate = data.expresRoyaltyFeeRate
    var expcomRoyaltyFeeRate = data.expcomRoyaltyFeeRate
    var expresAddFeeRate = data.expresAddFeeRate
    var expcomAddFeeRate = data.expcomAddFeeRate
    var exptafsFeeRate = data.exptafsFeeRate
    var exptechFeeRate = data.exptechFeeRate
    cy.reload()
    contractManagementPage.getPlanID(1).click()
    cy.get('#rpit-table > table').scrollIntoView()
    
    cy.get('#rpit-table > table > tbody > tr').then(rows=>{
        const index=rows.length
    //get the royalty rate plan item id
        cy.get('#rpit-table > table > thead > tr > th').contains("ID").invoke('index').then(colID=>{
            cy.get("#rpit-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).then(id=>{
                cy.log(id)
                dataId=id.text()
                cy.log(dataId)
                cy.wait(1000)
                //click on royalty rate plan item id
               // contractManagementPage.getRRPID(index).click()
                cy.get('#rpit-table > table > tbody > tr:nth-child('+index+') > td.k-hierarchy-cell >a').click({force:true}).wait(1000)
                cy.waitUntil(() =>contractManagementPage.getAddServiceCatGridBtn().should('be.visible'))
                cy.wait(5000) 
                cy.get('td.k-detail-cell > div > div:nth-child(4) > table > tbody > tr').then(rows=>{
                    const index1=rows.length
                    cy.log(index1)
                    cy.wait(5000)
            //Verify Service Category records
                    cy.VerifyServiceCategoryRecords(index1, expserviceCategory, expserviceCategoryType,expresRoyaltyFeeRate,expcomRoyaltyFeeRate,expresAddFeeRate,expcomAddFeeRate,exptafsFeeRate,exptechFeeRate)
                    })
                })
          })
    })
});


When('New service category is updated', () => {
    var serviceCategory1 = data.serviceCategory1
    var serviceCategoryType1 = data.serviceCategoryType1
    var resRoyaltyFeeRate1 = data.resRoyaltyFeeRate1
    var comRoyaltyFeeRate1 = data.comRoyaltyFeeRate1
    var resAddFeeRate1 = data.resAddFeeRate1
    var comAddFeeRate1 = data.comAddFeeRate1
    var tafsFeeRate1 = data.tafsFeeRate1
    var techFeeRate1 = data.techFeeRate1
    cy.reload()
    contractManagementPage.getPlanID(1).click()
    cy.get('#rpit-table > table').scrollIntoView()
    
    cy.get('#rpit-table > table > tbody > tr').then(rows=>{
        const index=rows.length
        //get the royalty rate plan item id
            cy.get('#rpit-table > table > thead > tr > th').contains("ID").invoke('index').then(colID=>{
                cy.get("#rpit-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).then(id=>{
                    cy.log(id)
                    dataId=id.text()
                    cy.log(dataId)
                    cy.wait(1000)
                    //click on royalty rate plan item id
                    //contractManagementPage.getRRPID(index).click()
                    cy.get('#rpit-table > table > tbody > tr:nth-child('+index+') > td.k-hierarchy-cell >a').click({force:true}).wait(1000)
                    cy.waitUntil(() =>contractManagementPage.getAddServiceCatGridBtn().should('be.visible'))
                    cy.wait(5000) 
                    cy.get('td.k-detail-cell > div > div:nth-child(4) > table > tbody > tr').then(rows=>{
                        const index1=rows.length
                        cy.log(index1)
                        cy.wait(5000)

                        cy.SelectServiceCategory("Service Category", index1, serviceCategory1)
                        // select service category type
                        cy.SelectServiceCategoryType("Service Category Type", index1, serviceCategoryType1)
                        // add res royalty fee rate
                        cy.AddServiceFeeRate("Res Royalty Fee Rate", index1, "royaltyFeeRateResidential",resRoyaltyFeeRate1)
                        // add com royalty fee rate
                        cy.AddServiceFeeRate("Com Royalty Fee Rate", index1, "royaltyFeeRateCommercial",comRoyaltyFeeRate1)
                        // add res add fee rate
                        cy.AddServiceFeeRate("Res Ad Fee Rate", index1, "adFeeRateResidential",resAddFeeRate1)
                        // add com add fee rate
                        cy.AddServiceFeeRate("Com Ad Fee Rate", index1, "adFeeRateCommercial",comAddFeeRate1)
                        // add tafs fee rate
                        cy.AddServiceFeeRate("TAFS Fee Rate", index1, "tafsFeeRate",tafsFeeRate1)
                        // add tech fee rate
                        cy.AddServiceFeeRate("Tech Fee Rate", index1, "technologyFeeRate",techFeeRate1)
                        contractManagementPage.getSaveBtnRoyatiesTab().click().wait(8000)
                    })
                })
            })
    })
});

Then('Verify Service category updated successfully', () => {
    var serviceCategory1 = data.serviceCategory1
    var serviceCategoryType1 = data.serviceCategoryType1
    var resRoyaltyFeeRate1 = data.resRoyaltyFeeRate1
    var comRoyaltyFeeRate1 = data.comRoyaltyFeeRate1
    var resAddFeeRate1 = data.resAddFeeRate1
    var comAddFeeRate1 = data.comAddFeeRate1
    var tafsFeeRate1 = data.tafsFeeRate1
    var techFeeRate1 = data.techFeeRate1
    var expserviceCategory1 = data.expserviceCategory1
    var expserviceCategoryType1 = data.expserviceCategoryType1
    var expresRoyaltyFeeRate1 = data.expresRoyaltyFeeRate1
    var expcomRoyaltyFeeRate1 = data.expcomRoyaltyFeeRate1
    var expresAddFeeRate1 = data.expresAddFeeRate1
    var expcomAddFeeRate1 = data.expcomAddFeeRate1
    var exptafsFeeRate1 = data.exptafsFeeRate1
    var exptechFeeRate1 = data.exptechFeeRate1
    cy.reload()
    contractManagementPage.getPlanID(1).click()
    cy.get('#rpit-table > table').scrollIntoView()
    
    cy.get('#rpit-table > table > tbody > tr').then(rows=>{
        const index=rows.length
    
        //get the royalty rate plan item id
        cy.get('#rpit-table > table > thead > tr > th').contains("ID").invoke('index').then(colID=>{
            cy.get("#rpit-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).then(id=>{
                cy.log(id)
                dataId=id.text()
                cy.log(dataId)
                cy.wait(1000)    
                //click on royalty rate plan item id
                //contractManagementPage.getRRPID(index).click()
                cy.get('#rpit-table > table > tbody > tr:nth-child('+index+') > td.k-hierarchy-cell >a').click({force:true}).wait(1000)
                cy.waitUntil(() =>contractManagementPage.getAddServiceCatGridBtn().should('be.visible'))
                cy.wait(5000) 
                cy.get('td.k-detail-cell > div > div:nth-child(4) > table > tbody > tr').then(rows=>{
                    const index1=rows.length
                    cy.log(index1)
                    cy.wait(5000)
                //Verify Service Category records
                    cy.VerifyServiceCategoryRecords(index1, expserviceCategory1, expserviceCategoryType1,expresRoyaltyFeeRate1,expcomRoyaltyFeeRate1,expresAddFeeRate1,expcomAddFeeRate1,exptafsFeeRate1,exptechFeeRate1)
                    })
                })
            })
    })
})

When('Service Category and Service category type is not selected',()=>{
    cy.get('#rpit-table > table > tbody > tr').then(rows=>{
        const index=rows.length
    //get the royalty rate plan item id
        cy.get('#rpit-table > table > thead > tr > th').contains("ID").invoke('index').then(colID=>{
            cy.get("#rpit-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).then(id=>{
                cy.log(id)
                dataId=id.text()
                cy.log(dataId) 
         
                cy.wait(2000) 
                cy.get('#rpit-table > table > tbody > tr:nth-child('+index+') > td.k-hierarchy-cell >a').click({force:true})
                cy.wait(2000)  
                contractManagementPage.getAddServiceCatGridBtn().click({force:true}).wait(3000)
                contractManagementPage.getSaveBtnRoyatiesTab().click().wait(6000)
            })
        })
    })
})

Then('verify the error message is displayed for service category mandatory fields',()=>{
    cy.on('window:confirm',(t)=>{
        expect(t).to.contains('Royalty Service Category is required in Service Category Grid')
        expect(t).to.contains('Royalty Service Category Type is required in Service Category Grid')
    })
   contractManagementPage.getValidationPopUpCloseBtn().click()
})

When('fee rate is more than 10 percent',()=>{
    cy.wait(2000)
   /*  cy.get('#rpit-table > table > tbody > tr').then(rows=>{
        const index=rows.length
    //get the royalty rate plan item id
        cy.get('#rpit-table > table > thead > tr > th').contains("ID").invoke('index').then(colID=>{
            cy.get("#rpit-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).then(id=>{
                cy.log(id)
                dataId=id.text()
                cy.log(dataId) 
         
                cy.wait(2000) 
                cy.get('#rpit-table > table > tbody > tr:nth-child('+index+') > td.k-hierarchy-cell >a').click({force:true})
                cy.wait(2000)  
                contractManagementPage.getAddServiceCatGridBtn().click({force:true}).wait(3000) */
              cy.xpath('(//*[contains(@options,"GetServiceCategroyGridOptions")]//tr)[2]/td[2]').click({force:true})
               cy.xpath('//li[@role="option"]/span[contains(text(),"MHM - Dump Charge")]').click({force:true})
               cy.xpath('(//*[contains(@options,"GetServiceCategroyGridOptions")]//tr)[2]/td[3]').click({force:true})
               cy.xpath('//li[@role="option" and contains(text(),"Standard Service Category")]').click({force:true}) 
               cy.xpath('(//*[contains(@options,"GetServiceCategroyGridOptions")]//tr)[2]/td[4]').type('{selectall}{backspace}').type(1)
                contractManagementPage.getSaveBtnRoyatiesTab().click().wait(6000)
            })


Then('Verify warning message is displayed and the rate is saved',()=>{
    cy.on('window:confirm',(t)=>{
        expect(t).to.contains('Warning! adFeeRateResidential value above 10%')
    })
    contractManagementPage.getSaveBtnRoyatiesTab().click().wait(6000)
    cy.get('#rpit-table > table > tbody > tr').then(rows=>{
        const index=rows.length
    //get the royalty rate plan item id
        cy.get('#rpit-table > table > thead > tr > th').contains("ID").invoke('index').then(colID=>{
            cy.get("#rpit-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).then(id=>{
                cy.log(id)
                dataId=id.text()
                cy.log(dataId) 
         
                cy.wait(2000) 
                cy.get('#rpit-table > table > tbody > tr:nth-child('+index+') > td.k-hierarchy-cell >a').click({force:true})
                cy.wait(2000) 
                cy.VerifySpecificCategoryRates(3,'MHM - Dump Charge','100.0')
            })
        })
    })
})

Then('Delete and Verify Service category deleted successfully', () => {
        
    cy.reload()
    contractManagementPage.getPlanID(1).click()
    cy.get('#rpit-table > table').scrollIntoView()
    
    cy.get('#rpit-table > table > tbody > tr').then(rows=>{
        const index=rows.length
    
        //get the royalty rate plan item id
            cy.get('#rpit-table > table > thead > tr > th').contains("ID").invoke('index').then(colID=>{
                cy.get("#rpit-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).then(id=>{
                    cy.log(id)
                    dataId=id.text()
                    cy.log(dataId)
                    cy.wait(1000)
                    //click on royalty rate plan item id
                    cy.get('#rpit-table > table > tbody > tr:nth-child('+index+') > td.k-hierarchy-cell >a').click({force:true}).wait(1000)
                    //contractManagementPage.getRRPID(index).click()
                    cy.waitUntil(() =>contractManagementPage.getAddServiceCatGridBtn().should('be.visible'))
                    cy.wait(5000) 
                    cy.get('td.k-detail-cell > div > div:nth-child(4) > table > tbody > tr').then(rows=>{
                        const index1=rows.length
                        cy.log(index1)
                        cy.wait(5000)
                        cy.get("td.k-detail-cell > div > div:nth-child(4) > table > tbody > tr:nth-child("+index1+")").find('td').last().click()
                        contractManagementPage.getSaveBtnRoyatiesTab().click({force:true}).wait(7000)
        
                        //Verify rate plan is deleted or not
                        cy.reload()
                       // contractManagementPage.getPlanID(1).click()
                        cy.get("td.k-detail-cell > div > div:nth-child(4) > table > tbody > tr")
                        Cypress.on('fail', (error, runnable)=>{
                            if(error.message.includes('Expected to find element: tr, but never found it')){
                                cy.log("Row delete successfully")
                            }
                            else
                            
                                cy.get("td.k-detail-cell > div > div:nth-child(4) > table > tbody > tr").last().find('td').eq(colID).should('not.contain',dataId)
                        }) 
    
                        cy.get("td.k-detail-cell > div > div:nth-child(4) > table > tbody > tr").last().find('td').eq(colID).should('not.contain',dataId)
                    })
            })  
        })
    })
});

And('Add All Categories clicked and fee rate added', () => {
    var resAddFeeRate = data.resAddFeeRate
    var comAddFeeRate = data.comAddFeeRate
    var resRoyaltyFeeRate = data.resRoyaltyFeeRate
    var comRoyaltyFeeRate = data.comRoyaltyFeeRate
    var resFafsFeeRate = data.resTafsFee1
    var comFafsFeeRate = data.comTafsFee1
    var resTechFeeRate = data.resTechFee1
    var comTechFeeRate = data.comTechFee1

    cy.reload()
    contractManagementPage.getPlanID(1).click()
    cy.get('#rpit-table > table').scrollIntoView()
    cy.get('#rpit-table > table > tbody > tr').then(rows=>{
        const index=rows.length
    //get the royalty rate plan item id
        cy.get('#rpit-table > table > thead > tr > th').contains("ID").invoke('index').then(colID=>{
            cy.get("#rpit-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).then(id=>{
                cy.log(id)
                dataId=id.text()
                cy.log(dataId) 
                    //click on royalty rate plan item id
                //contractManagementPage.getRRPID(index).click()  
                cy.wait(2000) 
                cy.get('#rpit-table > table > tbody > tr:nth-child('+index+') > td.k-hierarchy-cell >a').click({force:true})
                cy.wait(2000) 
                cy.waitUntil(() =>contractManagementPage.getAddAllServiceCatGridBtn().should('be.visible'))
                contractManagementPage.getAddAllServiceCatGridBtn().scrollIntoView().click({force:true}).wait(1000)
                //cy.get('div.k-window-content > div > div > div.k-grid-content.k-auto-scrollable > table > tbody > tr:nth-child(1) > td:nth-child(3)').type('100')
                contractManagementPage.getAdFeeRateComInAddAllServiceCatPopUp().type(comAddFeeRate)
                contractManagementPage.getAdFeeRateResInAddAllServiceCatPopUp().type(resAddFeeRate)
                contractManagementPage.getRoyaltyFeeRateComInAddAllServiceCatPopUp().type(comRoyaltyFeeRate)
                contractManagementPage.getRoyaltyFeeRateResInAddAllServiceCatPopUp().type(resRoyaltyFeeRate)
                contractManagementPage.getTafsFeeRateComInAddAllServiceCatPopUp().type(comFafsFeeRate)
                contractManagementPage.getTafsFeeRateResInAddAllServiceCatPopUp().type(resFafsFeeRate)
                contractManagementPage.getTechFeeRateComInAddAllServiceCatPopUp().type(comTechFeeRate)
                contractManagementPage.getTechFeeRateResInAddAllServiceCatPopUp().type(resTechFeeRate)
              //  cy.pause()
                cy.get('[data-title="Row No."]').click()
              //  cy.pause()
                contractManagementPage.getSaveChangesBtnInAddAllServiceCatPopUp().click({force:true}).wait(2000)
              //  cy.pause()
                contractManagementPage.getSaveBtnRoyatiesTab().click({force:true}).wait(8000)
              //  cy.pause()
                })
            })               
        })               
    });

    Then('Verify All the available Service category added with the fee rate provided', () => {
        var flag = false
        let values = []
        var expresRoyaltyFeeRate = data.expresRoyaltyFeeRate
        var expcomRoyaltyFeeRate = data.expcomRoyaltyFeeRate
        var expresAddFeeRate = data.expresAddFeeRate
        var expcomAddFeeRate = data.expcomAddFeeRate
        var exptafsFeeRate = data.expectedTafsFeeRate1
        var exptechFeeRate = data.expectedTechFeeRate1

        cy.reload()
    contractManagementPage.getPlanID(1).click()
    cy.get('#rpit-table > table').scrollIntoView()
    cy.get('#rpit-table > table > tbody > tr').then(rows=>{
        const index=rows.length
    //get the royalty rate plan item id
        cy.get('#rpit-table > table > thead > tr > th').contains("ID").invoke('index').then(colID=>{
            cy.get("#rpit-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).then(id=>{
                cy.log(id)
                dataId=id.text()
                cy.log(dataId) 
                    //click on royalty rate plan item id
                //contractManagementPage.getRRPID(index).click()  
                cy.wait(2000) 
                cy.get('#rpit-table > table > tbody > tr:nth-child('+index+') > td.k-hierarchy-cell >a').click({force:true})
                cy.wait(2000) 
                cy.waitUntil(() =>contractManagementPage.getAddAllServiceCatGridBtn().should('be.visible'))
                cy.wait(3000) 
                    cy.get('td.k-detail-cell > div > div:nth-child(4) > table > tbody > tr').then(rows=>{
                        const index1=rows.length
                        cy.log(index1)
                        cy.wait(1000)

                        //verify the total service category count
                        cy.get('td.k-detail-cell > div > div:nth-child(4) > table > tbody > tr').should('have.length','19')
                        //Fetch the first row elements
                        cy.get('td.k-detail-cell > div > div:nth-child(4) > table > tbody > tr').eq(0).within(()=>{
                            cy.get('td').each(($el)=>{
                                if($el.text() == 'MHM - Adjustments'){
                                    cy.log('MHM - Adjustments found')
                                }
                                cy.log($el.text()) 
                            })
                        })
                    
                    //Verify all Residential Royalty fee rate   
                    cy.VerifyAllServiceCategoryRates(4,expresRoyaltyFeeRate)

                    //Verify all Commercial Royalty fee rate   
                    cy.VerifyAllServiceCategoryRates(5,expcomRoyaltyFeeRate)

                    //Verify all Residential AdFee rate   
                    cy.VerifyAllServiceCategoryRates(6,expresAddFeeRate)

                    //Verify all Commercial AdFee rate   
                    cy.VerifyAllServiceCategoryRates(7,expcomAddFeeRate)

                    //Verify all TafsFee rate   
                    cy.VerifyAllServiceCategoryRates(8,exptafsFeeRate)

                    //Verify all TechFee rate   
                    cy.VerifyAllServiceCategoryRates(9,exptechFeeRate)
                        })
        
                    })
                })  
            })
        })

        When('Tafs and Techfee is added with more than 100 percentage', () => {
            var defaultTo100Value = data.defaultTo100Value

            cy.reload()
        contractManagementPage.getPlanID(1).click()
        cy.get('#rpit-table > table').scrollIntoView()
        cy.get('#rpit-table > table > tbody > tr').then(rows=>{
            const index=rows.length
        //get the royalty rate plan item id
            cy.get('#rpit-table > table > thead > tr > th').contains("ID").invoke('index').then(colID=>{
                cy.get("#rpit-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).then(id=>{
                    cy.log(id)
                    dataId=id.text()
                    cy.log(dataId) 
                        //click on royalty rate plan item id
                    //contractManagementPage.getRRPID(index).click()  
                    cy.wait(2000) 
                    cy.get('#rpit-table > table > tbody > tr:nth-child('+index+') > td.k-hierarchy-cell >a').click({force:true})
                    cy.wait(2000) 
                    cy.waitUntil(() =>contractManagementPage.getAddAllServiceCatGridBtn().should('be.visible'))
                    cy.wait(1000) 

                    //click on Add All Categories and provide tafs and techfee residential and commercial value such that it sums upto more than 100 percentage
                    contractManagementPage.getAddAllServiceCatGridBtn().scrollIntoView().click()
                    contractManagementPage.getTafsFeeRateComInAddAllServiceCatPopUp().type(defaultTo100Value)
                    contractManagementPage.getTafsFeeRateResInAddAllServiceCatPopUp().type(defaultTo100Value)
                    contractManagementPage.getTechFeeRateComInAddAllServiceCatPopUp().type(defaultTo100Value)
                    contractManagementPage.getTechFeeRateResInAddAllServiceCatPopUp().type(defaultTo100Value)
                    contractManagementPage.getSaveChangesBtnInAddAllServiceCatPopUp().click({force:true}).wait(2000)
 
                        })
                    })  
                })
            })

        Then('Verify that the error alert message is displayed', ()=>{
            cy.wait(1000)
            cy.on('window:confirm',(t)=>{
                expect(t).to.contains('For TAFSFee fee type, the sum of Rate Commercial and Rate Residential must be less than equal to 1 (100%')
                expect(t).to.contains('For TechnologyFee fee type, the sum of Rate Commercial and Rate Residential must be less than equal to 1 (100%')
            })
        })

        And('Verify value entered more than 1 is defaulted to 100 percentage', ()=>{
            cy.wait(1000)
            contractManagementPage.getTafsFeeRateComInAddAllServiceCatPopUp().should('have.text','100.0 %')
        })

        And('reset the changes and verify value is reset and close the window', ()=>{
            cy.wait(1000)
            contractManagementPage.getTafsFeeRateComInAddAllServiceCatPopUp().should('have.text','100.0 %')
            contractManagementPage.getResetChangesBtnInAddAllServiceCatPopUp().click()
            contractManagementPage.getTafsFeeRateComInAddAllServiceCatPopUp().should('have.text','0.0 %')
            contractManagementPage.getCloseBtnInAddAllServiceCatPopUp().click().wait(1000)
            cy.waitUntil(() =>contractManagementPage.getAddAllServiceCatGridBtn().should('be.visible'))
        })

        When('One of the Categories is deleted and readded with new rate', () => {
            var resAddFeeRate1 = data.resAddFeeRate1
            var comAddFeeRate1 = data.comAddFeeRate1
            var resRoyaltyFeeRate1 = data.resRoyaltyFeeRate1
            var comRoyaltyFeeRate1 = data.comRoyaltyFeeRate1
            var resTafsFeeRate2 = data.resTafsFee2
            var comTafsFeeRate2 = data.comTafsFee2
            var resTechFeeRate2 = data.resTechFee2
            var comTechFeeRate2 = data.comTechFee2

            cy.reload()
        contractManagementPage.getPlanID(1).click()
        cy.get('#rpit-table > table').scrollIntoView()
        cy.get('#rpit-table > table > tbody > tr').then(rows=>{
            const index=rows.length
        //get the royalty rate plan item id
            cy.get('#rpit-table > table > thead > tr > th').contains("ID").invoke('index').then(colID=>{
                cy.get("#rpit-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).then(id=>{
                    cy.log(id)
                    dataId=id.text()
                    cy.log(dataId) 
                        //click on royalty rate plan item id
                    //contractManagementPage.getRRPID(index).click()  
                    cy.wait(2000) 
                    cy.get('#rpit-table > table > tbody > tr:nth-child('+index+') > td.k-hierarchy-cell >a').click({force:true})
                    cy.wait(2000) 
                    cy.waitUntil(() =>contractManagementPage.getAddServiceCatGridBtn().should('be.visible'))
                    cy.wait(1000) 

                    cy.get('td.k-detail-cell > div > div:nth-child(4) > table > tbody > tr').should('have.length','19')
                 
                    //delete one of the row and verify the row count after delete
                     cy.get('td.k-detail-cell > div > div:nth-child(4) > table')
                    .contains('MHM - Miscellaneous')
                    .parent('tr')
                    .then(row => {
                    cy.wrap(row).find('td').eq(9).click()
                    cy.log('clicked')
                    cy.wait(2000)
                    cy.get('td.k-detail-cell > div > div:nth-child(4) > table > tbody > tr').should('have.length','18')
                    cy.log('Category deleted sucessfully.')
                    contractManagementPage.getSaveBtnRoyatiesTab().click({force:true}).wait(8000)
            })
    
            cy.wait(2000) 
                        cy.get('#rpit-table > table > tbody > tr:nth-child('+index+') > td.k-hierarchy-cell >a').click({force:true})
                        cy.wait(2000) 
                        cy.waitUntil(() =>contractManagementPage.getAddAllServiceCatGridBtn().should('be.visible'))
                        cy.wait(3000) 
    
                        //click on Add All Categories and provide the rates to re-add the delted category with new rate
                        contractManagementPage.getAddAllServiceCatGridBtn().scrollIntoView().click()
                        contractManagementPage.getAdFeeRateComInAddAllServiceCatPopUp().type(comAddFeeRate1)
                        contractManagementPage.getAdFeeRateResInAddAllServiceCatPopUp().type(resAddFeeRate1)
                        contractManagementPage.getRoyaltyFeeRateComInAddAllServiceCatPopUp().type(comRoyaltyFeeRate1)
                        contractManagementPage.getRoyaltyFeeRateResInAddAllServiceCatPopUp().type(resRoyaltyFeeRate1)
                        contractManagementPage.getTafsFeeRateComInAddAllServiceCatPopUp().type(comTafsFeeRate2)
                        contractManagementPage.getTafsFeeRateResInAddAllServiceCatPopUp().type(resTafsFeeRate2)
                        contractManagementPage.getTechFeeRateComInAddAllServiceCatPopUp().type(comTechFeeRate2)
                        contractManagementPage.getTechFeeRateResInAddAllServiceCatPopUp().type(resTechFeeRate2)
                        contractManagementPage.getSaveChangesBtnInAddAllServiceCatPopUp().click({force:true}).wait(2000)
                        contractManagementPage.getSaveBtnRoyatiesTab().click({force:true}).wait(6000)
                        
                    })
                })
            })
        })
        
        Then('Verify that the deleted category is readded with new rate',()=>{
            var expresRoyaltyFeeRate1 = data.expresRoyaltyFeeRate1
            var expcomRoyaltyFeeRate1 = data.expcomRoyaltyFeeRate1
            var expresAddFeeRate1 = data.expresAddFeeRate1
            var expcomAddFeeRate1 = data.expcomAddFeeRate1
            var exptafsFeeRate2 = data.expectedTafsFeeRate2
            var exptechFeeRate2 = data.expectedTechFeeRate2
            
            cy.get('#rpit-table > table > tbody > tr').then(rows=>{
                const index=rows.length
            //get the royalty rate plan item id
                cy.get('#rpit-table > table > thead > tr > th').contains("ID").invoke('index').then(colID=>{
                    cy.get("#rpit-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).then(id=>{
                        cy.log(id)
                        dataId=id.text()
                        cy.log(dataId) 
            cy.wait(2000) 
            cy.get('#rpit-table > table > tbody > tr:nth-child('+index+') > td.k-hierarchy-cell >a').click({force:true})
            cy.wait(2000) 
            cy.waitUntil(() =>contractManagementPage.getAddAllServiceCatGridBtn().should('be.visible'))
            cy.wait(3000) 
            cy.get('td.k-detail-cell > div > div:nth-child(4) > table > tbody > tr').should('have.length','19')
                        cy.get('td.k-detail-cell > div > div:nth-child(4) > table').contains('MHM - Miscellaneous').should('be.visible')
                        
                        //Verify Residential RoyaltyFee rate
                        cy.VerifySpecificCategoryRates(3,'MHM - Miscellaneous',expresRoyaltyFeeRate1)

                        //Verify Residential RoyaltyFee rate
                        cy.VerifySpecificCategoryRates(4,'MHM - Miscellaneous',expcomRoyaltyFeeRate1)

                        //Verify Residential RoyaltyFee rate
                        cy.VerifySpecificCategoryRates(5,'MHM - Miscellaneous',expresAddFeeRate1)

                        //Verify Residential RoyaltyFee rate
                        cy.VerifySpecificCategoryRates(6,'MHM - Miscellaneous',expcomAddFeeRate1)

                        //Verify Residential RoyaltyFee rate
                        cy.VerifySpecificCategoryRates(7,'MHM - Miscellaneous',exptafsFeeRate2)

                        //Verify Residential RoyaltyFee rate
                        cy.VerifySpecificCategoryRates(8,'MHM - Miscellaneous',exptechFeeRate2)
                    })
                })
            })
        })


        Then('Verify that the alert message is displaying when user tries to add already existing categories again', () => {
           // const stub = cy.stub()  
           var alerted = false;
            cy.reload()
            contractManagementPage.getPlanID(1).click()
            cy.get('#rpit-table > table').scrollIntoView()
            cy.get('#rpit-table > table > tbody > tr').then(rows=>{
                const index=rows.length
            cy.get('#rpit-table > table > thead > tr > th').contains("ID").invoke('index').then(colID=>{
            cy.get("#rpit-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).then(id=>{
                cy.log(id)
                dataId=id.text()
                cy.log(dataId) 
                    //click on royalty rate plan item id
                //contractManagementPage.getRRPID(index).click()  
                cy.wait(2000) 
                cy.get('#rpit-table > table > tbody > tr:nth-child('+index+') > td.k-hierarchy-cell >a').click({force:true})
                cy.wait(2000) 
                cy.waitUntil(() =>contractManagementPage.getAddAllServiceCatGridBtn().should('be.visible'))
                contractManagementPage.getAddAllServiceCatGridBtn().scrollIntoView().click().wait(1000)
                contractManagementPage.getSaveChangesBtnInAddAllServiceCatPopUp().click().wait(500)
                cy.xpath("//*[contains(text(),'All service categories have been represented in the service category grid')]").should('be.visible')
                contractManagementPage.getSaveBtnRoyatiesTab().click({force:true}).wait(6000)
            })
        })
    })
})
        
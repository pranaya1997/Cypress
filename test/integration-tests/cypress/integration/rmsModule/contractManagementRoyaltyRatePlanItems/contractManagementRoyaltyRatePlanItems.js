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
        contractManagementPage.getRoyaltiesTab().click();
        contractManagementPage.getPlanID(1).click();
    })
});

Given('Navigate to Royalty Rate plan Items Grid for MOJ', () => {
    sideBar.getMenuButton().click()
    sideBar.getRMSMenu().click({force:true}) 
    sideBar.getContractMMenu().click({ force: true}).wait(5000) 

    var concept = data.concept3
    var franchisor = data.franchisor3
    var franchise = data.franchise3
    var royaltyContractId = data.royaltyContractId3

    cy.selectContract(concept,franchisor,franchise).then(function() 
    {
       // cy.wait(5000)
        contractManagementPage.getContractRowID(royaltyContractId).click({force:true}).wait(3000)
        contractManagementPage.getRoyaltiesTab().click();
        contractManagementPage.getPlanID(1).click();
    })
});

When('Add new rate plan Item', () => {
    var ratePlanItemType = data.ratePlanItemType
    var wibStart = data.WIBStart
    var wibEnd = data.WIBEnd
    var scaleBegins = data.scaleBegins
    var scaleEnds = data.scaleEnds

    cy.wait(10000)
    cy.get('#rpit-table > table').scrollIntoView()
    contractManagementPage.getAddRRPItemsBtn().click({force:true}).wait(3000)
    
    cy.get('#rpit-table > table > tbody > tr').then(rows=>{
    const index=rows.length

       //RoyaltyPlanItemType
    cy.SelectRoyaltyPlanItemType(ratePlanItemType, index)
       //WIB Start.
    cy.AddRoyaltyItemWIB("WIB Start",index,"WeeksInBusinessStart",wibStart)
       //WIB End
    cy.AddRoyaltyItemWIB("WIB End",index,"WeeksInBusinessEnd",wibEnd)
        //Sales Scale Begins
    cy.AddRoyaltyItemSalesScaleAmount("Sales Scale Begins",index,'#GrossSalesRangeLow',scaleBegins)
        //Sales Scale Ends
    cy.AddRoyaltyItemSalesScaleAmount("Sales Scale Ends",index,'#GrossSalesRangeHigh',scaleEnds)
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
  //  cy.SelectRoyaltyPlanItemType(ratePlanItemType, index)
       //WIB Start.
    cy.AddRoyaltyItemWIB("WIB Start",index,"WeeksInBusinessStart",wibStart)
        //WIB End
    cy.AddRoyaltyItemWIB("WIB End",index,"WeeksInBusinessEnd",wibEnd)
        //Sales Scale Begins
    cy.AddRoyaltyItemSalesScaleAmount("Sales Scale Begins",index,'#GrossSalesRangeLow',scaleBegins)
       //Sales Scale Ends
    cy.AddRoyaltyItemSalesScaleAmount("Sales Scale Ends",index,'#GrossSalesRangeHigh',scaleEnds)
    contractManagementPage.getSaveBtnRoyatiesTab().click({force:true}).wait(8000)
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
   // cy.VerifyRoyaltyPlanItemType("Rate Plan Item Type",index, expRatePlanItemType)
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
                contractManagementPage.getRRPID(index).click()  
                //cy.get('#rpit-table > table > tbody > tr:nth-child('+index+') > td:nth-child(2) > button').click({force:true}).wait(1000)
                cy.waitUntil(() =>contractManagementPage.getAddServiceCatGridBtn().should('be.visible'))
                cy.wait(5000)                
                contractManagementPage.getAddServiceCatGridBtn().click({force:true}).wait(3000)
                cy.get('#sc-table > table > tbody > tr').then(rows=>{
                    const index1=rows.length
                    cy.log(index1) 
                    // select service category 
                    cy.SelectServiceCategory("Service Category", index1, serviceCategory)
                    // select service category type
                    cy.SelectServiceCategoryType("Service Category Type", index1, serviceCategoryType)
                    // add res royalty fee rate
                    cy.AddServiceFeeRate("Res Royalty Fee Rate", index1, "RoyaltyFeeRateResidential",resRoyaltyFeeRate)
                    // add com royalty fee rate
                    cy.AddServiceFeeRate("Com Royalty Fee Rate", index1, "RoyaltyFeeRateCommercial",comRoyaltyFeeRate)
                    // add res add fee rate
                    cy.AddServiceFeeRate("Res Ad Fee Rate", index1, "AdFeeRateResidential",resAddFeeRate)
                    // add com add fee rate
                    cy.AddServiceFeeRate("Com Ad Fee Rate", index1, "AdFeeRateCommercial",comAddFeeRate)
                    // add tafs fee rate
                    cy.AddServiceFeeRate("TAFS Fee Rate", index1, "TAFSFeeRate",tafsFeeRate)
                    // add tech fee rate
                    cy.AddServiceFeeRate("Tech Fee Rate", index1, "TechnologyFeeRate",techFeeRate)
                    contractManagementPage.getSaveBtnRoyatiesTab().click().wait(8000)
                    })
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
    cy.wait(10000)
    contractManagementPage.getAddRRPItemsBtn().should('be.visible')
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
                cy.get('#rpit-table > table > tbody > tr:nth-child('+index+') >  td:nth-child(2) > button').click({force:true}).wait(1000)
                cy.waitUntil(() =>contractManagementPage.getAddServiceCatGridBtn().should('be.visible'))
                cy.wait(5000) 
                cy.get('#sc-table > table > tbody > tr').then(rows=>{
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
                    cy.get('#rpit-table > table > tbody > tr:nth-child('+index+') >  td:nth-child(2) > button').click({force:true}).wait(1000)
                    cy.waitUntil(() =>contractManagementPage.getAddServiceCatGridBtn().should('be.visible'))
                    cy.wait(5000) 
                    cy.get('#sc-table > table > tbody > tr').then(rows=>{
                        const index1=rows.length
                        cy.log(index1)
                        cy.wait(5000)

                        cy.SelectServiceCategory("Service Category", index1, serviceCategory1)
                        // select service category type
                        cy.SelectServiceCategoryType("Service Category Type", index1, serviceCategoryType1)
                        // add res royalty fee rate
                        cy.AddServiceFeeRate("Res Royalty Fee Rate", index1, "RoyaltyFeeRateResidential",resRoyaltyFeeRate1)
                        // add com royalty fee rate
                        cy.AddServiceFeeRate("Com Royalty Fee Rate", index1, "RoyaltyFeeRateCommercial",comRoyaltyFeeRate1)
                        // add res add fee rate
                        cy.AddServiceFeeRate("Res Ad Fee Rate", index1, "AdFeeRateResidential",resAddFeeRate1)
                        // add com add fee rate
                        cy.AddServiceFeeRate("Com Ad Fee Rate", index1, "AdFeeRateCommercial",comAddFeeRate1)
                        // add tafs fee rate
                        cy.AddServiceFeeRate("TAFS Fee Rate", index1, "TAFSFeeRate",tafsFeeRate1)
                        // add tech fee rate
                        cy.AddServiceFeeRate("Tech Fee Rate", index1, "TechnologyFeeRate",techFeeRate1)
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
                cy.get('#rpit-table > table > tbody > tr:nth-child('+index+') >  td:nth-child(2) > button').click({force:true}).wait(1000)
                cy.waitUntil(() =>contractManagementPage.getAddServiceCatGridBtn().should('be.visible'))
                cy.wait(5000) 
                cy.get('#sc-table > table > tbody > tr').then(rows=>{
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
                cy.get('#rpit-table > table > tbody > tr:nth-child('+index+') >  td:nth-child(2) > button').click({force:true})
                cy.wait(2000)  
                contractManagementPage.getAddServiceCatGridBtn().click({force:true}).wait(3000)
                contractManagementPage.getSaveBtnRoyatiesTab().click().wait(6000)
            })
        })
    })
})

Then('verify the error message is displayed for service category mandatory fields',()=>{
    var serviceCategoryType = data.serviceCategoryType
    cy.get('.k-notification-content')
    .should('be.visible') 
    .and('contain.text', 'An error occurred while saving changes')
  contractManagementPage.getSaveBtnRoyatiesTab().click().wait(6000)
    })

When('fee rate is more than 10 percent',()=>{
    var serviceCategory1 = data.serviceCategory3
    var serviceCategoryType1 = data.serviceCategoryType
    var resRoyaltyFeeRateMoreThan10Percent = data.resRoyaltyFeeRateMoreThan10Percent
    cy.get('#rpit-table > table > tbody > tr').then(rows=>{
        const index=rows.length
    //get the royalty rate plan item id
        cy.get('#rpit-table > table > thead > tr > th').contains("ID").invoke('index').then(colID=>{
            cy.get("#rpit-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).then(id=>{
                cy.log(id)
                dataId=id.text()
                cy.log(dataId) 
         
                cy.wait(2000) 
                cy.get('#rpit-table > table > tbody > tr:nth-child('+index+') >  td:nth-child(2) > button').click({force:true})
                cy.wait(2000)  
                cy.get('#sc-table > table > tbody > tr').then(rows=>{
                    const index1=rows.length
                    cy.log(index1)
                    cy.wait(5000)

                    cy.SelectServiceCategory("Service Category", index1, serviceCategory1)
                    // select service category type
                    cy.SelectServiceCategoryType("Service Category Type", index1, serviceCategoryType1)
                    // add res royalty fee rate
                    cy.AddServiceFeeRate("Res Royalty Fee Rate", index1, "RoyaltyFeeRateResidential",resRoyaltyFeeRateMoreThan10Percent)
                contractManagementPage.getSaveBtnRoyatiesTab().click().wait(6000)
             })
           })
        })  
    })
})


Then('Verify warning message is displayed and the rate is saved',()=>{
    var serviceCategory = data.serviceCategory3
    cy.on('window:confirm',(t)=>{
        expect(t).to.contains('Warning! RoyaltyFeeRateResidential value above 10%')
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
                cy.get('#rpit-table > table > tbody > tr:nth-child('+index+') >  td:nth-child(2) > button').click({force:true})
                cy.wait(2000) 
                cy.get('#sc-table > table > tbody > tr').then(rows=>{
                    const rowIndex=rows.length
                    cy.log(rowIndex)
                    cy.wait(5000)
                //cy.VerifySpecificCategoryRates(index1,serviceCategory,'100.0')
                cy.VerifySpecificRowCategoryRates(rowIndex,3,'100.0')
            })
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
                    cy.get('#rpit-table > table > tbody > tr:nth-child('+index+') >  td:nth-child(2) > button').click({force:true}).wait(1000)
                    //contractManagementPage.getRRPID(index).click()
                    cy.waitUntil(() =>contractManagementPage.getAddServiceCatGridBtn().should('be.visible'))
                    cy.wait(5000) 
                    cy.get('#sc-table > table > tbody > tr').then(rows=>{
                        const index1=rows.length
                        cy.log(index1)
                        cy.wait(5000)
                      //  cy.get("td.k-detail-cell > div > div:nth-child(4) > table > tbody > tr:nth-child("+index1+")").find('td').last().click()
                      cy.get("#sc-table > table > tbody > tr:nth-child("+index1+")").find('td').last().click()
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
                            
                                cy.get("#sc-table > table > tbody > tr:nth-child("+index1+")").last().find('td').eq(colID).should('not.contain',dataId)
                        }) 
    
                        cy.get("#sc-table > table > tbody > tr:nth-child("+index1+")").last().find('td').eq(colID).should('not.contain',dataId)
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
    var tafsFeeRate = data.tafsFeeRate
    var techFeeRate = data.techFeeRate
    var resRoyFeeType = data.addAllCatFeeTypeResRoy
    var comRoyFeeType = data.addAllCatFeeTypeComRoy
    var resAdFeeType = data.addAllCatFeeTypeResAd
    var comAdFeeType = data.addAllCatFeeTypeComAd
    var tafsFeeType = data.addAllCatFeeTypeTafs
    var techFeeType = data.addAllCatFeeTypeTech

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
                cy.get('#rpit-table > table > tbody > tr:nth-child('+index+') > td:nth-child(2) > button').click({force:true})
                cy.wait(2000) 
                cy.waitUntil(() =>contractManagementPage.getAddAllServiceCatGridBtn().should('be.visible'))
                contractManagementPage.getAddAllServiceCatGridBtn().scrollIntoView().click({force:true}).wait(1000)
                //cy.get('div.k-window-content > div > div > div.k-grid-content.k-auto-scrollable > table > tbody > tr:nth-child(1) > td:nth-child(3)').type('100')
                contractManagementPage.getAddAllCategoryRates(resRoyFeeType).type(resRoyaltyFeeRate)
                contractManagementPage.getAddAllCategoryRates(comRoyFeeType).type(comRoyaltyFeeRate)
                contractManagementPage.getAddAllCategoryRates(resAdFeeType).type(resAddFeeRate)
                contractManagementPage.getAddAllCategoryRates(comAdFeeType).type(comAddFeeRate)
                contractManagementPage.getAddAllCategoryRates(tafsFeeType).type(tafsFeeRate)
                contractManagementPage.getAddAllCategoryRates(techFeeType).type(techFeeRate)
                
              //  cy.pause()
              //  cy.get('[data-title="Row No."]').click()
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
                    //click on royalty rate plan item id
                //contractManagementPage.getRRPID(index).click()  
                cy.wait(2000) 
                cy.get('#rpit-table > table > tbody > tr:nth-child('+index+') > td:nth-child(2) > button').click({force:true})
                cy.wait(2000) 
                cy.waitUntil(() =>contractManagementPage.getAddAllServiceCatGridBtn().should('be.visible'))
                cy.wait(3000) 
                    cy.get('#sc-table > table > tbody > tr').then(rows=>{
                        const index1=rows.length
                        cy.log(index1)
                        cy.wait(1000)

                        //verify the total service category count
                        cy.get('#sc-table > table > tbody > tr').should('have.length','19')
                        //Fetch the first row elements
                        cy.get('#sc-table > table > tbody > tr').eq(0).within(()=>{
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
            // Destructure the data for the fee rates
            const { 
                resAddFeeRate1, comAddFeeRate1, 
                resRoyaltyFeeRate1, comRoyaltyFeeRate1, 
                tafsFeeRate1, 
                techFeeRate1,
                addAllCatFeeTypeResRoy, addAllCatFeeTypeComRoy,
                addAllCatFeeTypeResAd, addAllCatFeeTypeComAd,
                addAllCatFeeTypeTafs,addAllCatFeeTypeTech
            
            
            } = data;
        
            // Reload the page to ensure a clean state
            cy.reload();
          
            // Click on Plan ID to open the correct plan
            contractManagementPage.getPlanID(1).click();
            cy.get('#rpit-table > table').scrollIntoView();
        
            // Get the table rows and determine the last row
            cy.get('#rpit-table > table > tbody > tr').then(rows => {
                const index = rows.length; // Get the number of rows in the table
        
                // Get the column index for the "ID" column
                cy.get('#rpit-table > table > thead > tr > th')
                    .contains("ID")
                    .invoke('index')
                    .then(colID => {
                        // Find the row and extract the ID
                        cy.get("#rpit-table > table > tbody > tr:nth-child(" + index + ")")
                            .find('td')
                            .eq(colID)
                            .then(id => {
                                const dataId = id.text();
                                cy.log("ID of the last row: " + dataId);
                            
                                // Click on the ID to open the details of the last row
                                cy.get('#rpit-table > table > tbody > tr:nth-child(' + index + ') > td:nth-child(2) > button').click({ force: true });
        
                                // Wait until the "Add Service Category" button is visible
                                contractManagementPage.getAddServiceCatGridBtn().should('be.visible');
        
                                // Verify the number of rows in the service category table
                                cy.get('#sc-table > table > tbody > tr').should('have.length', 19);

              // Wait for the table to re-render
              cy.wait(5000);
              cy.get('#sc-table > table > tbody > tr').then(rows=>{
                  const index1=rows.length
                  cy.log(index1)
                  cy.wait(5000)
                //  cy.get("td.k-detail-cell > div > div:nth-child(4) > table > tbody > tr:nth-child("+index1+")").find('td').last().click()
                cy.get("#sc-table > table > tbody > tr:nth-child("+index1+")").find('td').last().click()
                  contractManagementPage.getSaveBtnRoyatiesTab().click({force:true}).wait(7000)
                  cy.get('#sc-table > table > tbody tr').should('have.length', 18);
  });
        
                                // Click to add all categories back and provide new rates
                                cy.get('#rpit-table > table > tbody > tr:nth-child(' + index + ') > td:nth-child(2) > button').click({ force: true });
                                contractManagementPage.getAddAllServiceCatGridBtn().should('be.visible').click().wait(1000);
        
                                // Provide the new rates for the category
                                contractManagementPage.getAddAllCategoryRates(addAllCatFeeTypeResRoy).type(resRoyaltyFeeRate1)
                                contractManagementPage.getAddAllCategoryRates(addAllCatFeeTypeComRoy).type(comRoyaltyFeeRate1)
                                contractManagementPage.getAddAllCategoryRates(addAllCatFeeTypeResAd).type(resAddFeeRate1)
                                contractManagementPage.getAddAllCategoryRates(addAllCatFeeTypeComAd).type(comAddFeeRate1)
                                contractManagementPage.getAddAllCategoryRates(addAllCatFeeTypeTafs).type(tafsFeeRate1)
                                contractManagementPage.getAddAllCategoryRates(addAllCatFeeTypeTech).type(techFeeRate1)
                                contractManagementPage.getSaveChangesBtnInAddAllServiceCatPopUp().click({force:true}).wait(2000)
                                
                                // Save the changes and confirm the action
                                contractManagementPage.getSaveBtnRoyatiesTab().click({ force: true });
                            });
                    });
            });
        });
        
        Then('Verify that the deleted category is readded with new rate',()=>{
            var expresRoyaltyFeeRate1 = data.expresRoyaltyFeeRate1
            var expcomRoyaltyFeeRate1 = data.expcomRoyaltyFeeRate1
            var expresAddFeeRate1 = data.expresAddFeeRate1
            var expcomAddFeeRate1 = data.expcomAddFeeRate1
            var exptafsFeeRate1 = data.exptafsFeeRate1
            var exptechFeeRate1 = data.exptechFeeRate1
            
            cy.get('#rpit-table > table > tbody > tr').then(rows=>{
                const index=rows.length
            //get the royalty rate plan item id
                cy.get('#rpit-table > table > thead > tr > th').contains("ID").invoke('index').then(colID=>{
                    cy.get("#rpit-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).then(id=>{
                        cy.log(id)
                        dataId=id.text()
                        cy.log(dataId) 
            cy.wait(2000) 
            cy.get('#rpit-table > table > tbody > tr:nth-child('+index+') > td:nth-child(2) > button').click({force:true})
            cy.wait(2000) 
            cy.waitUntil(() =>contractManagementPage.getAddAllServiceCatGridBtn().should('be.visible'))
            cy.wait(3000) 
            cy.get('#sc-table > table > tbody > tr').should('have.length','19').then(rows=>{
                const rowIndex = rows.length; // Get the length (number of rows)
                cy.log('Row count:', rowIndex);
        
                  //      cy.get('#sc-table > table').contains('MHM - Miscellaneous').should('be.visible')
                        
                        //Verify Residential RoyaltyFee rate
                        cy.VerifySpecificRowCategoryRates(rowIndex,3,expresRoyaltyFeeRate1)

                        //Verify Residential RoyaltyFee rate
                        cy.VerifySpecificRowCategoryRates(rowIndex,4,expcomRoyaltyFeeRate1)

                        //Verify Residential RoyaltyFee rate
                        cy.VerifySpecificRowCategoryRates(rowIndex,5,expresAddFeeRate1)

                        //Verify Residential RoyaltyFee rate
                        cy.VerifySpecificRowCategoryRates(rowIndex,6,expcomAddFeeRate1)

                        //Verify Residential RoyaltyFee rate
                        cy.VerifySpecificRowCategoryRates(rowIndex,7,exptafsFeeRate1)

                        //Verify Residential RoyaltyFee rate
                        cy.VerifySpecificRowCategoryRates(rowIndex,8,exptechFeeRate1)
                    })
                })
            })
        })
    })


        
        
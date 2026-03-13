/// <reference types="Cypress" />

import { When, Then, Given } from 'cypress-cucumber-preprocessor/steps';

import HomePage from '../../../support/page-objects/homePage';
import SideBar from '../../../support/page-objects/sideBar';
import PhoneCampaignsPage from '../../../support/page-objects/phoneCampaignsPage';

const homePage = new HomePage();
const sideBar = new SideBar();
const phoneCampaignsPage = new PhoneCampaignsPage();

let data = {};
let data1 = {};

beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })
    cy.fixture('franchiseProfileData').then(function (jsonData) {
        data = jsonData
    })
    cy.fixture('callCampaignsData').then(function (jsonData) {
        data1 = jsonData
    })

});

Given('Call the API endpoints to create C4PhoneCampaign record', () => {

    cy.request({
         method:  'POST',
         url:   'https://api2-test.dwyergroup.com/Identity/v1/Token',
         form: true,
         body: {
                "Username" : 'callcenteradmin@test.com',
                "password" : 'Nbly2021!',
                "grant_type" : 'password'
         }

        }).then((res) => {
            expect(res.status).to.equal(200)

        }).then((res) =>{
            const token = res.body.access_token
            cy.log("Auth token is:" + token)

            cy.request({
                method:  'GET',
                url:   'https://api2-test.dwyergroup.com/Core/v5/C4CallCenters',
                headers: {
                'Authorization': 'Bearer ' + token
                }
            }).then((res) => {
                expect(res.status).to.equal(200)
            }).then((res) =>{
                const callCenterId = res.body[0].C4CallCenterId
                cy.log("CallCenterId is:" + callCenterId)

           

                cy.request({
                    method:  'POST',
                    url:   'https://api2-test.dwyergroup.com/Core/v5/C4PhoneCampaigns',
                    headers: {
                        'Authorization': 'Bearer ' + token
                        } ,
                    body: {
                        "C4PhoneCampaignId":0,
                        "CreatedDateTime":"2022-02-22T18:58:28.560Z",
                        "Active":true,
                        "ConceptId":4,
                        "VendorId": 55,
                        "Country":"United States",
                        "Name":"QA Automation Test",
                        "DisplayName":"QAMarchex",
                        "PhoneNumber":"8888888888",
                        "C4ChannelTypeId":1,
                        "C4CallTypeId":0,
                        "IntroScriptC4CallTypeId":0,
                        "C4PhoneCampaignBudgetTypeId":2,
                        "C4PhoneCampaignNumberTypeId":2,
                        "C4CallCenterId": callCenterId,
                        "C4PhoneCampaignSupportTypeId":1,
                        "FranchiseWebLocationMarketingId": "FSP10115"
                    }

                }).then((res) => {
                    expect(res.status).to.equal(201)
                    cy.log(res)

                
            })  
            

            })

            

Then('Verify whether C4PhoneCampaign record is present in CES', () => {
    cy.waitUntil(() => sideBar.getMenuButton().click())
    cy.waitUntil(() => sideBar.getCallCenterMenu().click())
    cy.waitUntil(() => sideBar.getPhoneCampaignsMenu().click())
    cy.wait(3000)
    cy.waitUntil(() => phoneCampaignsPage.campaignFilter().click().wait(2000))
    cy.waitUntil(() => phoneCampaignsPage.applyFilter().type(data1.campaignName[0]).wait(2000))
    cy.waitUntil(() => phoneCampaignsPage.apply().click());
    cy.wait(3000)

    if(cy.waitUntil(() => phoneCampaignsPage.campaignName(data1.campaignName[0]).should('be.visible')))
        {
            cy.log("Record is present")
        }
        else
        {
            cy.log("Record is not present")
        }

     });



Then('Verify whether C4PhoneCampaign record is present in CES', () => {
    cy.waitUntil(() => sideBar.getMenuButton().click())
    cy.waitUntil(() => sideBar.getCallCenterMenu().click())
    cy.waitUntil(() => sideBar.getPhoneCampaignsMenu().click())
    cy.wait(3000)
    cy.waitUntil(() => phoneCampaignsPage.campaignFilter().click().wait(2000))
    cy.waitUntil(() => phoneCampaignsPage.applyFilter().type(data1.campaignName[0]))
    cy.waitUntil(() => phoneCampaignsPage.apply().click());
    cy.wait(3000)

    if(cy.waitUntil(() => phoneCampaignsPage.campaignName(data1.campaignName[0]).should('be.visible')))
        {
            cy.log("Record is present")
        }
        else
        {
            cy.log("Record is not present")
        }

     }); 

Then('Verify delete button is disabled for marchex record', () => {
   
       if(cy.waitUntil(() => phoneCampaignsPage. deleteButton().should('be.disabled')))
           {
               cy.log("Delete is disabled")
           }
           else
           {
               cy.log("Delete is enabled")
           }
   
        });
     
Then('Verify that message is present while editing marchex record', () => {
   
       if(cy.waitUntil(() => phoneCampaignsPage.textMsg().should('have.text', 'This campaign was created in Marchex. It must be edited in Marchex and not within CES.')))
           {
               cy.log("Message is present")
           }
           else
           {
               cy.log("Message is not present")
           }
   
        });

/*And('Verify Save button is disabled', () => {
   
            if(cy.waitUntil(() => phoneCampaignsPage.saveButton().should('be.disabled')))
                {
                    cy.log("Button is disabled")
                }
                else
                {
                    cy.log("Button is enabled")
                }
        
             });*/

Given('Call the API endpoint to delete the created C4PhoneCampaign record', () => {
         cy.request({
             method:  'POST',
             url:   'https://api2-test.dwyergroup.com/Identity/v1/Token',
             form: true,
              body: {
                 "Username" : 'callcenteradmin@test.com',
                 "password" : 'Nbly2021!',
                "grant_type" : 'password'
         }

        }).then((res) => {
           expect(res.status).to.equal(200)

        }).then((res) =>{
           const token = res.body.access_token
           cy.log("Auth token is:" + token)


           cy.request({
                method:  'GET',
                url:   'https://api2-test.dwyergroup.com/Core/v5/C4PhoneCampaigns?$count=true&$filter=DisplayName+eq+%27QAMarchex%27&$top=10',
              
                headers: {
                'Authorization': 'Bearer ' + token
                }
            }).then((res) => {
                expect(res.status).to.equal(200)
            })
            .then((res) =>{
                cy.log(res)
                const C4PhoneCampaignId = res.body[0].C4PhoneCampaignId
                cy.log("C4CallCampaignId is:" + C4PhoneCampaignId)
            

            cy.request({
                method:  'DELETE',
                url:   'https://api2-test.dwyergroup.com/Core/v5/C4PhoneCampaigns/'+C4PhoneCampaignId,
                headers: {
                   'Authorization': 'Bearer ' + token
                }
       
               }).then((res) => {
                   expect(res.status).to.equal(200)

           })

        }) 

        })
    })
        
  
       


            

        })

    









    
    




})


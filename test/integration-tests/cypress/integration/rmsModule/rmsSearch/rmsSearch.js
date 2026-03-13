

/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';
import SideBar from '../../../support/page-objects/sideBar';
import RmsDashBoardPage from '../../../support/page-objects/rmsDashBoardPage';
import HomePage from '../../../support/page-objects/homePage';
import RmsSearchPage from '../../../support/page-objects/rmsSearchPage';


const sideBar = new SideBar();
const rmsDashBoardPage = new RmsDashBoardPage();
const homePage = new HomePage();
const rmsSearchPage = new RmsSearchPage();
let data = {};

// Login to each scenario
before(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })
    cy.fixture('rmsSearch').then(function (jsonData) {
        data = jsonData
    })
});


Given('that the user is on the Royalty Management System search', () => {
    // Implementation for navigating to the RMS search page
    sideBar.getMenuButton().click();
    rmsSearchPage.getRms().click({force: true});
    rmsSearchPage.clickRmsSearch().click({force: true});
    cy.wait(2000)
    


    
  });
  
  When('they enter valid data into all the fields and click on the search button', () => {
    // Implementation for entering valid data into search fields

    rmsSearchPage.clickConceptDropDown().click({force: true});
    cy.wait(2000)
    cy.get('ul.k-list').contains(data.concept) .click({force: true});
     

        rmsSearchPage.clickFranchiseDropDown().click({force:true});
        cy.wait(2000)
        cy.get('div.k-list-scroller ul.k-list li').contains(data.franchisor).click(({force: true}));
        cy.wait(2000)


        rmsSearchPage.clickRoyaltySystemDropdown().click();
        cy.get('li.k-item').contains(data.system).click({force:true});
        rmsSearchPage.clickRoyaltyScale().click({force:true})
        cy.get('li.k-item.ng-scope').contains(data.scale).click({force: true});
        rmsSearchPage.clickRoyaltySummary().click()
        cy.get('li.k-item').contains(data.summary).click({force: true});
        rmsSearchPage.clickRoyaltyContract().click();
        cy.get('li.k-item.ng-scope').contains(data.contract).click({force: true});
        rmsSearchPage.clickRoyaltyContractSrc().click();
        cy.get('li.k-item.ng-scope').contains('Sale').click({force:true});
        rmsSearchPage.clickFDDYear().click();
        cy.get('li.k-item.ng-scope').contains('2022').click({force:true});
        rmsSearchPage.clickFranchiseLocation().click();
        cy.get('ul[role="listbox"] li.k-item').contains(data.location).click({force:true});
       
        rmsSearchPage.clickRoyaltyScaleBased().click();
        cy.get('ul.k-list li').contains(data.scaleBased).click({force: true});

        rmsSearchPage.clickRoyaltyPeriod().click();
        cy.get('ul.k-list').contains('li', data.period).click({force:true});

        rmsSearchPage.clickContractEndDateFrom().click().type(data.ContractEndDateFrom);

        rmsSearchPage.clickContractEndDateTo().click().type(data.ContractEndDateTo);
        rmsSearchPage.clickRoyaltyEndDateFrom().click().type(data.RoyaltyEndDateFrom);
        rmsSearchPage.clickRoyaltyEndDateTo().click().type(data.RoyaltyEndDateTo);
        rmsSearchPage.clickSearch().click();


  });
  
  Then('the system should display the search results based on the provided search values', () => {
    
    cy.get('[ng-show="$ctrl.showSearchResultGrid"] > h1').should('be.visible')
    
  });


  When('Update valid data into all the fields and click on the search button', () => {
    // Implementation for entering valid data into search fields

    
        rmsSearchPage.clickContractEndDateFrom().click().type(data.UpdateContractEndDateFrom);

        rmsSearchPage.clickContractEndDateTo().click().type(data.UpdateContractEndDateTo);;
        rmsSearchPage.clickRoyaltyEndDateFrom().click().type(data.UpdateRoyaltyEndDateFrom);
        rmsSearchPage.clickRoyaltyEndDateTo().click().type(data.UpdateRoyaltyEndDateTo);
        rmsSearchPage.clickSearch().click();


  });
  
  Then('the system should display the search results based on the provided search values', () => {
    
    cy.get('[ng-show="$ctrl.showSearchResultGrid"] > h1').should('be.visible')
    
  });
  

  When('click on the Reset button', () => {
   

    
          rmsSearchPage.clickReset().click();


  });

  Then('All the Fields Should get reset', () => {
    
    
    cy.get('[ng-show="$ctrl.showSearchResultGrid"] > h1').should('not.be.visible');

  });
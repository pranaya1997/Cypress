@CES_Integration
Feature: Franchise Profile Web Location Contacts

       Scenario: Verify user can create Franchise Web Location Contact and Contact Assignment
              Given User can see Contacts tab on Web Location Franchise Profile page
              And User clicks on Contacts tab
              Then Verify user can see Contact Information
              And User create New Contact
              And User create new contact Assignments for Reguler Bussiness Hours
              And User create new contact Assignments for After Bussiness Hours
              And User edit the contact assignment records for Reguler And After Bussiness Hours
              And User delete the added contact assignments for Reguler Hours and After Hours

       Scenario: Verify user can create a new contact which will assign to all contact assignments with enabling Regular Hours toggle button
              When User clicks on Create Contact button
              And User fills all fields present under create contact window for Regular Business Hours
              And User makes sure Regular Hours toggle button is enabled
              And User clicks on new contact Apply button
              Then Verify a successful toaster message should display
              And User can see Contact Assignment get added under Regular Business Hours

       Scenario: Verify user can edit created contact which was assigned to all contact assignments with enabling Regular Hours toggle button
              When User clicks on edit icon of created contact for Regular Hours
              And User edit all fields present under create contact window
              And User clicks on new contact Apply button
              Then Verify a successful toaster message should display
              When User clicks on delete icon of created contact

       Scenario: Verify user can create a new contact which will assign to all contact assignments with enabling After Hours toggle button
              When User clicks on Create Contact button
              And User fills all fields present under create contact window for After Hours
              And User makes sure After Hours toggle button is enabled
              And User clicks on new contact Apply button
              Then Verify a successful toaster message should display
              And User can see Contact Assignment get added under After Hours

       Scenario: Verify user can edit created contact which was assigned to all contact assignments with enabling After Hours toggle button
              When User clicks on edit icon of created contact for After Hours
              And User edit all fields present under create contact window
              And User clicks on new contact Apply button
              Then Verify a successful toaster message should display
              When User clicks on delete icon of created contact

       Scenario: Verify user can create a new contact which will assign to all contact assignments with enabling both Regular and After Hours toggle button
              When User clicks on Create Contact button
              And User fills all fields present under create contact window for Regular Business and After Hours
              And User makes sure Regular Hours toggle button is enabled
              And User makes sure After Hours toggle button is enabled
              And User clicks on new contact Apply button
              Then Verify a successful toaster message should display

       Scenario: Verify user can edit created contact which was assigned to all contact assignments with enabling both Regular and After Hours toggle button
              When User clicks on edit icon of created contact for both Regular and After Hours
              And User edit all fields present under create contact window
              And User clicks on new contact Apply button
              Then Verify a successful toaster message should display
              When User clicks on delete icon of created contact
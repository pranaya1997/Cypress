@CES_Integration
Feature: Web Location Franchise Profile Fees : Managed By NCS Team

    Scenario: Verify a toggle "Managed by NCS Team" is displaying in Fees tab of WLFP page
        Given User login to CES as any random user role
        And User navigates to Fees tab of Web Location Franchise Profile page
        Then Verify user can see Managed by NCS Team toggle button is displaying

    Scenario: Verify "Managed by NCS Team" toggle can be enabled or disabled by Admin user
        Given User login to CES as Admin user
        And User navigates to Fees tab of Web Location Franchise Profile page
        When User clicks on Managed by NCS Team toggle button
        Then Verify once the toggle button is enabled user still have access to create any Fee type or postal Code Fee
        And User disable Managed by NCS Team toggle button

    Scenario: Verify "Managed by NCS Team" toggle can be enabled or disabled by CallCenterAdmin user
        Given User login to CES as CallCenterAdmin with Concept Manager user
        And User navigates to Fees tab of Web Location Franchise Profile page
        When User clicks on Managed by NCS Team toggle button
        Then Verify once the toggle button is enabled user still have access to create any Fee type or postal Code Fee
        And User disable Managed by NCS Team toggle button

    Scenario: Verify "Managed by NCS Team" toggle button can not be enable/disable by other than Admin/CallCenterAdmin user
        Given User login to CES other than Admin or CallCenterAdmin user
        And User navigates to Fees tab of Web Location Franchise Profile page
        Then Verify Managed by NCS Team toggle button is disabled for the user

    Scenario: Verify if the NCS managed toggle is off, then anyone can edit the fees
        Given User login to CES either Admin or CallCenterAdmin user
        And User select a Franchise and navigates to Fees tab of Web Location Franchise Profile page
        And User makes sure Managed by NCS Team toggle button is disabled
        Given User login to CES other than Admin or CallCenterAdmin user
        And User select a Franchise and navigates to Fees tab of Web Location Franchise Profile page
        Then Verify user have access to edit the brand defaulted fees

    Scenario: If the NCS managed toggle is on, then only call center user edit the fees
        Given User login to CES as Admin user
        And User select a Franchise and navigates to Fees tab of Web Location Franchise Profile page
        And User makes sure Managed by NCS Team toggle button is enabled
        Given User login to CES as CallCenterAdmin user
        And User select a Franchise and navigates to Fees tab of Web Location Franchise Profile page
        Then Verify user have access to edit the brand defaulted fees
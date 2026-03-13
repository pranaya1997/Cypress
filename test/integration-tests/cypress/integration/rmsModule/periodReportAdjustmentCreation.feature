# Commenting script - click on Adjustment tab takes ~5 or 5+ minutes to load, 
# uncomment once loading issue is resolved
 @regression @smoke @falcon
Feature: Period Report Adjustment Creation - New UI

  Scenario: Creation of new adjustment
    Given User navigates to RMS Period Report Management Page
    And User select Franchisee Management Concept, Franchisor and Franchise from Dropdown
    And User select any one report
    And User click on Adjustment tab
    When User click on New Adjustment button
    Then User fill all details and save
    And Verify Details saved in the Adjustment grid
    And Verify page number is displayed

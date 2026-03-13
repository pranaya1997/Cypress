@falcon @regression @smoke
Feature: Tax Return Analyses Base Test

 
  Scenario: Clicking on Tax Return Analyses in the Menu, should land Tax Return Analyses Page
   Given Visible Menu Items
   When I click on Tax Return Analyses Option


    Scenario: After Landing on Tax Return Analyses Page, All the fields on the Page should be visible
    Then All fields should be visible

  
  Scenario: Verify the years listed in the year drop down on Tax Return Analyses page for a active contract
    Given Franchise Details
    And Click on Year DropDown
    Then Verify the Year
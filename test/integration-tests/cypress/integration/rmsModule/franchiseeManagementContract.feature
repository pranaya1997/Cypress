@falcon @regression @smoke
Feature: Franchisee Management Contract Tab Validations

Scenario: Verify the Royalty Scale calculation type and minimums when new contract is created
    Given User navigates to RMS Franchisee Management Page
    When User select Franchisee Management Concept, Franchisor and Franchise from Dropdown
    Given User click on Conctracts tab
    And User click on Create Contract button
    And User verify Do Not Copy Rate Plan Items check box visible on the page
    And User fill all details on new contract page
    When User click on Create New Contract button
    Then User click on Edit button
    And Royalty Scale Calculation Type Dropdown should contain default value as Normal
    And User click on Royalties tab
    And User click on Royalties Rate Plan id
    And User verify minimum sales is displayed
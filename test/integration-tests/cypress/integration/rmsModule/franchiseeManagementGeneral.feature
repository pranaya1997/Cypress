@falcon @regression @smoke
Feature: Franchisee Management General Tab and POS tab Validations .

Scenario: Pop-up confirmation message validation without Save
    Given User navigates to RMS Franchisee Management Page
    When User select Franchisee Management Concept, Franchisor and Franchise from Dropdown
    And User select any other value than the default value from Royalty System Dropdown
    Then User click on Contracts tab and Cancel alert window
    And User click on Save button
    And User set back Royalty system as "Royalty Management System"

Scenario Outline: Verify that "POS Tenant Id" read only field is getting displayed in the Franchise Management page for the Service Titan tenants
 #   Given User navigates to RMS Franchisee Management Page
    When User select "<concept>", "<franchisor>" and "<franchise>" from Dropdown
    And User navigates to the POS tab 
    Then Verify POS Tenant Id field is displayed with value

Examples:
|concept  |franchisor|franchise|
|Aire Serv|Aire Serv |Lambert Jr, Arvil Lee: Franchisee, Florence, AL - ASV20348 - ASV20348|

Scenario Outline: Verify that "POS Tenant Id" field is not getting displayed in the Franchise Management page for other than Service Titan tenants
    When User select "<concept>", "<franchisor>" and "<franchise>" from Dropdown
    And User navigates to the POS tab 
    Then Verify POS Tenant Id field is not displaying
Examples:
|concept     |franchisor  |franchise|
|Mosquito Joe|Mosquito Joe|Alkire, Kenneth and Nunziato, Stephanie: Franchisee, Newark, DE - MOJDE001 - MOJDE001|

@falcon
Feature: ZorWare Billing



Scenario: User generates new invoices with valid data
    Given the user is on the Zorware Billing page
    When the user clicks on "Generate invoices"
    And user verify different Billing Type from dropdown
    And selects valid data
    And clicks on the "Generate invoices" button
    Then a new invoice should be generated

Scenario: Add new ZeeMail Franchisor Settings
    Given the user is on the Zorware Billing page
    When the user clicks on "ZeeMail Franchisor Settings"
    And selects valid data And enable "ZeeMail Enabled" CheckBox
    Then New ZeeMail Franchisor Settings will be Added

Scenario: User verify ZorWare Billing Service Should be Active When User Try to Edit
    Given the user is on the Zorware Billing page
    And user click on Franchise Edit button
    When user click on pencil icon edit button
    And user verify pencil edit icon is disabled
    And user verify ZorWare Billing Bill Ops Active Checkbox is Disabled
    Then user update data and click on update button

Scenario: User veriy filter for Billing page
    Given the user is on the Zorware Billing page
    When user filter Concept
    Then concept column shows filtered values
    And user sort concept in ascending order
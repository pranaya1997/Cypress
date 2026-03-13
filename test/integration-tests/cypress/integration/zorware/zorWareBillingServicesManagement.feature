@falcon
Feature: Zorware Billing Service Management


Scenario: Verify User Can Add a New Billing Service with Valid Data
        Given the user is on the Zorware Billing Service page
        When the user enters valid details and clicks on the "Add" button
        Then a new Zorware Billing Service should be successfully added

Scenario: Verify User Can Add a New Billing Service without Data
        Given the user is on the Zorware Billing Service page
        When the user clicks on the "Add" button without adding any data
        Then an error message should be shown to the user

Scenario: Verify User Can Deactivate Billing Service
        Given the user is on the Zorware Billing Service page
        When the user clicks on the checkbox for a specific record and clicks on the "Deactivate Billing Service" button
        Then the checkbox for the record should be unchecked

Scenario: Verify User Can Activate Billing Service and Billing Services column sorting
        Given the user is on the Zorware Billing Service page
        When the user clicks on the checkbox for a specific record and clicks on the "Activate Billing Service" button
        Then the checkbox for the record should be checked
        And user click on services columns and verify columns sorted in asc order
        And user filter columns




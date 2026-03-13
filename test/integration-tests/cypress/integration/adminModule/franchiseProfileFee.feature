@CES_Integration
Feature: Web Location Franchise Profile - Fees

    Scenario: Verify user can create a Fee type with enabling Minimum Fee toggle button
        When User enters Fee name, Fees and Fee-After Hours for creating Fee type
        And User makes sure Minimum Fee toggle button is enabled at the time of Fee Type creation
        And User clicks on Fees Type Create Button
        Then Verify a successful toaster message should display

    Scenario: Verify user can update created Fee type where Minimum Fee toggle button is enabled
        When User update Fee Name, Normal hours amount, After hours amount for Fee type
        And User clicks on Fee Types Save Button
        Then Verify a successful toaster message should display

    Scenario: Verify user can create a Postal Code Fee with enabling Minimum Fee toggle button
        When User select Fee type, Postal Code, Fees and Fee-After Hours for creating Postal Code Fees
        And User makes sure Minimum Fee toggle button is enabled at the time of Postal Code Fees creation
        And User clicks on Postal Code Fees Create Button
        Then Verify a successful toaster message should display

    Scenario: Verify user can update Postal Code Fee where Minimum Fee toggle button is enabled
        When User update Normal hours amount, After hours amount for Postal Code Fee
        And User clicks on Postal Code Save Button
        Then Verify a successful toaster message should display

    Scenario: Verify user can delete created Fee type where Minimum Fee toggle button is enabled
        When User clicks on Delete Fee type button
        Then Verify Fee Type is successfully deleted

    Scenario: Verify user can delete created Postal Code Fee where Minimum Fee toggle button is enabled
        When User clicks on delete button of Postal Code Fee
        Then Verify Postal Code Fee is successfully deleted
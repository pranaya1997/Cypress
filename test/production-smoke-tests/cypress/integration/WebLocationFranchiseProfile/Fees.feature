@CES_Smoke
Feature: Fees

    Scenario: Verify user can create a Fee type-1 with enabling toggles
        Given User can see Fees tab on Web Location Franchise Profile page and clicks on Fees tab
        When User enters Fee name, Fees and Fee-After Hours for creating first Fee type
        And User makes sure toggle switches are enabled at the time of Fee Type creation
        And User clicks on Fees Type Create Button
        Then Verify a successful toaster message should display

    Scenario: Verify user can update Fee type-1
        When User update Fee Name, Normal hours amount, After hours amount for first Fee type
        And User clicks on Fee Types Save Button
        Then Verify a successful toaster message should display

    Scenario: Verify user can create a Postal Code Fee-1 with enabling toggles
        When User select Fee type, Postal Code, Fees and Fee-After Hours for creating first Postal Code Fees
        And User makes sure toggle switches are enabled at the time of Postal Code Fees creation
        And User clicks on Postal Code Fees Create Button
        Then Verify a successful toaster message should display

    Scenario: Verify user can update Postal Code Fee-1
        When User update Normal hours amount, After hours amount for Postal Code Fee-1
        And User clicks on Postal Code Save Button
        Then Verify a successful toaster message should display

    Scenario: Verify user can delete Fee type-1
        When User clicks on Delete Fee type button
        Then Verify Fee Type-1 is successfully deleted

    Scenario: Verify user can delete Postal Code Fee-1
        When User clicks on delete button of Postal Code Fee
        Then Verify Postal Code Fee-1 is successfully deleted

    # ////////////////////////////////////////////////////////////////////// #

    Scenario: Verify user can create a Fee type-2 without enabling toggles
        When User enters Fee name, Fees and Fee-After Hours for creating second Fee type
        And User makes sure toggle switches are disabled at the time of Fee Type creation
        And User clicks on Fees Type Create Button
        Then Verify a successful toaster message should display

    Scenario: Verify user can update Fee type-2
        When User update Fee Name, Normal hours amount, After hours amount for second Fee type
        And User clicks on Fee Types Save Button
        Then Verify a successful toaster message should display

    Scenario: Verify user can create a Postal Code Fee-2 without enabling toggles
        When User select Fee type, Postal Code, Fees and Fee-After Hours for creating second Postal Code Fees
        And User makes sure toggle switches are disabled at the time of Postal Code Fees creation
        And User clicks on Postal Code Fees Create Button
        Then Verify a successful toaster message should display

    Scenario: Verify user can update Postal Code Fee-2
        When User update Normal hours amount, After hours amount for Postal Code Fee-2
        And User clicks on Postal Code Save Button
        Then Verify a successful toaster message should display

    Scenario: Verify user can delete Fee type-2
        When User clicks on Delete Fee type button
        Then Verify Fee Type-2 is successfully deleted

    Scenario: Verify user can delete Postal Code Fee-2
        When User clicks on delete button of Postal Code Fee
        Then Verify Postal Code Fee-2 is successfully deleted
        
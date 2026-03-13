@CES_Smoke
Feature: User can access Lead State tab present under Franchise Web Location Profile Page

    Scenario: Verify user can see Lead State tab along with available options inside the page
        Given User can see Lead State tab on Web Location Franchise Profile page
        And User clicks on Lead State tab

    Scenario: Verify user can change Lead State to Yellow under Lead State tab
        When User change Lead State to Yellow
        And User update End Date
        And User clicks on Save Lead state button
        Then Verify a successful toaster message should display

    Scenario: Verify user can change Lead State to Green under Lead State tab
        When User change Lead State to Green
        Then Verify Start and End date should be in disable state

    Scenario: Verify user can change Lead State to Red under Lead State tab
        When User change Lead State to Red
        And User update End Date
        And User clicks on Save Lead state button
        Then Verify a successful toaster message should display

    Scenario: Verify user can change Lead State back to Green under Lead State tab
        When User change Lead State to Green
        Then Verify Start and End date should be in disable state

    Scenario: Verify user can create a blackout date without enabling High Priority Service Override toggle under Lead State tab
        Given User set blackout start date and End date
        And User makes sure High Priority Service Override toggle is not checked
        And User clicks on blackout save button

    Scenario: Verify user can delete first blackout date under Lead State tab
        When User clicks on delete blackout date button
        Then User handles the alert popup and clicks on Ok
        Then Verify a successful toaster message should display

    Scenario: Verify user can create a blackout date with enabling High Priority Service Override toggle under Lead State tab
        Given User set blackout start date and End date
        And User makes sure High Priority Service Override toggle is checked
        And User clicks on blackout save button

    Scenario: Verify user can delete second blackout date under Lead State tab
        When User clicks on delete blackout date button
        Then User handles the alert popup and clicks on Ok
        Then Verify a successful toaster message should display

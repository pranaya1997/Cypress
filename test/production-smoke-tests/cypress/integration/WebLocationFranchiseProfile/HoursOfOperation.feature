@CES_Smoke
Feature: Hours of Operation

    Scenario: Verify user can see Hours of Operation tab on Web Location Franchise Profile page
        Given User can see Hours of Operation tab on Web Location Franchise Profile page
        When User clicks on Hours of Operation tab
        Then Verify user can see time slot

    Scenario: Verify user can change After Hours button to open state
        Given User can see After hours button with start and end time
        And User makes sure all After hours button should be in open state

    Scenario: Verify user can change start & end time in After Hours(AM), Normal Hours and After Hours(PM) for all week days slot
        When User change start and end time for After Hours-AM, Normal Hours, After Hours-PM under Sunday slot
        And User clicks on Save Hours of Operation button
        Then Verify a successful toaster message should display
        When User change start and end time for After Hours-AM, Normal Hours, After Hours-PM under Monday slot
        And User clicks on Save Hours of Operation button
        Then Verify a successful toaster message should display
        When User change start and end time for After Hours-AM, Normal Hours, After Hours-PM under Tuesday slot
        And User clicks on Save Hours of Operation button
        Then Verify a successful toaster message should display
        When User change start and end time for After Hours-AM, Normal Hours, After Hours-PM under Wednesday slot
        And User clicks on Save Hours of Operation button
        Then Verify a successful toaster message should display
        When User change start and end time for After Hours-AM, Normal Hours, After Hours-PM under Thursday slot
        And User clicks on Save Hours of Operation button
        Then Verify a successful toaster message should display
        When User change start and end time for After Hours-AM, Normal Hours, After Hours-PM under Friday slot
        And User clicks on Save Hours of Operation button
        Then Verify a successful toaster message should display
        When User change start and end time for After Hours-AM, Normal Hours, After Hours-PM under Saturday slot
        And User clicks on Save Hours of Operation button
        Then Verify a successful toaster message should display
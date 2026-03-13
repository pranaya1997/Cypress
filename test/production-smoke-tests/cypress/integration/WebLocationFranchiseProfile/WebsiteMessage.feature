@CES_Smoke
Feature: Website Message

    Scenario: Verify user can see Website Message tab on Web Location Franchise Profile page
        Given User can see Website Message tab on Web Location Franchise Profile page
        When User clicks on Website Message tab
        Then Verify user can see Save Website Message button

    Scenario: Verify User can save Website Message having Website Message Position Toggle button off
        When User clicks on Add Website Message button
        And User change start time and end time
        And User makes sure Website Message Position Toggle is off
        And User add test message
        And User clicks on Save Website Message button
        Then Verify a success toster message should display

    Scenario: Verify user can Remove Website Message for first time
        When User clicks on Remove Website Message
        And User clicks on Save Website Message button
        Then Verify a success toster message should display

    Scenario: Verify User can save Website Message having Website Message Position Toggle button on
        When User clicks on Add Website Message button
        And User change start time and end time
        And User makes sure Website Message Position Toggle is on
        And User add test message
        And User clicks on Save Website Message button
        When User clicks on Website Message Position to make toggle off
        And User clicks on Save Website Message button
        Then Verify a success toster message should display

    Scenario: Verify user can Remove Website Message for second time
        When User clicks on Remove Website Message
        And User clicks on Save Website Message button
        Then Verify a success toster message should display
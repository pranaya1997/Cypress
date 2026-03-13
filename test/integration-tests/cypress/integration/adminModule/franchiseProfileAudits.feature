@CES_Integration
Feature: Web Location Franchise Profile - Audits

    Scenario: Verify Admin user can see Audits tab in Web Location Franchise Profile Page
        Given User login to CES with Admin role access
        When User clicks on Franchsie Profile menu present under Administartion
        Then User select a Franchsie for any concept
        Then Verify user can see Audits tab in WLFP Page

    Scenario: Verify Admin user can see a refresh button along with User and Last Updated Info
        When User clicks on Audits tab
        Then User can see a Refresh button
        And User can see the User name and Last Updated info for Web Location Info, License and Custom Properties tab

    Scenario: Verify apart from Admin user no other user see Audits tab in Web Location Franchise Profile Page
        Given User login to CES with other than Admin role access
        When User clicks on Franchsie Profile menu present under Administartion
        Then User select a Franchsie for any concept
        Then Verify user can not see Audits tab in WLFP Page

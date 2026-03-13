@CES_Integration
Feature: Franchise Profile Filters

    Scenario: Check if Concept Filter is working
        Given Visible Menu Items
        When I click on Franchise Profiles Option
        Then Concept Filter should work 

    Scenario: Check if License Filter is working
        Given Visible Menu Items
        When I click on Franchise Profiles Option
        Then License Filter should work 

    Scenario: Check if DBA Filter is working
        Given Visible Menu Items
        When I click on Franchise Profiles Option
        # Then DBA Filter should work  --- Updated name
        Then Contract Business Name Filter should work

    Scenario: Check if First Name Filter is working
        Given Visible Menu Items
        When I click on Franchise Profiles Option
        Then First Name Filter should work 

    Scenario: Check if Last Name Filter is working
        Given Visible Menu Items
        When I click on Franchise Profiles Option
        Then Last Name Filter should work 
@CES_Integration
Feature: Franchise Profiles Subscription Tab

    Scenario: Verify Monthly Subscriptions Label
        Given Visible Menu Items
        When I click on Franchise Profiles Option
        And Filter is applied
        Then Monthly Subscriptions Label should be present

    Scenario: Verify Info Link
        Then Info Link should be present

    Scenario: Verify Subscriptions Grid Table
        Then Subscriptions Grid Table should be present
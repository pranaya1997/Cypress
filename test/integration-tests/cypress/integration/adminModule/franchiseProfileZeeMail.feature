@CES_Integration
Feature: Franchise Profiles Zee Mail Tab

    Scenario: Verify Included Emails Label
        Given Visible Menu Items
        When I click on Franchise Profiles Option
        And Filter is applied
        Then Emails Label should be present

    Scenario: Verify Emails Purchased Label
        Then Emails Purchased Label should be present

    Scenario: Verify Email DBA Label
        Then Emails DBA Label should be present

    Scenario: Verify Emails Grid Table
        Then Emails Grid Table should be present
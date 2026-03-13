@CES_Integration
Feature: Franchise Emails

    Scenario: Verify if the user can navigate to the Franchise Emails Page
        Given Visible Menu Items
        When I click on Franchise Emails Option
        Then Header of the Page should be Valid

    Scenario: Verify if the Title of the Page is Valid
        Given Visible Menu Items
        When I click on Franchise Emails Option
        Then I should see the Title of the Page

    Scenario: Verify if all the Fields are visible on the Page
        Given Visible Menu Items
        When I click on Franchise Emails Option
        Then All the elements of the page should be visible

    Scenario: Verify if the BCC filter displays appropriate data
        Given Visible Menu Items
        When I click on Franchise Emails Option
        And Use BCC filter
        Then BCC filter should display appropriate data
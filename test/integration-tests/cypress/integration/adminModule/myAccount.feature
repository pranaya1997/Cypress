@CES_Integration
Feature: My Account

    Scenario: Verify if the user can navigate to the My Account Page
        Given Visible Menu Items
        When I click on My Account Option
        Then Header of the Page should be Valid

    Scenario: Verify if the Title of the Page is Valid
        Given Visible Menu Items
        When I click on My Account Option
        Then I should see the Title of the Page

    Scenario: Verify if all the Fields are visible on the Page
        Given Visible Menu Items
        When I click on My Account Option
        Then All the elements of the page should be visible
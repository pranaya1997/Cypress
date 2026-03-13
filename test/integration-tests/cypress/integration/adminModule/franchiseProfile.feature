@CES_Integration
Feature: Franchise Profiles

    Scenario: Verify if the user can navigate to the Franchise Profiles Page
        Given Visible Menu Items
        When I click on Franchise Profiles Option
        Then Header of the Page should be Valid

    Scenario: Verify if the Title of the Page is Valid
        Given Visible Menu Items
        When I click on Franchise Profiles Option
        Then I should see the Title of the Page

    Scenario: Verify if all the Fields are visible on the Page
        Given Visible Menu Items
        When I click on Franchise Profiles Option
        Then All the elements of the page should be visible

    Scenario: Verify if Profile can be Edited
        Given Visible Menu Items
        When I click on Franchise Profiles Option
        Then Edit Profile should be clickable
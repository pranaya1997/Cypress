@CES_Integration
Feature: Postal Code Search

    Scenario: Verify if the user can navigate to the Postal Code Search Page
        Given Visible Menu Items
        When I click on Postal Code Search Option
        Then Header of the Page should be Valid

    Scenario: Verify if the Title of the Page is Valid
        Given Visible Menu Items
        When I click on Postal Code Search Option
        Then I should see the Title of the Page

    Scenario: Verify if the DropDown List is Valid
        Given Concept Menu Option
        When Concepts List is fetched
        Then DropDown Items should match Concepts List

    Scenario: Verify if all the Fields are visible after entering Address or Pincode
        Given Visible Menu Items
        When I click on Postal Code Search Option
        And Select a Concept
        And Enter Address
        Then All the elements of the page should be visible

    Scenario: Verify if the row is displayed by Entering Address with Pincode
        Given Visible Menu Items
        When I click on Postal Code Search Option
        And Select a Concept
        And Enter Address with Pincode
        Then The LookUp Table should contain License Number

    Scenario: Verify if the row is displayed by Entering only Pincode
        Given Visible Menu Items
        When I click on Postal Code Search Option
        And Select a Concept
        And Enter Pincode
        Then The LookUp Table should contain License Number

    Scenario: Verify if the Alert is displayed during a conflict by entering only Pincode
        Given Visible Menu Items
        When I click on Postal Code Search Option
        And Select a Concept
        And Enter Pincode for conflict
        Then Conflict Alert should be displayed
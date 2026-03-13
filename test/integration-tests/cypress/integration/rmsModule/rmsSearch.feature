@falcon
Feature: Rms Search

    Scenario: Verify User's Ability to Perform Royalty Management Search

    Given that the user is on the Royalty Management System search
    When they enter valid data into all the fields and click on the search button
    Then the system should display the search results based on the provided search values


    Scenario: Verify User's Ability to Update Royalty Management Search

    Given that the user is on the Royalty Management System search
    When Update valid data into all the fields and click on the search button
    Then the system should display the search results based on the provided search values


    Scenario: Verify User's Ability to Reset Royalty Management Search

    Given that the user is on the Royalty Management System search
    When click on the Reset button
    Then All the Fields Should get reset
    
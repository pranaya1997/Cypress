@falcon
Feature: Verify Subscription File Import Functionality

Scenario: Verify user get error message for invalid file type upload
    Given user is on the Zorware Subscription Import page
    When user import Invalid file type
    Then user get error message

Scenario: Verify user able to import valid file type
    Given user is on the Zorware Subscription Import page
    When user import Valid file type
    Then user able to import file
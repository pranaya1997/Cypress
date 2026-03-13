@CES_Integration
Feature: Marketing Admin

Scenario: Verify whether the user able to access Photo Catogories
    Given User can see Adminstration tab in left menu bar
    When User clicks on Marketing Admin Option
    Then User clicks on Photo Categories
    And User should be able to see Category Name

Scenario: Verify whether the user able to Create new Contact Assignments
    Then User navigates to Contact Assignments tab
    And User enters Contact Assignment Name
    And User select a brand from dropdown options
    Then User fills Email Subject and Email Body
    And User clicks on Create New button

Scenario: Verify whether the user able to Update the contact Assignment
    Given User select a contact assgnment type from dropdown options
    Then User update Email Subject and Email Body
    And User clicks on Update button

Scenario: Verify whether the user able to access Web Location Push Pin
    Then User clicks on Web Location Push Pin tab
    And User can see select concept and select weblocation dropdown options

Scenario: Verify user can update latitude and longitude of a web location
    Given User select concept form select concept dropdown options
    And User select web location from select web location dropdown options
    And User update latitude and longitude of selected weblocation
    When User clicks on update button
    Then Verify a successfull toaster message should display
    And User reset those latitude and longitude to previous value
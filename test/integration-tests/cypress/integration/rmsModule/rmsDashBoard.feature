@falcon
Feature: RMS DashBoard Sales Variance tab

  @regression @smoke
  Scenario: Verify overview information in the sales variance tab when no of periods is default
    Given Select concept,date and number of periods as default
    When Click on Submit
    Then user should able to see high level overview of that information when no of periods is default

  @regression @smoke
  Scenario: Verify Period shows up for all Range 2-6
    Given User enter period report range as "3"
    When Click on Submit
    Then User verify period, period 1 and period 2 are displayed
    And User enter period report range as "4"
    And Click on Submit
    Then User verify period, period 1, period 2 and period 3 are displayed
    And User enter period report range as "5"
    And Click on Submit
    Then User verify period, period 1, period 2, period 3 and period 4 are displayed
    And User enter period report range as "6"
    And Click on Submit
    Then User verify period, period 1, period 2, period 3, period 4 and period 5 are displayed

  @regression @smoke
  Scenario: Verify the data on the Sales variance tab
    Then User should see the data for respective fields

  @regression
  Scenario: Verify error message when tries to submit without selecting period
   Given When no periods is selected
    When Click on Submit
    Then User should able to see periods error message

  @regression @smoke
  Scenario: Verify RMS DashBoard header on the RMS DashBoard page
    Given Visible Menu Items
    When Click on RMS DashBoard Option
    Then User should see RMS DashBoard header

  @regression @smoke
  Scenario: Verify All the fields on the RMS DashBoard Page should be visible
    Then All headers should be visible
  
  @regression
  Scenario: Verify error message when tries to submit without selecting concept
    Given Concept is not selected
    When Click on Submit
    Then Error message should be displayed


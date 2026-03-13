@falcon
Feature: RMS Finance Integration DashBoard

  @regression @smoke
  Scenario: Verify all the elements present in the page
    Given Click on Finance Integration DashBoard from the menu
    When User is on the Finance Integration DashBoard
    Then User should able to see all elements on the page
    
  @regression @smoke
  Scenario: Verify "Import Files" option added to the "Application Source" drop-down
    Given Click on Finance Integration DashBoard from the menu
    When User is on the Finance Integration DashBoard
    Then User should able see "Import Files" option on "Application Source" drop-down

  @regression @smoke
  Scenario: Verify refreshing dashboard is not activating "Upload" on Finance Integration Dashboard
    Given Click on Finance Integration DashBoard from the menu
    When User is on the Finance Integration DashBoard
    And User clicks on Refresh button on Dashboard
    Then Verify Finance Integration Dashboard page is not loaded


  @regression
  Scenario: Verify column names on Dashboard Results grid
    Given User navigated to Finance Integration DashBoard tab
    When User clicks on Submit button on Dashboard
    And User clicks on expand button for a batch
    Then Verify the column names and make sure Sales Order Number column is added
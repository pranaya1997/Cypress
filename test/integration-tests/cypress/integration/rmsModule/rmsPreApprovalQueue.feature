@falcon
Feature: RMS Appovals PreApprovalQueue

@regression @smoke
  Scenario: Verify headers and buttons present in the tab
    Given Click on RMS Approvals from the menu
    When User is on the Pre-Approval Queue tab
    Then User should able to see elements on the page 

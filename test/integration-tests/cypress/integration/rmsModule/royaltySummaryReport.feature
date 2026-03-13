@falcon @CES_Integration
Feature: Royalty Summary Report Verification.

  @regression @smoke
  Scenario: Verify Royalty Summary Report loads correctly for a specific franchise and year
    Given User filters the report by franchise and year
    Then Royalty summary report for the given franchise and year should be displayed without any error

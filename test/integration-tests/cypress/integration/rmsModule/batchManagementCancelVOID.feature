@falcon
Feature: Verify the posted batch status is not changed when the user cancels the Void process.

@regression @smoke
Scenario: Verify batch status when a Void process is cancelled by Cancel button.
    Given Navigates to Batch Management page and filter by a batch id
    When Reset the batch Status to Void
    And Cancel Void by Cancel button
    Then Verify the Status is not changed


@regression @smoke
Scenario: Verify batch status when a Void process is cancelled by Close button.
    Given Navigates to Batch Management page and filter by a batch id
    When Reset the batch Status to Void
    And Cancel Void by Close button
    Then Verify the Status is not changed


@regression @smoke
Scenario: Verify Report status when a Void process is cancelled by Cancel button.
    Given Navigates to Batch Management page and filter by a batch id
    When Reset the Report Status to Void
    And Cancel Void by Cancel button on PeriodReport Invoice Reversal
    Then Verify the Report Status is not changed



 @regression @smoke
Scenario: Verify Report status when a Void process is cancelled by Close button.
    Given Navigates to Batch Management page and filter by a batch id
    When Reset the Report Status to Void
    And Cancel Void by Close button on PeriodReport Invoice Reversal
    Then Verify the Report Status is not changed
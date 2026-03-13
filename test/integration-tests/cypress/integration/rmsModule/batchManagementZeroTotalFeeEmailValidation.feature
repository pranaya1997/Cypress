@falcon
Feature: Email Validation for Zero Total Fee Reports

@regression @smoke
Scenario: Verify that alert pop up is displayed when user tries to send email for the reportID that has 0$ total fee report
    Given Navigates to Batch Management page and filter by a batch id with Zero Total Fee
    When Send Email For Selected ReportId
    Then An alert should be shown with the message "Total fee is $0 for all reports in report ID"

@regression @smoke
Scenario: Verify that alert pop up is displayed when user tries to send email for the batch ID that has 0$ total fee report
    Given Navigates to Batch Management page and filter by a batch id with Zero Total Fee
    When Send Email For Selected batch
    Then An alert should be shown with the message "Total fee is $0 for all reports in RoyaltyBatchId"

@regression @smoke
Scenario: Verify that alert pop up is not displayed when user tries to send email for the batch Id that has both Zero and Non Zero total fee report
    Given Navigates to Batch Management page and filter by a batch id with Zero and Non Zero Total Fee
    When Send Email For Selected batch
    Then No alert should be shown
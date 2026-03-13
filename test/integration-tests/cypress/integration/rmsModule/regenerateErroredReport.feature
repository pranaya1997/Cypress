@falcon
Feature: RMS Manual Sales Entry - Regenerate Errored Report

@regression @smoke
Scenario: Login and regenerate an errored report
   Given Contract is corrected for the franchise entities
   And Regenerate Errored Report
   Then I get the generated batchId and navigate to the URL
   And I verify the search result on the batch details page
   And wait till the status turns to Fee Calculation Complete
   And Verify the regenerated batch

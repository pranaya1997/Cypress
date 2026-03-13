@falcon
Feature: Discounted Minimums Testing for Adding Contract and Verifying Royalty and Ad Fees for combinations of Sales Data

    # Scenario: Ensure franchise contracts have Roll-ins
    #     Given Franchisor Details for FDD
    #     When Year is selected
    #     Then If Rollins Data doesnt exist then Add Rollins Data

     Scenario: Ensure the Contract has been added for Combine Add Fee Minimums and Combine Royalty Minimums Franchise Entity
         Given Franchise Details for Contract Management
         When Royalty Contract ID is selected
         Then If Plan Type doesnt exist then Create Plan Type
         And Royalty Rate Plan Item Row Should be Added
         And Service Category Row Should be Added
         And Minimum Sales Rows Should be Added
       

    @regression @smoke
    Scenario: Verify if Royalty Fee, Ad Fee and Total Report Fee is calculated correctly with both Gross Amounts as zero
        And Reset Batch ID
        Given Franchise Details for Sales Data
        When Sales Data is Added and Processed with both Gross Amounts as zero
        Then Verify Royalty Fee and Ad Fee with both Gross Amounts as zero

    @regression 
    Scenario: Verify if Royalty Fee, Ad Fee and Total Report Fee is calculated correctly with Commercial Gross Amount as zero
        And Reset Batch ID
         Given Franchise Details for Sales Data
          When Sales Data is Added and Processed with Commercial Gross Amount as zero
        Then Verify Royalty Fee and Ad Fee with Commercial Gross Amount as zero

    @regression @smoke
    Scenario: Verify if Royalty Fee, Ad Fee and Total Report Fee is calculated correctly with Residential Gross Amount as zero
        And Reset Batch ID
        Given Franchise Details for Sales Data
        When Sales Data is Added and Processed with Residential Gross Amount as zero
        Then Verify Royalty Fee and Ad Fee with Residential Gross Amount as zero
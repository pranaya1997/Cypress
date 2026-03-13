@falcon
Feature: Tech Fee Minimum Calculation.

    @regression @smoke
    Scenario: Verify if Minimums are calculated correctly with Gross Commercial Amount as zero
        And Reset Batch ID 
         Given Franchise Details for Sales Data
         When Sales Data is Added and Processed with Gross Commercial Amount as zero 
         And Proceed to View Report
        Then Fetch all Values for Verification
        And Verify Report Data Values

    @regression @smoke
    Scenario: Verify if Minimums are calculated correctly with Gross Residential Amount as zero
        Given Franchise Details for Sales Data
        When Sales Data is Added and Processed with Gross Residential Amount as zero
        And Reset Batch ID 
        And Proceed to View Report
        Then Fetch all Values for Verification
        And Verify Report Data Values

    @regression
    Scenario: Verify if Minimums are calculated correctly with Gross Commercial and Gross Residential Amount as zero
        Given Franchise Details for Sales Data
        When Sales Data is Added and Processed with Gross Commercial Amount and Gross Residential as zero
        And Reset Batch ID 
        And Proceed to View Report
        Then Fetch all Values for Verification
        And Verify Report Data Values

    @regression
    Scenario: Verify if Minimums are calculated correctly with Gross Commercial and Gross Residential Amount as non-zero
        Given Franchise Details for Sales Data
        When Sales Data is Added and Processed with Gross Commercial and Gross Residential Amount as non-zero
        And Reset Batch ID 
        And Proceed to View Report
        Then Fetch all Values for Verification
        And Verify Report Data Values
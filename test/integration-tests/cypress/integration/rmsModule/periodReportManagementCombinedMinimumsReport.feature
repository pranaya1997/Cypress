# Open US to address issues
# User Story 239222: Period Report UI changes for dynamic fee types - API Integration
 @falcon
Feature: Period Report Management Adding Contract

    # @regression @smoke
    # Scenario: Verify if New Royalty Rate Plan Row Can be Added
    #     Given Franchise Details for Contract Management
    #     When Royalty Contract Id is selected
    #     Then Plan Type should exist else Create Plan Type

    # @regression
    # Scenario: Verify if New Row for Royalty Rate Plan Items can be added
    #     Given Franchise Details for Contract Management
    #     When Royalty Contract Id is selected
    #     And Plan Id is selected
    #     Then Data should be added in the Royalty Rate Plan Items Table

    # @regression 
    # Scenario: Verify if New Row for Minimum Sales/Fee Scales can be added
    #     Given Franchise Details for Contract Management
    #     When Royalty Contract Id is selected
    #     And Plan Id is selected
    #     Then Data should be added in the Minimum Sales Table
    
    # @regression @smoke
    # Scenario: Verify if New Row for Service Category Grid can be added
    #     Given Franchise Details for Contract Management
    #     When Royalty Contract Id is selected
    #     And Plan Id is selected
    #     Then Data should be added in the Service Category Grid

    @regression @smoke
    Scenario: Verify if Sales can be added based on the Contract that has been setup in the previous scenarios and proceed towards viewing Batch Report
        Given Franchise Details for Sales Data
        When Sales Data is Added
        And Report is Processed
        And Batch ID is Reset
        Then Verify Sales Tab Data
        And Verify POS Transactions Tab Data

  
    @regression @smoke @TC-366455 @TC-366456 @TC-366457 @TC-366458
    Scenario: Allow users to manually mark batches as posted for Finance Integration Dashboard files
        Given Franchise Details for Sales Data
        When Sales Data is Added
        And Report is Processed
        Then Verify Populate Staging and Mark Invoices Posted buttons are displaying in Invoice Royalty Batch popup
        And Verify validation message when Mark as Posted is clicked without clicking on Populate Staging
        And Verify the batch status changed to posted while marking invoice posted manually
        And Void the batch and verify invoiceFile button is disabled


   
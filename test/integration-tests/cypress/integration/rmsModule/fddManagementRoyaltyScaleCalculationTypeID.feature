@falcon
Feature: FDD Management Royalty Scale Calculation Type ID Dropdown Verification

    @regression @smoke
    Scenario: Verify Royalty Scale Calculation Type ID
        Given Franchisor Details for FDD
        When Year is selected
        And Royalty Scale Calculation Type drop down value is changed
        Then Royalty Scale Calculation Type drop down value should reflect the newly selected option
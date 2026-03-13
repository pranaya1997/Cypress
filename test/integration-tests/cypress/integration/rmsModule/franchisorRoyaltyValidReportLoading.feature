@falcon
Feature: Valid Report Loading

    @regression @smoke
    Scenario: Verify Loading Reports for Monthly Frequency
        Given Franchisor Details
        When Reporting Period is Added for Monthly Frequency
        Then Loaded Period Table should be visible
        #And Year and Frequency should be visible in the Reporting Periods Table

    @regression @smoke
    Scenario: Verify Loading Reports for Weekly Frequency
        Given Franchisor Details
        When Reporting Period is Added for Weekly Frequency
        Then Loaded Period Table should be visible
    #     And Year and Frequency should be visible in the Reporting Periods Table

    @regression @smoke
    Scenario: Verify Loading Reports for Annual Frequency
        Given Franchisor Details
        When Reporting Period is Added for Annual Frequency
        Then Loaded Period Table should be visible
    #     And Year and Frequency should be visible in the Reporting Periods Table

    @regression @smoke
    Scenario: Verify Loading Reports for Twice Monthly Frequency
        Given Franchisor Details
        When Reporting Period is Added for Twice Monthly Frequency
        Then Loaded Period Table should be visible
    #     And Year and Frequency should be visible in the Reporting Periods Table
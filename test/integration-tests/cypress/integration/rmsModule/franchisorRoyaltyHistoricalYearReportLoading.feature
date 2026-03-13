@falcon
Feature: Historical Year Report Loading

    @regression @smoke
    Scenario: Verify Loading Reports for Monthly Frequency for Historical Year
        Given Franchisor Details
        When Reporting Period is Added for Monthly Frequency
        Then Error Message should be displayed
   
    @regression @smoke
    Scenario: Verify Loading Reports for Weekly Frequency for Historical Year
        Given Franchisor Details
        When Reporting Period is Added for Weekly Frequency
        Then Error Message should be displayed

    @regression @smoke
    Scenario: Verify Loading Reports for Annual Frequency for Historical Year
        Given Franchisor Details
        When Reporting Period is Added for Annual Frequency
        Then Error Message should be displayed

    @regression @smoke
    Scenario: Verify Loading Reports for Twice Monthly Frequency for Historical Year
        Given Franchisor Details
        When Reporting Period is Added for Twice Monthly Frequency
        Then Error Message should be displayed
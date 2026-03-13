@falcon
Feature: Duplicate Report Loading

    @regression @smoke
    Scenario: Verify that Duplicate Entry will not Load and display Error Message for Monthly Frequency
        Given Franchisor Details
        When Reporting Period is Added for Monthly Frequency
        Then Error Message should be displayed

    @regression @smoke
    Scenario: Verify that Duplicate Entry will not Load and display Error Message for Weekly Frequency
        Given Franchisor Details
        When Reporting Period is Added for Weekly Frequency
        Then Error Message should be displayed

    @regression @smoke
    Scenario: Verify that Duplicate Entry will not Load and display Error Message for Annual Frequency
        Given Franchisor Details
        When Reporting Period is Added for Annual Frequency
        Then Error Message should be displayed

    @regression @smoke
    Scenario: Verify that Duplicate Entry will not Load and display Error Message for Twice Monthly Frequency
        Given Franchisor Details
        When Reporting Period is Added for Twice Monthly Frequency
        Then Error Message should be displayed
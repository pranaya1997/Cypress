@falcon
Feature: Manual Sales Entry Uploading Templates

    @regression
    Scenario: Verify that the User will see an Error Message on Uploading wrong file for Sales Template
        Given Franchisor Details for Uploading wrong file for Sales Template
        And Template Details for Sales
        When The Wrong Sales Template File is uploaded
        Then Error message should be displayed

    @regression
    Scenario: Verify that the User will see an Error Message on Uploading wrong file for Period Report Template
        Given Franchisor Details for Uploading wrong file for Period Report Template
        And Template Details for Period Report
        When The Wrong Period Report Template File is uploaded
        Then Error message should be displayed

    @regression
    Scenario: Verify if the User can successfully Upload a file with valid format for Sales Template
        Given Franchisor Details for Uploading valid file for Sales Template
        And Template Details for Sales
        When The Valid Sales Template File is uploaded
        Then Success message should be displayed

    @regression
    Scenario: Verify if the User can successfully Upload a file with valid format for Period Report Template
        Given Franchisor Details for Uploading valid file for Period Report Template
        And Template Details for Period Report
        When The Valid Period Report Template File is uploaded
        Then Success message should be displayed
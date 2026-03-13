@falcon
Feature: Royalty Scale Based On drop down should be non editable

    @regression @smoke
    Scenario: Verify if Royalty Scale Based On drop down is non editable
        Given Franchisor Details for FDD
        When Year is selected
        Then Royalty Scale Based On drop down should contain text equal to Find Scale Based On drop down
        And Royalty Scale Based On drop down should be non editable

    @regression
    Scenario: Verify if Royalty Scale Based On drop down value is Valid after making a change
        Given Franchisor Details for FDD
        When Year is selected
        And Find Scale Based On drop down value is changed
        Then Royalty Scale Based On drop down should contain text equal to Find Scale Based On drop down
        And Royalty Scale Based On drop down should be non editable
# Commenting code due to known issue - https://www.awesomescreenshot.com/video/25428858?key=84d0a61b272d6c4f48e7ddfb53ef6520
# Uncomment once this issue is resovled
@falcon
Feature: Manual Sales Period End Dropdown List

    @regression
    Scenario: Verify if the Completed Options in Period End Dropdown List are disabled
        Given Franchise Details for Sales Data
        When Period End Date Dropdown is clicked
        Then Completed Date Options should be disabled
    
    Scenario: Verify user is able to generate a weekly reports for MOJ
        Given User select date from period end report
        And User add new sales Data
        When User click on save and Process button
        Then User is able to see the reports in Batch management
        And Reset Batch ID
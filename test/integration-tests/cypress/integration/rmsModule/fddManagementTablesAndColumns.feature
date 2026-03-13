@falcon
Feature: FDD Management Table Values and Column Verification
    
    @regression @smoke
    Scenario: Verify if rows can be added for rate plan minimums under fdd minimums tab
        Given Franchisor Details for FDD
        When Year is selected
        Then If Plan Type doesnt exist then Create Plan Type
        And Add Row If Rate Plan Items doesnt exist
        #And Add Row If Minimum Sales doesnt exist
        Then The Rate Plan Minimums Table should Exist under Minimums Tab
        #And The Roll In Minimums Table should Exist under Minimums Tab
        And The Rate Plan Dropdown should be selectable under the Minimums Tab

    @regression @smoke
    Scenario: Verify if Residential Royalty Fixed amount column and Com Royalty Fee Rate column is present
        Given Franchisor Details for FDD
        When Year is selected
        And Plan ID is selected
        Then The Res Royalty Fixed Amount Column should Exist in Royalty Rate Plan Items Table
        And The Com Royalty Fee Rate Column Should Exist in Royalty Rate Plan Items Table

    @regression @smoke
    Scenario: Verify if Fee Rate column is present
        Given Franchisor Details for FDD
        When Year is selected
        And Rate Plan Is selected
        Then The Fee Rate Column Should Exist in the Rate Plan Minimums Table

    @regression
    Scenario: Verify if Res Royalty Fixed Amount and Com Royalty Fee Rate column is not present
        Given Franchisor Details for FDD
        When Year is selected
        And Rate Plan Is selected
        Then The Res Royalty Fixed Amount Column should not exist in the Rate Plan Minimums Table
        And The Com Royalty Fee Rate Column should not exist in the Rate Plan Minimums Table
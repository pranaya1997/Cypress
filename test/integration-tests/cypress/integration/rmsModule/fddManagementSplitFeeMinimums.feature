@falcon
Feature: FDD Management Royalty Scale Calculation Type ID Dropdown Verification

    @regression @smoke
    Scenario: Verify if rows can be added for rate plan and roll in minimums with 3 decimal value for rate under fdd minimums tab
        Given Franchisor Details for FDD
        When Year and Rate Plan are selected
        And Rate Plan Minimums are Added
        Then Check if Row was Added for Rate Plan Minimums and Fee rate with 3 decimal places added
        And Roll In Minimums are Added
        Then Check if Row was Added for Roll In Minimums and Fee rate with 3 decimal places added
    
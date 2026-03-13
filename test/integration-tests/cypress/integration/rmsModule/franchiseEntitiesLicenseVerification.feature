@falcon
Feature: Franchise Entities License Number Verification

    @regression @smoke
    Scenario: Verify License Number in Entity Relationship table
        Given Entity Details for Franchise Entities
        And All fields should be visible
        When Franchise Entity Relationship is created
        Then Franchise Entity Relationship Table should reflect the License Numbers 
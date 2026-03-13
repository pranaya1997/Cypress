@CES_Integration
Feature: Postal Code Search

    Scenario: Verify the user can navigate to the Postal Code Search Page
        Given User can see Adminstration tab in left menu bar
        When User select Postal Code Search tab present under Adminstration
        Then User can see Franchise Postal Codes page
        And User can see Select Concept dropdown, Address field and Search button
        And User can see a grid table with available headers that match to the data list

    Scenario: Verify user can see franchise territories by providing only valid zipcode
        When User enter a valid zipcode in the address input box
        And User clicks on Search button
        Then Verify user can see Franchise territories details present in the table

    Scenario: Verify user can't see franchise territories by providing invalid zipcode
        When User enter an invalid zipcode in the address input box
        And User clicks on Search button
        Then Verify user can not see Franchise territories details

    Scenario: Verify user can see franchise territories by selecting both concept and valid zipcode
        When User select a concept from dropdown
        When User enter a valid zipcode in the address input box
        And User clicks on Search button
        Then Verify user can see Franchise territories details present in the table

    Scenario: Verify user can not see franchise territories by selecting a concept with invalid Zipcode
        When User select a concept from dropdown
        When User enter an invalid zipcode in the address input box
        And User clicks on Search button
        Then Verify user can not see Franchise territories details

Feature: Postal Code Search

    Scenario: Verify the user can navigate to the Postal Code Search Page
        Given User can see Adminstration tab in left menu bar
        When User select Postal Code Search tab present under Adminstration
        Then User can see Franchise Postal Code page should display

    Scenario: Verify user can see all available zipcodes for a selected franchise in Postal Codes by Franchise option
        Given User select any concept from dropdown list
        And User select any franchise for selected concept
        When User clicks on Search Franchise zipcodes button
        Then User can see a grid table with available headers that match to the data list
        And User can see all available zipcodes relevent to that selected franchise

     Scenario: Verify user can see all available franchises for a selected zipcode in Franchises by Postal Code option
        Given User enter a postal code
        When User clicks on Find Matching Zipcodes button
        Then User can see a grid table with available headers that match to the data list
        And User can see all available Franchises relevent to that selected zipcode
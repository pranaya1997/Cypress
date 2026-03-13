@CES_Integration
Feature: SMS Compliance and Authorization

    Scenario: Verify in CES, Admin user can see SMS Authorization tab
        Given User login to CES as Admin user
        And User can see Adminstration tab in left menu bar and clicks on it
        When User select the franchise from left menu bar
        And User select the default Franchise Web Location from dropdown after selecting the franchise
        Then Verify user can see SMS Authorization tab
        And User have access to concent checkbox inside that tab

    Scenario: Verify in CES, Franchisee user can see SMS Authorization tab
        Given User login to CES as Franchisee user
        And User can see Adminstration tab in left menu bar and clicks on it
        When User select the franchise from left menu bar
        And User select the default Franchise Web Location from dropdown after selecting the franchise
        Then Verify user can see SMS Authorization tab
        And User have access to concent checkbox inside that tab

    Scenario: Verify in CES, Concept Manager user can see SMS Authorization tab
        Given User login to CES as Concept Manager user
        And User can see Adminstration tab in left menu bar and clicks on it
        When User select the franchise from left menu bar
        And User select the default Franchise Web Location from dropdown after selecting the franchise
        Then Verify user can see SMS Authorization tab
        And User have access to concent checkbox inside that tab

    Scenario: Verify in CES, Franchise Consultant user can see SMS Authorization tab
        Given User login to CES as Franchise Consultant user
        And User can see Adminstration tab in left menu bar and clicks on it
        When User select the franchise from left menu bar
        And User select the default Franchise Web Location from dropdown after selecting the franchise
        Then Verify user can see SMS Authorization tab
        And User have access to concent checkbox inside that tab
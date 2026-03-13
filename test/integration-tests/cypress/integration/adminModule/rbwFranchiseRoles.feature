@CES_Integration
Feature: Verifying access with different roles for RBW

    Scenario: Verify user having Franchise User role should have read only access to specific tabs on Franchise profile page
        Given User login with Franchise role access
        And User can see Adminstration tab in left menu bar and clicks on it
        When User select the franchise from left menu bar and select a franchise
        And User select the default Franchise Web Location from dropdown
        Then Verify user can not access Web Location Info page elements present under Website Business Info Page
        And Verify user can not access Licence page elements present under Website Business Info Page
        And Verify user can not access Call Tracking page elements present under Website Business Info Page
        And Verify user can not access Social Media page elements present under Website Business Info Page
        # And Verify user can not access Service Offererd page elements
        # And Verify user can not access Hours of Operation page elements

    Scenario: Verify user having Franchisee Employee User role should have read only access to specific tabs on Franchise profile page
        Given User login with Franchise Employee role access
        And User can see Adminstration tab in left menu bar and clicks on it
        When User select the franchise from left menu bar and select a franchise
        And User select the default Franchise Web Location from dropdown
        Then Verify user can not access Web Location Info page element present under Website Business Info Page
        # And Verify user can not access Service Offererd page elements
        # And Verify user can not access Hours of Operation page elements

    Scenario: Verify user having Franchisee CSR User role should have read only access to specific tabs on Franchise profile page
        Given User login with Franchisee CSR role access
        And User can see Adminstration tab in left menu bar and clicks on it
        When User select the franchise from left menu bar and select a franchise
        And User select the default Franchise Web Location from dropdown
        Then Verify user can not access Web Location Info page element present under Website Business Info Page
        # And Verify user can not access Service Offererd page elements
        # And Verify user can not access Hours of Operation page elements
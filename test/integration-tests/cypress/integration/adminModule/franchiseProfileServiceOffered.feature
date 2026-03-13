@CES_Integration
Feature: Service Offered tab in Web Location Franchise Profile Page

    Scenario: Verify for all the Service Titan brands, there is a new dropdown Service Titan Mapping column will display in Service Offered tab of WLFP page
        Given User can see Service Offered tab on Web Location Franchise Profile page 
        When User clicks on Service Offered tab
        Then Verify user can see Service Titan Mapping column

    Scenario: Verify user can see all the services in alphabetical order
        Given User can see Service Offered tab on Web Location Franchise Profile page 
        When User clicks on Service Offered tab
        And Verify user can see list of services should disaplying in alphabetical order

    Scenario: Verify If MDG location is Auto we should make all Residential / Commercial Services hidden in the UI
        Given User select MDG Auto location
        When User clicks on Service Offered tab
        Then Verify user can see Auto in franchise-web-location-services-offered-tabs
        And Verify user can not see Residential and commercial in franchise-web-location-services-offered-tabs

    Scenario: Verify If MDG location is Home and Business we should make all of the Auto Services hidden in the UI
        Given User select MDG Home & Business location
        When User clicks on Service Offered tab
        Then Verify user can not see Auto in franchise-web-location-services-offered-tabs
        And Verify user can see Residential and commercial in franchise-web-location-services-offered-tabs
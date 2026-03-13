@CES_Smoke
Feature: Service offered

    Scenario: Verify user can see Service Offered tab along with available options inside the page
        Given User can see Service Offered tab on Web Location Franchise Profile page and clicks on Service Offered tab
        And User can see Service, Residential, Commercial and Auto tab present

    Scenario: Verify user can change a service type to High Priority for both Residential and Commercial
        And Verify user can change service type to High Priority for Residential
        And Verify user can change service type to High Priority for Commercial

    Scenario: Verify user can change a service type to Normal Service for both Residential and Commercial
        And Verify user can change service type to Normal Service for Residential
        And Verify user can change service type to Normal Service for Commercial

    Scenario: Verify user can change a service type to Unavilable for both Residential and Commercial
        And Verify user can change service type to Unavilable for Residential
        And Verify user can change service type to Unavilable for Commercial
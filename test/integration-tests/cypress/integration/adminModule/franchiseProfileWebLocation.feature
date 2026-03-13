@CES_Integration
Feature: Franchise Profiles Web Location

    Scenario: Check whether the Fransconnect data website URL has shown in the top of the screen
        Given Visible Menu Items
        When I click on Franchise Profiles Option
        And I select a Franchise
        Then Verify Web Location Franchise Profile should display
        And Verify i can see Fransconnect data website URL

    Scenario: Validate the Franchise Web Locations list in the CES after selecting the Franchise Web Location Profile from the Dropdown
        Given Visible Menu Items
        When I click on Franchise Profiles Option
        And I select a Franchise
        Then Verify I can see list of available franchise web locations under the dropdown options

    Scenario: Verify user will using DigitalReadOnly Role will have read only access in Weblocationinfo tab
        Given I login with DigitalReadOnly access
        Given Visible Menu Items
        When I click on Franchise Profiles Option
        And I select a Franchise
        Then Verify i can not access Web Location Info tab

    Scenario: Verify user will using DigitalReadOnly Role will have read only access in Weblocationinfo tab
        Given I login with DigitalReadOnly access
        Given Visible Menu Items
        When I click on Franchise Profiles Option
        And I select a Franchise
        And I navigate to License tab
        Then Verify i can not access License tab

    Scenario: Verify user will using DigitalReadOnly Role will have read only access in Weblocationinfo tab
        Given I login with DigitalReadOnly access
        Given Visible Menu Items
        When I click on Franchise Profiles Option
        And I select a Franchise
        And I navigate to Custom Properties tab
        Then Verify i can not access Custom Properties tab

    Scenario: Verify user will using DigitalReadOnly Role will have read only access in Social media tab. 
        Given I login with DigitalReadOnly access
        Given Visible Menu Items
        When I click on Franchise Profiles Option
        And I select a Franchise
        And I navigate to Call Tracking tab
        Then Verify i can not access Call Tracking tab

    Scenario: Verify user will using DigitalReadOnly Role will have read only access in Social media tab. 
        Given I login with DigitalReadOnly access
        Given Visible Menu Items
        When I click on Franchise Profiles Option
        And I select a Franchise
        And I navigate to Social Media tab
        Then Verify i can not access Social Media tab

    Scenario: Verify user will using DigitalReadOnly Role will have read only access in Regions tab
        Given I login with DigitalReadOnly access
        Given Visible Menu Items
        When I click on Franchise Profiles Option
        And I select a Franchise
        And I navigate to Regions tab
        Then Verify i can not access Regions tab
        

@CES_Integration
Feature: Admin Rules of CES

    Scenario: Verify user can able to see Admin Section with all tabs
        Given User can see Adminstration tab in left menu bar
        When User selects Admin Rules tab present under Adminstration
        Then Verify user can see Admin Section Page on the screen with default tabs

    Scenario: Verify user can see Admin Controls is the default tab
        Given User is present by default in Admin Controls tab
        Then User clicks on Broadly Config tab
        And User can see all tabs present under Broadly Config tab match to our data list
    
    Scenario: Verify user can see a Create New Button on the Broadly Config screen
        And User can see a Create New button on the Broadly Config screen
        When User Clicks on the Create New button present on Braodly Config screen
        Then Verify Create New Broadly Rules Popup will display
    
    # Scenario: Verify user can edit any concept from Broadly Config table and update 
    #     Given User choose a random concepts from the table and clicks on Edit button
    #     When User update some details and clicks on Update Button
    #     Then Verify a successful toaster message should display in Broadly Config screen
    #     And User reset back all those changes did for Broadly Config updation
    
    Scenario: Verify user can see Vendor Config tab along with all tabs present under Vendor Config tab
        When User clicks on Vendor Config Tab
        Then User can see all tabs present under Vendor Config tab

    Scenario: Verify user can see a Create New Button on the Vendor Config screen
        And User can see a Create New button on the Vendor Config screen
        When User Clicks on the Create New button present on Vendor Config screen
        Then Verify Create new Vendor Rules Popup will display

    # Scenario: Verify user can edit any vendor from Vendor Config table and update
    #     Given User choose a random Vendor from the table and clicks on Edit button
    #     When User update Description, Display Name, Tag Name and clicks on Update button
    #     Then Verify a successful toaster message should display in Vendor Config Page
    #     And User reset back all those changes did for Vendor Rule updation
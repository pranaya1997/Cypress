@CES_Integration
Feature: CES Services

    Scenario: Verify user can navigate to CES Services screen
        Given User can see Services tab in left menu bar under Administration menu
        When User clicks on Services tab
        Then User can see CES Services screen along with available tabs

    Scenario: Verify user can update Protypes
        Given User select a ProtypeName and update with some name
        When User clicks on Protype Save button
        Then Verify a successful toaster message should display
        And User can see the last Updated time and the User who updated Protypes
        Then User reset the selected Protype Name to its default name

    Scenario: Verify user can update Services
        Given User navigates to Services tab
        When User select a service and clicks on Edit button
        Then User can see a popup window will display to edit selected service
        When User update Service Name, Service Types, Protype and Country
        And User clicks on apply button
        Then Verify a successful toaster message should display
        And User can see the last Updated time and the User who updated Services
        Then User reset the selected Service name to its default name

    Scenario: Verify user can update Catagories
        Given User navigates to Catagories tab
        Then User select a Catagory Name and update with some name
        When User clicks on Catagory Save button
        Then Verify a successful toaster message should display
        And User can see the last Updated time and the User who updated Catagories
        Then User reset the selected Catagory Name to its default name

     Scenario: Verify user can update Brand Assignments
        Given User navigates to Brand Assignments tab
        Then User select a concept from dropdown
        When User clicks on edit button to update a service
        Then User can see a popup window will display with Assignments and Search terms tab
        Then User select Web Catagory Name and update
        And User clicks on Update Brand Assignment button
        Then Verify a successful toaster message should display
        Then User reset the Web Catagory Name to its default name
        Then User navigates to Search Term tab
        When User select a Search Term Name and update with some name
        And User clicks on Search Term Name Save button
        Then Verify a successful toaster message should display
        And User can see the last Updated time and the User who updated Search Term Name
        Then User reset the selected Search Term Name to its default name
        And User close the popup window
        And User can see the last Updated time and the User who updated Service Name in Brand Assignment page
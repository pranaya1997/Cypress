@CES_Integration
Feature: User can access POS Dest CompId tab present under Web Location Franchise Profile Page

    Scenario: Verify Admin user can create/update POS Dest CompId
        Given User login to CES with Admin role access
        When User clicks on Franchsie Profile menu present under Administartion
        Then User select a Franchsie for concept either MDG or PLG in CES Franchise Profile page
        When User select a Franchise Web location from dropdown in Web Location Franchise Profile page
        Then Verify User can see POS Dest CompId tab exist on Web Location Franchise Profile page
        When User clicks on POS Dest CompId tab
        Then Verify DeskCompId textbox should display
        When User add some random value in DeskCompId textbox
        And User clicks on Update button
        Then Verify a successful toaster message should display
        When User add updated DeskCompId in DeskCompId textbox
        And User clicks on Update button
        Then Verify a successful toaster message should display

    Scenario: Verify ConceptManager user can create/update POS Dest CompId
        Given User login to CES with ConceptManager role access
        When User clicks on Franchsie Profile menu present under Administartion
        Then User select a Franchsie for concept either MDG or PLG in CES Franchise Profile page
        When User select a Franchise Web location from dropdown in Web Location Franchise Profile page
        Then Verify User can see POS Dest CompId tab exist on Web Location Franchise Profile page
        When User clicks on POS Dest CompId tab
        Then Verify DeskCompId textbox should display
        When User add some random value in DeskCompId textbox
        And User clicks on Update button
        Then Verify a successful toaster message should display
        When User add updated DeskCompId in DeskCompId textbox
        And User clicks on Update button
        Then Verify a successful toaster message should display

    Scenario: Verify FranchiseConsultant user can create/update POS Dest CompId
        Given User login to CES with FranchiseConsultant role access
        When User clicks on Franchsie Profile menu present under Administartion
        Then User select a Franchsie for concept either MDG or PLG in CES Franchise Profile page
        When User select a Franchise Web location from dropdown in Web Location Franchise Profile page
        Then Verify User can see POS Dest CompId tab exist on Web Location Franchise Profile page
        When User clicks on POS Dest CompId tab
        Then Verify DeskCompId textbox should display
        When User add some random value in DeskCompId textbox
        And User clicks on Update button
        Then Verify a successful toaster message should display
        When User add updated DeskCompId in DeskCompId textbox
        And User clicks on Update button
        Then Verify a successful toaster message should display

    Scenario: Verify Admin/ConceptManager/FranchiseConsultant user can not see POS Dest CompId for non MDG/PLG location
        Given User login to CES with either Admin or ConceptManager or FranchiseConsultant role access
        When User clicks on Franchsie Profile menu present under Administartion
        Then User select a Franchsie for concept other than MDG or PLG in CES Franchise Profile page
        When User select a Franchise Web location from dropdown in Web Location Franchise Profile page
        Then Verify User can not see POS Dest CompId tab exist on Web Location Franchise Profile page
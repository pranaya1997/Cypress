@CES_Integration
Feature: User can access POS Auth tab present under Web Location Franchise Profile Page

    Scenario: Verify a new tab "POS Auth" should display only for WDG Corp People in Web Location Franchise Profile
        Given User login to CES with either Admin or ConceptManager or FranchiseConsultant role access
        When User clicks on Franchise Profile menu present under Administration
        And User select a Franchise for concept WDG in CES Franchise Profile page
        Then Verify User can see POS Auth tab should exist on Web Location Franchise Profile page

    Scenario: Verify POS Auth tab should not display for other concepts apart from WDG
        Given User login to CES with either Admin or ConceptManager or FranchiseConsultant role access
        When User clicks on Franchise Profile menu present under Administration
        And User select a Franchise for concept other than WDG in CES Franchise Profile page
        Then Verify User can not see POS Auth tab should exist on Web Location Franchise Profile page

    Scenario: Verify only Admin, ConceptManager and FranchsieConsultant role users can see POS Auth tab and update ClientId and ClientSecret for WDG in WLFP Page
        Given User login to CES with either Admin or ConceptManager or FranchiseConsultant role access
        When User clicks on Franchise Profile menu present under Administration
        And User select a Franchise for concept WDG in CES Franchise Profile page
        Then Verify User can see POS Auth tab should exist on Web Location Franchise Profile page
        And User clicks on POS Auth tab
        When User enters ClientId and ClientSecret
        And User clicks on update button
        Then Verify a successful toaster message should display
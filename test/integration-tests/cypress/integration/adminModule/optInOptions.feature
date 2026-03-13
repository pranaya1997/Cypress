@CES_Integration
Feature: Opt in Options

    Scenario: Verify the user able to navigate to Opt in Options and see the Opt In For POS Scheduling toggle
        Given User login to CES as Admin user
        And User navigates to Opt in Options tab present in Web Location Franchise Profile page
        Then Verify user can see Opt In For POS Scheduling toggle
        And User can be able to enable and disable the options

    Scenario: Verify a new toggle "Offers Closet Appointments" is displaying in Opt in Options tab for SHG locations only
        Given User login to CES with Admin or CallCenterAdmin or FranchiseConsultant role access
        And User navigates to Opt in Options tab present in Web Location Franchise Profile page
        Then Verify a new toggle Offers Closet Appointments is displaying

    Scenario: Verify "Offers Closet Appointments" toggle should only be editable by Admins, Concept Mangers, and Franchise Consultants
        Given User login to CES with Admin or CallCenterAdmin or FranchiseConsultant role access
        And User navigates to Opt in Options tab present in Web Location Franchise Profile page
        When User enable or disable Offers Closet Appointments toggle button
        Then Verify a successful toaster message should display

    Scenario: Verify a new toggle "IncludeInETL" is displaying in Opt in Options tab
        Given User login to CES as Admin user
        And User navigates to Opt in Options tab present in Web Location Franchise Profile page
        Then Verify a new toggle Include in ETL is displaying

    Scenario: Verify only users with Admin & DigitalAdmin role are able to Edit the 'IncludeInETL' toggle in CES
        Given User login to CES with Admin or DigitalAdmin user role access
        And User navigates to Opt in Options tab present in Web Location Franchise Profile page
        Then Verify a new toggle Include in ETL is displaying
        And Verify user have access to enable or disable it

    Scenario: Verfiy for CES - Opt in Options - MLY Specific Options are visible for MLY FranchiseWebLocation
        Given User login to CES as Admin user
        And User navigates to Opt in Options tab for MLY locations
        Then Verify user can see only MLY specific options

    Scenario: Verfiy for CES - Opt in Options - MLY Specific Options are editable (Toggle On/Off) for MLY FranchiseWebLocation
        Given User login to CES as Admin user
        And User navigates to Opt in Options tab for MLY locations
        Then Verify user can edit MLY specific options

    Scenario: Verify Google Reserve Integration toggle access is enabled in Opt in Options tab for MOJ and GUY franchise Locations
        Given User login to CES as Admin user
        And User navigates to Opt in Options tab for MOJ or GUY locations
        Then Verify Google Reserve Integration toggle should display

    Scenario: Verify Opt In For Out Of Area Notification toggle should visible to ConceptLeader, FranchiseConsultant and Franchisee role users in disable state
        Given User login to CES with ConceptLeader or FranchiseConsultant or Franchisee role access
        And User navigates to Opt in Options tab present in Web Location Franchise Profile page
        Then Verify Opt In For Out Of Area Notification toggle should display in disable state

    Scenario: Verfiy for CES - Opt in Options - OptInForPriceQuoteEstimate should only be shown for WDG
        Given User login to CES as Admin user
        And User navigates to Opt in Options tab for WDG locations
        Then Verify OptInForPriceQuoteEstimate toggle should display

    Scenario: Verfiy for CES - Opt in Options - OptInForLeadFlowAutomation should display for all concepts
        Given User login to CES as Admin user
        And User navigates to Opt in Options tab for any random location
        Then Verify OptInForLeadFlowAutomation toggle should display
@CES_Integration
Feature: Web Location Franchise Profile - Lead State

    Scenario: Verify both "Select Calendar Type" with "Select Campaign Type" drop down will display in Lead State tab
        Given User login to CES as any random user role
        And User navigates to Lead State tab of Web Location Franchise Profile page
        Then Verify user can see Select Calendar Type with Select Campaign Type dropdown exist

    Scenario: Verify Admin user can edit "Select Campaign Type" and "Select Calendar Type" drop down present in Lead State tab
        Given User login to CES as Admin user
        And User navigates to Lead State tab of Web Location Franchise Profile page
        When User edit Select Campaign Type dropdown options
        Then Verify a successful toaster message should display
        When User edit Select Calendar Type dropdown options
        Then Verify a successful toaster message should display

    Scenario: Verify CallCenterAdmin with ConceptManage role user can edit "Select Campaign Type" and "Select Calendar Type" drop down present in Lead State tab
        Given User login to CES as CallCenterAdmin user
        And User navigates to Lead State tab of Web Location Franchise Profile page
        When User edit Select Campaign Type dropdown options
        Then Verify a successful toaster message should display
        When User edit Select Calendar Type dropdown options
        Then Verify a successful toaster message should display

    Scenario: Verify other than Admin or CallCenterAdmin with ConceptManager role user no other user can edit "Select Campaign Type" and "Select Calendar Type" drop down present in Lead State tab
        Given User login to CES other than Admin or CallCenterAdmin user
        And User navigates to Web Location Franchise Profile page
        Then Verify LeadState tab is not exist for the selected user

    Scenario: Verify Marketing Start Date should display in Lead State tab for MOJ,GUY and LAP
        Given User login to CES as Admin user
        And User navigates to Lead State tab having franchise Location either MOJ or GUY or LAP
        Then Verify user can see Marketing Start Date section on the page


@CES_Integration
Feature: Managed Users

    Scenario: Verify if the user can navigate to the Managed Users Page
        Given Visible Menu Items
        When I click on Managed Users Option
        Then Header of the Page should be Valid

    Scenario: Verify if the Title of the Page is Valid
        Given Visible Menu Items
        When I click on Managed Users Option
        Then I should see the Title of the Page

    Scenario: Verify if all the Fields are visible on the Page
        Given Visible Menu Items
        When I click on Managed Users Option
        Then All the elements of the page should be visible

    Scenario: Verify a new role "BroadlyAdmin" should display under select user roles dropdown
        Given Visible Menu Items
        When I click on Managed Users Option
        And I clicked on Select users by role button
        Then I can see Expire User passwords by Role popup window will display
        When I click on Select user role list box
        Then I can see under dropdown list BroadlyAdmin role exist

    Scenario: Verify a new role "AutomationTester" should display under select user roles dropdown
        Given Visible Menu Items
        When I click on Managed Users Option
        And I clicked on Select users by role button
        Then I can see Expire User passwords by Role popup window will display
        When I click on Select user role list box
        Then I can see under dropdown list AutomationTester role exist

    Scenario: Verify user having BroadlyAdmin role access can see only Broadly Config tab present inside Admin Rules Page
        Given User login with BroadlyAdmin role access
        And User can see Adminstration tab in left menu bar and clicks on it
        Then User can see only Admin Rules tab
        When User clicked on Admin Rules tab
        Then Verify Admin Section Page will display
        And Verify user can see Broadly Config tab in Admin Section Page
        
    Scenario: Verify user having admin access but not having broadlyAdmin role access should not have access to Broadly Config tab present inside Admin Rules tab
        Given User login with AdminButNoBroadlyAdminUserAccess role
        And User can see Adminstration tab in left menu bar and clicks on it
        Then User can see only Admin Rules tab
        When User clicked on Admin Rules tab
        Then Verify Admin Section Page will display
        And Verify user can not see Broadly Config tab in Admin Section Page
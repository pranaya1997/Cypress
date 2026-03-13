@CES_Smoke
Feature: Website Business Info

    Scenario: Verify user will be able to update Owner's First Name, Last Name, Main Email, Website URL in Web Location Info tab
        Given User can see Web Location Info tab under Website Business Info tab
        When User update owners First name, Mail Email, and Website URL and clicks on Save button
        Then Verify a successful toaster message should display

    Scenario: Verify user will be able to add and remove License in Licenses tab
        Given User can see Licenses tab under Website Business Info tab
        When User add a new License Number
        Then Verify a successful toaster message should display
        When User removes the License Number
        Then Verify a successful toaster message should display

    Scenario: Verify user will be able to add and remove Custom Properties in Custom Properties tab
        Given User can see Custom Properties tab under Website Business Info tab
        When User add custom properties
        Then Verify a successful toaster message should display
        When User delete custom properties
        Then Verify a successful toaster message should display

    Scenario: Verify user will be able to add and remove GBM URL, Social Media, Postal Code in Social Media tab
        Given User can see Social Media tab under Website Business Info tab
        Then User add GBM URL and hit update button
        And User removes GBM URL
        Then User select Social Media type and clicks on add button without any URL
        And Verify user will see a warning message
        Then User select Social Media type, add Social Media URL and clicks on add button
        And User removes Social Media type with URL
        Then User add Postal Code
        And User removes Postal Code

    Scenario: Verify user will be able to add and remove Region
        Given User can see Regions tab under Website Business Info tab
        Then User select a Region and clicks on Add button
        And User removes the Region
@CES_Integration
Feature: Concept List Validation

    Scenario: Verify if the Title of the Page is Valid
        Given Visible Menu Items
        When I click on Concept Defaults Option
        Then I should see the Title of the Page

    Scenario: Verify if the Concept list displayed is Valid
        Given Visible Menu Items
        When I click on Concept Defaults Option
        Then The List of displayed concepts should match data list

    Scenario: Verify if the Concept can be selected and enter an email to get Contact Us Email communications
        Given Visible Menu Items
        When I click on Concept Defaults Option
        Then I should be able to Select Concept
        And Click on Arrow mark
        And Click on Corporate Email
        And Click on Contact Us EmailTextBox and clear the text and enter the valid email address
        Then Click on Save Button

    Scenario: Verify if the Concept can be selected and enter an email to get Commercial Email Lead notification
        Given Visible Menu Items
        When I click on Concept Defaults Option
        Then I should be able to Select Concept
        And Click on Arrow mark
        And Click on Corporate Email
        And Click on Commercial EmailTextBox and clear the text and enter the valid email address
        Then Click on Save Button

    Scenario: Verify if the Concept can be selected and enter an email to get email for Owner Account Creation Notifications
        Given Visible Menu Items
        When I click on Concept Defaults Option
        Then I should be able to Select Concept
        And Click on Arrow mark
        And Click on Corporate Email
        And Click on Brand owner Account Creation Notification EmailTextBox and clear the text and enter the valid email address
        Then Click on Save Button

    Scenario: Verify if the Concept can be selected and enter an email to have Call Center Emails to be sent to
        Given Visible Menu Items
        When I click on Concept Defaults Option
        Then I should be able to Select Concept
        And Click on Arrow mark
        And Click on Corporate Email
        And Click on Brand Call Center EmailTextBox and clear the text and enter the valid email address
        Then Click on Save Button

    Scenario: Verify owner account create notification email textbox should support comma separated mails
        Given Visible Menu Items
        When I click on Concept Defaults Option
        Then I should be able to Select Concept
        And Click on Arrow mark
        And Click on Corporate Email
        And I select Please enter an email for Owner Account Creation Notifications textbox
        Then I entered two comma separted mails
        Then Click on Save Button

    Scenario: Verify whether the user able to access Photo Gallery Categories
        Given Visible Menu Items
        When I click on Concept Defaults Option
        Then I should be able to Select Concept
        And Click on Arrow mark
        Then Click on Photo Gallery Categories
        And I should be able to see the title of the page

    Scenario: Verify Lead Pause Time exist under Lead State tab
        Given Visible Menu Items
        When I click on Concept Defaults Option
        Then I should be able to Select Concept
        And  Click on Lead State
        Then Verify Lead Pause time should be present
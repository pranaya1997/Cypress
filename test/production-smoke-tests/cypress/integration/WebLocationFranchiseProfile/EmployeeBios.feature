@CES_Smoke
Feature: Web Location Franchise Profile - Employee Bios

    Scenario: Verify user can see Employee Bios tab along with Create New Bio button inside the page
        Given User can see Employee Bios tab on Web Location Franchise Profile page
        And User clicks on Employee Bios tab
        Then Verify user can see Create New Bio button

    Scenario: Verify user can not create a bio without filling mandatory field
        When User fills all the fields except City
        Then Verify Save Details Bio button should be in disable state

    Scenario: Verify user can create a New Bio where all required fields should be entered
        When User fills all the fields 
        And User clicks on Save Details Bio button
        Then Verify details should be saved without any error

    Scenario: Verify user can save Certificate details
        Given User clicks on Select Certificates input box
        And User select a certificate from dropdown
        Then Verify user can successfully Save the certificate

    Scenario: Verify user can save Language details
        Given User check English as Language known
        Then User clicks on Save Language Details button

    Scenario: Verify user can save Education details
        Given User add High School details
        And User add Associate Degree details
        And User add College Degree details
        Then User clicks on Save Education Details button

    Scenario: Verify user can add POS Employee
        Given User clicks on Select Employee inputbox
        When User select a employee from dropdown options
        And User clicks on Add Employee button
        Then Verify employee is added successfully

    Scenario: Verify user can upload a new image
        Given User clicks on select photo button and attach an image
        And User save Cirular & Square image 
        And User clicks final Save button

    Scenario: Verify user can delete Employee Bio record
        When User close Employee Bio form
        Then Verify user can see a Employee Bio record is created
        And Verify user can delete the Employee Bio record

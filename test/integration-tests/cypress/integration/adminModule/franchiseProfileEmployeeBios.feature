@CES_Integration

Feature: Web Location Franchise Profile - Employee Bios

    Scenario: Verify in Employee Bios screen - Service Professional title options should display for both MDG and PDS
        Given User can see Employee Bios tab on Web Location Franchise Profile page
        And User clicks on Employee Bios tab
        When Verify user can see Create New Bio button and clicked on it
        Then Verify user can see Service Professional Title dropdown exist
        And Verify user can delete the Employee Bio record

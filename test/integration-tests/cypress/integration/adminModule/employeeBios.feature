@CES_Integration
Feature: Employee Bios feature.

    Scenario: Verify the filling and Editing the same Employee Bio Form
        Given Visible Menu Items
        And Select Employee Bios Tab from Admin Menu
        And Find the Employee Bio Record to Edit Where DisplayName is Empty and Bio Complete is False
        And Fill Employee Bio Details and Save
        And Fill Language Details and Save
        And Fill Education Details and Save
        And Select Image and Save 
        And Close Employee Bio form and reload the page
        And Try Deleting the Edited Employee Bio Record
        
        

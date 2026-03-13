@CES_Smoke
Feature: Web Location Franchise Profile - Photo Gallery

    Scenario: Verify user can see Photo Gallery tab along with Select Photo button inside the page
        Given User can see Photo Gallery tab on Web Location Franchise Profile page
        And User clicks on Photo Gallery tab
        Then Verify user can see Select Photo button
        And Verify user can delete if any photo already exist

    Scenario: Verify user can upload an image and fills the meta info
        Given User upload an image
        When User save Thumbnail and Main image
        And User fills the meta info
        And User clicks on Save button
        Then Verify image is saved in Photo Gallery page

    Scenario: Verify user can edit the meta info for uploaded image
        Given User clicks on edit button for an uploaded image
        When User edits Main and Thumbnail image
        And User edits the meta info
        And User clicks on update button
        Then Verify image is saved in Photo Gallery page
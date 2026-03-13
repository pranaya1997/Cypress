@CES_Smoke
Feature: Web Location Franchise Profile - Meet the Team

    Scenario: Verify user can see Meet the Team tab along with Create New Record button inside the page
        Given User can see Meet the Team tab on Web Location Franchise Profile page
        And User clicks on Meet the Team tab
        Then Verify user can see Create New Record button
        And Verify user can delete if any record already exist

    Scenario: Verify user can upload an image and create Team Record
        When User clicks on Create New Record button
        Then Verify a popup window will display
        Then User upload an image
        And User save both circular and square image
        And User enters meta info for team record
        Then User should be able to verify save or update image is enabled and the image is saved
        And User should be able to see the saved Team image on meet the team page

    Scenario: Verify user can edit created Team Record
        When User clicks on edit button for created team record
        And Verify user can edit meta info for Team record
        Then User should be able to verify save or update image is enabled and the image is saved
        And Verify Team record is successfully edited

    Scenario: Verify user can upload an image and create Staff Record
        When User clicks on Create New Record button
        Then Verify a popup window will display
        Then User upload an image
        And User save both circular and square image
        And User enters meta info for staff record
        Then User should be able to verify save or update image is enabled and the image is saved
        And User should be able to see the saved Staff image on meet the team page

    Scenario: Verify user can edit created Staff Record
        When User clicks on edit button for created Staff record
        And Verify user can edit meta info for Staff record
        Then User should be able to verify save or update image is enabled and the image is saved
        And Verify Staff record is successfully edited
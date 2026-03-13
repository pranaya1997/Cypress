@CES_Integration
Feature: CES Password Update Screen

    Scenario:Check whether the  "Update Password Screen" is visible or not

        Given Click user profile at the top right
        When Click on "update password" option
        And I should be able to see the Update Password Screen

    Scenario:Check whether the  "Update Password Screen" Headers is visible or not

        Given Click user profile at the top right
        When Click on "update password" option
        And I should be able to see the Old Password Header
        And I should be able to see the New Password Header
        And I should be able to see the Conform Password Header

    Scenario:Check whether the  "Update Password Screen" buttons is visible or not

        Given Click user profile at the top right
        When Click on "update password" option
        And I should be able to see the Update Password button
        And I should be able to see the Skip for now button

    Scenario: Verify that the system allows you to update the correct password
        Given Click user profile at the top right
        When Click on "update password" option
        And Update 12 characterstic in password fields
        And  Click on update password option

    Scenario: Verfiy that the system did't allows you to update the Rough password
        Given Click user profile at the top right
        When Click on "update password" option
        And Update 11 characterstic in password fields
        And  Click on update password option
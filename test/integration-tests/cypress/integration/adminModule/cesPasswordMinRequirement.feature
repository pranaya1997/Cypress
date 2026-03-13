@CES_Integration
Feature: CES Min Password Requirement

    Scenario: Verify that the system allows you to update the password with 12 characterstic include upper cases,lower cases,numberic,special character
        Given Click user profile at the top right
        When Select Account tab
        Then Click Change Password menu
        And Update 12 characterstic in new password field

    Scenario: Verfiy that the system allows you to update the password more than 12 characterstic include upper cases,lower cases,numberic,special character
        Given Click user profile at the top right
        When Select Account tab
        Then Click Change Password menu
        And Update more than 12 characterstic in new password field

    Scenario: Validate that when the user enters less than 12 characters in password in his/her password, the system should not allow to save the password.
        Given Click user profile at the top right
        When Select Account tab
        Then Click Change Password menu
        And Update 11 characterstic in new password field

    Scenario: Confirm that the system should not allow to save the password, when there is no special case on it.
        Given Click user profile at the top right
        When Select Account tab
        Then Click Change Password menu
        And Update the password without special case

    Scenario: Confirm that the system should not allow to save the password, when there is no upper case on it.
        Given Click user profile at the top right
        When Select Account tab
        Then Click Change Password menu
        And Update the password without upper case


    Scenario: Confirm that the system should not allow to save the password, when there is no lower case on it.
        Given Click user profile at the top right
        When Select Account tab
        Then Click Change Password menu
        And Update the password without lower case

    Scenario: The system should not allow to save the password, when there is no numeric.
        Given Click user profile at the top right
        When Select Account tab
        Then Click Change Password menu
        And Update the password without Numberic

    Scenario: The system should not allow to change the password, when the new & confirm password are not same.

        Given Click user profile at the top right
        When Select Account tab
        Then Click Change Password menu
        And Update the password new & confirm password are not same
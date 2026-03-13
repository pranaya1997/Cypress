@CES_Integration
Feature: CES Reset Password

    Scenario: Verify user is able to see Forget/Reset password
        Given User is Login to CES Page
        And User able to see the Forget-Reset password option

    Scenario: Verify if the user is able to Reset the password by going through the Forgot Password flow in CES
        Given User clicks on Forget-Reset password button
        Then User Redirect to Neighborly password reset page
        When User enter EmailId
        And User click on Reset Password
        Then user should able to see the message like An email has been sent to this account
@falcon @CES_Integration
Feature: Login with InValid Credentials

  @regression 
  Scenario: Verify that the user will see an error message when the Invalid Username is entered in the login page
    When I Enter Invalid Username
    Then I should see the Error Message

  @regression
  Scenario: Verify that the user will see an error message when the Invalid Password is entered in the login page
    When I Enter Invalid Password
    Then I should see the Error Message

  @regression
  Scenario: Verify that the user will see an error message when the Invalid Username and Password is entered in the login page
    When I Enter Invalid Username and Password
    Then I should see the Error Message

@falcon @CES_Integration
Feature: Forgot Password

  @regression @smoke
  Scenario: Verify if the Title of the Page is Valid
    When I click on Forgot Password Link
    Then I should see the Title of the Page

  @regression @smoke
  Scenario: Verify if All the Forgot Password Page Elements are Visible
    Then All fields should be visible 
    
  @regression @smoke
  Scenario: Verify if the user is able to Enter Email ID and click Reset Button
    Then I should be able to reset password

  Scenario: Verify if Confirmation Message is displayed
    Then I should be able to see confirmation message
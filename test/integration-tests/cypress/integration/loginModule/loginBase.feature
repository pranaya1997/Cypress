@falcon @CES_Integration
Feature: Login Page Base Test

  @regression @smoke
  Scenario: Verify if the Title of the Page is Valid
    Then I should see the Title of the Page

  @regression @smoke
  Scenario: Verify if All the Login Page Fields are Visible
    Then All fields should be visible 
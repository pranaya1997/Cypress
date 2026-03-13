@falcon @CES_Integration
Feature: Successful Logout

  @regression @smoke
  Scenario: Verify if the User is able to successfully Logout and Land on the Login Page
    When I click on Logout
    Then I should land on Login Page
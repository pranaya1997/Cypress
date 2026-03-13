@falcon @CES_Integration
Feature: Login with Valid Credentials

  @regression @smoke
  Scenario: Logging in with Valid Credentials, should land on home page
    When I Enter Credentials
    Then I should see the UserID on home page

  Scenario: Verify user can see last deployed time once login to CES portal
    When I Enter Credentials
    Then Verify I can see last deployed time
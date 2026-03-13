Feature: Manual Sales Entry Base Test

  @regression @smoke
  Scenario: Clicking on Manual Sales Entry in the Menu, should land Manual Sales Entry Page
    Given Visible Menu Items
    When I click on Manual Sales Entry Option
    Then I should see the Manual Sales Entry Selected Tab

  @regression @smoke
  Scenario: After Landing on Manual Sales Entry Page, All the fields on the Page should be visible
    Then All fields should be visible
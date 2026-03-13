Feature: Period Report Management Base Test

  @regression @smoke
  Scenario: Clicking on Period Report Management in the Menu, should land Period Report Management Page
    Given Visible Menu Items
    When I click on Period Report Management Option
    Then I should see the Period Report Management Page Header

  @regression @smoke
  Scenario: After Landing on Period Report Management Page, All the fields on the Page should be visible
    Then All fields should be visible
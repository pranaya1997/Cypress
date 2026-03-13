Feature: FDD Management Base Test

  @regression @smoke
  Scenario: Clicking on FDD Management in the Menu, should land FDD Management Page
    Given Visible Menu Items
    When I click on FDD Management Option
    Then I should see the FDD Management Page Header

  @regression @smoke
  Scenario: After Landing on FDD Management Page, All the fields on the Page should be visible
    Then All fields should be visible
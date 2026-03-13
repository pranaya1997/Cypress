Feature: Batch Management Base Test

  @regression @smoke
  Scenario: Clicking on Batch Management in the Menu, should land Batch Management Page
    Given Visible Menu Items
    When I click on Batch Management Option
    Then I should see the Batch Management Page Header

  @regression @smoke
  Scenario: After Landing on Batch Management Page, All the fields on the Page should be visible
    Then All fields should be visible
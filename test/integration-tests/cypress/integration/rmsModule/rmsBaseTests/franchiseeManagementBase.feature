Feature: Franchisee Management Base Test

  @regression @smoke
  Scenario: Clicking on Franchisee Management in the Menu, should land Franchisee Management Page
    Given Visible Menu Items
    When I click on Franchisee Management Option
    Then I should see the Franchisee Management Page Header

  @regression @smoke
  Scenario: After Landing on Franchisee Management Page, All the fields on the Page should be visible
    Then All fields should be visible
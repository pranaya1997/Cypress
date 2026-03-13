Feature: Franchise Entities Base Test

  @regression @smoke
  Scenario: Clicking on Franchise Entities in the Menu, should land Franchise Entities Page
    Given Visible Menu Items
    When I click on Franchise Entities Option

  @regression @smoke
  Scenario: After Landing on Franchise Entities Page, All the fields on the Page should be visible
    Then All fields should be visible
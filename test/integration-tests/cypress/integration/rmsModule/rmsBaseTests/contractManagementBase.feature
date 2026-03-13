Feature: Contract Management Base Test

  @regression @smoke
  Scenario: Clicking on Contract Management in the Menu, should land Contract Management Page
    Given Visible Menu Items
    When I click on Contract Management Option
    Then I should see the Contract Management Page Header
  
  @regression @smoke
  Scenario: After Landing on Contract Management Page, All the fields on the Page should be visible
    Then All fields should be visible
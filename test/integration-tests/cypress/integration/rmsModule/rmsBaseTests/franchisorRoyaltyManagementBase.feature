Feature: Franchisor Royalty Management Base Test
  
  @regression @smoke
  Scenario: Clicking on Franchisor Royalty Management in the Menu, should land Franchisor Royalty Management Page
    Given Visible Menu Items
    When I click on Franchisor Royalty Management Option
    Then I should see the Franchisor Royalty Management Page Header

  @regression @smoke
  Scenario: After Landing on Franchisor Royalty Management Page, All the fields on the Page should be visible
    Then All fields should be visible
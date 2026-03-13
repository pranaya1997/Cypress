@CES_Integration
Feature: Manufacturer Management
  As a CES user
  I want to manage manufacturer tab present in Franchise Web Location Page
  So that I can maintain accurate manufacturer records based on my role permissions

  Scenario: ConceptManager user can access manufacturer records for Concept PDS
    Given I am logged in as a "ConceptManager"
    When I navigate to the Manufacturers Tab
    And I should see all manufacturer records for PDS

  Scenario: FranchiseConsultant user can view manufacturer records for Concept PDS
    Given I am logged in as a "FranchiseConsultant"
    When I navigate to the Manufacturers Tab
    And I should see all manufacturer records for PDS

  Scenario: Franchisee user can add manufacturer records for Concept PDS
    Given I am logged in as a "Franchisee"
    When I navigate to the Manufacturers Tab
    And I select an existing manufacturer record from dropdown
    And I click on add button
    Then the added manufacturer record should be visible
  
  Scenario: ConceptManager user can add new manufacturer entries for Concept PDS
    Given I am logged in as a "ConceptManager"
    When I navigate to the Manufacturers Tab
    And I select an existing manufacturer record from dropdown
    And I click on add button
    Then the added manufacturer record should be visible

  Scenario: FranchiseConsultant user can delete manufacturer entries for Concept PDS
    Given I am logged in as a "FranchiseConsultant"
    When I navigate to the Manufacturers Tab
    And I click the "Delete" icon for exiting manufacture record
    And I confirm the deletion
    Then the PDS manufacturer record should be removed from the list
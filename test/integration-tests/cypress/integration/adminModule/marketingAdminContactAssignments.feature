@CES_Integration
Feature: Marketing Admin contactAssignment

   Scenario: Verify whether the user able to Create new contactAssignment
      Given Visible Menu Items
      When I click on Marketing Admin Option
      Then I Click on Contact Assignment
      And I Create new Contact Assignments
      And Click to Save the contact Assignment

   Scenario: Verify whether the user able to Update the contactAssignment
      Given Visible Menu Items
      When I click on Marketing Admin Option
      Then I Click on Contact Assignment
      And Select Contact Assignment Type
      And I Update new Contact Assignments
      And Click to Update the contact Assignment
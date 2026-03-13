@CES_Integration
Feature: MeetTheTeam

  Scenario: Verify whether the user able to access Meet The Team
    Given Select Franchise web Location
    When I Click on Meet The Team
    Then I should be able to see Create New Record option

  Scenario: Verify whether the user able to delete image if it is already present and upload new Team record and Save it
    Given Select Franchise web Location
    When I Click on Meet The Team
    Then If I see image already present I should delete
    Then I should be able to click Create New Record option and upload image
    And I should be able to save both square and circle photos
    Then I should be able to select Photo type for Team
    And I should be able to enter meta data text for team
    And I should be able to verify save or update image is enabled and the image is saved
    And I should be able to see the saved image on meet the team page

  Scenario: Verify whether the user able to edit the Team Photo
    Given Select Franchise web Location
    When I Click on Meet The Team
    Then Select the Team Photo to be edited and click on edit button
    Then I should be able to upload new image
    And I should be able to save both square and circle photos
    And I should be able to edit the meta data for team
    And I should be able to verify save or update image is enabled and the image is saved
    And I should be able to see the saved image on meet the team page

  Scenario: Verify whether the user should not able to upload Team Photo when one image is already present and delete the image
    Given Select Franchise web Location
    When I Click on Meet The Team
    And I should be able to see the saved image on meet the team page
    Then I should be able to click Create New Record option and upload image
    And I should be able to save both square and circle photos
    And I should be able to verify Team option is not present
    Then I should be able to close the page
    And I should be able to delete the team record

  Scenario: Verify whether the user able to upload Staff Photo and Save it
    Given Select Franchise web Location
    When I Click on Meet The Team
    Then I should be able to click Create New Record option and upload image
    And I should be able to save both square and circle photos
    Then I should be able to select Staff Photo type
    And I should be able to enter meta data text for Staff
    And I should be able to verify save or update image is enabled and the image is saved
    And I should be able to see the saved staff image on meet the team page

  Scenario: Verify whether the user able to edit the Staff Photo and delete the image on meet the team page
    Given Select Franchise web Location
    When I Click on Meet The Team
    Then Select the Staff Photo to be edited and click on edit button
    Then I should be able to upload new image
    And I should be able to save both square and circle photos
    And I should be able to edit the meta data for Staff
    And I should be able to verify save or update image is enabled and the image is saved
    And I should be able to see the saved staff image on meet the team page
    And I should be able to delete the staff record
    Then I should verify whether staff image is deleted or not
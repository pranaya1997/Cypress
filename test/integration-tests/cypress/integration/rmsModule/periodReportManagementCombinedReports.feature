@falcon
Feature: Verify the Combined Royaly Report functionality

   @regression @smoke
Scenario: Verify Contract data is set for all the related franchise entities
    Given Contract is created for all the related franchise entities
    And Franchise Entity relationship is configured for the franchises
    And Reset the batches for the franchises
    When Manual sales entry details added for the related franchises
    Then Verify Single combined report is generated for the related franchises


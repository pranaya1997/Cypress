@falcon
Feature: Franchise Entities Error Checking

@regression @smoke
Scenario: Verify if Primary Key Error Message is Displayed
    Given Entity Details for Franchise Entities
    When Entity Relationship is created by selecting more then one Primary Key
    Then Error Message for Primary Key Should be Displayed

@regression 
Scenario: Verify if Error Message is displayed if no fields are selected on Add Entity
    Given Entity Details for Franchise Entities
    When Entity Relationship is created by not selecting any field
    Then Error Message for Application Should be Displayed

@regression
Scenario: Verify Error Message on selecting only Application Type Value
    Given Entity Details for Franchise Entities
    When Entity Relationship is created by selecting only Application Type Value
    Then Error Message for Effective Date Should be Displayed

@regression 
Scenario: Verify Error Message on selecting only Relationship Type Value
    Given Entity Details for Franchise Entities
    When Entity Relationship is created by selecting only Relationship Type Value
    Then Error Message for Application Should be Displayed

@regression
Scenario: Verify Error Message on selecting only Application Type and Relationship Type Value
    Given Entity Details for Franchise Entities
    When Entity Relationship is created by selecting only Application Type and Relationship Type Value
    Then Error Message for Effective Date Should be Displayed

@regression 
Scenario: Verify Error Message on selecting only Effective Date Value
    Given Entity Details for Franchise Entities
    When Entity Relationship is created by selecting only Effective Date Value
    Then Error Message for Application Should be Displayed

@regression
Scenario: Verify Error Message on selecting only Expiration Date Value
    Given Entity Details for Franchise Entities
    When Entity Relationship is created by selecting only Expiration Date Value
    Then Error Message for Application Should be Displayed

@regression 
Scenario: Verify Error Message on selecting equal Effective Date and Expiration Date Value
    Given Entity Details for Franchise Entities
    When Entity Relationship is created by selecting equal Effective Date and Expiration Date Value
    Then Error Message for Application Should be Displayed

@regression
Scenario: Verify Error Message on selecting a greater Effective Date then the Expiration Date Value
    Given Entity Details for Franchise Entities
    When Entity Relationship is created by selecting a greater Effective Date then the Expiration Date Value
    Then Error Message for Effective Date Should not be Greater Than Should be Displayed

@regression
Scenario: Verify Error Message on selecting a lesser Expiration Date then the Current Date
    Given Entity Details for Franchise Entities
    When Entity Relationship is created by selecting a lesser Expiration Date then the Current Date
    Then Error Message for Past Expiration Date Should be Displayed

@regression
Scenario: Verify Error Message on selecting all the fields other then the Entities
    Given Entity Details for Franchise Entities
    When Entity Relationship is created by selecting all the fields other then the Entities
    Then Error Message for Relationship Details Should be Displayed

@regression
Scenario: Verify Error Message on selecting all the fields other then the Entities and Application Type
    Given Entity Details for Franchise Entities
    When Entity Relationship is created by selecting all the fields other then the Entities and Application Type
    Then Error Message for Application Should be Displayed
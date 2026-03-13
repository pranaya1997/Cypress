@falcon
Feature: Finance Integration Import Validations

  @regression @smoke
  Scenario: Verify the validation error message for incorrect amounts
    Given User navigates to Finance Integration Import 
    When User import the file with incorrect amount for a Finance Invoice Source Type
    Then Verify error message table column names
    And Verify error message for incorrect amounts should be displayed

  @regression @smoke
  Scenario: Verify the validation error message for existing invoices
    Given User navigates to Finance Integration Import 
    When User import the file with already existing invoices
    Then Verify error message for Existing invoices should be displayed


  @regression @smoke
  Scenario: Verify the validation error message for invalid customerID
    Given User navigates to Finance Integration Import 
    When User import the file with invalid customerID
    Then Verify error message for invalid customerID should be displayed

  @regression @smoke
  Scenario: Verify the validation error message for existing invoicenumber
    Given User navigates to Finance Integration Import 
    When User import the file with existing Invoice Number
    Then Verify error message displayed for existing invoicenumber

  @regression @smoke
  Scenario: Verify the validation error message for Negative amounts
    Given User navigates to Finance Integration Import 
    When User import the file with Negative amounts
    Then Verify error message displayed for Negative amounts

  @regression @smoke
  Scenario: Verify the validation error message for Invalid data
    Given User navigates to Finance Integration Import 
    When User import the file with Invalid data
    Then Verify error message displayed for invalid data

  @regression @smoke
  Scenario: Verify the validation error message for Invalid Date
    Given User navigates to Finance Integration Import 
    When User import the file with Invalid Date
    Then Verify error message displayed for invalid Date

  @regression @smoke
  Scenario: Verify the validation error message for Invalid Column Name
    Given User navigates to Finance Integration Import 
    When User import the file with Invalid Column Name
    Then Verify error message displayed for invalid Column Name
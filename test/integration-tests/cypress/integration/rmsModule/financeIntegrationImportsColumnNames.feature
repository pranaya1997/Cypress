@falcon
Feature: Finance Integration Import Verify Column Names

  @regression @smoke
  Scenario: Verify Staging table displayed for valid data and its column names
    Given User navigates to Finance Integration Import 
    When User import the file with valid data
    Then Verify column names of staging table

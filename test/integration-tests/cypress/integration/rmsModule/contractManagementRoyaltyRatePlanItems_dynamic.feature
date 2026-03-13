#@falcon: Ignoring this until dynamic fee is enabled in Prod
@ignore
Feature: Verify Copy Contract Royalty Rate plan Items

Background: 
  Given Navigate to Royalty Rate plan Items Grid

 @regression @smoke 
  Scenario: Verify valid Royalty Rate plan Items data can be added to grid
   When Add new rate plan Item
  Then Verify Royalty Rate plan Item added successfully

   @regression @smoke 
  Scenario: Verify valid data can be added to grid to the Service Category Grid
    When New service category is added
    Then Verify Service category added successfully
 
     @regression @smoke 
    Scenario: Verify valid data can be updated to grid to the Service Category Grid
    When New service category is updated
    Then Verify Service category updated successfully

     @regression @smoke 
    Scenario: Verify error message when mandatory fields not selected and service rate entered more than 10% and verify the rate is saved
    When Service Category and Service category type is not selected
    Then verify the error message is displayed for service category mandatory fields
    When fee rate is more than 10 percent
    Then Verify warning message is displayed and the rate is saved

       @regression @smoke 
    Scenario: Verify data can be deleted from the Service Category Grid
     Then Delete and Verify Service category deleted successfully
 
##Add All Service Categories related features will be commented until the dynamic fee related changes moved to production, to avoid the script failure since default UI will be with dynamic fee disabled.
   @regression @smoke 
   Scenario: AddAllCategories Verify that all the service categories are added with the provided fee rate for new rate plan item
   When Add new rate plan Item
   And Add All Categories clicked and fee rate added
   Then Verify All the available Service category added with the fee rate provided

   @regression @smoke 
   Scenario: AddAllCategories Verify that error message is displayed when the sum of Rate Residential and Rate Commercial of tafsfee and technologyfee is greater than 1(100%)
     When Tafs and Techfee is added with more than 100 percentage
     Then Verify that the error alert message is displayed
     And Verify value entered more than 1 is defaulted to 100 percentage
     And reset the changes and verify value is reset and close the window

   @regression @smoke 
   Scenario: AddAllCategories Verify that few of the service categories are added with the provided fee rate
    When One of the Categories is deleted and readded with new rate
    Then Verify that the deleted category is readded with new rate

   @regression @smoke 
   Scenario: AddAllCategories Verify the validation message when all the available service category already added and if user performs the Add All Categories
    Then Verify that the alert message is displaying when user tries to add already existing categories again
   
  @regression @smoke @ignore
  Scenario Outline: Verify invalid data cannot be added to royalty rate plan item grid
   When invalid "<wibInvaliddata>" and "<saleInvalidData>" is added to the "<wibField>" and "<saleField>" in "<wibLocator>" and "<saleLocator>"
   And invalid "<invalidRoyaltyFixedRateAmount>" and "<invalidAdFeeFixedRateAmount>" is added
   Then Proper "<wibValidationMsg>" and "<salesValidationMsg>" and "<rollInRoylatyValidationMsg>" and "<rollInAdFeeValidationMsg>" is displayed

  Examples:
  |Scenario                                         |wibInvaliddata|wibField |saleField         |saleLocator         |saleInvalidData|wibLocator          |invalidRoyaltyFixedRateAmount|invalidAdFeeFixedRateAmount|wibValidationMsg                                                    |salesValidationMsg                                                                                |rollInRoylatyValidationMsg                               |rollInAdFeeValidationMsg|
  |Invalid WIB start and Sale scale begin validation|-501          |WIB Start|Sales Scale Begins|#grossSalesRangeLow |999999999      |weeksInBusinessStart|20000                        |500000                     |WIB Start should range between -500 to 1M for Royalty Rate Plan Item|Sales Scale Begins must be a number within the range of 0 to 99,999,999 for Royalty Rate Plan Item|Royalty Fee Fixed Rate Amount must be between 0 and 1,000|Ad Fee Fixed Rate Amount must be between 0 and 1,000|
  |Invalid WIB end and Sale scale end validation    |10000000      |WIB End  |Sales Scale Ends  |#grossSalesRangeHigh|999999999      |weeksInBusinessEnd  |20000                        |500000                     |WIB End should range between -500 to 1M for Royalty Rate Plan Item  |Sales Scale Begins must be a number within the range of 0 to 99,999,999 for Royalty Rate Plan Item|Royalty Fee Fixed Rate Amount must be between 0 and 1,000|Ad Fee Fixed Rate Amount must be between 0 and 1,000|
  
 @regression @smoke 
 Scenario: Verify existing Royalty Rate plan Items data can be modified
  When Update existing rate plan Item
  Then Verify Royalty Rate plan Items are Updated successfully
   
 @regression @smoke 
 Scenario: Verify existing Royalty Rate plan Items can be deleted
  Then Delete and Verify Royalty Rate plan Item is deleted successfully
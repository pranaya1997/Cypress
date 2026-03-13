 @falcon
 Feature: Verify Copy Contract Royalty Rate plan Items


  @regression @smoke 
   Scenario: Verify valid Royalty Rate plan Items data can be added to grid
    Given Navigate to Royalty Rate plan Items Grid
    When Add new rate plan Item
    Then Verify Royalty Rate plan Item added successfully

     @regression @smoke 
    Scenario: Verify valid data can be added to grid to the Service Category Grid
      Given Navigate to Royalty Rate plan Items Grid
      When New service category is added
      Then Verify Service category added successfully
  
      @regression @smoke 
     Scenario: Verify valid data can be updated to grid to the Service Category Grid
     Given Navigate to Royalty Rate plan Items Grid
     When New service category is updated
     Then Verify Service category updated successfully

      @regression @smoke 
     Scenario: Verify the validation message for mandatory field, service rate more than 10%
      Given Navigate to Royalty Rate plan Items Grid for MOJ
      When Service Category and Service category type is not selected
      Then verify the error message is displayed for service category mandatory fields
      When fee rate is more than 10 percent
      Then Verify warning message is displayed and the rate is saved
      Then Delete and Verify Service category deleted successfully

      @regression @smoke 
     Scenario: Verify data can be deleted from the Service Category Grid
      Given Navigate to Royalty Rate plan Items Grid
      Then Delete and Verify Service category deleted successfully
  
    @regression @smoke 
    Scenario: AddAllCategories Verify that all the service categories are added with the provided fee rate for new rate plan item
      Given Navigate to Royalty Rate plan Items Grid
      When Add new rate plan Item
      And Add All Categories clicked and fee rate added
      Then Verify All the available Service category added with the fee rate provided


    @regression @smoke 
    Scenario: AddAllCategories Verify that few of the service categories are added with the provided fee rate
     Given Navigate to Royalty Rate plan Items Grid
     When One of the Categories is deleted and readded with new rate
     Then Verify that the deleted category is readded with new rate

    
  @regression @smoke 
  Scenario: Verify existing Royalty Rate plan Items data can be modified
    Given Navigate to Royalty Rate plan Items Grid
    When Update existing rate plan Item
    Then Verify Royalty Rate plan Items are Updated successfully
    
  @regression @smoke 
  Scenario: Verify existing Royalty Rate plan Items can be deleted
    Given Navigate to Royalty Rate plan Items Grid
    Then Delete and Verify Royalty Rate plan Item is deleted successfully
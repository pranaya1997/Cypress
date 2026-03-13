@falcon
Feature: Verify Copy Contract Changes
 
   @regression @smoke @falcon
   Scenario: Verify once the contract is copied, new contractId is generated for the copied contract and addfeecap is updated
    Given Franchise Details
    When Contract is copied to new Contract
    Then New Contract ID must be generated for the copied contract
    
  @regression @smoke @falcon
  Scenario: Verify addfeecap value when IsException is checked and addfeecap is updated
    Given Franchise Details
    When IsException is checked and addfeecap value is updated
    Then Verify addfeecap value is retained

@regression @smoke @falcon
  Scenario: Verify addfeecap value when comment is added
    Given Franchise Details
    When Comment is updated
    Then Verify addfeecap value is retained

   @regression @smoke @falcon
  Scenario: Verify addfeecap once make changes to minimums on the contract page 
    Given Franchise Details
    When Minimum fee is updated in the minium sales in Royalties tab
    Then Verify addfeecap value is retained

  @regression @smoke @falcon
  Scenario: Verify addfeecap once make changes to YTD Sales Override Amount on the contract page
    Given Franchise Details
    When YTD Sales Override Amount is added and click on save
    Then Verify addfeecap value is retained

  @regression @smoke @falcon
  Scenario: Verify addfeecap once make changes to YTD Sales Effective Date on the contract page
    Given Franchise Details
    When YTD Sales Effective Date is added and click on save
    Then Verify addfeecap value is retained

  @regression @smoke @falcon
  Scenario: Verify that the user cannot copy a new contract if the license number is not selected.
    Given Franchise Details
    When License Number is not Selected
    Then Verify the alert displaying

  @regression @smoke @falcon
  Scenario: Verify Cancel feature of "Copy Current Contract To a New Contract" popup
    Given Franchise Details
    When DO NOT COPY  button is clicked
    Then  Verify that a Copy of the contract has not been created

   @regression @smoke @falcon
  Scenario: Create a copy of the contract for same franchise
    Given Franchise Details of original contract
    When User updates general info details
    And delete royaly rate plan and readd the royalty details
    And Add new rate plan Item
    #service category will be commented until dynamic fee is in production
    And Add new Categories clicked and fee rate added 
    And add roll in rates and minimums
    And update the territory details and save
    And performs copy contract for the same franchisee
   Then verify all the details are copied correctly to the copied contract

  @regression @smoke @falcon
   Scenario: Create a copy of the contract for different franchise
    Given Franchise Details of original contract
    And performs copy contract for the different franchisee
    Then verify all the details are copied correctly to the copied contract
      
     @regression @smoke @falcon
   Scenario: Verify the validation message for WIBStart and WIBEnd fields
    Given Franchise Details for MOJO
    Then Verify that new Royalty Summary Invoice Display Type for MOJ
    And Verify that new SalesScaleBasedOn in the table for MOJ
    And Verify WIB default value should be 0
    And Verify that new Service category Out of Territory Sales available for MOJ
    And Verify error message when WIB start value and WIB end value not within the range
    And Verify error message when WIB start value is more than WIB end value

@TC-366451,@TC-366452,@TC-366453,@TC-366454,@regression @smoke
   Scenario Outline: Verify the validation message related to the WIBStart, WIBEnd, Minimum Fee Amount, Gross sales min amount fields and dropdowns in Minimum Sales / Fee Scales
      Given Franchise Details
      When Invalid value is provided into "<wibStartData>","<wibEndData>","<minimumFeeAmount>","<grossSalesMinAmount>" and dropdown values not selected
      Then Verify validation message for "<wibStartValidationMsg>","<wibEndValidationMsg>","<minimumFeeAmountValidationMsg>","<grossSalesMinAmountValidationMsg>","<royaltyFeeTypeValidatnMsg>","<minimumFeeFrequencyValidatnMsg>","<minimumScaleBasedOnValidatnMsg>"
      Examples:
     |Scenario                                                                                                             |wibStartData|wibStartValidationMsg                                                                 |wibEndData|wibEndValidationMsg                                                        |minimumFeeAmount|grossSalesMinAmount|minimumFeeAmountValidationMsg                                                          |grossSalesMinAmountValidationMsg                                                               |royaltyFeeTypeValidatnMsg                                       |minimumFeeFrequencyValidatnMsg                                        |minimumScaleBasedOnValidatnMsg                                         |                                                                                              
     |WibStart less than -500 and wibEnd greater than 10000 and MinimumFeeAmount and GrossSalesMinAmount are less than zero|-501        |'WIB Start must be between -500 and 10000 for the Royalty Rate Plan Minimum.'         |10001     |'WIB End must be between -500 and 10000 for the Royalty Rate Plan Minimum.'|-500            |-229.9             |'Minimum Fee Amount must be between 0 and 1,000,000 for the Royalty Rate Plan Minimum.'|'Gross Sales Minimum Amount must be between 0 and 1,000,000 for the Royalty Rate Plan Minimum.'|'Royalty Fee Type is required for the Royalty Rate Plan Minimum'|'Minimum Fee Frequency is required for the Royalty Rate Plan Minimum.'|'Minimum Scale Based On is required for the Royalty Rate Plan Minimum.'|
     |WibStart greater than wibEnd and MinimumFeeAmount and GrossSalesMinAmount are greater than 1,000,000                 |10001       |'WIB Start should be less than or equal to WIB End for the Royalty Rate Plan Minimum.'|-501      |'WIB End must be between -500 and 10000 for the Royalty Rate Plan Minimum.'|1000001         |1000001            |'Minimum Fee Amount must be between 0 and 1,000,000 for the Royalty Rate Plan Minimum.'|'Gross Sales Minimum Amount must be between 0 and 1,000,000 for the Royalty Rate Plan Minimum.'|'Royalty Fee Type is required for the Royalty Rate Plan Minimum'|'Minimum Fee Frequency is required for the Royalty Rate Plan Minimum.'|'Minimum Scale Based On is required for the Royalty Rate Plan Minimum.'|

   
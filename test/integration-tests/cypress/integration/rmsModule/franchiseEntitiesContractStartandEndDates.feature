@falcon @regression @smoke
Feature:Verify "Contract Start Date" and Contract End Date" on the Entity Franchises grid

@regression @smoke
Scenario Outline: Verify "Contract Start Date" and Contract End Date" on the Entity Franchises grid for US,Canada active,inactive franchises having different status of contracts.
    Given Navigate to FranchiseEntities page and Select <Concept> and <Entity>
    Then Verify the Contract start date and Contract End Dates are added in the specified Position
    And Verify <ContractStartDate> and <ContractEndDate> has valid values
    
    Examples:
    |Concept            |Entity             |ContractStartDate  |ContractEndDate    |
    |Five Star Painting |Ask Painting LLC   |2017-01-01         |2026-06-03         |
    |Rainbow International|Restoration 1 Southwestern Ontario Incorporated|     |   |
    |The Grounds Guys|Allen Jr., Jerry A.|                      |                   |
    |Mr. Handyman       |MHSC LLC           |2023-11-30         |2033-11-30         |
    |Glass Doctor       |Goldsmith, Matthew Robert|2015-12-31   |2025-12-31         |
    |Mr. Handyman Canada|2264172 Ontario Inc.|    |   |



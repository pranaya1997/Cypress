@falcon
Feature: Verify Tech fees item  is mapping with the companies

@regression @smoke
Scenario: Verify Dryer Vent Wizard Canada tech fees item  is mapped to the DGC company
    Given Navigates to Batch Management page and filter by a DVW Canada batch id
    When Reset the batch Status to Void
    Then Verify the mapping for DVW Canada

@regression @smoke
Scenario: Verify Dryer Vent Wizard US tech fees item  is mapped to the DVW company
    Given Navigates to Batch Management page and filter by a DVW USA batch id
    When Reset the batch Status to Void
    Then Verify the mapping for DVW USA

@regression @smoke
Scenario: Verify Five Star Painting USA tech fees item  is mapped to the FSP company
    Given Navigates to Batch Management page and filter by a FSP USA batch id
    When Reset the batch Status to Void
    Then Verify the mapping for FSP is FSP

@regression @smoke
Scenario: Verify Molly Maid tech fees item  is mapped to the ZOR company
    Given Navigates to Batch Management page and filter by a MLY batch id
    When Reset the batch Status to Void
    Then Verify the mapping for MLY is ZOR

@regression @smoke
Scenario: Verify Void or Reversal functionality for GP Source Type Franchisors
    Given Navigates to Batch Management page and filter by a GP source type Franchisor batch id
    When Reset the batch Status to Void
    Then Verify the Void or Reversal functionality for GP Source Type Franchisors

# # @regression @smoke
# # Scenario: Verify the download capability is removed from D365 Source Type Franchisors
# #     Given Navigates to Batch Management page and filter by a D365 source type Franchisor batch id
# #     When Reset the batch Status to Void
# #     Then Verify download capability is removed for D365 Franchisors
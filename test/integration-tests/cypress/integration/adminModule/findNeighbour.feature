@CES_Integration
Feature: Find in Neighbour CES

  Scenario: Verify user can navigate to Find a Neighbor option menu
    Given User clicks on profile at the top left
    When User clicks on Find A Neighbour Option
    And The map loads properly and is visible

  Scenario: Verify user can see list of available review types when a Franchise is selected in FAN
    Given User clicks on profile at the top left
    When User clicks on Find A Neighbour Option
    And The map loads properly and is visible
    When User select a particular franchise from the map
    Then Verify user can see list of available review types

  Scenario: Verify when user clicks on option button, all the below Elements are visible
    Given User clicks on profile at the top left
    When User clicks on Find A Neighbour Option
    And User clicks on option Headers
    And I should be able to see the Layers option
    # And I should be able to see the Filter option
    And I should be able to see Pins checkbox
    And I should be able to see Territories checkbox
    #And I should be able to see Resale checkbox
    And I should be able to see Dark Mode checkbox
    And I should be able to see Export option
    And I should be able to see Select brands to locate services option
    And I should be able to see All Brands Service icons
    And I should be able to see select all brands button
    And I should be able to see Postalcode Location box
    And I should be able to see Search option


  # And I should be able to see MHM Service icons
  # And I should be able to see ASV Service icons
  # And I should be able to see FSP Service icons
  # And I should be able to see MDG Service icons
  # And I should be able to see GUY Service icons
  # And I should be able to see MRA Service icons
  # And I should be able to see MRE Service icons
  # And I should be able to see MRR Service icons
  # And I should be able to see RBW Service icons
  # And I should be able to see PTP Service icons
  # And I should be able to see WDG Service icons
  # And I should be able to see RPM Service icons
  # And I should be able to see MOJ Service icons
  # And I should be able to see DVW Service icons
  # And I should be able to see HMS Service icons
  # And I should be able to see SHG Service icons
  # And I should be able to see PDS Service icons
  # And I should be able to see select all brands button
  # And I should be able to see Postalcode Location box
  # And I should be able to see Locate option

  Scenario: Verify user able to click on Pins,Territories & Resale checkboxes
    Given User clicks on profile at the top left
    When User clicks on Find A Neighbour Option
    And User clicks on option Headers
    And I should be able to see pins check box & check for the present state
    And I click on pins checkbox
    And I check current state pincheck box
    And I should be able to see Territories check box & check for the present state
    And I click on Territories checkbox
    And I check current state Territories checkbox
  # And I should be able to see Resale check box & check for the present state
  # And I click on Resale checkbox
  # And I check current state Resale checkbox

  Scenario: Verify user Should be able to click on Export Button
    Given User clicks on profile at the top left
    When User clicks on Find A Neighbour Option
    And User clicks on option Headers
    And I click on Export
    And I check file to be  downloaded or not

  Scenario: Verify Address is the default in the search textbox for service locations search in FAN
    Given User clicks on profile at the top left
    When User clicks on Find A Neighbour Option
    And User clicks on option Headers
    Then Verify user can see Address is the default in the search textbox for service locations search

  Scenario: Verify user Should be able to enter location address
    Given User clicks on profile at the top left
    When User clicks on Find A Neighbour Option
    And User clicks on option Headers
    And Enter Postalcode Location box
    And User clicks on Search option

  Scenario: Verify user can see a dropdown list once partial Franchise Owner Name is given
    Given User clicks on profile at the top left
    When User clicks on Find A Neighbour Option
    And User clicks on option Headers
    Then User clicks on searchToggleDropdown option
    And User select Search by Owner from the dropdown option
    When User enters partial name of a Franchise Owner in search box
    Then Verify list of availble Franchsie owners dropdown will display

  Scenario: Verify user can search for service locations based on Franchise Owner name
    Given User clicks on profile at the top left
    When User clicks on Find A Neighbour Option
    And User clicks on option Headers
    Then User clicks on searchToggleDropdown option
    And User select Search by Owner from the dropdown option
    When User enters Franchise Owner name in search box
    And User clicks on Search option
    Then Verify user can see franchise location on map
@CES_Smoke
Feature: Opt in Options

    Scenario: Verify user can see Opt in Options tab with all listed options
        Given User can see Website Message tab on Web Location Franchise Profile page
        When User clicks on Opt in Options tab
        Then Verify user can see list of available options

    Scenario: Verify user can turn on/off Same Day Scheduling
        When User clicks on Same Day Scheduling toggle to turn on
        Then Verify a successful toaster message should display
        When User clicks on Same Day Scheduling toggle to turn off
        Then Verify a successful toaster message should display

    Scenario: Verify user can change dropdown value of Schedule, Service Pro Assigned and Service Remider present inside Opt In For Text A Neighbor (test-1)
        Given User clicks on Opt In For Text A Neighbor toggle button
        And User set the value of Schedule dropdown to Morning or Afternoon
        And User set the value of Service Pro Assigned dropdown to 2 Hour Window from Schedule Time
        And User set the value of Scheduled Reminder dropdown to Not Shown

     Scenario: Verify user can change dropdown value of Schedule, Service Pro Assigned and Service Remider present inside Opt In For Text A Neighbor (test-2)
        And User set the value of Schedule dropdown to 2 Hour Window from Schedule Time
        And User set the value of Service Pro Assigned dropdown to Not Shown
        And User set the value of Scheduled Reminder dropdown to Morning or Afternoon

    Scenario: Verify user can turn off Opt In For Text A Neighbor toggle
        Given User clicks on Opt In For Text A Neighbor toggle button
        Then Verify a successful toaster message should display

    Scenario: Verify user can turn on/off BroadlyOnOff toggle button
        When User clicks on BroadlyOnOff toggle button to turn it on
        Then Verify a successful toaster message should display
        And User added Broadly Id
        When User clicks on BroadlyOnOff toggle button to turn it off
        Then Verify a successful toaster message should display
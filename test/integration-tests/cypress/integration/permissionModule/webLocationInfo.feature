@CES_Integration
Feature: To verify the Input fields in WebLocationInfo tab

    Scenario: In WebLocationInfo tab enter the new data and verify the success message
        Given Visible Menu Items
        When I click on Franchise Profiles Option
        And Filter is applied
        And Select any one of the franchise weblocation
        Then Click on WebsiteBusinessInfo tab
        And Click on WebLocationInfo tab
        And Enter the new data
        And Verify the success message

    Scenario: In WebLocationInfo tab verify the First Name input field & the error message
        Given Visible Menu Items
        When I click on Franchise Profiles Option
        And Filter is applied
        And Select any one of the franchise weblocation
        Then Click on WebsiteBusinessInfo tab
        And Click on WebLocationInfo tab
        And Enter the data for all the fields except FirstName
        And Verify if error message is displayed

    Scenario: In WebLocationInfo tab verify the Location Name input field & the error message
        Given Visible Menu Items
        When I click on Franchise Profiles Option
        And Filter is applied
        And Select any one of the franchise weblocation
        Then Click on WebsiteBusinessInfo tab
        And Click on WebLocationInfo tab
        And Enter the data for all the fields except Location Name field
        And Verify if error message is displayed for Location Name field

    Scenario: In WebLocationInfo tab verify the Main Phone input field & the error message
        Given Visible Menu Items
        When I click on Franchise Profiles Option
        And Filter is applied
        And Select any one of the franchise weblocation
        Then Click on WebsiteBusinessInfo tab
        And Click on WebLocationInfo tab
        And Enter the invalid length data for Main Phone field
        And Verify if error message is displayed for Main Phone field

    Scenario: In WebLocationInfo tab verify the Email input field & the error message
        Given Visible Menu Items
        When I click on Franchise Profiles Option
        And Filter is applied
        And Select any one of the franchise weblocation
        Then Click on WebsiteBusinessInfo tab
        And Click on WebLocationInfo tab
        And Enter the invalid data for Email field
        And Verify if error message is displayed for Email field

    Scenario: In WebLocationInfo tab verify the Country field & the error message
        Given Visible Menu Items
        When I click on Franchise Profiles Option
        And Filter is applied
        And Select any one of the franchise weblocation
        Then Click on WebsiteBusinessInfo tab
        And Click on WebLocationInfo tab
        And Do not select the Country field
        And Verify if error message is displayed for Country field

    Scenario: In WebLocationInfo tab verify the State field & the error message
        Given Visible Menu Items
        When I click on Franchise Profiles Option
        And Filter is applied
        And Select any one of the franchise weblocation
        Then Click on WebsiteBusinessInfo tab
        And Click on WebLocationInfo tab
        And Do not select the State field
        And Verify if error message is displayed for State field


@CES_Integration
Feature: To Verify the visibility od Tabs

    # Scenario 1
    Scenario: Verify whether all the Top Tabs are visible
        Given Visible Menu Items
        When I click on Franchise Profiles Option
        And Filter is applied
        And Select any one of the franchise weblocation
        Then Verify if the Website Business Info tab is visible
        And Verify if the Call Center tab is visible
        And Verify if the Fees tab is visible
        And Verify if the Services Offered tab is visible
        And Verify if the Opt in Options tab is visible
        And Verify if the Hours of Operation tab is visible
        And Verify if the Contacts tab is visible
        And Verify if the ZeeMail tab is visible
        And Verify if the Subscriptions tab is visible
        And Verify if the Employee Bios tab is visible
        And Verify if the Photo Gallery tab is visible
        And Verify if the Meet the Team tab is visible


    #  Scenario 2
    Scenario: Verify whether all the subtabs are visible
        Given Visible Menu Items
        When I click on Franchise Profiles Option
        And Filter is applied
        And Select any one of the franchise weblocation
        Then Verify the subtabs of WebsiteBusinessInfo tab
        And Verify the subtabs of CallCenter tab
        And Verify the subtabs of Fees tab
        And Verify the subtabs of ServicesOffered tab
        And Verify the subtabs of WebsiteMessage tab
        And Verify the subtabs of OptinOptions tab
        And Verify the subtabs of HoursofOperation tab
        And Verify the subtabs of LeadState tab
        And Verify the subtabs of Contacts tab
        And Verify the subtabs of VendorRouting tab
        And Verify the subtabs of ZeeMail tab
        And Verify the subtabs of Subscriptions tab
        And Verify the subtabs of EmployeeBios tab
        And Verify the subtabs of PhotoGallery tab
        And Verify the subtabs of MeettheTeam tab

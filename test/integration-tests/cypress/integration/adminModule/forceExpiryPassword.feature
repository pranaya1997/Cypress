@CES_Integration
Feature:CES Automation Force Expiry Password

    Scenario:Check whether the option "Force Expire Password" is visible or not
        Given Click user profile at the top left
        When Click on "Administration"
        And Click Managed user and apply filter
        And Select particular Vendor profile
        And Click on "Edit"
        Then I should be able to see the "Force Expire Password" button

    Scenario:Check whether you can void the user password by using the "Force Expire Password" button
        Given Click user profile at the top left
        When Click on "Administration"
        And Click Managed user and apply filter
        And Select particular Vendor profile
        And Click on "Edit"
        And Click on "Force Expire Password"
      # And Check I will received message of "User Password has expired"

    Scenario:Verify user Should be able to receive warning message
        Given Click user profile at the top left
        When Click on "Administration"
        And Click Managed user and apply filter
        And Select particular Vendor profile
        And Click on "Edit"
        And Click on "Force Expire Password"
        And Check I will received warning message of Are you sure you want to force expire password for this user?
        Then Check I will received warning message of Success

    Scenario:Check whether the option "Force Expire Password" is visible or not
        Given Click user profile at the top left
        When Click on "Administration"
        And Click Managed user and apply filter
        And Select particular CallCenterVendor profile
        And Click on "Edit"
        Then I should be able to see the "Force Expire Password" button

    Scenario:Check whether you can void the user password by using the "Force Expire Password" button
        Given Click user profile at the top left
        When Click on "Administration"
        And Click Managed user and apply filter
        And Select particular CallCenterVendor profile
        And Click on "Edit"
        And Click on "Force Expire Password"
      # Then Check I will received message of "User Password has expired"

    Scenario:Verify user Should be able to receive warning message
        Given Click user profile at the top left
        When Click on "Administration"
        And Click Managed user and apply filter
        And Select particular Vendor profile
        And Click on "Edit"
        And Click on "Force Expire Password"
        And Check I will received warning message of Are you sure you want to force expire password for this user?
        Then Check I will received warning message of Success

    Scenario:Check whether the option "Force Expire Password" is visible or not
        Given Click user profile at the top left
        When Click on "Administration"
        And Click Managed user and apply filter
        And Select particular SyncVendor profile
        And Click on "Edit"
        Then I should be able to see the "Force Expire Password" button

    Scenario:Check whether you can void the user password by using the "Force Expire Password" button
        Given Click user profile at the top left
        When Click on "Administration"
        And Click Managed user and apply filter
        And Select particular SyncVendor profile
        And Click on "Edit"
        And Click on "Force Expire Password"
      # Then Check I will received message of "User Password has expired"

    Scenario:Verify user Should be able to receive warning message
        Given Click user profile at the top left
        When Click on "Administration"
        And Click Managed user and apply filter
        And Select particular Vendor profile
        And Click on "Edit"
        And Click on "Force Expire Password"
        And Check I will received warning message of Are you sure you want to force expire password for this user?
        Then Check I will received warning message of Success
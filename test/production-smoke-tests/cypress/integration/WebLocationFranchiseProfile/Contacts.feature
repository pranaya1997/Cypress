@CES_Smoke
Feature: User can access Contacts tab present under Franchise Web Location Profile Page

    Scenario: Verify user can see Contacts tab along with available options inside the page
        Given User can see Contacts tab on Web Location Franchise Profile page
        And User clicks on Contacts tab
        Then Verify user can see Contact Information

    Scenario: Verify user can create a new contact where all fields should be filled
        When User clicks on Create Contact button
        And User fills all fields present under create contact window
        And User clicks on new contact Apply button
        Then Verify a successful toaster message should display

    Scenario: Verify user can create a new contact where email should not be passed
        When User clicks on Create Contact button
        And User fills all fields excluding email present under create contact window
        And User clicks on new contact Apply button
        Then Verify a successful toaster message should display

    Scenario: Verify user can create a new contact where phone should not be passed
        When User clicks on Create Contact button
        And User fills all fields excluding phone present under create contact window
        And User clicks on new contact Apply button
        Then Verify a successful toaster message should display

    Scenario: Verify user can edit created contact where all fields are filled
        When User clicks on edit icon of first created contact
        And User edit all fields present under create contact window
        And User clicks on new contact Apply button
        Then Verify a successful toaster message should display

    Scenario: Verify user can edit created contact where email should not be passed
        When User clicks on edit icon of second created contact
        And User edit all fields excluding email present under create contact window
        And User clicks on new contact Apply button
        Then Verify a successful toaster message should display

     Scenario: Verify user can edit created contact where phone should not be passed
        When User clicks on edit icon of third created contact
        And User edit all fields excluding phone present under create contact window
        And User clicks on new contact Apply button
        Then Verify a successful toaster message should display

    # ======================================================================================

    Scenario: Verify user can create a new contact assignment for Regular business hours by checking both Email and Text checkbox - Service Call
        Given User select Contact Assignment as Service Call from the dropdown
        And User clicks on New Contact Assignment for Regular business hours
        Then User select a contact, give Communicate Wait Time in Create Contact Assignment popup page
        When User clicks on New Contact Assignment Apply button
        Then Verify a successful toaster message should display

    Scenario: Verify user can create a new contact assignment for Regular business hours without checking Send Email checkbox - Service Call
        Given User select Contact Assignment as Service Call from the dropdown
        And User clicks on New Contact Assignment for Regular business hours
        Then User select a contact, give Communicate Wait Time in Create Contact Assignment popup page
        And User makes sure Send Email check box should not be checked
        When User clicks on New Contact Assignment Apply button
        Then Verify a successful toaster message should display 
        
    Scenario: Verify user can create a new contact assignment for Regular business hours without checking Send Text checkbox - Service Call
        Given User select Contact Assignment as Service Call from the dropdown
        And User clicks on New Contact Assignment for Regular business hours
        Then User select a contact, give Communicate Wait Time in Create Contact Assignment popup page
        And User makes sure Send Text check box should not be checked
        When User clicks on New Contact Assignment Apply button
        Then Verify a successful toaster message should display

    Scenario: Verify user can create a new contact assignment for After hours by checking both Email and Text checkbox - Service Call
        Given User select Contact Assignment as Service Call from the dropdown
        And User clicks on New Contact Assignment for After hours
        Then User select a contact, give Communicate Wait Time in Create Contact Assignment popup page
        When User clicks on New Contact Assignment Apply button
        Then Verify a successful toaster message should display

    Scenario: Verify user can create a new contact assignment for After hours without checking Send Email checkbox - Service Call
        Given User select Contact Assignment as Service Call from the dropdown
        And User clicks on New Contact Assignment for After hours
        Then User select a contact, give Communicate Wait Time in Create Contact Assignment popup page
        And User makes sure Send Email check box should not be checked
        When User clicks on New Contact Assignment Apply button
        Then Verify a successful toaster message should display

    Scenario: Verify user can create a new contact assignment for After hours without checking Send Text checkbox - Service Call
        Given User select Contact Assignment as Service Call from the dropdown
        And User clicks on New Contact Assignment for After hours
        Then User select a contact, give Communicate Wait Time in Create Contact Assignment popup page
        And User makes sure Send Text check box should not be checked
        When User clicks on New Contact Assignment Apply button
        Then Verify a successful toaster message should display

    # ======================================================================================

    Scenario: Verify user can create a new contact assignment for Regular business hours by checking both Email and Text checkbox - General Contact Us
        Given User select Contact Assignment as General Contact Us from the dropdown
        And User clicks on New Contact Assignment for Regular business hours
        Then User select a contact, give Communicate Wait Time in Create Contact Assignment popup page
        When User clicks on New Contact Assignment Apply button
        Then Verify a successful toaster message should display

    Scenario: Verify user can create a new contact assignment for Regular business hours without checking Send Email checkbox - General Contact Us
        Given User select Contact Assignment as General Contact Us from the dropdown
        And User clicks on New Contact Assignment for Regular business hours
        Then User select a contact, give Communicate Wait Time in Create Contact Assignment popup page
        And User makes sure Send Email check box should not be checked
        When User clicks on New Contact Assignment Apply button
        Then Verify a successful toaster message should display 
        
    Scenario: Verify user can create a new contact assignment for Regular business hours without checking Send Text checkbox - General Contact Us
        Given User select Contact Assignment as General Contact Us from the dropdown
        And User clicks on New Contact Assignment for Regular business hours
        Then User select a contact, give Communicate Wait Time in Create Contact Assignment popup page
        And User makes sure Send Text check box should not be checked
        When User clicks on New Contact Assignment Apply button
        Then Verify a successful toaster message should display

    Scenario: Verify user can create a new contact assignment for After hours by checking both Email and Text checkbox - General Contact Us
        Given User select Contact Assignment as General Contact Us from the dropdown
        And User clicks on New Contact Assignment for After hours
        Then User select a contact, give Communicate Wait Time in Create Contact Assignment popup page
        When User clicks on New Contact Assignment Apply button
        Then Verify a successful toaster message should display

    Scenario: Verify user can create a new contact assignment for After hours without checking Send Email checkbox - General Contact Us
        Given User select Contact Assignment as General Contact Us from the dropdown
        And User clicks on New Contact Assignment for After hours
        Then User select a contact, give Communicate Wait Time in Create Contact Assignment popup page
        And User makes sure Send Email check box should not be checked
        When User clicks on New Contact Assignment Apply button
        Then Verify a successful toaster message should display

    Scenario: Verify user can create a new contact assignment for After hours without checking Send Text checkbox - General Contact Us
        Given User select Contact Assignment as General Contact Us from the dropdown
        And User clicks on New Contact Assignment for After hours
        Then User select a contact, give Communicate Wait Time in Create Contact Assignment popup page
        And User makes sure Send Text check box should not be checked
        When User clicks on New Contact Assignment Apply button
        Then Verify a successful toaster message should display

    # ====================================================================================== 

    Scenario: Verify user can delete all created contacts inside Contacts tab
        When User clicks on delete icon of created contact
        Then Verify contact is succefully deleted
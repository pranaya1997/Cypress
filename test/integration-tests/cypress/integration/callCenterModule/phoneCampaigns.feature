Feature: Phone Campaigns


Scenario: Verify whether we are able to get Authorization token by calling the end point
  Given Call the API endpoints to create C4PhoneCampaign record
  Then Verify whether C4PhoneCampaign record is present in CES
  And Verify delete button is disabled for marchex record
  And Verify that message is present while editing marchex record
  Then Call the API endpoint to delete the created C4PhoneCampaign record
 # And Verify Save button is disabled
   

 

    
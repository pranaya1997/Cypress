 @CES_Integration
 Feature: PhotoGallery 

    Scenario: Verify whether the user able to access Photo Gallery
        Given Select Franchise web Location
        When I Click on Photo Gallery
        Then I should be able to see select photo option
        And I can delete if any photo already exist
        
    Scenario: Verify whether the user able to upload photo
        Given Select Franchise web Location
        When I Click on Photo Gallery
        Then I should be able to click selectphoto and uploadimage
        And I should be able to save photo

    Scenario: Verify whether the user able to add Meta Info and save
        Given Select Franchise web Location
        When I Click on Photo Gallery
        Then I should be able to click selectphoto and uploadimage
        And I should be able to save photo
        And I should be able to select web location
        And I should be able to enter meta data text
        Then I should be able to select category
        Then I should be able to check the checkboxes
        And I should be able to verify save image is enabled and the image is saved
        And I should be able to see the saved image on photogallery page

    Scenario: Verify whether the user able to edit Meta Info
        Given Select Franchise web Location
        When I Click on Photo Gallery
        And I should be able to see the saved image on photogallery page
        Then I should be able to click edit and change the meta info
        And I should be able to verify update image is enabled and the image is saved

    Scenario: Verify whether the user able to edit Image
        Given Select Franchise web Location
        When I Click on Photo Gallery
        And I should be able to see the saved image on photogallery page
        Then I should be able to click edit and change the image
        And I should be able to verify update image is enabled and the image is saved

    Scenario: Verify whether the user able to edit uploading new image
        Given Select Franchise web Location
        When I Click on Photo Gallery
        And I should be able to see the saved image on photogallery page
        Then I should be able to click edit and upload new image
        And I should be able to verify update image is enabled and the image is saved
    
    Scenario: Verify whether the user able to delete the new image
        Given Select Franchise web Location
        When I Click on Photo Gallery
        And I should be able to see the saved image on photogallery page
        Then I should be able to delete the image
        And I should be able to verify whether the image is deleted or not

    Scenario: Verify user is not able to upload photo has size below 243*243 pixels
        Given Select Franchise web Location
        When I Click on Photo Gallery
        Then I should be able to click select photo and upload image having size less than 243 x 243 Pixels
        And Verify it should display an alert message

    Scenario: Verify special characters should not display in Main Image name after saving the image
        Given Select Franchise web Location
        When I Click on Photo Gallery
        Then I should be able to click selectphoto and uploadimage
        And I should be able to save photo
        And I should be able to select web location
        And I should be able to enter meta data having spcial char in short caption
        Then I should be able to select category
        Then I should be able to check the checkboxes
        And I should be able to verify save image is enabled and the image is saved
        Then Verify special charcaters should not display in Main image name

    
   
       
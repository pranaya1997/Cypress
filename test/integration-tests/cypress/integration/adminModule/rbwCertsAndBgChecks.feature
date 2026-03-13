Feature: RBW Certs & Background Checks

    Scenario: Verify if the user can navigate to the RBW Certifications & Background Checks Page
        Given Visible Menu Items
        When I click on RBW Certs & BG Checks Option
        Then Header of the Page should be Valid

    Scenario: Verify if the Title of the Page is Valid
        Given Visible Menu Items
        When I click on RBW Certs & BG Checks Option
        Then I should see the Title of the Page

    Scenario: Verify if all the Fields are visible on the Page
        Given Visible Menu Items
        When I click on RBW Certs & BG Checks Option
        Then All the elements of the page should be visible
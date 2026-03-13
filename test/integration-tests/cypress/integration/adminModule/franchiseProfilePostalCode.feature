@CES_Integration
Feature: Franchise Profiles Web Location postal code validation

	Scenario: Verify if the user can enter valid Canada postal code and successfully save it.
		Given Visible Menu Items
		When I click on Franchise Profiles Option
		And Filter is applied
		And Select any one of the franchise weblocation
		Then Click on WebsiteBusinessInfo tab
		And Click on WebLocationInfo tab
		And Enter the new data for canada
		Then I see the success message

	Scenario: Verify if the user can enter Invalid canada postal code and gets validation error.
		Given Visible Menu Items
		When I click on Franchise Profiles Option
		And Filter is applied
		And Select any one of the franchise weblocation
		Then Click on WebsiteBusinessInfo tab
		And Click on WebLocationInfo tab
		And Enter the new data for Invalid canada
		Then I see the Validation error message

	Scenario: Verify if the user can enter valid United States postal code and successfully save it.
		Given Visible Menu Items
		When I click on Franchise Profiles Option
		And Filter is applied
		And Select any one of the franchise weblocation
		Then Click on WebsiteBusinessInfo tab
		And Click on WebLocationInfo tab
		And Enter the new data for UnitedState
		Then I see the success message

	Scenario: Verify if the user can enter Invalid United States postal code and gets validation error.
		Given Visible Menu Items
		When I click on Franchise Profiles Option
		And Filter is applied
		And Select any one of the franchise weblocation
		Then Click on WebsiteBusinessInfo tab
		And Click on WebLocationInfo tab
		And Enter the new data for Invalid UnitedState
		Then I see the Validation error message
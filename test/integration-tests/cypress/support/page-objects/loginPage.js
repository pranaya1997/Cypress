class LoginPage {
    getLogo()
    {
        return cy.get('img[src="/Content/css/images/logos/NeighborlyColorLogo-Login.png"]')
    }

    getUsernameTxtBox()
    {
        return cy.get('input[type="text"]')
    }

    getPasswordTxtBox()
    {
        return cy.get('input[placeholder="Password"]')
    }

    getLoginButton()
    {
        return cy.get('button[style="margin: 0;"]')
    }

    getForgotPasswordLink()
    {
        return cy.get('a').contains('Forgot / Reset Password')
    }

    getHelpDeskLink()
    {
        return cy.get('a').contains('CESHelpDesk@dwyergroup.com')
    }

    getInvalidAlert()
    {
        return cy.get('div[class="alert--content ng-binding"]')
    }

  }
  
  export default LoginPage;
  
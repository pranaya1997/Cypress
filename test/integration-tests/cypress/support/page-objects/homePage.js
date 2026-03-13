class HomePage {

    getUserID()
    {
        return cy.get('#user-id')
    }
    
    getLogoutButton()
    {
        return cy.get('a').contains(' Logout')
    }

  }
  
  export default HomePage;
  
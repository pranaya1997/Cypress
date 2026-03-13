class ForgotPasswordPage
{

    getHeadingTxt()
    {
        return cy.get('h1').contains('Neighborly Password Reset')
    }

    getEmailTxtBox()
    {
        return cy.get('input[name="email"]')
    }

    getResetButton()
    {
        return cy.get('button').contains('Reset Password')
    }

    getConfirmMsgTxt()
    {
        return cy.get('div').contains('Please click the confirmation link')
    }

}

export default ForgotPasswordPage;
class FranchisePostalCodesPage {

    getHeader() {
        return cy.get('h1').contains('Franchise Postal Codes')
    }

    selectConceptDropdown() {
          return cy.get('.k-input')
    }

    conceptSelector() {
        return cy.get('[kendo-drop-down-list="$ctrl.dropdown"]')
    }

    addressInputBox() {
        return cy.get('input[ng-model="$ctrl.address"]')
    }

    searchBtn() {
        return cy.get('button[ng-click="$ctrl.Search()"]')
    }

    headerNamelist() {
        return cy.get('div.k-grid-header th')
    }

    tableContent() {
        return cy.get('div.k-grid-content tbody')
    }
}

export default FranchisePostalCodesPage;
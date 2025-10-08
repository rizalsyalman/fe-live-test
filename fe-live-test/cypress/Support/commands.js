//Page Elements
Cypress.Commands.add("username",() =>{
    cy.get('#username')
    .should('be.visible')
    .and('exist')
})

Cypress.Commands.add("password",() =>{
    cy.get('#password')
    .should('be.visible')
    .and('exist')
})

Cypress.Commands.add("loginbtn",() =>{
    cy.get('button[type="submit"]')
    .should('be.visible')
    .and('exist')
})

Cypress.Commands.add("Login",(username, password) =>{
    cy.username().type(username)
    cy.password().type(password)
    cy.loginbtn().click()
})
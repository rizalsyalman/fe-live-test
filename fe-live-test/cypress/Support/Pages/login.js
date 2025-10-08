class login{
    loginvalid(){
        function login(){
            cy.visit('/')
            cy.Login("admin", "secret")
            cy.contains("Welcome, admin!")
            .should('be.visible')
        }
        login()
    }
    loginempty(){
        function loginemptycred(){
            cy.visit('/')
            cy.loginbtn().click()
            cy.contains("Username and password are required")
            .should('be.visible')
        }
        loginemptycred()
    }
    logininvalid(){
        function logininvalidcred(){
            cy.visit('/')
            cy.Login("atmin", "sekret")
            cy.contains("Invalid credentials")
            .should('be.visible')
        }
        logininvalidcred()
    }
}
export default login;
// Candidate: Write your Cypress E2E test for login here.
// Candidate: Write your Cypress E2E test for login here.
import login from "../Support/Pages/login.js";

describe("Login",() =>{
    const logintest = new login
    it('Login Valid',() =>{
        logintest.loginvalid()
    })
    it('Login Invalid Empty',() =>{
        logintest.loginempty()
    })
    it('Login Invalid Credentials',() =>{
        logintest.logininvalid()
    })
})
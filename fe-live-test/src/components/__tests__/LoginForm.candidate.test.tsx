import { render, screen, cleanup } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import LoginForm from '../LoginForm'
import {test, expect, afterEach } from 'vitest'

afterEach(() =>{
  cleanup()
})
test('TODO: candidate writes this test', async () => {
  render(<LoginForm />)
  await userEvent.type(screen.getByLabelText(/username/i), "admin")
  await userEvent.type(screen.getByLabelText(/password/i), "secret")
  await userEvent.click(screen.getByRole("button",{name: /Log In/i}))

  expect (await screen.findByText(/Welcome, admin/i)).toBeInTheDocument()

})

test('Login Empty Credentials', async () =>{
  render(<LoginForm />)
  const user = userEvent.setup()
  await user.click(screen.getByRole("button",{name: /Log In/i}))

  expect(await screen.findByText(/Username and password are required/i)).toBeInTheDocument()
})

test('Login Invalid Credentials', async () =>{
  render(<LoginForm />)
  const user = userEvent.setup()
  await userEvent.type(screen.getByLabelText(/username/i), "atmin")
  await userEvent.type(screen.getByLabelText(/password/i), "sekret")
  await userEvent.click(screen.getByRole("button",{name: /Log In/i}))

  expect(await screen.findByText(/Invalid credentials/i)).toBeInTheDocument()
})
import { render, screen, } from '@testing-library/react'
import LoginForm from '../LoginForm'
import userEvent from '@testing-library/user-event'
import {test, expect, } from 'vitest'

test('BROKEN: shows welcome on successful login', async () => {
  render(<LoginForm />)

  await userEvent.type(screen.getByLabelText(/username/i), "admin")
  await userEvent.type(screen.getByLabelText(/password/i), "secret")
  await userEvent.click(screen.getByRole("button",{name: /Log In/i}))

  expect (await screen.findByText(/Welcome, admin/i)).toBeInTheDocument()
})
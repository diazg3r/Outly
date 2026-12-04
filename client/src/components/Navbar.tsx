import {
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
  useAuth,
} from '@clerk/react'

import { syncAuthenticatedUser } from '../services/api'

export default function Navbar() {
  const { getToken } = useAuth()

  async function handleTestAuth() {
    try {
      const token = await getToken()

      if (!token) {
        console.error('No authentication token available')
        return
      }

      const data = await syncAuthenticatedUser(token)

      console.log('Backend authentication:', data)
    } catch (error) {
      console.error('Authentication failed:', error)
    }
  }

  return (
    <nav className="flex items-center justify-between border-b border-slate-200 px-8 py-5">
      <h1 className="text-2xl font-bold text-indigo-600">
        Outly
      </h1>

      <div className="flex items-center gap-6">
        <a href="/">Home</a>
        <a href="/explore">Explore</a>

        <Show when="signed-out">
          <SignInButton mode="modal">
            <button className="rounded-lg border border-indigo-600 px-4 py-2 text-indigo-600">
              Sign In
            </button>
          </SignInButton>

          <SignUpButton mode="modal">
            <button className="rounded-lg bg-indigo-600 px-4 py-2 text-white">
              Sign Up
            </button>
          </SignUpButton>
        </Show>

        <Show when="signed-in">
          <button
            onClick={handleTestAuth}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-white"
          >
            Test Auth
          </button>

          <UserButton />
        </Show>
      </div>
    </nav>
  )
}
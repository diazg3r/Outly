import {
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
} from '@clerk/react'

import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between border-b border-slate-200 px-8 py-5">
      <Link to="/" className="text-2xl font-bold text-indigo-600">
        Outly
      </Link>

      <div className="flex items-center gap-6">
        <Link to="/">Home</Link>
        <Link to="/explore">Explore</Link>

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
          <Link
            to="/favorites"
            className="font-medium text-indigo-600"
          >
            Favorites
          </Link>

          <UserButton />
        </Show>
      </div>
    </nav>
  )
}
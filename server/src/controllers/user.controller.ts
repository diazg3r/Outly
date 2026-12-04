import type { Request, Response } from 'express'
import { clerkClient, getAuth } from '@clerk/express'
import { Prisma } from '../generated/prisma/client.js'
import { syncClerkUser } from '../services/user.service.js'

export async function syncUser(req: Request, res: Response) {
  try {
    const { isAuthenticated, userId } = getAuth(req)

    if (!isAuthenticated || !userId) {
      return res.status(401).json({
        error: 'Unauthorized'
      })
    }

    const clerkUser = await clerkClient.users.getUser(userId)

    const primaryEmail = clerkUser.emailAddresses.find(
      (email) => email.id === clerkUser.primaryEmailAddressId
    )

    if (!primaryEmail || primaryEmail.verification?.status !== 'verified') {
      return res.status(400).json({
        error: 'Verified email address required'
      })
    }

    const email = primaryEmail.emailAddress

    const name =
      [clerkUser.firstName, clerkUser.lastName]
        .filter(Boolean)
        .join(' ') || 'Outly User'

    const user = await syncClerkUser(userId, name, email)

    return res.status(200).json(user)

  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === 'P2002'
    ) {
      return res.status(409).json({
        error: 'User information conflicts with an existing account'
      })
    }

    console.error('Error synchronizing user:', error)

    return res.status(500).json({
      error: 'Failed to synchronize user'
    })
  }
}
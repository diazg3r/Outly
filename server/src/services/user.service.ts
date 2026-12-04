
import { prisma } from '../lib/prisma.js'

// Retrieve all users
export async function getAllUsers() {
  return prisma.user.findMany()
}

// Create a new user
export async function createUser(name: string, email: string) {
  return prisma.user.create({
    data: {
      name,
      email
    }
  })
}
// Synchronize an authenticated Clerk user
export async function syncClerkUser(
  clerkId: string,
  name: string,
  email: string
) {
  return prisma.user.upsert({
    where: {
      clerkId
    },
    update: {
      name,
      email
    },
    create: {
      clerkId,
      name,
      email
    }
  })
}
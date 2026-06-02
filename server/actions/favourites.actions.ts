"use server"

import prisma from "@/lib/prisma"
import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { revalidatePath } from "next/cache"

async function getUserId(): Promise<string> {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user?.id) throw new Error("Not authenticated")
  return session.user.id
}

export async function getFavourites() {
  try {
    const userId = await getUserId()

    return await prisma.favourite.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    })
  } catch (error) {
    if (error instanceof Error && error.message === "Not authenticated") throw error
    throw new Error("Failed to load favourites.")
  }
}

export async function addFavourite(symbol: string, companyName: string) {
  try {
    const userId = await getUserId()

    await prisma.favourite.upsert({
      where: {
        userId_symbol: {
          userId,
          symbol: symbol.toUpperCase(),
        },
      },
      update: {},
      create: {
        userId,
        symbol: symbol.toUpperCase(),
        companyName,
      },
    })

    revalidatePath("/dashboard")
    revalidatePath("/favourites")
    revalidatePath(`/stock/${symbol.toUpperCase()}`)

    return { success: true }
  } catch (error) {
    if (error instanceof Error && error.message === "Not authenticated") throw error
    throw new Error("Failed to add favourite.")
  }
}

export async function removeFavourite(symbol: string) {
  try {
    const userId = await getUserId()

    await prisma.favourite.deleteMany({
      where: {
        userId,
        symbol: symbol.toUpperCase(),
      },
    })

    revalidatePath("/dashboard")
    revalidatePath("/favourites")
    revalidatePath(`/stock/${symbol.toUpperCase()}`)

    return { success: true }
  } catch (error) {
    if (error instanceof Error && error.message === "Not authenticated") throw error
    throw new Error("Failed to remove favourite.")
  }
}

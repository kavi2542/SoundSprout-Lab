import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)

  const userId = (session?.user as any)?.id

  if (!userId) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    )
  }

  const { postId } = await req.json()

  const existingLike = await prisma.like.findFirst({
    where: {
      postId,
      userId,
    },
  })

  if (existingLike) {
    await prisma.like.delete({
      where: {
        id: existingLike.id,
      },
    })

    return NextResponse.json({
      liked: false,
    })
  }

  await prisma.like.create({
    data: {
      postId,
      userId,
    },
  })

  return NextResponse.json({
    liked: true,
  })
}
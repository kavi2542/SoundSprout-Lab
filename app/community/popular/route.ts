import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function GET() {
  const posts = await prisma.post.findMany({
    where: {
      isVisible: true,
    },

    include: {
      author: {
        select: {
          name: true,
        },
      },

      likes: {
        select: {
          id: true,
        },
      },
    },

    orderBy: {
      likes: {
        _count: "desc",
      },
    },

    take: 4,
  })

  return NextResponse.json(posts)
}
import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { z } from "zod"

const postSchema = z.object({
  title: z.string().min(3, "หัวข้อต้องมีอย่างน้อย 3 ตัวอักษร"),
  content: z.string().min(10, "เนื้อหาต้องมีอย่างน้อย 10 ตัวอักษร"),
})

export async function GET() {
  const session = await getServerSession(authOptions)
  if (!session || (session.user as any).status !== "APPROVED") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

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
  
      comments: {
        where: {
          isVisible: true,
        },
  
        include: {
          author: {
            select: {
              name: true,
            },
          },
        },
  
        orderBy: {
          createdAt: "asc",
        },
      },
  
      likes: {
        select: {
          userId: true,
        },
      },
    },
  
    orderBy: {
      createdAt: "desc",
    },
  })

  return NextResponse.json(posts)
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session || (session.user as any).status !== "APPROVED") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const body = await req.json()
    const data = postSchema.parse(body)

    const post = await prisma.post.create({
      data: {
        ...data,
        authorId: (session.user as any).id,
      },
    })

    return NextResponse.json(post, { status: 201 })
  } catch (e) {
    if (e instanceof z.ZodError) {
      return NextResponse.json({ error: e.issues[0].message }, { status: 400 })
    }
    return NextResponse.json({ error: "เกิดข้อผิดพลาด" }, { status: 500 })
  }
}
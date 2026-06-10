import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { z } from "zod"

const commentSchema = z.object({
  postId: z.string(),
  content: z.string().min(1, "กรุณากรอกความคิดเห็น"),
})

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session || (session.user as any).status !== "APPROVED") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const body = await req.json()
    const data = commentSchema.parse(body)

    const comment = await prisma.comment.create({
      data: {
        ...data,
        authorId: (session.user as any).id,
      },
    })

    return NextResponse.json(comment, { status: 201 })
  } catch (e) {
    if (e instanceof z.ZodError) {
      return NextResponse.json({ error: e.issues[0].message }, { status: 400 })
    }
    return NextResponse.json({ error: "เกิดข้อผิดพลาด" }, { status: 500 })
  }
}
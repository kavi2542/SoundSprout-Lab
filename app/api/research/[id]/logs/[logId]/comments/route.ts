import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

// GET — ดึง comment ทั้งหมด
export async function GET(
  req: NextRequest,
  { params }: { params: { id: string; logId: string } }
) {
  const session = await getServerSession(authOptions)
  if (!session || (session.user as any).status !== "APPROVED") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const comments = await prisma.logComment.findMany({
    where: { logId: params.logId },
    include: { author: { select: { name: true } } },
    orderBy: { createdAt: "asc" },
  })

  return NextResponse.json(comments)
}

// POST — เพิ่ม comment ใหม่
export async function POST(
  req: NextRequest,
  { params }: { params: { id: string; logId: string } }
) {
  const session = await getServerSession(authOptions)
  if (!session || (session.user as any).status !== "APPROVED") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { content } = await req.json()
  if (!content?.trim()) {
    return NextResponse.json({ error: "กรุณากรอกความคิดเห็น" }, { status: 400 })
  }

  const comment = await prisma.logComment.create({
    data: {
      content,
      logId: params.logId,
      authorId: (session.user as any).id,
    },
    include: { author: { select: { name: true } } },
  })

  return NextResponse.json(comment, { status: 201 })
}

// DELETE — ลบ comment
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string; logId: string } }
) {
  const session = await getServerSession(authOptions)
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { commentId } = await req.json()
  const user = session.user as any

  const comment = await prisma.logComment.findUnique({ where: { id: commentId } })
  if (!comment) return NextResponse.json({ error: "ไม่พบ" }, { status: 404 })

  if (comment.authorId !== user.id && user.role !== "ADMIN") {
    return NextResponse.json({ error: "ไม่มีสิทธิ์" }, { status: 403 })
  }

  await prisma.logComment.delete({ where: { id: commentId } })
  return NextResponse.json({ message: "ลบสำเร็จ" })
}
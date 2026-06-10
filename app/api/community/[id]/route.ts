import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

// PATCH — แก้ไขกระทู้
export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions)
  if (!session)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const user = session.user as any
  const post = await prisma.post.findUnique({ where: { id: params.id } })

  if (!post)
    return NextResponse.json({ error: "ไม่พบกระทู้" }, { status: 404 })

  if (post.authorId !== user.id && user.role !== "ADMIN") {
    return NextResponse.json({ error: "ไม่มีสิทธิ์" }, { status: 403 })
  }

  const { title, content } = await req.json()

  const updated = await prisma.post.update({
    where: { id: params.id },
    data: { title, content },
  })

  return NextResponse.json(updated)
}

// DELETE — ลบกระทู้
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions)
  if (!session)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const user = session.user as any
  const post = await prisma.post.findUnique({ where: { id: params.id } })

  if (!post)
    return NextResponse.json({ error: "ไม่พบกระทู้" }, { status: 404 })

  if (post.authorId !== user.id && user.role !== "ADMIN") {
    return NextResponse.json({ error: "ไม่มีสิทธิ์" }, { status: 403 })
  }

  await prisma.comment.deleteMany({ where: { postId: params.id } })
  await prisma.post.delete({ where: { id: params.id } })

  return NextResponse.json({ message: "ลบสำเร็จ" })
}
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { getServerSession } from "next-auth"
import { NextRequest, NextResponse } from "next/server"

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions)
  if (!session || (session.user as any).status !== "APPROVED") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const logs = await prisma.researchLog.findMany({
    where: { researchId: params.id },
    orderBy: { createdAt: "asc" },
  })

  return NextResponse.json(logs)
}

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions)
  if (!session || (session.user as any).status !== "APPROVED") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { growthRate, notes, imageUrl } = await req.json()
  const log = await prisma.researchLog.create({
    data: { growthRate, notes, imageUrl, researchId: params.id },
  })

  return NextResponse.json(log, { status: 201 })
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions)
  if (!session || (session.user as any).status !== "APPROVED") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { logId, growthRate, notes } = await req.json()

  const log = await prisma.researchLog.update({
    where: { id: logId },
    data: { growthRate, notes },
  })

  return NextResponse.json(log)
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions)
  if (!session || (session.user as any).status !== "APPROVED") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { logId } = await req.json()

  await prisma.researchLog.delete({ where: { id: logId } })

  return NextResponse.json({ message: "ลบสำเร็จ" })
}
import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string; logId: string } }
) {
  const session = await getServerSession(authOptions)
  if (!session || (session.user as any).status !== "APPROVED") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const log = await prisma.researchLog.findUnique({
    where: { id: params.logId },
  })

  if (!log) {
    return NextResponse.json({ error: "ไม่พบข้อมูล" }, { status: 404 })
  }

  return NextResponse.json(log)
}
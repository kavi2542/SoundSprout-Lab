import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions)
  if (!session || (session.user as any).status !== "APPROVED") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const research = await prisma.research.findUnique({
    where: { id: params.id },
    include: { author: { select: { name: true } } },
  })

  if (!research) {
    return NextResponse.json({ error: "ไม่พบข้อมูล" }, { status: 404 })
  }

  return NextResponse.json(research)
}
export async function PATCH(
    req: NextRequest,
    { params }: { params: { id: string } }
  ) {
    const session = await getServerSession(authOptions)
    if (!session || (session.user as any).status !== "APPROVED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
  
    const body = await req.json()
  
    const research = await prisma.research.update({
      where: { id: params.id },
      data: {
        plantType: body.plantType,
        morseCode: body.morseCode,
        growthRate: body.growthRate,
        notes: body.notes,
      },
      include: { author: { select: { name: true } } },
    })
  
    return NextResponse.json(research)
  }
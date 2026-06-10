import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { z } from "zod"

const researchSchema = z.object({
  plantType: z.string().min(1, "กรุณาระบุชนิดพืช"),
  morseCode: z.string().min(1, "กรุณาระบุรหัสเสียง"),
  growthRate: z.number().min(0).max(100),
  notes: z.string().optional(),
})

// GET /api/research — ค้นหางานวิจัย
export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session || (session.user as any).status !== "APPROVED") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { searchParams } = new URL(req.url)
  const plantType = searchParams.get("plantType")
  const morseCode = searchParams.get("morseCode")

  const researches = await prisma.research.findMany({
    where: {
      ...(plantType && { plantType: { contains: plantType, mode: "insensitive" } }),
      ...(morseCode && { morseCode: { contains: morseCode, mode: "insensitive" } }),
    },
    include: { author: { select: { name: true } } },
    orderBy: { createdAt: "desc" },
  })

  return NextResponse.json(researches)
}

// POST /api/research — บันทึกผลใหม่
export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session || (session.user as any).status !== "APPROVED") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const body = await req.json()
    const data = researchSchema.parse(body)

    const research = await prisma.research.create({
      data: {
        ...data,
        authorId: (session.user as any).id,
      },
    })

    return NextResponse.json(research, { status: 201 })
  } catch (e) {
    if (e instanceof z.ZodError) {
      return NextResponse.json({ error: e.issues[0].message }, { status: 400 })
    }
    return NextResponse.json({ error: "เกิดข้อผิดพลาด" }, { status: 500 })
  }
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
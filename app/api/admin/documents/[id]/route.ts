import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json()

    const doc = await prisma.document.update({
      where: {
        id: params.id,
      },
      data: {
        status: body.status,
      },
    })

    return NextResponse.json(doc)
  } catch (error) {
    console.error(error)

    return NextResponse.json(
      { error: "อัปเดตสถานะไม่สำเร็จ" },
      { status: 500 }
    )
  }
}
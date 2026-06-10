import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  const researches = await prisma.research.findMany({
    select: {
      morseCode: true,
    },
  })

  return NextResponse.json(researches)
}
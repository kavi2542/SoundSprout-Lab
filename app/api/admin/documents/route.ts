import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  const docs = await prisma.document.findMany({
    where: {
      status: "PENDING",
    },
    orderBy: {
      createdAt: "desc",
    },
  })

  return NextResponse.json(docs)
}

export async function PATCH(req: Request) {
  const body = await req.json()

  const doc = await prisma.document.update({
    where: {
      id: body.documentId,
    },
    data: {
      status: body.status,
    },
  })

  return NextResponse.json(doc)
}
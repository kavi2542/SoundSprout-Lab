import { prisma } from "@/lib/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth" // 👈 สำคัญมาก

export async function GET() {
  const session = await getServerSession(authOptions)

  if (!session?.user?.email) {
    return Response.json([], { status: 401 })
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  })

  if (!user) {
    return Response.json([], { status: 404 })
  }

  const data = await prisma.research.findMany({
    where: { authorId: user.id },
  })

  return Response.json(data)
}
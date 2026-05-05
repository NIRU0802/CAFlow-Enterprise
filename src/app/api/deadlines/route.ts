import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { getSession } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const deadlines = await prisma.deadline.findMany({
      orderBy: { dueDate: "asc" },
      include: {
        client: { select: { name: true } },
      },
    })

    return NextResponse.json({ deadlines })
  } catch (error) {
    console.error("Get deadlines error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
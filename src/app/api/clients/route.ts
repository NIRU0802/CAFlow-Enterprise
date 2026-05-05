import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { getSession, logActivity } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const clients = await prisma.client.findMany({
      orderBy: { name: "asc" },
    })

    return NextResponse.json({ clients })
  } catch (error) {
    console.error("Get clients error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: "Unauthorized - Please login again" }, { status: 401 })
    }

    const data = await request.json()

    if (!data.name || !data.pan || !data.mobile) {
      return NextResponse.json({ error: "Name, PAN, and Mobile are required" }, { status: 400 })
    }

    const client = await prisma.client.create({
      data: {
        name: data.name,
        businessName: data.businessName,
        clientType: data.clientType || "INDIVIDUAL",
        pan: data.pan.toUpperCase(),
        gstin: data.gstin?.toUpperCase(),
        cin: data.cin?.toUpperCase(),
        mobile: data.mobile,
        email: data.email,
        address: data.address,
        monthlyFee: data.monthlyFee ? parseFloat(data.monthlyFee) : null,
        tags: JSON.stringify(data.tags || []),
        notes: data.notes,
      },
    })

    if (session?.id) {
      await logActivity(session.id, "CREATE", "Client", client.id, {
        name: client.name,
        pan: client.pan,
      })
    }

    return NextResponse.json({ client })
  } catch (error: any) {
    console.error("Create client error:", error)
    if (error?.code === 'P2002') {
      return NextResponse.json(
        { error: "A client with this PAN already exists" },
        { status: 400 }
      )
    }
    return NextResponse.json(
      { error: error?.message || "Internal server error" },
      { status: 500 }
    )
  }
}
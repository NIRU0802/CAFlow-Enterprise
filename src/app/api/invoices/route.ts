import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { getSession } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const invoices = await prisma.invoice.findMany({
      orderBy: { issueDate: "desc" },
      include: {
        client: { select: { name: true } },
      },
    })

    return NextResponse.json({ invoices })
  } catch (error) {
    console.error("Get invoices error:", error)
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
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const data = await request.json()

    const year = new Date().getFullYear()
    const month = String(new Date().getMonth() + 1).padStart(2, "0")
    const count = await prisma.invoice.count()
    const invoiceNumber = `INV/${year}${month}/${String(count + 1).padStart(4, "0")}`

    const subtotal = data.items.reduce(
      (sum: number, item: { amount: number }) => sum + item.amount,
      0
    )
    const taxAmount = subtotal * 0.18
    const total = subtotal + taxAmount

    const invoice = await prisma.invoice.create({
      data: {
        invoiceNumber,
        clientId: data.clientId,
        issueDate: new Date(),
        dueDate: new Date(data.dueDate),
        status: data.status || "DRAFT",
        subtotal,
        taxAmount,
        total,
        items: JSON.stringify(data.items),
        notes: data.notes,
      },
    })

    return NextResponse.json({ invoice })
  } catch (error) {
    console.error("Create invoice error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
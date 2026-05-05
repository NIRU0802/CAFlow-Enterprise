import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { getSession } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    const totalClients = await prisma.client.count()
    const activeClients = await prisma.client.count({ where: { isActive: true } })
    const pendingFilings = await prisma.deadline.count({ where: { status: { in: ["PENDING", "IN_PROGRESS"] } } })
    const dueToday = await prisma.deadline.count({
      where: {
        dueDate: {
          gte: today,
          lt: tomorrow,
        },
        status: { not: "COMPLETED" },
      },
    })
    const overdueTasks = await prisma.task.count({
      where: {
        dueDate: { lt: today },
        status: { not: "COMPLETED" },
      },
    })
    const unpaidInvoices = await prisma.invoice.count({
      where: { status: { in: ["SENT", "OVERDUE"] } },
    })
    const monthlyCollectionsAgg = await prisma.payment.aggregate({
      where: {
        paymentDate: {
          gte: new Date(today.getFullYear(), today.getMonth(), 1),
        },
      },
      _sum: { amount: true },
    })
    const pendingDocs = await prisma.document.count({
      where: { category: "OTHER" },
    })
    const invoices = await prisma.invoice.findMany({
      where: {
        status: { in: ["SENT", "OVERDUE"] },
      },
      select: { total: true },
    })

    const unpaidAmount = invoices.reduce((sum, inv) => sum + inv.total, 0)

    const stats = {
      totalClients,
      activeClients,
      pendingFilings,
      dueToday,
      overdueTasks,
      unpaidInvoices: unpaidInvoices,
      monthlyCollections: monthlyCollectionsAgg._sum.amount || 0,
      pendingDocs,
    }

    const revenueData = []
    for (let i = 5; i >= 0; i--) {
      const date = new Date()
      date.setMonth(date.getMonth() - i)
      const monthStart = new Date(date.getFullYear(), date.getMonth(), 1)
      const monthEnd = new Date(date.getFullYear(), date.getMonth() + 1, 0)

      const revenueAgg = await prisma.payment.aggregate({
        where: {
          paymentDate: { gte: monthStart, lte: monthEnd },
        },
        _sum: { amount: true },
      })

      revenueData.push({
        month: date.toLocaleString("en-IN", { month: "short" }),
        revenue: revenueAgg._sum.amount || 0,
      })
    }

    const taskData = [
      { name: "GST", completed: 45, pending: 12 },
      { name: "TDS", completed: 38, pending: 8 },
      { name: "ITR", completed: 52, pending: 15 },
      { name: "ROC", completed: 12, pending: 4 },
      { name: "Audit", completed: 8, pending: 6 },
    ]

    return NextResponse.json({
      stats,
      revenueData,
      taskData,
    })
  } catch (error) {
    console.error("Dashboard stats error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
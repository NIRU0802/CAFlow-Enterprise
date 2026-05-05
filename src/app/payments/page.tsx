"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/components/providers/auth-provider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DollarSign, ArrowDownLeft } from "lucide-react"
import { formatCurrency, formatDate } from "@/lib/utils"

interface Payment {
  id: string
  amount: number
  paymentDate: string
  paymentMode: string
  reference: string | null
  invoice: { invoiceNumber: string }
  client: { name: string }
}

export default function PaymentsPage() {
  const router = useRouter()
  const { user, loading } = useAuth()
  const [payments, setPayments] = useState<Payment[]>([])

  useEffect(() => {
    if (!loading && !user) router.push("/login")
  }, [user, loading, router])

  useEffect(() => {
    if (user) fetchPayments()
  }, [user])

  async function fetchPayments() {
    try {
      const res = await fetch("/api/payments")
      if (res.ok) {
        const data = await res.json()
        setPayments(data.payments)
      }
    } catch (e) {
      console.error("Failed to fetch payments:", e)
    }
  }

  const totalReceived = payments.reduce((sum, p) => sum + p.amount, 0)

  if (loading || !user) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-700"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Payments</h1>
        <p className="text-slate-500">Payment collection tracking</p>
      </div>

      <Card>
        <CardContent className="flex items-center gap-4 p-4">
          <div className="rounded-lg bg-green-100 p-2">
            <ArrowDownLeft className="h-5 w-5 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-slate-500">Total Received</p>
            <p className="text-xl font-semibold">{formatCurrency(totalReceived)}</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Payment History</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Invoice</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Mode</TableHead>
                <TableHead>Reference</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {payments.map((payment) => (
                <TableRow key={payment.id}>
                  <TableCell>{formatDate(payment.paymentDate)}</TableCell>
                  <TableCell>{payment.invoice.invoiceNumber}</TableCell>
                  <TableCell>{payment.client.name}</TableCell>
                  <TableCell className="font-medium">
                    {formatCurrency(payment.amount)}
                  </TableCell>
                  <TableCell>{payment.paymentMode}</TableCell>
                  <TableCell>{payment.reference || "-"}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
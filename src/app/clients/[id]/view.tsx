"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge, Avatar, AvatarFallback } from "@/components/ui/misc"
import { ArrowLeft, Mail, Phone, Building, Edit } from "lucide-react"
import { getInitials, formatCurrency, CLIENT_TYPE_LABELS } from "@/lib/utils"

interface Client {
  id: string
  name: string
  businessName: string | null
  clientType: string
  pan: string
  gstin: string | null
  mobile: string
  email: string | null
  address: string | null
  monthlyFee: number | null
  isActive: boolean
  assignedTo: { name: string } | null
  createdAt: string
}

export function ClientDetailView({ client }: { client: Client }) {
  const router = useRouter()

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.push("/clients")}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-slate-900">{client.name}</h1>
          {client.businessName && (
            <p className="text-slate-500">{client.businessName}</p>
          )}
        </div>
        <div className="flex gap-2">
          <Button onClick={() => router.push(`/clients/${client.id}/edit`)} className="gap-2">
            <Edit className="h-4 w-4" />
            Edit
          </Button>
          <Button 
            variant="outline" 
            className="gap-2 text-red-600 border-red-200 hover:bg-red-50"
            onClick={async () => {
              if (confirm("Are you sure you want to delete this client?")) {
                const response = await fetch(`/api/clients/${client.id}`, { method: "DELETE" })
                if (response.ok) {
                  router.push("/clients")
                }
              }
            }}
          >
            Delete
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Client Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16">
                <AvatarFallback className="text-lg">
                  {getInitials(client.name)}
                </AvatarFallback>
              </Avatar>
              <div>
                <Badge variant="status" status={client.isActive ? "ACTIVE" : "INACTIVE"}>
                  {client.isActive ? "Active" : "Inactive"}
                </Badge>
                <p className="text-sm text-slate-500 mt-1">
                  {CLIENT_TYPE_LABELS[client.clientType] || client.clientType}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Building className="h-4 w-4 text-slate-400" />
                <span className="text-sm">PAN: <span className="font-mono">{client.pan}</span></span>
              </div>
              {client.gstin && (
                <div className="flex items-center gap-2">
                  <Building className="h-4 w-4 text-slate-400" />
                  <span className="text-sm">GSTIN: <span className="font-mono">{client.gstin}</span></span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Contact Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-slate-400" />
              <span className="text-sm">{client.mobile}</span>
            </div>
            {client.email && (
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-slate-400" />
                <span className="text-sm">{client.email}</span>
              </div>
            )}
            {client.address && (
              <div className="text-sm text-slate-600">
                <p>{client.address}</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Financial Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p className="text-sm text-slate-500">Monthly Fee</p>
              <p className="text-2xl font-bold">
                {client.monthlyFee ? formatCurrency(client.monthlyFee) : "Not set"}
              </p>
            </div>
          </CardContent>
        </Card>

          <Card>
            <CardHeader>
              <CardTitle>Client Info</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-slate-400">
                Client since {new Date(client.createdAt).toLocaleDateString()}
              </p>
            </CardContent>
          </Card>
      </div>
    </div>
  )
}

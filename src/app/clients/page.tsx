"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/components/providers/auth-provider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select } from "@/components/ui/select"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge, Avatar, AvatarFallback } from "@/components/ui/misc"
import {
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Phone,
  Mail,
  Building,
} from "lucide-react"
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
  monthlyFee: number | null
  isActive: boolean
  assignedTo: { name: string } | null
}

export default function ClientsPage() {
  const router = useRouter()
  const { user, loading } = useAuth()
  const [clients, setClients] = useState<Client[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")
  const [loadingData, setLoadingData] = useState(true)

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login")
    }
  }, [user, loading, router])

  useEffect(() => {
    if (user) {
      fetchClients()
    }
  }, [user])

  async function fetchClients() {
    setLoadingData(true)
    try {
      const response = await fetch("/api/clients")
      if (response.ok) {
        const data = await response.json()
        setClients(data.clients)
      }
    } catch (error) {
      console.error("Failed to fetch clients:", error)
    } finally {
      setLoadingData(false)
    }
  }

  const filteredClients = clients.filter((client) => {
    const matchesSearch =
      searchTerm === "" ||
      client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.pan.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (client.businessName?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false)

    const matchesType = filterType === "all" || client.clientType === filterType
    const matchesStatus =
      filterStatus === "all" ||
      (filterStatus === "active" && client.isActive) ||
      (filterStatus === "inactive" && !client.isActive)

    return matchesSearch && matchesType && matchesStatus
  })

  if (loading || !user) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-700"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Clients</h1>
          <p className="text-slate-500">Manage your client relationships</p>
        </div>
        <Button
          onClick={() => router.push("/clients/new")}
          className="gap-2"
        >
          <Plus className="h-4 w-4" />
          Add Client
        </Button>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-4">
            <div className="relative flex-1 min-w-64">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input
                placeholder="Search by name, PAN, or business..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select
              options={[
                { value: "all", label: "All Types" },
                { value: "INDIVIDUAL", label: "Individual" },
                { value: "PROPRIETORSHIP", label: "Proprietorship" },
                { value: "PVT_LTD", label: "Pvt Ltd" },
                { value: "PUBLIC_LTD", label: "Public Ltd" },
                { value: "LLP", label: "LLP" },
                { value: "PARTNERSHIP", label: "Partnership" },
              ]}
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-40"
            />
            <Select
              options={[
                { value: "all", label: "All Status" },
                { value: "active", label: "Active" },
                { value: "inactive", label: "Inactive" },
              ]}
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-40"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">
            Clients ({filteredClients.length})
          </CardTitle>
          <CardDescription>
            Showing {filteredClients.length} of {clients.length} clients
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loadingData ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-700"></div>
            </div>
          ) : filteredClients.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <Building className="h-12 w-12 text-slate-300" />
              <p className="mt-4 text-slate-500">No clients found</p>
              <Button
                onClick={() => router.push("/clients/new")}
                variant="outline"
                className="mt-4"
              >
                Add your first client
              </Button>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Client</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>PAN</TableHead>
                  <TableHead>GSTIN</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Monthly Fee</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredClients.map((client) => (
                  <TableRow
                    key={client.id}
                    className="cursor-pointer hover:bg-slate-50"
                    onClick={() => router.push(`/clients/${client.id}`)}
                  >
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9">
                          <AvatarFallback>
                            {getInitials(client.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{client.name}</p>
                          {client.businessName && (
                            <p className="text-xs text-slate-500">
                              {client.businessName}
                            </p>
                          )}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm">
                        {CLIENT_TYPE_LABELS[client.clientType] || client.clientType}
                      </span>
                    </TableCell>
                    <TableCell className="font-mono text-sm">
                      {client.pan}
                    </TableCell>
                    <TableCell className="font-mono text-sm">
                      {client.gstin || "-"}
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col text-sm">
                        <span className="flex items-center gap-1">
                          <Phone className="h-3 w-3 text-slate-400" />
                          {client.mobile}
                        </span>
                        {client.email && (
                          <span className="flex items-center gap-1 text-slate-500">
                            <Mail className="h-3 w-3" />
                            {client.email}
                          </span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      {client.monthlyFee
                        ? formatCurrency(client.monthlyFee)
                        : "-"}
                    </TableCell>
                    <TableCell>
                      <Badge variant="status" status={client.isActive ? "ACTIVE" : "INACTIVE"}>
                        {client.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
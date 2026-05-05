"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/components/providers/auth-provider"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Database, RotateCcw, Download, AlertTriangle } from "lucide-react"

export default function BackupPage() {
  const router = useRouter()
  const { user, loading } = useAuth()
  const [backingUp, setBackingUp] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  useEffect(() => {
    if (!loading && !user) router.push("/login")
  }, [user, loading, router])

  async function createBackup() {
    setBackingUp(true)
    setMessage(null)
    try {
      const res = await fetch("/api/backup", { method: "POST" })
      const data = await res.json()
      if (res.ok) {
        setMessage({ type: "success", text: `Backup created: ${data.backup}` })
      } else {
        setMessage({ type: "error", text: data.error || "Backup failed" })
      }
    } catch (e) {
      setMessage({ type: "error", text: "Backup failed" })
    } finally {
      setBackingUp(false)
    }
  }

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
        <h1 className="text-2xl font-bold text-slate-900">Backup & Restore</h1>
        <p className="text-slate-500">Database backup management</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Database className="h-5 w-5" />
            Create Backup
          </CardTitle>
          <CardDescription>
            Create a backup of your database. Backups are stored in caflow-data/backups/
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <Button onClick={createBackup} disabled={backingUp} className="gap-2">
              {backingUp ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              ) : (
                <RotateCcw className="h-4 w-4" />
              )}
              {backingUp ? "Creating..." : "Create Backup Now"}
            </Button>
            {message && (
              <span
                className={`text-sm ${
                  message.type === "success" ? "text-green-600" : "text-red-600"
                }`}
              >
                {message.text}
              </span>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Restore Backup
          </CardTitle>
          <CardDescription>
            WARNING: Restoring a backup will overwrite all current data.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            Restore from Backup
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Backup Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <p>
              <span className="font-medium">Data Directory:</span> ./caflow-data/
            </p>
            <p>
              <span className="font-medium">Database:</span> caflow-data/caflow.db
            </p>
            <p>
              <span className="font-medium">Backups Kept:</span> Last 10 backups
            </p>
            <p className="text-slate-500">
              Note: Backups are stored locally. For production, configure external
              drive backup.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
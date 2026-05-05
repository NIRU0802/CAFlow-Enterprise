import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { getSession } from "@/lib/auth"
import fs from "fs"
import path from "path"

export async function POST(request: NextRequest) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const dataDir = process.env.DATA_DIR || "./caflow-data"
    const backupDir = path.join(dataDir, "backups")

    // Ensure backup directory exists
    if (!fs.existsSync(backupDir)) {
      fs.mkdirSync(backupDir, { recursive: true })
    }

    const timestamp = new Date().toISOString().replace(/[:.]/g, "-")
    const backupFilename = `caflow-backup-${timestamp}.db`
    const backupPath = path.join(backupDir, backupFilename)

    const dbPath = path.join(dataDir, "caflow.db")

    if (fs.existsSync(dbPath)) {
      fs.copyFileSync(dbPath, backupPath)
    }

    // Keep only last 10 backups
    const backups = fs.readdirSync(backupDir)
      .filter(f => f.startsWith("caflow-backup-") && f.endsWith(".db"))
      .sort()
      .reverse()

    while (backups.length > 10) {
      const oldBackup = backups.pop()
      if (oldBackup) {
        fs.unlinkSync(path.join(backupDir, oldBackup))
      }
    }

    return NextResponse.json({
      success: true,
      backup: backupFilename,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Backup error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
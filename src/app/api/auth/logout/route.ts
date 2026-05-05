import { NextRequest, NextResponse } from "next/server"
import { clearSession, logActivity, getSession } from "@/lib/auth"

export async function POST(request: NextRequest) {
  try {
    const session = await getSession()
    if (session) {
      await logActivity(session.id, "LOGOUT", "User", session.id)
    }
    await clearSession()
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Logout error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
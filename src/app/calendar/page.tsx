"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/components/providers/auth-provider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/misc"
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Plus } from "lucide-react"

interface Deadline {
  id: string
  title: string
  type: string
  dueDate: string
  status: string
  client: { name: string }
}

export default function CalendarPage() {
  const router = useRouter()
  const { user, loading } = useAuth()
  const [deadlines, setDeadlines] = useState<Deadline[]>([])
  const [currentDate, setCurrentDate] = useState(new Date())
  const [view, setView] = useState<"month" | "week">("month")

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login")
    }
  }, [user, loading, router])

  useEffect(() => {
    if (user) {
      fetchDeadlines()
    }
  }, [user])

  async function fetchDeadlines() {
    try {
      const response = await fetch("/api/deadlines")
      if (response.ok) {
        const data = await response.json()
        setDeadlines(data.deadlines)
      }
    } catch (error) {
      console.error("Failed to fetch deadlines:", error)
    }
  }

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDay = firstDay.getDay()

    const days = []
    for (let i = 0; i < startingDay; i++) {
      days.push(null)
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i))
    }
    return days
  }

  const getDeadlinesForDate = (date: Date | null) => {
    if (!date) return []
    return deadlines.filter((d) => {
      const dueDate = new Date(d.dueDate)
      return (
        dueDate.getDate() === date.getDate() &&
        dueDate.getMonth() === date.getMonth() &&
        dueDate.getFullYear() === date.getFullYear()
      )
    })
  }

  if (loading || !user) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-700"></div>
      </div>
    )
  }

  const days = getDaysInMonth(currentDate)
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Calendar</h1>
          <p className="text-slate-500">Compliance deadline calendar</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={() => {
            const newDate = new Date(currentDate)
            newDate.setMonth(newDate.getMonth() - 1)
            setCurrentDate(newDate)
          }}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-lg font-medium min-w-32 text-center">
            {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
          </span>
          <Button variant="outline" size="icon" onClick={() => {
            const newDate = new Date(currentDate)
            newDate.setMonth(newDate.getMonth() + 1)
            setCurrentDate(newDate)
          }}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-px bg-slate-200 rounded-lg overflow-hidden">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div key={day} className="bg-slate-50 p-2 text-center text-sm font-medium text-slate-500">
            {day}
          </div>
        ))}
        {days.map((date, index) => {
          const dayDeadlines = getDeadlinesForDate(date)
          const today = new Date()
          const isToday = date &&
            date.getDate() === today.getDate() &&
            date.getMonth() === today.getMonth() &&
            date.getFullYear() === today.getFullYear()

          return (
            <div
              key={index}
              className={`bg-white min-h-24 p-1 ${!date ? "bg-slate-50" : ""}`}
            >
              {date && (
                <>
                  <div className={`text-sm mb-1 ${isToday ? "font-bold text-teal-700" : ""}`}>
                    {date.getDate()}
                  </div>
                  <div className="space-y-1">
                    {dayDeadlines.slice(0, 3).map((deadline) => (
                      <div
                        key={deadline.id}
                        className={`text-xs p-1 rounded truncate cursor-pointer ${
                          deadline.status === "COMPLETED"
                            ? "bg-green-100 text-green-800"
                            : deadline.status === "OVERDUE"
                            ? "bg-red-100 text-red-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        <span className="font-medium">{deadline.type}</span>
                      </div>
                    ))}
                    {dayDeadlines.length > 3 && (
                      <div className="text-xs text-slate-500">
                        +{dayDeadlines.length - 3} more
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          )
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Upcoming Deadlines</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {deadlines
              .filter((d) => d.status !== "COMPLETED")
              .slice(0, 10)
              .map((deadline) => (
                <div
                  key={deadline.id}
                  className="flex items-center justify-between rounded-lg border border-slate-200 p-3"
                >
                  <div className="flex items-center gap-3">
                    <CalendarIcon className="h-5 w-5 text-slate-400" />
                    <div>
                      <p className="font-medium">{deadline.title}</p>
                      <p className="text-sm text-slate-500">
                        {deadline.client.name} - {deadline.type}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-slate-500">
                      {new Date(deadline.dueDate).toLocaleDateString("en-IN")}
                    </span>
                    <Badge variant="status" status={deadline.status}>
                      {deadline.status}
                    </Badge>
                  </div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
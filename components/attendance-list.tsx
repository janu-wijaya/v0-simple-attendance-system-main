"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { List, Calendar } from "lucide-react"
import { Spinner } from "@/components/ui/spinner"

interface Attendance {
  id: number
  user_id: string
  user_name: string
  check_in: string
  check_out: string | null
  notes: string | null
}

export function AttendanceList() {
  const [attendances, setAttendances] = useState<Attendance[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchAttendances()
  }, [])

  const fetchAttendances = async () => {
    try {
      const response = await fetch("/api/attendance")
      const data = await response.json()
      setAttendances(data)
    } catch (error) {
      console.error("Error fetching attendances:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const calculateDuration = (checkIn: string, checkOut: string | null) => {
    if (!checkOut) return "-"
    const start = new Date(checkIn)
    const end = new Date(checkOut)
    const diff = end.getTime() - start.getTime()
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
    return `${hours}j ${minutes}m`
  }

  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-6">
        <List className="w-6 h-6 text-indigo-600" />
        <h2 className="text-2xl font-semibold text-gray-900">Riwayat Absensi</h2>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center py-12">
          <Spinner className="w-8 h-8" />
        </div>
      ) : attendances.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <Calendar className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>Belum ada data absensi</p>
        </div>
      ) : (
        <div className="space-y-3 max-h-[500px] overflow-y-auto">
          {attendances.map((attendance) => (
            <div key={attendance.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-semibold text-gray-900">{attendance.user_name}</h3>
                  <p className="text-sm text-gray-500">ID: {attendance.user_id}</p>
                </div>
                <span className="text-xs font-medium px-2 py-1 rounded-full bg-blue-100 text-blue-700">
                  {calculateDuration(attendance.check_in, attendance.check_out)}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="text-gray-500">Check In:</span>
                  <p className="font-medium text-green-600">{formatDateTime(attendance.check_in)}</p>
                </div>
                <div>
                  <span className="text-gray-500">Check Out:</span>
                  <p className="font-medium text-red-600">
                    {attendance.check_out ? formatDateTime(attendance.check_out) : "Belum check out"}
                  </p>
                </div>
              </div>

              {attendance.notes && <p className="mt-2 text-sm text-gray-600 italic">{attendance.notes}</p>}
            </div>
          ))}
        </div>
      )}
    </Card>
  )
}

"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Clock, LogIn, LogOut } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function AttendanceForm() {
  const [userId, setUserId] = useState("")
  const [userName, setUserName] = useState("")
  const [notes, setNotes] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  const handleCheckIn = async () => {
    if (!userId || !userName) {
      toast({
        title: "Error",
        description: "Mohon isi User ID dan Nama",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch("/api/attendance/check-in", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, userName, notes }),
      })

      const data = await response.json()

      if (response.ok) {
        toast({
          title: "Berhasil!",
          description: "Check-in berhasil dicatat",
        })
        setNotes("")
        window.location.reload()
      } else {
        toast({
          title: "Error",
          description: data.error || "Gagal melakukan check-in",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Terjadi kesalahan",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleCheckOut = async () => {
    if (!userId) {
      toast({
        title: "Error",
        description: "Mohon isi User ID",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch("/api/attendance/check-out", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, notes }),
      })

      const data = await response.json()

      if (response.ok) {
        toast({
          title: "Berhasil!",
          description: "Check-out berhasil dicatat",
        })
        setNotes("")
        window.location.reload()
      } else {
        toast({
          title: "Error",
          description: data.error || "Gagal melakukan check-out",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Terjadi kesalahan",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-6">
        <Clock className="w-6 h-6 text-blue-600" />
        <h2 className="text-2xl font-semibold text-gray-900">Absensi Hari Ini</h2>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">User ID</label>
          <Input placeholder="Masukkan User ID" value={userId} onChange={(e) => setUserId(e.target.value)} />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
          <Input placeholder="Masukkan nama lengkap" value={userName} onChange={(e) => setUserName(e.target.value)} />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Catatan (Opsional)</label>
          <Textarea
            placeholder="Tambahkan catatan..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
          />
        </div>

        <div className="flex gap-3">
          <Button onClick={handleCheckIn} disabled={isLoading} className="flex-1 bg-green-600 hover:bg-green-700">
            <LogIn className="w-4 h-4 mr-2" />
            Check In
          </Button>
          <Button
            onClick={handleCheckOut}
            disabled={isLoading}
            variant="outline"
            className="flex-1 border-red-600 text-red-600 hover:bg-red-50 bg-transparent"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Check Out
          </Button>
        </div>
      </div>
    </Card>
  )
}

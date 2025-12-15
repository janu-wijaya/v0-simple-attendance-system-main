import { AttendanceForm } from "@/components/attendance-form"
import { AttendanceList } from "@/components/attendance-list"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Sistem Absensi</h1>
          <p className="text-gray-600">Catat kehadiran Anda dengan mudah dan cepat</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <AttendanceForm />
          <AttendanceList />
        </div>
      </div>
    </main>
  )
}

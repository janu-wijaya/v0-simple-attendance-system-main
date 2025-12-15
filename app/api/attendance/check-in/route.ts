import { neon } from "@neondatabase/serverless"
import { NextResponse } from "next/server"

const sql = neon(process.env.DATABASE_URL!)

export async function POST(request: Request) {
  try {
    const { userId, userName, notes } = await request.json()

    if (!userId || !userName) {
      return NextResponse.json({ error: "User ID and Name are required" }, { status: 400 })
    }

    // Check if user already checked in today without checking out
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const existingCheckIn = await sql`
      SELECT * FROM attendance 
      WHERE user_id = ${userId} 
      AND check_in >= ${today.toISOString()}
      AND check_out IS NULL
    `

    if (existingCheckIn.length > 0) {
      return NextResponse.json(
        { error: "Anda sudah check-in hari ini. Silakan check-out terlebih dahulu." },
        { status: 400 },
      )
    }

    const result = await sql`
      INSERT INTO attendance (user_id, user_name, notes)
      VALUES (${userId}, ${userName}, ${notes || null})
      RETURNING *
    `

    return NextResponse.json(result[0])
  } catch (error) {
    console.error("[v0] Error during check-in:", error)
    return NextResponse.json({ error: "Failed to check in" }, { status: 500 })
  }
}

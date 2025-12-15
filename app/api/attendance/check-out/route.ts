import { neon } from "@neondatabase/serverless"
import { NextResponse } from "next/server"

const sql = neon(process.env.DATABASE_URL!)

export async function POST(request: Request) {
  try {
    const { userId, notes } = await request.json()

    if (!userId) {
      return NextResponse.json({ error: "User ID is required" }, { status: 400 })
    }

    // Find the latest check-in without check-out
    const latestCheckIn = await sql`
      SELECT * FROM attendance 
      WHERE user_id = ${userId} 
      AND check_out IS NULL
      ORDER BY check_in DESC
      LIMIT 1
    `

    if (latestCheckIn.length === 0) {
      return NextResponse.json(
        { error: "Tidak ada check-in aktif. Silakan check-in terlebih dahulu." },
        { status: 400 },
      )
    }

    const result = await sql`
      UPDATE attendance 
      SET check_out = NOW(),
          notes = CASE 
            WHEN notes IS NULL THEN ${notes || null}
            ELSE notes || ' | ' || ${notes || ""}
          END
      WHERE id = ${latestCheckIn[0].id}
      RETURNING *
    `

    return NextResponse.json(result[0])
  } catch (error) {
    console.error("[v0] Error during check-out:", error)
    return NextResponse.json({ error: "Failed to check out" }, { status: 500 })
  }
}

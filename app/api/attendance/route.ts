import { neon } from "@neondatabase/serverless"
import { NextResponse } from "next/server"

const sql = neon(process.env.DATABASE_URL!)

export async function GET() {
  try {
    const result = await sql`
      SELECT * FROM attendance 
      ORDER BY check_in DESC 
      LIMIT 50
    `
    return NextResponse.json(result)
  } catch (error) {
    console.error("[v0] Error fetching attendances:", error)
    return NextResponse.json({ error: "Failed to fetch attendances" }, { status: 500 })
  }
}

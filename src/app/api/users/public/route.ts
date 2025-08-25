import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const query = `
      SELECT 
        u.id,
        up.name,
        up.position,
        up.message,
        up.image_path
      FROM users u
      JOIN user_profiles up ON u.id = up.user_id
      WHERE u.is_public = true
      ORDER BY up.name ASC
    `;

    const { rows } = await pool.query(query);
    return NextResponse.json(rows);
  } catch (error) {
    console.error("Error fetching public members:", error);
    return NextResponse.json(
      { error: "メンバー情報の取得に失敗しました" },
      { status: 500 }
    );
  }
}

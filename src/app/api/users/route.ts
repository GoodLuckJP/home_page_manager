import pool from "@/lib/db";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  try {
    const query = `
      SELECT u.id, u.email, u.role, u.is_active, u.is_public,
             up.name, up.position
      FROM users u
      LEFT JOIN user_profiles up ON u.id = up.user_id
    `;
    const { rows } = await pool.query(query);
    return NextResponse.json(rows);
  } catch (error) {
    console.error("ユーザー一覧の取得エラー:", error);
    return NextResponse.json(
      { error: "ユーザー一覧の取得に失敗しました" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, email, password, position, role, isActive } = body;

  try {
    await pool.query("BEGIN");
    if (password) {
      const hashedPassword = await bcrypt.hash(password, 10);
      const { rows } = await pool.query(
        "INSERT INTO users (email, password, role, is_active) VALUES ($1, $2, $3, $4) RETURNING id",
        [email, hashedPassword, role, isActive]
      );
      await pool.query(
        "INSERT INTO user_profiles (user_id, name, position) VALUES ($1, $2, $3)",
        [rows[0].id, name, position]
      );
    } else {
      const { rows } = await pool.query(
        "INSERT INTO users (email, role, is_active) VALUES ($1, $2, $3) RETURNING id",
        [email, role, isActive]
      );
      await pool.query(
        "INSERT INTO user_profiles (user_id, name, position) VALUES ($1, $2, $3)",
        [rows[0].id, name, position]
      );
    }
    await pool.query("COMMIT");
    return NextResponse.json({ message: "データが保存されました" });
  } catch (error) {
    console.error("エラー:", error);
    return NextResponse.json({ error: "処理に失敗しました" }, { status: 500 });
  }
}

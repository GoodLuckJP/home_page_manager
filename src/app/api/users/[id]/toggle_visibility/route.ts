import pool from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  try {
    if (!id) {
      return NextResponse.json(
        { error: "IDが指定されていません" },
        { status: 400 }
      );
    }

    // 現在の公開状態を取得して反転させる
    const query = `
      UPDATE users
      SET is_public = NOT is_public
      WHERE id = $1
      RETURNING is_public
    `;

    const { rows } = await pool.query(query, [id]);

    if (rows.length === 0) {
      return NextResponse.json(
        { error: "ユーザーが見つかりません" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      is_public: rows[0].is_public,
    });
  } catch (error) {
    console.error("Error toggling user visibility:", error);
    return NextResponse.json(
      { error: "公開状態の更新に失敗しました" },
      { status: 500 }
    );
  }
}

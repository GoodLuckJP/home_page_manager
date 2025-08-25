import pool from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

// GET: 特定の業務実績を取得
export async function GET(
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

    const query = `
      SELECT 
        id,
        industry,
        scale,
        title,
        status,
        response,
        sequence,
        created_at,
        updated_at
      FROM business
      WHERE id = $1
    `;

    const { rows } = await pool.query(query, [id]);

    if (rows.length === 0) {
      return NextResponse.json(
        { error: "業務実績が見つかりません" },
        { status: 404 }
      );
    }

    return NextResponse.json(rows[0]);
  } catch (error) {
    console.error("Error fetching business:", error);
    return NextResponse.json(
      { error: "業務実績の取得に失敗しました" },
      { status: 500 }
    );
  }
}

// PUT: 特定の業務実績を更新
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

    const body = await request.json();

    // 必須フィールドの検証
    const requiredFields = ["industry", "title"];
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { error: `${field}は必須です` },
          { status: 400 }
        );
      }
    }

    const query = `
      UPDATE business
      SET 
        industry = $1,
        scale = $2,
        title = $3,
        status = $4,
        response = $5,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = $6
      RETURNING *
    `;

    const values = [
      body.industry,
      body.scale || "",
      body.title,
      body.status || "",
      body.response || "",
      id,
    ];

    const { rows } = await pool.query(query, values);

    if (rows.length === 0) {
      return NextResponse.json(
        { error: "業務実績が見つかりません" },
        { status: 404 }
      );
    }

    return NextResponse.json(rows[0]);
  } catch (error) {
    console.error("Error updating business:", error);
    return NextResponse.json(
      { error: "業務実績の更新に失敗しました" },
      { status: 500 }
    );
  }
}

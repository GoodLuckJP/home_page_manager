import pool from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

// GET: すべての業務実績を取得
export async function GET() {
  try {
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
      ORDER BY sequence ASC
    `;

    const { rows } = await pool.query(query);
    return NextResponse.json(rows);
  } catch (error) {
    console.error("Error fetching businesses:", error);
    return NextResponse.json(
      { error: "業務実績の取得に失敗しました" },
      { status: 500 }
    );
  }
}

// POST: 新しい業務実績を作成
export async function POST(request: NextRequest) {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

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

    // 最新のsequence番号を取得
    const sequenceQuery = `
      SELECT COALESCE(MAX(sequence), 0) + 1 as next_sequence
      FROM business
    `;
    const sequenceResult = await client.query(sequenceQuery);
    const sequence = sequenceResult.rows[0].next_sequence;

    const insertQuery = `
      INSERT INTO business (
        industry,
        scale,
        title,
        status,
        response,
        sequence
      )
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `;

    const values = [
      body.industry,
      body.scale || "",
      body.title,
      body.status || "",
      body.response || "",
      sequence,
    ];

    const { rows } = await client.query(insertQuery, values);

    await client.query("COMMIT");
    return NextResponse.json(rows[0], { status: 201 });
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Error creating business:", error);
    return NextResponse.json(
      { error: "業務実績の作成に失敗しました" },
      { status: 500 }
    );
  } finally {
    client.release();
  }
}

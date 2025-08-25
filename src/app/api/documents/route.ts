import pool from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

// GET: すべてのドキュメントを取得
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");

    let query = `
      SELECT 
        id, 
        title, 
        content, 
        category,
        sequence 
      FROM documents
    `;

    const values: number[] = [];

    if (category) {
      query += " WHERE category = $1";
      values.push(Number(category));
    }

    query += " ORDER BY sequence ASC";

    const { rows } = await pool.query(query, values);

    return NextResponse.json(rows);
  } catch (error) {
    console.error("Error fetching documents:", error);
    return NextResponse.json(
      { error: "ドキュメントの取得に失敗しました" },
      { status: 500 }
    );
  }
}

// POST: 新しいドキュメントを作成
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // 必須フィールドの検証
    const requiredFields = ["title", "content", "category"];
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { error: `${field}は必須です` },
          { status: 400 }
        );
      }
    }

    // データの型変換と検証
    const title = String(body.title);
    const content = String(body.content);
    const category = Number(body.category);

    // タイトルの長さ制限
    if (title.length > 255) {
      return NextResponse.json(
        { error: "タイトルは255文字以内で入力してください" },
        { status: 400 }
      );
    }

    // 最新のsequence番号を取得
    const sequenceQuery = `
      SELECT COALESCE(MAX(sequence), 0) + 1 as next_sequence
      FROM documents
      WHERE category = $1
    `;
    const sequenceResult = await pool.query(sequenceQuery, [category]);
    const sequence = sequenceResult.rows[0].next_sequence;

    const query = `
      INSERT INTO documents (
        title,
        content,
        category,
        sequence
      )
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `;

    const values = [title, content, category, sequence];

    console.log(values);
    const { rows } = await pool.query(query, values);

    console.log(rows);

    return NextResponse.json(rows[0], { status: 201 });
  } catch (error) {
    console.error("Error creating document:", error);
    return NextResponse.json(
      { error: "ドキュメントの作成に失敗しました" },
      { status: 500 }
    );
  }
}

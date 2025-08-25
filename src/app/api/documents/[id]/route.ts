import pool from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

// GET: 特定のドキュメントを取得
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
        title,
        content,
        category,
        sequence
      FROM documents
      WHERE id = $1
    `;

    const { rows } = await pool.query(query, [id]);

    if (rows.length === 0) {
      return NextResponse.json(
        { error: "ドキュメントが見つかりません" },
        { status: 404 }
      );
    }

    return NextResponse.json(rows[0]);
  } catch (error) {
    console.error("Error fetching document:", error);
    return NextResponse.json(
      { error: "ドキュメントの取得に失敗しました" },
      { status: 500 }
    );
  }
}

// PUT: 特定のドキュメントを更新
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

    // 現在のドキュメントのカテゴリーを取得
    const currentDocQuery = `
      SELECT category, sequence FROM documents WHERE id = $1
    `;
    const currentDocResult = await pool.query(currentDocQuery, [id]);

    if (currentDocResult.rows.length === 0) {
      return NextResponse.json(
        { error: "ドキュメントが見つかりません" },
        { status: 404 }
      );
    }

    // トランザクションを開始
    const client = await pool.connect();
    try {
      await client.query("BEGIN");

      // ドキュメントを更新
      const updateQuery = `
        UPDATE documents
        SET 
          title = $1,
          content = $2,
          category = $3,
          updated_at = CURRENT_TIMESTAMP
        WHERE id = $4
        RETURNING *
      `;

      const { rows } = await client.query(updateQuery, [
        title,
        content,
        category,
        id,
      ]);

      await client.query("COMMIT");
      return NextResponse.json(rows[0]);
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  } catch (error) {
    console.error("Error updating document:", error);
    return NextResponse.json(
      { error: "ドキュメントの更新に失敗しました" },
      { status: 500 }
    );
  }
}

import pool from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { businesses } = body;

    if (!Array.isArray(businesses)) {
      return NextResponse.json(
        { error: "Invalid request format" },
        { status: 400 }
      );
    }

    // トランザクションを開始
    const client = await pool.connect();
    try {
      await client.query("BEGIN");

      // 各業務実績の順序を更新
      for (const business of businesses) {
        const updateQuery = `
          UPDATE business
          SET sequence = $1
          WHERE id = $2
        `;
        await client.query(updateQuery, [business.sequence, business.id]);
      }

      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error reordering businesses:", error);
    return NextResponse.json(
      { error: "Failed to reorder businesses" },
      { status: 500 }
    );
  }
}

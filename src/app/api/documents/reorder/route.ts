import pool from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { documents } = body;

    if (!Array.isArray(documents)) {
      return NextResponse.json(
        { error: "Invalid request format" },
        { status: 400 }
      );
    }

    // トランザクションを使用して一括更新
    await pool.query("BEGIN");

    try {
      for (const policy of documents) {
        const query = `
          UPDATE documents
          SET sequence = $1
          WHERE id = $2
          AND category = $3
        `;
        await pool.query(query, [policy.sequence, policy.id, policy.category]);
      }

      await pool.query("COMMIT");
    } catch (error) {
      await pool.query("ROLLBACK");
      throw error;
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error reordering privacy documents:", error);
    return NextResponse.json(
      { error: "Failed to reorder privacy documents" },
      { status: 500 }
    );
  }
}

import pool from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

// GET: 採用情報を取得
export async function GET() {
  try {
    const query = `
      SELECT 
        id,
        job_title,
        job_description,
        salary,
        allowances,
        work_location,
        benefits,
        created_at,
        updated_at
      FROM recruitments
      LIMIT 1
    `;

    const { rows } = await pool.query(query);

    if (rows.length === 0) {
      return NextResponse.json(
        { error: "採用情報が見つかりません" },
        { status: 404 }
      );
    }

    return NextResponse.json(rows[0]);
  } catch (error) {
    console.error("Error fetching recruitment:", error);
    return NextResponse.json(
      { error: "採用情報の取得に失敗しました" },
      { status: 500 }
    );
  }
}

// PUT: 採用情報を更新
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();

    // 必須フィールドの検証
    const requiredFields = [
      "job_title",
      "job_description",
      "salary",
      "work_location",
    ];
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { error: `${field}は必須です` },
          { status: 400 }
        );
      }
    }

    const query = `
      UPDATE recruitments
      SET 
        job_title = $1,
        job_description = $2,
        salary = $3,
        allowances = $4,
        work_location = $5,
        benefits = $6,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = 1
      RETURNING *
    `;

    const values = [
      body.job_title,
      body.job_description,
      body.salary,
      body.allowances,
      body.work_location,
      body.benefits,
    ];

    const { rows } = await pool.query(query, values);

    if (rows.length === 0) {
      // レコードが存在しない場合は新規作成
      const insertQuery = `
        INSERT INTO recruitments (
          job_title,
          job_description,
          salary,
          allowances,
          work_location,
          benefits
        )
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING *
      `;

      const { rows: insertedRows } = await pool.query(insertQuery, values);
      return NextResponse.json(insertedRows[0]);
    }

    return NextResponse.json(rows[0]);
  } catch (error) {
    console.error("Error updating recruitment:", error);
    return NextResponse.json(
      { error: "採用情報の更新に失敗しました" },
      { status: 500 }
    );
  }
}

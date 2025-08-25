import pool from "@/lib/db";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  if (!id) {
    return NextResponse.json(
      { error: "IDが指定されていません" },
      { status: 400 }
    );
  }

  try {
    const query = `
      SELECT u.id, u.email, u.role, u.is_active,
             up.name, up.position
      FROM users u
      LEFT JOIN user_profiles up ON u.id = up.user_id
      WHERE u.id = $1
    `;

    const { rows } = await pool.query(query, [id]);

    if (rows.length === 0) {
      return NextResponse.json(
        { error: "ユーザーが見つかりません" },
        { status: 404 }
      );
    }

    const user = rows[0];

    const userResponse = {
      id: user.id,
      email: user.email,
      role: user.role,
      isActive: user.is_active,
      name: user.name,
      position: user.position,
    };

    return NextResponse.json(userResponse);
  } catch (error) {
    console.error("エラー:", error);
    return NextResponse.json({ error: "処理に失敗しました" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const { id, name, email, password, position, role, isActive } = body;

  try {
    // トランザクションの開始
    await pool.query("BEGIN");

    // パスワードがある場合はエンコードして更新
    if (password) {
      const hashedPassword = await bcrypt.hash(password, 10);

      const queryWithPassword = `
          UPDATE users
          SET email = $1,
              role = $2,
              is_active = $3,
              password = $4
          WHERE id = $5
        `;

      await pool.query(queryWithPassword, [
        email,
        role,
        isActive,
        hashedPassword,
        id,
      ]);
    } else {
      // パスワードがない場合は他の情報のみを更新
      const queryWithoutPassword = `
          UPDATE users
          SET email = $1,
              role = $2,
              is_active = $3
          WHERE id = $4
        `;

      await pool.query(queryWithoutPassword, [email, role, isActive, id]);
    }
    // user_profilesテーブルの更新
    const profileQuery = `
        UPDATE user_profiles
        SET name = $1,
            position = $2
        WHERE user_id = $3
      `;

    await pool.query(profileQuery, [name, position, id]);

    // トランザクションのコミット
    await pool.query("COMMIT");

    return NextResponse.json({ message: "データが保存されました" });
  } catch (error) {
    // トランザクションのロールバック
    await pool.query("ROLLBACK");
    console.error("エラー:", error);
    return NextResponse.json({ error: "処理に失敗しました" }, { status: 500 });
  }
}

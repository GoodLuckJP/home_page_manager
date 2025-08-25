import { NextRequest, NextResponse } from "next/server";
import pool from "@/lib/db";
import { getUserInfo } from "@/lib/session";
import { getAccessToken } from "@/lib/auth";

const MAX_FILE_SIZE = 3 * 1024 * 1024; // 3MB in bytes
const FOLDER_NAME = "profile_images";

export async function GET() {
  const { session } = await getUserInfo();
  const userId = session.user.id;

  try {
    const {
      rows: [userProfile],
    } = await pool.query(
      "SELECT id, name, image_path, message FROM user_profiles WHERE user_id = $1",
      [userId]
    );
    return NextResponse.json(userProfile);
  } catch (error) {
    console.error("ユーザープロフィールの取得エラー:", error);
    return NextResponse.json(
      { error: "ユーザープロフィールの取得に失敗しました" },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { session } = await getUserInfo();
    const userId = session.user.id;
    const formData = await request.formData();
    const name = formData.get("name") as string;
    const message = formData.get("message") as string;
    const file = formData.get("file") as File | null;

    // データベーストランザクションを開始
    const client = await pool.connect();
    try {
      await client.query("BEGIN");

      // プロフィール情報の更新
      const updateProfileQuery = `
      UPDATE user_profiles 
      SET name = $1, message = $2
      WHERE user_id = $3
      RETURNING *
    `;
      const profileResult = await client.query(updateProfileQuery, [
        name,
        message,
        userId,
      ]);

      if (profileResult.rows.length === 0) {
        throw new Error("プロフィールの更新に失敗しました");
      }

      let fileUrl = profileResult.rows[0].image_url;

      // ファイルがアップロードされた場合の処理
      if (file) {
        // ファイルサイズチェック
        if (file.size > MAX_FILE_SIZE) {
          throw new Error("ファイルサイズは3MB以下にしてください");
        }

        // ファイル名の作成
        const fileName = `${FOLDER_NAME}/${userId}_${file.name}`;

        // ファイルをArrayBufferに変換
        const arrayBuffer = await file.arrayBuffer();
        const fileBuffer = Buffer.from(arrayBuffer);

        const tokenData = await getAccessToken();

        // OneDriveにアップロード;
        const uploadUrl = `https://graph.microsoft.com/v1.0/me/drive/root:/${fileName}:/content`;
        const uploadResponse = await fetch(uploadUrl, {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${tokenData.access_token}`,
            "Content-Type": "application/octet-stream",
            "Content-Length": file.size.toString(),
          },
          body: fileBuffer,
        });

        if (!uploadResponse.ok) {
          throw new Error("ファイルのアップロードに失敗しました");
        }

        const uploadResult = await uploadResponse.json();

        // アップロードされたファイルの共有リンクを取得
        const shareUrl = `https://graph.microsoft.com/v1.0/me/drive/items/${uploadResult.id}`;

        // まず、ファイルのメタデータを取得
        const fileResponse = await fetch(shareUrl, {
          headers: {
            Authorization: `Bearer ${tokenData.access_token}`,
          },
        });

        if (!fileResponse.ok) {
          throw new Error("ファイルメタデータの取得に失敗しました");
        }

        // 直接ダウンロードURLを取得
        const downloadUrl = `${shareUrl}/content`;
        const downloadResponse = await fetch(downloadUrl, {
          headers: {
            Authorization: `Bearer ${tokenData.access_token}`,
          },
        });

        if (!downloadResponse.ok) {
          throw new Error("ダウンロードURLの取得に失敗しました");
        }

        // @microsoft/graph-client を使用して永続的なURLを取得
        const thumbnailUrl = `${shareUrl}/thumbnails/0/large`;
        const thumbnailResponse = await fetch(thumbnailUrl, {
          headers: {
            Authorization: `Bearer ${tokenData.access_token}`,
          },
        });

        const thumbnailData = await thumbnailResponse.json();
        fileUrl = thumbnailData.url;

        // 画像URLを更新
        const updateImageQuery = `
            UPDATE user_profiles
            SET image_path = $1
            WHERE user_id = $2
            RETURNING *
          `;
        await client.query(updateImageQuery, [fileUrl, userId]);
      }

      await client.query("COMMIT");
      return NextResponse.json({
        success: true,
        profile: {
          ...profileResult.rows[0],
          image_path: fileUrl,
        },
      });
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  } catch (error) {
    console.error("Error updating profile:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "プロフィールの更新に失敗しました",
      },
      { status: 500 }
    );
  }
}

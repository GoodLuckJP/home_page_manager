import UserForm from "@/components/UserForm";
import { User } from "@/type/user";
import { notFound } from "next/navigation";

async function getUser(id: string): Promise<User> {
  try {
    const response = await fetch(`${process.env.API_URL}/api/users/${id}`, {
      cache: "no-store", // データを常に最新に保つ
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch user");
    }

    const data = await response.json();

    return data;
  } catch (error) {
    console.error("Error fetching user:", error);
    throw error;
  }
}

export default async function EditUserPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  let user: User;
  const { id } = await params;
  try {
    user = await getUser(id);
    console.log(user);
  } catch (error) {
    console.error(error);
    notFound(); // ユーザーが見つからない場合は404ページを表示
  }

  async function updateUser(formData: FormData) {
    "use server";

    const data = {
      id: id,
      name: formData.get("name"),
      email: formData.get("email"),
      role: Number(formData.get("role")),
      position: formData.get("position"),
      password: String(formData.get("password")),
      isActive: formData.get("isActive") === "on",
      isPublic: false,
    };

    try {
      const response = await fetch(`${process.env.API_URL}/api/users/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        throw new Error("Failed to update user");
      }

      // 更新成功後のリダイレクト
      return { success: true };
    } catch (error) {
      console.error("Error updating user:", error);
      return { success: false, error: "Failed to update user" };
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">ユーザー編集</h1>
      <UserForm initialData={user} action={updateUser} submitLabel="更新する" />
    </div>
  );
}

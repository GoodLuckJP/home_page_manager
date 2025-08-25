import UserForm from "@/components/UserForm";
import { User, UserFormData, ApiResponse } from "@/type/user";

// 新規ユーザーの初期値
const initialUser: User = {
  id: 0,
  name: "",
  email: "",
  role: 1,
  position: "",
  password: "",
  isActive: true,
  isPublic: false,
};

export default function NewUserPage() {
  async function createUser(formData: FormData): Promise<ApiResponse> {
    "use server";

    const data: UserFormData = {
      name: String(formData.get("name")),
      email: String(formData.get("email")),
      role: Number(formData.get("role")),
      position: String(formData.get("position")),
      password: String(formData.get("password")),
      isActive: formData.get("isActive") === "on",
      isPublic: false,
    };

    try {
      const response = await fetch(`${process.env.API_URL}/api/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to create user");
      }

      return { success: true };
    } catch (error) {
      console.error("Error creating user:", error);
      return { success: false, error: "ユーザーの作成に失敗しました" };
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">
        新規ユーザー作成
      </h1>
      <UserForm
        initialData={initialUser}
        action={createUser}
        submitLabel="作成する"
      />
    </div>
  );
}

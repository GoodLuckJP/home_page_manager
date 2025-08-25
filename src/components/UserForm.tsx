"use client";

import { useState } from "react";
import { User } from "@/type/user";
import { Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";

type UserFormProps = {
  initialData: User;
  action: (formData: FormData) => Promise<{ success: boolean; error?: string }>;
  submitLabel: string;
};

export default function UserForm({
  initialData,
  action,
  submitLabel,
}: UserFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    try {
      const formData = new FormData(e.currentTarget);
      const result = await action(formData);

      if (!result.success) {
        alert(result.error || "エラーが発生しました");
      } else {
        router.push("/dashboard/members");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("エラーが発生しました");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm p-8 relative">
      <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
        {/* Name Input */}
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            名前
          </label>
          <input
            type="text"
            id="name"
            name="name"
            defaultValue={initialData.name}
            className="block w-full rounded-md border-gray-300 shadow-sm focus:outline-none sm:text-sm"
            placeholder="名前を入力してください"
            required
          />
        </div>

        {/* Email Input */}
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            メールアドレス
          </label>
          <input
            type="email"
            id="email"
            name="email"
            defaultValue={initialData.email}
            className="block w-full rounded-md border-gray-300 shadow-sm focus:outline-none sm:text-sm"
            placeholder="example@email.com"
            required
          />
        </div>

        {/* Password Input */}
        <div>
          <label
            htmlFor="password"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            パスワード
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              name="password"
              className="block w-full rounded-md border-gray-300 shadow-sm focus:outline-none sm:text-sm pr-10"
              placeholder="••••••••"
              required={!initialData.id} // 新規作成時のみ必須
            />
            <button
              type="button"
              onClick={togglePasswordVisibility}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-500"
            >
              {showPassword ? (
                <EyeOff className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Eye className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
          {initialData.id && (
            <p className="mt-1 text-sm text-gray-500">
              変更しない場合は空のままにしてください
            </p>
          )}
        </div>

        {/* Position Input */}
        <div>
          <label
            htmlFor="position"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            役職
          </label>
          <input
            type="text"
            id="position"
            name="position"
            defaultValue={initialData.position}
            className="block w-full rounded-md border-gray-300 shadow-sm focus:outline-none sm:text-sm"
            placeholder="役職を入力してください"
          />
        </div>

        {/* Role Select */}
        <div>
          <label
            htmlFor="role"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            権限
          </label>
          <select
            id="role"
            name="role"
            defaultValue={initialData.role}
            className="block w-full rounded-md border-gray-300 shadow-sm focus:outline-none sm:text-sm"
            required
          >
            <option value="1">管理者</option>
            <option value="2">一般ユーザー</option>
          </select>
        </div>

        {/* Active Status Checkbox */}
        <div className="flex items-center">
          <input
            type="checkbox"
            id="isActive"
            name="isActive"
            defaultChecked={initialData.isActive}
            className="h-4 w-4 text-indigo-600 focus:outline-none border-gray-300 rounded"
          />
          <label
            htmlFor="isActive"
            className="ml-2 block text-sm text-gray-700"
          >
            アクティブ
          </label>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none transition-colors"
          >
            {submitLabel}
          </button>
        </div>
      </form>
    </div>
  );
}

import { UserPlus } from "lucide-react";
import Link from "next/link";

import { ResponseUser, User } from "@/type/user";
import MembersTable from "@/components/MembersTable";
import { baseUrl } from "@/lib/url";

async function getUsers(): Promise<User[]> {
  try {
    const response = await fetch(`${baseUrl}/api/users`, {
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch users");
    }

    const data = await response.json();
    return data.map((user: ResponseUser) => ({
      id: user.id,
      name: user.name || "",
      email: user.email || "",
      role: user.role || "",
      position: user.position || "",
      isActive: !!user.is_active,
      isPublic: !!user.is_public,
    }));
  } catch (error) {
    console.error("Error fetching users:", error);
    return [];
  }
}

export default async function MembersPage() {
  const users = await getUsers();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-2xl shadow-sm p-8">
        {/* Header Section */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900">メンバー管理</h1>
          <Link
            href="/dashboard/members/new"
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none transition-colors"
          >
            <UserPlus className="w-4 h-4 mr-2" />
            メンバーを追加
          </Link>
        </div>

        <MembersTable initialUsers={users} />
      </div>
    </div>
  );
}

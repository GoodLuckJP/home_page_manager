"use client";

import { useState } from "react";
import { Search, Check, X, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { User } from "@/type/user";
import { roleColor, roleList } from "@/constants/roleList";

type MembersTableProps = {
  initialUsers: User[];
};

export default function MembersTable({ initialUsers }: MembersTableProps) {
  const [users, setUsers] = useState(initialUsers);
  const [searchTerm, setSearchTerm] = useState("");

  const toggleVisibility = async (userId: number) => {
    try {
      const response = await fetch(`/api/users/${userId}/toggle_visibility`, {
        method: "PUT",
      });

      if (response.ok) {
        const { is_public } = await response.json();
        setUsers(
          users.map((user) =>
            user.id === userId ? { ...user, isPublic: is_public } : user
          )
        );
      }
    } catch (error) {
      console.error("Error toggling visibility:", error);
    }
  };

  const getRoleLabel = (role: User["role"]) => {
    const labels: Record<number, string> = roleList;
    return labels[role] || "未定義の役割";
  };

  const getRoleBadgeColor = (role: User["role"]) => {
    const colors: Record<number, string> = roleColor;
    return colors[role] || "bg-gray-100 text-gray-800";
  };

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      {/* Search Section */}
      <div className="mb-6">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none sm:text-sm"
            placeholder="名前またはメールアドレスで検索..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Table Section */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead>
            <tr>
              <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                名前
              </th>
              <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                メールアドレス
              </th>
              <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                権限
              </th>
              <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                ステータス
              </th>
              <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                公開
              </th>
              <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                操作
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredUsers.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">
                    {user.name}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-500">{user.email}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getRoleBadgeColor(
                      user.role
                    )}`}
                  >
                    {getRoleLabel(user.role)}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    {user.isActive ? (
                      <>
                        <Check className="w-5 h-5 text-green-500 mr-1.5" />
                        <span className="text-sm text-green-500">
                          アクティブ
                        </span>
                      </>
                    ) : (
                      <>
                        <X className="w-5 h-5 text-red-500 mr-1.5" />
                        <span className="text-sm text-red-500">
                          非アクティブ
                        </span>
                      </>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <button
                    onClick={() => toggleVisibility(user.id)}
                    className={`inline-flex items-center px-2.5 py-1.5 border border-transparent text-xs font-medium rounded ${
                      user.isPublic
                        ? "text-green-700 bg-green-100 hover:bg-green-200"
                        : "text-gray-700 bg-gray-100 hover:bg-gray-200"
                    } transition-colors`}
                  >
                    {user.isPublic ? (
                      <>
                        <Eye className="w-4 h-4 mr-1" />
                        公開中
                      </>
                    ) : (
                      <>
                        <EyeOff className="w-4 h-4 mr-1" />
                        非公開
                      </>
                    )}
                  </button>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <Link
                    href={`/dashboard/members/${user.id}/edit`}
                    className="text-indigo-600 hover:text-indigo-900"
                  >
                    編集
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

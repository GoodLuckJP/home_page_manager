"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { menuItems, roleMenuList } from "@/constants/menuList";

import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";

export default function DashboardPage() {
  const role = useSelector((state: RootState) => state.auth.user?.role) || 0;
  const filterMenuItemList = menuItems.filter((menu) =>
    roleMenuList[role]?.some((id) => id === menu.id)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">管理ダッシュボード</h1>
        <p className="mt-2 text-gray-600">各種設定の確認・編集ができます</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filterMenuItemList.map((item, index) => {
          const Icon = item.icon;
          return (
            <Link
              key={index}
              href={item.href}
              className="group bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden"
            >
              <div className="p-6">
                <div
                  className={`inline-flex items-center justify-center p-3 rounded-lg ${item.color} mb-4`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-600 mb-4">{item.description}</p>
                <div className="flex items-center text-blue-600 group-hover:translate-x-1 transition-transform">
                  <span className="text-sm font-medium">詳細を見る</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

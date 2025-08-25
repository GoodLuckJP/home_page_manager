"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, LayoutDashboard } from "lucide-react";
import { breadCrumbList } from "@/constants/breadCrumbList";

type Breadcrumb = {
  label: string;
  href: string;
};

const pathMap = breadCrumbList;

export default function DashboardBreadcrumb() {
  const pathname = usePathname();

  // ダッシュボードのトップページの場合は表示しない
  if (pathname === "/dashboard") {
    return null;
  }

  const pathSegments = pathname.split("/").filter(Boolean);

  const breadcrumbs: Breadcrumb[] = [];
  let currentPath = "";

  // IDは表示しない
  pathSegments.forEach((segment) => {
    if (/^\d+$/.test(segment)) {
      return;
    }

    currentPath += `/${segment}`;
    const label = pathMap[segment] || segment;
    breadcrumbs.push({ label, href: currentPath });
  });

  return (
    <nav className="border-b border-gray-200 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center py-4 text-sm">
          <Link
            href="/dashboard"
            className="text-gray-500 hover:text-gray-700 transition-colors flex items-center gap-1"
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>ダッシュボード</span>
          </Link>

          {breadcrumbs.slice(1).map((breadcrumb, index) => (
            <div key={breadcrumb.href} className="flex items-center">
              <ChevronRight className="w-4 h-4 mx-2 text-gray-400" />
              {index === breadcrumbs.length - 2 ? (
                <span className="text-gray-900 font-medium">
                  {breadcrumb.label}
                </span>
              ) : (
                <Link
                  href={breadcrumb.href}
                  className="text-gray-500 hover:text-gray-700 transition-colors"
                >
                  {breadcrumb.label}
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
}

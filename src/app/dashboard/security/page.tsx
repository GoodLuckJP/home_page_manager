import { Suspense } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Document } from "@/type/document";
import { baseUrl } from "@/lib/url";
import { categoryList } from "@/constants/categoryList";
import DocumentClientWrapper from "@/components/DocumentClientWrapper";

async function getDocuments(): Promise<Document[]> {
  try {
    const response = await fetch(
      `${baseUrl}/api/documents?category=${categoryList["security"]}`,
      {
        cache: "no-store",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch documents");
    }

    return response.json();
  } catch (error) {
    console.error("Error fetching documents:", error);
    return [];
  }
}

export default async function SecurityPage() {
  const documents = await getDocuments();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-2xl shadow-sm p-8">
        {/* Header Section */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">セキュリティー</h1>
          <Link
            href="/dashboard/security/new"
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none transition-colors"
          >
            <Plus className="w-4 h-4 mr-2" />
            新規作成
          </Link>
        </div>

        {/* Tabs Section */}
        <Suspense fallback={<div>Loading...</div>}>
          <DocumentClientWrapper
            initialDocuments={documents}
            basePath="/dashboard/security"
          />
        </Suspense>
      </div>
    </div>
  );
}

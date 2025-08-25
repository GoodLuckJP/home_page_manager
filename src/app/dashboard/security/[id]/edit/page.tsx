import DocumentForm from "@/components/DocumentForm";
import { categoryList } from "@/constants/categoryList";
import { Document, DocumentFormData } from "@/type/document";

import { notFound } from "next/navigation";

async function getDocument(id: string): Promise<Document> {
  try {
    const baseUrl = process.env.API_URL || "";
    const response = await fetch(`${baseUrl}/api/documents/${id}`, {
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      if (response.status === 404) {
        notFound();
      }
      throw new Error(`Failed to fetch document: ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching document:", error);
    throw error;
  }
}

export default async function EditSecurityPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  let document: Document;
  const { id } = await params;

  try {
    document = await getDocument(id);
  } catch (error) {
    console.error(error);
    notFound();
  }

  async function updateDocument(formData: FormData) {
    "use server";

    const data: DocumentFormData = {
      title: String(formData.get("title")),
      content: String(formData.get("content")),
      sequence: Number(formData.get("sequence")),
      category: categoryList["security"],
    };

    try {
      const baseUrl = process.env.API_URL || "";
      const response = await fetch(`${baseUrl}/api/documents/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error(`Failed to update document: ${response.statusText}`);
      }

      return { success: true };
    } catch (error) {
      console.error("Error updating document:", error);
      return {
        success: false,
        error: "ドキュメントの更新に失敗しました",
      };
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-2xl shadow-sm p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-8">
          セキュリティー編集
        </h1>
        <DocumentForm
          initialData={document}
          action={updateDocument}
          submitLabel="更新する"
          redirectUrl={"security"}
        />
      </div>
    </div>
  );
}

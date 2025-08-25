import DocumentForm from "@/components/DocumentForm";
import { categoryList } from "@/constants/categoryList";
import { Document, DocumentFormData } from "@/type/document";
import { notFound } from "next/navigation";

async function getPrivacyPolicy(id: string): Promise<Document> {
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
      throw new Error(`Failed to fetch privacy policy: ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching privacy policy:", error);
    throw error;
  }
}

export default async function EditPrivacyPolicyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  let policy: Document;
  const { id } = await params;
  try {
    policy = await getPrivacyPolicy(id);
  } catch (error) {
    console.error(error);
    notFound();
  }

  async function updatePolicy(formData: FormData) {
    "use server";

    const data: DocumentFormData = {
      title: String(formData.get("title")),
      content: String(formData.get("content")),
      sequence: Number(formData.get("sequence")),
      category: categoryList["privacy"],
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
        throw new Error(
          `Failed to update privacy policy: ${response.statusText}`
        );
      }

      return { success: true };
    } catch (error) {
      console.error("Error updating privacy policy:", error);
      return {
        success: false,
        error: "プライバシーポリシーの更新に失敗しました",
      };
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-2xl shadow-sm p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-8">
          プライバシーポリシー編集
        </h1>
        <DocumentForm
          initialData={policy}
          action={updatePolicy}
          submitLabel="更新する"
          redirectUrl={"privacy"}
        />
      </div>
    </div>
  );
}

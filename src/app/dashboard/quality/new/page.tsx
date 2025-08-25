import DocumentForm from "@/components/DocumentForm";
import { categoryList } from "@/constants/categoryList";
import { baseUrl } from "@/lib/url";
import { DocumentFormData } from "@/type/document";

const initialDocument: DocumentFormData = {
  title: "",
  content: "",
  sequence: 1,
  category: categoryList["quality"],
};

async function createDocument(formData: FormData) {
  "use server";

  const data: DocumentFormData = {
    title: String(formData.get("title")),
    content: String(formData.get("content")),
    sequence: Number(formData.get("sequence")),
    category: categoryList["quality"],
  };

  try {
    const response = await fetch(
      `${baseUrl}/api/documents?category=${categoryList["quality"]}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      }
    );

    if (!response.ok) {
      throw new Error("Failed to create document");
    }

    return { success: true };
  } catch (error) {
    console.error("Error creating document:", error);
    return {
      success: false,
      error: "ドキュメントの作成に失敗しました",
    };
  }
}

export default function NewQualityPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-2xl shadow-sm p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-8">
          品質管理新規作成
        </h1>
        <DocumentForm
          initialData={initialDocument}
          action={createDocument}
          submitLabel="作成する"
          redirectUrl={"quality"}
        />
      </div>
    </div>
  );
}

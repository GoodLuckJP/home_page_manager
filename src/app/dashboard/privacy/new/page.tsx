import DocumentForm from "@/components/DocumentForm";
import { categoryList } from "@/constants/categoryList";
import { DocumentFormData } from "@/type/document";

const initialPolicy: DocumentFormData = {
  title: "",
  content: "",
  sequence: 1,
  category: categoryList["privacy"],
};

async function createPolicy(formData: FormData) {
  "use server";

  const data: DocumentFormData = {
    title: String(formData.get("title")),
    content: String(formData.get("content")),
    sequence: Number(formData.get("sequence")),
    category: categoryList["privacy"],
  };

  try {
    const response = await fetch(`${process.env.API_URL}/api/documents`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error("Failed to create privacy policy");
    }

    return { success: true };
  } catch (error) {
    console.error("Error creating privacy policy:", error);
    return {
      success: false,
      error: "プライバシーポリシーの作成に失敗しました",
    };
  }
}

export default function NewPrivacyPolicyPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-2xl shadow-sm p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-8">
          プライバシーポリシー新規作成
        </h1>
        <DocumentForm
          initialData={initialPolicy}
          action={createPolicy}
          submitLabel="作成する"
          redirectUrl={"privacy"}
        />
      </div>
    </div>
  );
}

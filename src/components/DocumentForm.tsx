"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/Tabs";
import RichTextEditor from "./RichTextEditor";
import { DocumentFormData } from "@/type/document";
import DocumentPreview from "./DocumentPreview";
import { useRouter } from "next/navigation";

type DocumentFormProps = {
  initialData: DocumentFormData;
  action: (formData: FormData) => Promise<{ success: boolean; error?: string }>;
  submitLabel: string;
  redirectUrl: string;
};

export default function DocumentForm({
  initialData,
  action,
  submitLabel,
  redirectUrl,
}: DocumentFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [content, setContent] = useState(initialData.content);
  const [title, setTitle] = useState(initialData.title);
  const router = useRouter();
  const sequence = initialData.sequence;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);
    formData.append("sequence", String(sequence));
    formData.append("category", String(initialData.category));

    try {
      const result = await action(formData);

      if (!result.success) {
        alert(result.error || "エラーが発生しました");
      } else {
        router.push(`/dashboard/${redirectUrl}`);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <Tabs defaultValue="edit" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="edit">編集</TabsTrigger>
          <TabsTrigger value="preview">プレビュー</TabsTrigger>
        </TabsList>

        <TabsContent value="edit">
          <div className="bg-white rounded-2xl shadow-sm p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Title Input */}
              <div>
                <label
                  htmlFor="title"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  タイトル
                </label>
                <input
                  type="text"
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="block w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  placeholder="タイトルを入力してください"
                  required
                />
              </div>

              {/* Content Input */}
              <div>
                <label
                  htmlFor="content"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  内容
                </label>
                <RichTextEditor content={content} onChange={setContent} />
              </div>

              {/* Submit Button */}
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "送信中..." : submitLabel}
                </button>
              </div>
            </form>
          </div>
        </TabsContent>

        <TabsContent value="preview">
          <DocumentPreview
            document={{
              id: 0,
              title,
              content,
              sequence,
              category: 0,
            }}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}

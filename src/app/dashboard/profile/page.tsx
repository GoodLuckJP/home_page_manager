"use client";

import { useEffect, useState } from "react";
import { UserCircle, Save } from "lucide-react";
import Image from "next/image";

export default function ProfilePage() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    (async () => {
      const response = await fetch("/api/user_profile");
      const data = await response.json();
      setName(data.name);
      setMessage(data.message || "");
      setPreviewImage(data.image_path || "");
    })();
  }, []);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    try {
      setIsSubmitting(true);

      const formData = new FormData();
      formData.append("name", name);
      formData.append("message", message);
      if (selectedFile) {
        formData.append("file", selectedFile);
      }

      const response = await fetch("/api/user_profile", {
        method: "PUT",
        body: formData,
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "更新に失敗しました");
      }

      const result = await response.json();
      console.log(result);
      alert("プロフィールを更新しました");
    } catch (error) {
      console.error("Error updating profile:", error);
      alert(error instanceof Error ? error.message : "更新に失敗しました");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-2xl shadow-sm p-8 relative">
        {/* Save Button - Top Right */}
        <div className="absolute top-8 right-8">
          <button
            type="submit"
            form="profile-form"
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
          >
            <Save className="w-4 h-4 mr-2" />
            保存する
          </button>
        </div>

        <h1 className="text-2xl font-bold text-gray-900 mb-8">
          プロフィール編集
        </h1>

        <form id="profile-form" onSubmit={handleSubmit} className="space-y-8">
          <div className="flex gap-8">
            {/* Profile Image Section */}
            <div className="flex flex-col items-center space-y-4">
              <div className="w-40 h-40 relative">
                {previewImage ? (
                  <Image
                    src={previewImage}
                    alt="Profile preview"
                    className="rounded-full object-cover border-2 border-gray-200"
                    fill
                  />
                ) : (
                  <div className="w-full h-full text-gray-400 border-2 border-gray-200 rounded-full flex items-center justify-center">
                    <UserCircle className="w-32 h-32" />
                  </div>
                )}
              </div>

              {/* Image Upload Input */}
              <div className="text-center w-full">
                <label className="inline-block text-sm font-medium text-indigo-600 hover:text-indigo-500 cursor-pointer">
                  <span>画像をアップロード</span>
                  <input
                    type="file"
                    className="sr-only"
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                </label>
                <p className="text-xs text-gray-500 mt-1">
                  PNG, JPG, GIF (最大3MB)
                </p>
              </div>
            </div>

            {/* Name and Message Section */}
            <div className="flex-1 space-y-6">
              {/* Name Input */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  名前
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:outline-none sm:text-sm"
                  placeholder="名前を入力してください"
                />
              </div>

              {/* Message Input */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  メッセージ
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:outline-none sm:text-sm resize-none whitespace-pre-wrap"
                  placeholder="自己紹介やメッセージを入力してください"
                />
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/Tabs";
import RecruitmentForm from "@/components/RecruitmentForm";
import RecruitmentPreview from "@/components/RecruitmentPreview";
import { Recruitment, RecruitmentFormData } from "@/type/recuitment";

export default function RecruitmentPage() {
  const [recruitment, setRecruitment] = useState<Recruitment | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [formData, setFormData] = useState<RecruitmentFormData>({
    job_title: "",
    job_description: "",
    salary: "",
    allowances: "",
    work_location: "",
    benefits: "",
  });

  useEffect(() => {
    const fetchRecruitment = async () => {
      try {
        const baseUrl = process.env.NEXT_PUBLIC_API_URL || "";
        const response = await fetch(`${baseUrl}/api/recruitment`);
        if (response.ok) {
          const data = await response.json();
          setRecruitment(data);
          setFormData(data);
        }
      } catch (error) {
        console.error("Error fetching recruitment:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchRecruitment();
  }, []);

  const handleSubmit = async (formData: FormData) => {
    const data: RecruitmentFormData = {
      job_title: String(formData.get("job_title")),
      job_description: String(formData.get("job_description")),
      salary: String(formData.get("salary")),
      allowances: String(formData.get("allowances")),
      work_location: String(formData.get("work_location")),
      benefits: String(formData.get("benefits")),
    };

    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_URL || "";
      const response = await fetch(`${baseUrl}/api/recruitment`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to update recruitment");
      }

      const updatedData = await response.json();
      setRecruitment(updatedData);
      setFormData(data);
      alert("更新できました");
      return { success: true };
    } catch (error) {
      console.error(error);
      alert("採用情報の更新に失敗しました");
      return {
        success: false,
        error: "採用情報の更新に失敗しました",
      };
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-sm p-8">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-gray-200 rounded w-1/4"></div>
            <div className="h-4 bg-gray-200 rounded w-full"></div>
            <div className="h-4 bg-gray-200 rounded w-full"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-2xl shadow-sm p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-8">採用管理</h1>

        <Tabs defaultValue="edit" className="w-full">
          <TabsList className="mb-4">
            <TabsTrigger value="edit">編集</TabsTrigger>
            <TabsTrigger value="preview">プレビュー</TabsTrigger>
          </TabsList>

          <TabsContent value="edit">
            <RecruitmentForm
              initialData={formData}
              action={handleSubmit}
              submitLabel={recruitment ? "更新する" : "作成する"}
              onChange={setFormData}
            />
          </TabsContent>

          <TabsContent value="preview">
            <RecruitmentPreview recruitment={formData} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

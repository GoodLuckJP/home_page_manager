"use client";

import { useState } from "react";
import BusinessForm from "@/components/BusinessForm";
import { BusinessFormData } from "@/type/business";

const initialBusiness: BusinessFormData = {
  industry: "",
  scale: "",
  title: "",
  status: "",
  response: "",
  sequence: 1,
};

export default function NewBusinessPage() {
  const [formData, setFormData] = useState<BusinessFormData>(initialBusiness);

  async function createBusiness(formData: FormData) {
    const data: BusinessFormData = {
      industry: String(formData.get("industry")),
      scale: String(formData.get("scale")),
      title: String(formData.get("title")),
      status: String(formData.get("status")),
      response: String(formData.get("response")),
      sequence: Number(formData.get("sequence")),
    };

    try {
      const response = await fetch("/api/business", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to create business");
      }

      return { success: true };
    } catch (error) {
      console.error("Error creating business:", error);
      return {
        success: false,
        error: "業務実績の作成に失敗しました",
      };
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-2xl shadow-sm p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-8">
          業務実績新規作成
        </h1>
        <BusinessForm
          initialData={formData}
          action={createBusiness}
          submitLabel="作成する"
          onChange={setFormData}
        />
      </div>
    </div>
  );
}

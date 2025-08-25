"use client";

import { useState } from "react";
import { Business, BusinessFormData } from "@/type/business";
import BusinessForm from "./BusinessForm";

type BusinessFormWrapperProps = {
  business: Business;
};

export default function BusinessFormWrapper({
  business,
}: BusinessFormWrapperProps) {
  const [formData, setFormData] = useState<BusinessFormData>({
    industry: business.industry,
    scale: business.scale,
    title: business.title,
    status: business.status,
    response: business.response,
    sequence: business.sequence,
  });

  async function updateBusiness(formData: FormData) {
    const data: BusinessFormData = {
      industry: String(formData.get("industry")),
      scale: String(formData.get("scale")),
      title: String(formData.get("title")),
      status: String(formData.get("status")),
      response: String(formData.get("response")),
      sequence: business.sequence,
    };

    try {
      const response = await fetch(`/api/business/${business.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error(`Failed to update business: ${response.statusText}`);
      }

      return { success: true };
    } catch (error) {
      console.error("Error updating business:", error);
      return {
        success: false,
        error: "業務実績の更新に失敗しました",
      };
    }
  }

  return (
    <BusinessForm
      initialData={formData}
      action={updateBusiness}
      submitLabel="更新する"
      onChange={setFormData}
    />
  );
}

"use client";

import { RecruitmentFormData } from "@/type/recuitment";
import { useState, useEffect } from "react";

type RecruitmentFormProps = {
  initialData: RecruitmentFormData;
  action: (formData: FormData) => Promise<{ success: boolean; error?: string }>;
  submitLabel: string;
  onChange: (data: RecruitmentFormData) => void;
};

export default function RecruitmentForm({
  initialData,
  action,
  submitLabel,
  onChange,
}: RecruitmentFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState(initialData);

  useEffect(() => {
    setFormData(initialData);
  }, [initialData]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    const newFormData = { ...formData, [name]: value };
    setFormData(newFormData);
    onChange(newFormData);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);

    try {
      const formData = new FormData(e.currentTarget);
      const result = await action(formData);

      if (!result.success) {
        alert(result.error || "保存に失敗しました");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("保存に失敗しました");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label
          htmlFor="job_title"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          募集職種
        </label>
        <input
          type="text"
          id="job_title"
          name="job_title"
          value={formData.job_title}
          onChange={handleChange}
          className="block w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          required
        />
      </div>

      <div>
        <label
          htmlFor="job_description"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          仕事内容
        </label>
        <textarea
          id="job_description"
          name="job_description"
          value={formData.job_description}
          onChange={handleChange}
          rows={5}
          className="block w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          required
        />
      </div>

      <div>
        <label
          htmlFor="salary"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          給与
        </label>
        <input
          type="text"
          id="salary"
          name="salary"
          value={formData.salary}
          onChange={handleChange}
          className="block w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          required
        />
      </div>

      <div>
        <label
          htmlFor="allowances"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          諸手当
        </label>
        <textarea
          id="allowances"
          name="allowances"
          value={formData.allowances}
          onChange={handleChange}
          rows={3}
          className="block w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
        />
      </div>

      <div>
        <label
          htmlFor="work_location"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          勤務地
        </label>
        <input
          type="text"
          id="work_location"
          name="work_location"
          value={formData.work_location}
          onChange={handleChange}
          className="block w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          required
        />
      </div>

      <div>
        <label
          htmlFor="benefits"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          福利厚生
        </label>
        <textarea
          id="benefits"
          name="benefits"
          value={formData.benefits}
          onChange={handleChange}
          rows={3}
          className="block w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
        />
      </div>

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
  );
}

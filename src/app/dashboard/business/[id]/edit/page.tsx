import BusinessFormWrapper from "@/components/BusinessFormWrapper";
import { baseUrl } from "@/lib/url";
import { Business } from "@/type/business";
import { notFound } from "next/navigation";

async function getBusiness(id: string): Promise<Business> {
  try {
    const response = await fetch(`${baseUrl}/api/business/${id}`, {
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      if (response.status === 404) {
        notFound();
      }
      throw new Error(`Failed to fetch business: ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching business:", error);
    throw error;
  }
}

export default async function EditBusinessPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const business = await getBusiness(id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-2xl shadow-sm p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-8">業務実績編集</h1>
        <BusinessFormWrapper business={business} />
      </div>
    </div>
  );
}

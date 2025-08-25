"use client";

import { useState } from "react";
import { Business } from "@/type/business";
import BusinessTable from "./BusinessTable";
import { baseUrl } from "@/lib/url";

type BusinessTableWrapperProps = {
  initialBusinesses: Business[];
};

export default function BusinessTableWrapper({
  initialBusinesses,
}: BusinessTableWrapperProps) {
  const [businesses, setBusinesses] = useState(initialBusinesses);

  const handleReorder = async (reorderedBusinesses: Business[]) => {
    try {
      await fetch(`${baseUrl}/api/business/reorder`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ businesses: reorderedBusinesses }),
      });
      setBusinesses(reorderedBusinesses);
    } catch (error) {
      console.error("Failed to update order:", error);
    }
  };

  return <BusinessTable businesses={businesses} onReorder={handleReorder} />;
}

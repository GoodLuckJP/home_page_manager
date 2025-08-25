"use client";

import { useState } from "react";
import { Document } from "@/type/document";
import DocumentTable from "./DocumentTable";
import { baseUrl } from "@/lib/url";

type DocumentTableWrapperProps = {
  initialDocuments: Document[];
  basePath: string;
  onDocumentsUpdate?: (documents: Document[]) => void;
};

export default function DocumentTableWrapper({
  initialDocuments,
  basePath,
  onDocumentsUpdate,
}: DocumentTableWrapperProps) {
  const [documents, setDocuments] = useState(initialDocuments);

  const handleReorder = async (reorderedDocuments: Document[]) => {
    try {
      await fetch(`${baseUrl}/api/documents/reorder`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ documents: reorderedDocuments }),
      });

      // 再度ドキュメントを取得
      const response = await fetch(
        `${baseUrl}/api/documents?category=${reorderedDocuments[0].category}`,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch documents");
      }

      const updatedDocuments = await response.json();
      setDocuments(updatedDocuments);

      if (onDocumentsUpdate) {
        onDocumentsUpdate(updatedDocuments);
      }
    } catch (error) {
      console.error("Failed to update order:", error);
    }
  };

  return (
    <DocumentTable
      documents={documents}
      onReorder={handleReorder}
      basePath={basePath}
    />
  );
}

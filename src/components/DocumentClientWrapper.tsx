"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/Tabs";
import DocumentTableWrapper from "./DocumentTableWrapper";
import DocumentPreview from "./DocumentPreview";
import { Document } from "@/type/document";

type DocumentClientWrapperProps = {
  initialDocuments: Document[];
  basePath: string;
};

export default function DocumentClientWrapper({
  initialDocuments,
  basePath,
}: DocumentClientWrapperProps) {
  const [documents, setDocuments] = useState(initialDocuments);

  const handleDocumentsUpdate = (updatedDocuments: Document[]) => {
    setDocuments(updatedDocuments);
  };

  return (
    <Tabs defaultValue="list" className="w-full">
      <TabsList className="mb-4">
        <TabsTrigger value="list">一覧</TabsTrigger>
        <TabsTrigger value="preview">プレビュー</TabsTrigger>
      </TabsList>

      <TabsContent value="list">
        <DocumentTableWrapper
          initialDocuments={documents}
          basePath={basePath}
          onDocumentsUpdate={handleDocumentsUpdate}
        />
      </TabsContent>

      <TabsContent value="preview">
        <DocumentPreview document={documents} />
      </TabsContent>
    </Tabs>
  );
}

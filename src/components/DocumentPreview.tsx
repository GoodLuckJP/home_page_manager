"use client";

import { Document } from "@/type/document";

type DocumentPreviewProps = {
  document: Document[] | Document;
};

export default function DocumentPreview({ document }: DocumentPreviewProps) {
  const documentArray = Array.isArray(document) ? document : [document];

  return (
    <div className="bg-gray-50 p-8 rounded-lg">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="p-8">
          <div className="space-y-8">
            {documentArray.map((doc, index) => (
              <section key={doc.id || index} className="space-y-4">
                <h4 className="flex items-center gap-2 text-xl font-bold mb-4">
                  <div className="w-1 h-6 bg-[#3D8582]"></div>
                  {doc.sequence}. {doc.title}
                </h4>
                <div
                  className="prose prose-gray max-w-none preview-content"
                  dangerouslySetInnerHTML={{ __html: doc.content }}
                />
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

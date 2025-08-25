type Document = {
  id: number;
  title: string;
  content: string;
  category: number;
  sequence: number;
  created_at?: string;
  updated_at?: string;
};

type DocumentFormData = Omit<Document, "id" | "created_at" | "updated_at">;

export type { Document, DocumentFormData };

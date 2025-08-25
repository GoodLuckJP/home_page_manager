type Business = {
  id: number;
  industry: string;
  scale: string;
  title: string;
  status: string;
  response: string;
  sequence: number;
  created_at?: string;
  updated_at?: string;
};

type BusinessFormData = Omit<Business, "id" | "created_at" | "updated_at">;

export type { Business, BusinessFormData };

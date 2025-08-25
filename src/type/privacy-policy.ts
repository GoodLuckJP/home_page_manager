type PrivacyPolicy = {
  id: number;
  title: string;
  content: string;
  order: number;
  category: number;
};

type PrivacyPolicyFormData = Omit<PrivacyPolicy, "id">;

export type { PrivacyPolicy, PrivacyPolicyFormData };

type ContactType = "business" | "entry";

type FormData = {
  type: ContactType;
  name: string;
  phone: string;
  email: string;
  company?: string;
  message: string;
};

export type { ContactType, FormData };

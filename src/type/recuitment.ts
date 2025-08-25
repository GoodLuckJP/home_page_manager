type Recruitment = {
  id: number;
  job_title: string;
  job_description: string;
  salary: string;
  allowances?: string;
  work_location: string;
  benefits?: string;
  created_at?: string;
  updated_at?: string;
};

type RecruitmentFormData = Omit<
  Recruitment,
  "id" | "created_at" | "updated_at"
>;

export type { Recruitment, RecruitmentFormData };

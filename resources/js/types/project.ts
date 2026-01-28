export type Project = {
  id: number;
  project_code: string;
  project_name: string;
  created_at: string;
  updated_at: string;
  total_contract_value?: number;
  overall_progress?: number;
  [key: string]: unknown;
}
import { Project } from "./project";

export type WorkPackage = {
  id: string;
  project_id: string;
  wp_code: string;
  wp_name: string;
  discipline_code: string;
  created_at: string;
  updated_at: string;
  project?: Project;
  [key: string]: unknown;
}
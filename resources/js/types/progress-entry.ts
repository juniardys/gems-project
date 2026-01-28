import { Boq } from "./boq";

export type ProgressEntry = {
  id: number;
  boq_id: number;
  progress_date: string;
  actual_qty: number;
  boq?: Boq;
  [key: string]: unknown;
}
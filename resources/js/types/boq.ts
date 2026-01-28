import { WorkPackage } from "./work-package";

export type Boq = {
  id: number;
  work_package_id: string;
  boq_code: string;
  description: string;
  uom: string;
  budget_qty: number;
  actual_qty?: number;
  unit_rate: number;
  progress?: number;
  amount?: number;
  work_package?: WorkPackage;
  [key: string]: unknown;
}
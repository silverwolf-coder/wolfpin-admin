export type EmployeeRole =
  | "owner"
  | "admin"
  | "finance"
  | "support"
  | "content"
  | "staff";

export interface Employee {
  id: string;
  name: string;
  email: string;
  role: EmployeeRole;
  isActive: boolean;
  createdAt: string;
}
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
  avatarUrl: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface EmployeeForm {
  name: string;
  email: string;
  role: EmployeeRole;
  avatarUrl: string;
  isActive: boolean;
}

export interface EmployeeValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof EmployeeForm, string>>;
}
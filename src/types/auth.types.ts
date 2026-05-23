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

export interface AdminLoginPayload {
  email: string;
  password: string;
}

export interface AdminAuthValidationResult<TPayload> {
  isValid: boolean;
  errors: Partial<Record<keyof TPayload, string>>;
}
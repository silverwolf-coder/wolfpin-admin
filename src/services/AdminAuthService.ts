import { dummyEmployees } from "../data/auth.data";
import type {
  AdminAuthValidationResult,
  AdminLoginPayload,
  Employee,
} from "../types/auth.types";

const ADMIN_AUTH_STORAGE_KEY = "wolfpin_admin_employee";

export class AdminAuthService {
  static getCurrentEmployee(): Employee | null {
    const storedEmployee = localStorage.getItem(ADMIN_AUTH_STORAGE_KEY);

    if (!storedEmployee) {
      return null;
    }

    try {
      return JSON.parse(storedEmployee) as Employee;
    } catch {
      localStorage.removeItem(ADMIN_AUTH_STORAGE_KEY);
      return null;
    }
  }

  static isAuthenticated(): boolean {
    return this.getCurrentEmployee() !== null;
  }

  static login(payload: AdminLoginPayload): Employee {
    const employee = dummyEmployees.find(
      (item) => item.email.toLowerCase() === payload.email.toLowerCase()
    );

    if (!employee) {
      throw new Error("Employee tidak ditemukan. User biasa tidak bisa login admin.");
    }

    if (!employee.isActive) {
      throw new Error("Akun employee tidak aktif.");
    }

    localStorage.setItem(ADMIN_AUTH_STORAGE_KEY, JSON.stringify(employee));

    return employee;
  }

  static logout(): void {
    localStorage.removeItem(ADMIN_AUTH_STORAGE_KEY);
  }

  static validateLogin(
    payload: AdminLoginPayload
  ): AdminAuthValidationResult<AdminLoginPayload> {
    const errors: AdminAuthValidationResult<AdminLoginPayload>["errors"] = {};

    if (!payload.email.trim()) {
      errors.email = "Email wajib diisi.";
    } else if (!payload.email.includes("@")) {
      errors.email = "Format email tidak valid.";
    }

    if (!payload.password.trim()) {
      errors.password = "Password wajib diisi.";
    } else if (payload.password.length < 6) {
      errors.password = "Password minimal 6 karakter.";
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  }
}
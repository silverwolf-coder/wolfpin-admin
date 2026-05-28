import { EmployeeRepository } from "../repositories/EmployeeRepository";
import type {
  Employee,
  EmployeeForm,
  EmployeeValidationResult,
} from "../types/employee.types";

function getNow(): string {
  return new Date().toISOString();
}

export class EmployeeService {
  static getEmployees(): Employee[] {
    return EmployeeRepository.getEmployees().sort((firstEmployee, secondEmployee) =>
      firstEmployee.name.localeCompare(secondEmployee.name)
    );
  }

  static getEmployeeById(employeeId: string): Employee | undefined {
    return EmployeeRepository.getEmployeeById(employeeId);
  }

  static createEmployee(form: EmployeeForm): Employee {
    const now = getNow();

    const newEmployee: Employee = {
      id: `employee-${Date.now()}`,
      name: form.name,
      email: form.email,
      role: form.role,
      avatarUrl: form.avatarUrl,
      isActive: form.isActive,
      createdAt: now,
      updatedAt: now,
    };

    return EmployeeRepository.createEmployee(newEmployee);
  }

  static updateEmployee(employeeId: string, form: EmployeeForm): Employee {
    const currentEmployee = EmployeeRepository.getEmployeeById(employeeId);

    if (!currentEmployee) {
      throw new Error("Employee tidak ditemukan.");
    }

    const updatedEmployee: Employee = {
      ...currentEmployee,
      name: form.name,
      email: form.email,
      role: form.role,
      avatarUrl: form.avatarUrl,
      isActive: form.isActive,
      updatedAt: getNow(),
    };

    return EmployeeRepository.updateEmployee(employeeId, updatedEmployee);
  }

  static deleteEmployee(employeeId: string): void {
    EmployeeRepository.deleteEmployee(employeeId);
  }

  static resetEmployees(): Employee[] {
    return EmployeeRepository.resetEmployees();
  }

  static validateEmployeeForm(
    form: EmployeeForm,
    ignoredEmployeeId?: string
  ): EmployeeValidationResult {
    const errors: EmployeeValidationResult["errors"] = {};

    if (!form.name.trim()) {
      errors.name = "Nama employee wajib diisi.";
    }

    if (!form.email.trim()) {
      errors.email = "Email wajib diisi.";
    } else if (!form.email.includes("@")) {
      errors.email = "Format email tidak valid.";
    } else if (
      EmployeeRepository.isEmailExists(form.email, ignoredEmployeeId)
    ) {
      errors.email = "Email sudah digunakan employee lain.";
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  }
}
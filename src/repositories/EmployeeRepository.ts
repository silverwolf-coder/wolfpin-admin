import { dummyEmployeesData } from "../data/employees.data";
import type { Employee } from "../types/employee.types";

const EMPLOYEE_STORAGE_KEY = "wolfpin_admin_employees";

export class EmployeeRepository {
  static getEmployees(): Employee[] {
    const storedEmployees = localStorage.getItem(EMPLOYEE_STORAGE_KEY);

    if (!storedEmployees) {
      this.seedEmployees();
      return dummyEmployeesData;
    }

    try {
      return JSON.parse(storedEmployees) as Employee[];
    } catch {
      this.seedEmployees();
      return dummyEmployeesData;
    }
  }

  static saveEmployees(employees: Employee[]): void {
    localStorage.setItem(EMPLOYEE_STORAGE_KEY, JSON.stringify(employees));
  }

  static seedEmployees(): void {
    localStorage.setItem(
      EMPLOYEE_STORAGE_KEY,
      JSON.stringify(dummyEmployeesData)
    );
  }

  static resetEmployees(): Employee[] {
    this.seedEmployees();
    return dummyEmployeesData;
  }

  static getEmployeeById(employeeId: string): Employee | undefined {
    return this.getEmployees().find((employee) => employee.id === employeeId);
  }

  static createEmployee(employee: Employee): Employee {
    const employees = this.getEmployees();
    this.saveEmployees([employee, ...employees]);
    return employee;
  }

  static updateEmployee(
    employeeId: string,
    updatedEmployee: Employee
  ): Employee {
    const employees = this.getEmployees();

    const nextEmployees = employees.map((employee) => {
      if (employee.id !== employeeId) {
        return employee;
      }

      return updatedEmployee;
    });

    this.saveEmployees(nextEmployees);

    return updatedEmployee;
  }

  static deleteEmployee(employeeId: string): void {
    const nextEmployees = this.getEmployees().filter(
      (employee) => employee.id !== employeeId
    );

    this.saveEmployees(nextEmployees);
  }

  static isEmailExists(email: string, ignoredEmployeeId?: string): boolean {
    return this.getEmployees().some((employee) => {
      if (ignoredEmployeeId && employee.id === ignoredEmployeeId) {
        return false;
      }

      return employee.email.toLowerCase() === email.toLowerCase();
    });
  }
}
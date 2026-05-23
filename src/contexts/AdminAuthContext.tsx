import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { AdminAuthService } from "../services/AdminAuthService";
import type { AdminLoginPayload, Employee } from "../types/auth.types";

interface AdminAuthContextValue {
  employee: Employee | null;
  isAuthenticated: boolean;
  login: (payload: AdminLoginPayload) => Employee;
  logout: () => void;
}

const AdminAuthContext = createContext<AdminAuthContextValue | undefined>(
  undefined
);

interface AdminAuthProviderProps {
  children: ReactNode;
}

export function AdminAuthProvider({ children }: AdminAuthProviderProps) {
  const [employee, setEmployee] = useState<Employee | null>(() =>
    AdminAuthService.getCurrentEmployee()
  );

  function login(payload: AdminLoginPayload): Employee {
    const loggedInEmployee = AdminAuthService.login(payload);
    setEmployee(loggedInEmployee);
    return loggedInEmployee;
  }

  function logout() {
    AdminAuthService.logout();
    setEmployee(null);
  }

  const value = useMemo<AdminAuthContextValue>(() => {
    return {
      employee,
      isAuthenticated: employee !== null,
      login,
      logout,
    };
  }, [employee]);

  return (
    <AdminAuthContext.Provider value={value}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);

  if (!context) {
    throw new Error("useAdminAuth harus digunakan di dalam AdminAuthProvider.");
  }

  return context;
}
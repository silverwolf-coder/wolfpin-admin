import type { Employee } from "../types/auth.types";

export const dummyEmployees: Employee[] = [
  {
    id: "employee-owner-001",
    name: "Owner WolfPin",
    email: "owner@wolfpin.dev",
    role: "owner",
    isActive: true,
    createdAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "employee-admin-001",
    name: "Admin WolfPin",
    email: "admin@wolfpin.dev",
    role: "admin",
    isActive: true,
    createdAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "employee-support-001",
    name: "Support WolfPin",
    email: "support@wolfpin.dev",
    role: "support",
    isActive: true,
    createdAt: "2026-01-01T00:00:00.000Z",
  },
];
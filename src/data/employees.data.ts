import type { Employee } from "../types/employee.types";

export const dummyEmployeesData: Employee[] = [
  {
    id: "employee-owner-001",
    name: "Owner WolfPin",
    email: "owner@wolfpin.dev",
    role: "owner",
    avatarUrl:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop",
    isActive: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "employee-admin-001",
    name: "Admin WolfPin",
    email: "admin@wolfpin.dev",
    role: "admin",
    avatarUrl:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=800&auto=format&fit=crop",
    isActive: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "employee-support-001",
    name: "Support WolfPin",
    email: "support@wolfpin.dev",
    role: "support",
    avatarUrl:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=800&auto=format&fit=crop",
    isActive: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
];
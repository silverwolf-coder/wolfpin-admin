import { Edit, PlusCircle, RotateCcw, Trash2 } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../../components/ui/Button";
import { EmptyState } from "../../components/ui/EmptyState";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { EmployeeService } from "../../services/EmployeeService";
import type { Employee } from "../../types/employee.types";

export function EmployeeListPage() {
  const [employees, setEmployees] = useState<Employee[]>(() =>
    EmployeeService.getEmployees()
  );

  function refreshEmployees() {
    setEmployees(EmployeeService.getEmployees());
  }

  function handleDelete(employeeId: string) {
    const isConfirmed = confirm("Yakin ingin menghapus employee ini?");

    if (!isConfirmed) {
      return;
    }

    EmployeeService.deleteEmployee(employeeId);
    refreshEmployees();
  }

  function handleReset() {
    const isConfirmed = confirm("Reset employee ke dummy data awal?");

    if (!isConfirmed) {
      return;
    }

    setEmployees(EmployeeService.resetEmployees());
  }

  return (
    <div>
      <SectionHeader
        eyebrow="Employees"
        title="Employee Management"
        description="Kelola akun admin/employee. User customer tidak bisa login ke admin panel."
        action={
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" onClick={handleReset}>
              <span className="inline-flex items-center gap-2">
                <RotateCcw className="h-4 w-4" />
                Reset
              </span>
            </Button>

            <Link to="/admin/employees/create">
              <Button>
                <span className="inline-flex items-center gap-2">
                  <PlusCircle className="h-4 w-4" />
                  Create Employee
                </span>
              </Button>
            </Link>
          </div>
        }
      />

      {employees.length === 0 ? (
        <EmptyState
          title="Belum ada employee"
          description="Tambahkan employee pertama untuk admin panel."
        />
      ) : (
        <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04]">
          <div className="hidden grid-cols-[90px_1.4fr_1fr_110px_120px] border-b border-white/10 bg-white/[0.03] px-5 py-4 text-sm font-black text-slate-300 xl:grid">
            <div>Avatar</div>
            <div>Employee</div>
            <div>Role</div>
            <div>Status</div>
            <div>Aksi</div>
          </div>

          <div className="divide-y divide-white/10">
            {employees.map((employee) => (
              <div
                key={employee.id}
                className="grid gap-4 px-5 py-5 text-sm xl:grid-cols-[90px_1.4fr_1fr_110px_120px] xl:items-center"
              >
                <img
                  src={employee.avatarUrl}
                  alt={employee.name}
                  className="h-16 w-16 rounded-2xl object-cover"
                />

                <div>
                  <p className="font-black text-white">{employee.name}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {employee.email}
                  </p>
                </div>

                <div className="font-black text-pink-300">{employee.role}</div>

                <StatusBadge isActive={employee.isActive} />

                <div className="flex gap-2">
                  <Link
                    to={`/admin/employees/${employee.id}/edit`}
                    className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-slate-300 transition hover:border-cyan-300 hover:text-cyan-300"
                  >
                    <Edit className="h-4 w-4" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleDelete(employee.id)}
                    className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-pink-300 transition hover:border-pink-300 hover:bg-pink-400/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
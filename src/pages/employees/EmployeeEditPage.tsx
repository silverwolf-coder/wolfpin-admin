import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { EmployeeForm } from "../../components/employees/EmployeeForm";
import { Button } from "../../components/ui/Button";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { EmployeeService } from "../../services/EmployeeService";
import type {
  EmployeeForm as EmployeeFormType,
  EmployeeValidationResult,
} from "../../types/employee.types";

export function EmployeeEditPage() {
  const navigate = useNavigate();
  const { employeeId } = useParams();

  const employee = employeeId
    ? EmployeeService.getEmployeeById(employeeId)
    : undefined;

  const [form, setForm] = useState<EmployeeFormType>(() => ({
    name: employee?.name ?? "",
    email: employee?.email ?? "",
    role: employee?.role ?? "staff",
    avatarUrl: employee?.avatarUrl ?? "",
    isActive: employee?.isActive ?? true,
  }));

  const [errors, setErrors] = useState<EmployeeValidationResult["errors"]>({});

  function handleChange(
    field: keyof EmployeeFormType,
    value: string | number | boolean
  ) {
    setForm((previousForm) => ({
      ...previousForm,
      [field]: value,
    }));

    setErrors((previousErrors) => ({
      ...previousErrors,
      [field]: undefined,
    }));
  }

  function handleSubmit() {
    if (!employeeId) {
      return;
    }

    const validation = EmployeeService.validateEmployeeForm(form, employeeId);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    EmployeeService.updateEmployee(employeeId, form);
    navigate("/admin/employees");
  }

  if (!employee) {
    return (
      <section className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 text-center">
        <p className="text-sm font-black uppercase tracking-[0.25em] text-pink-300">
          Employee Not Found
        </p>

        <h1 className="mt-3 text-3xl font-black text-white">
          Employee tidak ditemukan
        </h1>

        <Link to="/admin/employees" className="mt-6 inline-block">
          <Button>Kembali ke Employees</Button>
        </Link>
      </section>
    );
  }

  return (
    <div>
      <SectionHeader
        eyebrow="Edit Employee"
        title={`Edit ${employee.name}`}
        description="Update akun employee, role, avatar, dan status aktif."
      />

      <EmployeeForm
        form={form}
        errors={errors}
        submitLabel="Save Changes"
        onChange={handleChange}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { EmployeeForm } from "../../components/employees/EmployeeForm";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { EmployeeService } from "../../services/EmployeeService";
import type {
  EmployeeForm as EmployeeFormType,
  EmployeeValidationResult,
} from "../../types/employee.types";

const initialForm: EmployeeFormType = {
  name: "",
  email: "",
  role: "staff",
  avatarUrl: "",
  isActive: true,
};

export function EmployeeCreatePage() {
  const navigate = useNavigate();

  const [form, setForm] = useState<EmployeeFormType>(initialForm);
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
    const validation = EmployeeService.validateEmployeeForm(form);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    EmployeeService.createEmployee(form);
    navigate("/admin/employees");
  }

  return (
    <div>
      <SectionHeader
        eyebrow="Create Employee"
        title="Tambah Employee Baru"
        description="Tambahkan akun admin/employee. Akun ini berbeda dari user customer."
      />

      <EmployeeForm
        form={form}
        errors={errors}
        submitLabel="Create Employee"
        onChange={handleChange}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
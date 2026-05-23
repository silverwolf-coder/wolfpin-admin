import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { AdminAuthLayout } from "../../layouts/AdminAuthLayout";
import { Button } from "../../components/ui/Button";
import { FormInput } from "../../components/ui/FormInput";
import { useAdminAuth } from "../../contexts/AdminAuthContext";
import { AdminAuthService } from "../../services/AdminAuthService";
import type { AdminLoginPayload } from "../../types/auth.types";

const initialForm: AdminLoginPayload = {
  email: "",
  password: "",
};

export function AdminLoginPage() {
  const navigate = useNavigate();
  const { login } = useAdminAuth();

  const [form, setForm] = useState<AdminLoginPayload>(initialForm);
  const [errors, setErrors] = useState<
    Partial<Record<keyof AdminLoginPayload, string>>
  >({});
  const [loginError, setLoginError] = useState("");

  function handleChange(field: keyof AdminLoginPayload, value: string) {
    setForm((previousForm) => ({
      ...previousForm,
      [field]: value,
    }));

    setErrors((previousErrors) => ({
      ...previousErrors,
      [field]: undefined,
    }));

    setLoginError("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validation = AdminAuthService.validateLogin(form);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    try {
      login(form);
      navigate("/admin");
    } catch (error) {
      setLoginError(
        error instanceof Error ? error.message : "Login admin gagal."
      );
    }
  }

  return (
    <AdminAuthLayout>
      <h2 className="text-3xl font-black text-white">Login Admin</h2>

      <p className="mt-2 text-sm leading-6 text-slate-400">
        Masuk memakai akun employee. Akun customer tidak bisa digunakan di admin
        panel.
      </p>

      {loginError && (
        <div className="mt-5 rounded-2xl border border-pink-400/30 bg-pink-400/10 p-4 text-sm font-bold text-pink-200">
          {loginError}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <FormInput
          label="Email Employee"
          type="email"
          placeholder="admin@wolfpin.dev"
          value={form.email}
          error={errors.email}
          onChange={(event) => handleChange("email", event.target.value)}
        />

        <FormInput
          label="Password"
          type="password"
          placeholder="Minimal 6 karakter"
          value={form.password}
          error={errors.password}
          onChange={(event) => handleChange("password", event.target.value)}
        />

        <Button type="submit" className="w-full">
          Login Admin
        </Button>
      </form>

      <div className="mt-6 rounded-2xl border border-cyan-300/20 bg-cyan-300/10 p-4 text-sm leading-6 text-cyan-100">
        <p className="font-black">Dummy Employee Account</p>
        <p>Email: admin@wolfpin.dev</p>
        <p>Password: 123456</p>
      </div>
    </AdminAuthLayout>
  );
}
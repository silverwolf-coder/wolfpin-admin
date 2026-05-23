import { RouterProvider } from "react-router-dom";
import { AdminAuthProvider } from "../contexts/AdminAuthContext";
import { router } from "./router";

export default function App() {
  return (
    <AdminAuthProvider>
      <RouterProvider router={router} />
    </AdminAuthProvider>
  );
}
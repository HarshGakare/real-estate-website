import { Suspense } from "react";
import AdminLoginPage from "./LoginContent";

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AdminLoginPage />
    </Suspense>
  );
}
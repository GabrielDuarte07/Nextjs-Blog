//export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import { LoginForm } from "@/components/admin/LoginForm";
import { ErrorMessage } from "@/components/ErrorMessage";

export function generateMetadata(): Metadata {
  return {
    title: "Login",
  };
}

export default async function AdminLoginPage() {
  const allowLogin = Boolean(Number(process.env.ALLOW_LOGIN));
  if (!allowLogin) {
    return (
      <ErrorMessage
        contentTitle="403"
        content="grant access do login system using ALLOW_LOGIN"
      />
    );
  }
  return <LoginForm />;
}

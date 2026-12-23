import type { Metadata } from "next";
import Image from "next/image";
import { redirect } from "next/navigation";
import logo from "@/assets/img/logo.png";
import { LoginForm } from "@/components/admin/LoginForm";
import { hasSession, isAdminConfigured } from "@/lib/session";

export const metadata: Metadata = { title: "Yönetici girişi" };

export default async function LoginPage() {
  if (await hasSession()) redirect("/admin");
  return (
    <main className="ad-login">
      <Image src={logo} alt="DOKUN" loading="eager" sizes="120px" />
      <h1>Yönetici girişi</h1>
      {isAdminConfigured() ? (
        <LoginForm />
      ) : (
        <p className="formerr">
          Panel henüz kurulmadı. Sunucu ortamında ADMIN_USERNAME, ADMIN_PASSWORD ve en az 32 karakterlik SESSION_SECRET tanımlanmalı.
        </p>
      )}
    </main>
  );
}

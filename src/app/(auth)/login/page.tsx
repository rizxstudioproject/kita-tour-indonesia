import { Logo } from "@/components/ui/Logo";
import {
  AuthExperience,
  type AccountRoleChoice,
  type AuthMode,
} from "@/components/auth/AuthExperience";

interface LoginPageProps {
  searchParams: Promise<{
    tab?: string;
    role?: string;
    view?: string;
    next?: string;
  }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;

  const initialTab: AuthMode = params.tab === "signup" ? "signup" : "login";
  const initialRole: AccountRoleChoice =
    params.role === "agent" ? "agent" : "customer";
  const initialView: "entry" | "email_form" =
    params.view === "email" || params.tab === "signup" || params.role === "agent"
      ? "email_form"
      : "entry";
  const returnHref =
    params.next && params.next.startsWith("/") ? params.next : "/";

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#F6FCEB] px-4 py-12">
      {/* Ambient Brand Radial Gradient Backdrop (Inspired by Reference Image 1, using Kita Tour palette) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-24 h-[520px] w-[520px] rounded-full bg-[#EAFFD0] blur-3xl opacity-95"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -right-24 h-[520px] w-[520px] rounded-full bg-[#B0E454]/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.75)_0%,transparent_70%)]"
      />

      {/* Centered Brand Header + Login Card */}
      <div className="relative z-10 flex w-full max-w-[440px] flex-col items-center">
        <div className="mb-6 flex flex-col items-center text-center">
          <Logo variant="dark" />
          <p className="mt-2 text-xs font-semibold tracking-wide text-[#224F10]/80">
            Travel Beyond Ordinary · Sumatera Barat & Nusantara
          </p>
        </div>

        <AuthExperience
          variant="page"
          initialTab={initialTab}
          initialRole={initialRole}
          initialView={initialView}
          returnHref={returnHref}
        />
      </div>
    </main>
  );
}

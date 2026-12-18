import { Logo } from "@/components/Logo";
import { RegisterForm } from "@/components/forms/RegisterForm";

export const metadata = { title: "Register — Faith Property Management International" };

export default function RegisterPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-navy px-5 text-white">
      <div className="w-full max-w-[460px] rounded-brand bg-white p-8 text-ink shadow-brand">
        <Logo className="!text-ink [&_small]:!text-muted" />
        <h1 className="mt-6 text-2xl font-black">Create an account</h1>
        <p className="mt-1 text-sm text-muted">
          Register as a tenant or property owner.
        </p>
        <RegisterForm />
      </div>
    </main>
  );
}

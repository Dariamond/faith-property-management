import { Logo } from "@/components/Logo";
import { LoginForm } from "@/components/forms/LoginForm";

export const metadata = {
  title: "Login — Faith Property Management International",
};

export default function LoginPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-navy px-5 text-white">
      <div className="w-full max-w-[420px] rounded-brand bg-white p-8 text-ink shadow-brand">
        <Logo className="!text-ink [&_small]:!text-muted" />
        <h1 className="mt-6 text-2xl font-black">Welcome back</h1>
        <p className="mt-1 text-sm text-muted">
          Sign in to your admin, owner or tenant account.
        </p>
        <LoginForm />
        <p className="mt-4 text-center text-sm text-muted">
          No account?{" "}
          <a href="/register" className="font-bold text-gold-dark">
            Register
          </a>
        </p>
      </div>
    </main>
  );
}

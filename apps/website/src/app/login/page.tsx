import Link from "next/link";
import LoginForm from "./login-form";

export const dynamic = "force-dynamic";
export const metadata = { title: "Staff sign in" };

export default function LoginPage() {
  const configured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);

  return (
    <main className="min-h-[65vh] bg-slate-50 px-5 py-16">
      <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-xs font-bold uppercase tracking-[.2em] text-blue-700">Futurevision Technologies</p>
        <h1 className="mt-3 text-3xl font-black text-slate-900">Staff sign in</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">Authorized team members can access the internal operations workspace.</p>
        {!configured ? (
          <div className="mt-7 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
            <strong>Setup required.</strong> Connect a Supabase project and add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY to the website environment before signing in can work.
          </div>
        ) : <LoginForm />}
        <Link href="/" className="mt-7 inline-block text-sm font-semibold text-blue-700 hover:underline">← Back to company website</Link>
      </div>
    </main>
  );
}

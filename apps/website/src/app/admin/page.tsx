import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "./actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "Operations dashboard" };

export default async function AdminDashboard() {
  const configured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);

  if (!configured) {
    return (
      <main className="mx-auto max-w-3xl px-5 py-16">
        <h1 className="text-3xl font-black text-slate-900">Operations dashboard setup</h1>
        <p className="mt-4 leading-7 text-slate-600">Connect a Supabase project and configure the website environment variables before this protected workspace can be used.</p>
        <Link href="/login" className="mt-6 inline-block font-semibold text-blue-700 hover:underline">Open staff sign in</Link>
      </main>
    );
  }

  const supabase = await createClient();
  const { data: claimsData } = await supabase.auth.getClaims();
  const claims = claimsData?.claims;
  const userId = claims?.sub;

  if (typeof userId !== "string") redirect("/login");

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("display_name, role")
    .eq("id", userId)
    .maybeSingle();

  if (error || !profile || !["admin", "staff"].includes(profile.role)) {
    return (
      <main className="mx-auto max-w-3xl px-5 py-16">
        <h1 className="text-3xl font-black text-slate-900">Access not enabled</h1>
        <p className="mt-4 leading-7 text-slate-600">Your account is signed in, but it does not have an approved Futurevision staff profile. Contact the account administrator.</p>
        <form action={signOut} className="mt-6"><button className="rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-bold text-white">Sign out</button></form>
      </main>
    );
  }

  const displayName = profile.display_name || (typeof claims?.email === "string" ? claims.email : "Team member");

  return (
    <main className="min-h-[65vh] bg-slate-50 px-5 py-12">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.2em] text-blue-700">Futurevision Technologies</p>
            <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-900">Operations dashboard</h1>
            <p className="mt-2 text-sm text-slate-600">Signed in as {displayName} · {profile.role}</p>
          </div>
          <form action={signOut}><button className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-100">Sign out</button></form>
        </div>

        <section className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
          <h2 className="text-lg font-bold text-emerald-950">Authentication foundation installed</h2>
          <p className="mt-2 text-sm leading-6 text-emerald-900">This page verifies your Supabase session on the server and checks your staff role before showing the workspace. Database Row Level Security is defined separately in the migration.</p>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-bold text-slate-900">Operations modules</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">The database foundation is designed for leads, projects, invoices, and support tickets. The next development step is connecting these modules to live database records with validation and audit history.</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {["Leads", "Projects", "Invoices", "Support tickets"].map((item) => (
              <div key={item} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="font-semibold text-slate-800">{item}</p>
                <p className="mt-1 text-xs text-slate-500">Database schema prepared · UI integration pending</p>
              </div>
            ))}
          </div>
        </section>

        <p className="mt-6 text-xs leading-5 text-slate-500">Do not store sensitive customer or financial data until the Supabase migration has been applied, account access has been tested, backups are configured, and the production security review is complete.</p>
      </div>
    </main>
  );
}

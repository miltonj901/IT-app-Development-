"use client";

import { useMemo, useState } from "react";

type Lead = { id: number; name: string; company: string; service: string; stage: string };
type Project = { id: string; name: string; client: string; status: string; progress: number };
type Invoice = { id: string; client: string; amount: string; status: string; due: string };
type Ticket = { id: string; subject: string; client: string; priority: string; status: string };

const initialLeads: Lead[] = [
  { id: 1, name: "Jordan Lee", company: "Northside Retail", service: "Business website", stage: "New" },
  { id: 2, name: "Avery Brooks", company: "Bright Path Academy", service: "Workflow automation", stage: "Contacted" },
  { id: 3, name: "Taylor Morgan", company: "Morgan Consulting", service: "IT consulting", stage: "Discovery" }
];
const projects: Project[] = [
  { id: "FV-101", name: "Business website refresh", client: "Northside Retail", status: "In progress", progress: 65 },
  { id: "FV-102", name: "Enrollment workflow review", client: "Bright Path Academy", status: "Planning", progress: 25 },
  { id: "FV-103", name: "Internal service portal", client: "Morgan Consulting", status: "Review", progress: 90 }
];
const invoices: Invoice[] = [
  { id: "INV-2026-014", client: "Northside Retail", amount: "$1,250.00", status: "Awaiting payment", due: "Dec 18, 2026" },
  { id: "INV-2026-013", client: "Bright Path Academy", amount: "$650.00", status: "Paid", due: "Dec 05, 2026" },
  { id: "INV-2026-012", client: "Morgan Consulting", amount: "$300.00", status: "Draft", due: "Not sent" }
];
const initialTickets: Ticket[] = [
  { id: "SUP-031", subject: "Email setup assistance", client: "Northside Retail", priority: "Normal", status: "Open" },
  { id: "SUP-030", subject: "Website image update", client: "Bright Path Academy", priority: "Low", status: "In progress" },
  { id: "SUP-029", subject: "Cannot access shared folder", client: "Morgan Consulting", priority: "High", status: "Open" }
];

const tabs = ["Overview", "Leads", "Projects", "Invoices", "Support"];

export default function AdminDashboard() {
  const [tab, setTab] = useState("Overview");
  const [query, setQuery] = useState("");
  const [leads, setLeads] = useState(initialLeads);
  const [tickets, setTickets] = useState(initialTickets);
  const [notice, setNotice] = useState("");

  const filteredLeads = useMemo(() => leads.filter(x => [x.name,x.company,x.service,x.stage].join(" ").toLowerCase().includes(query.toLowerCase())), [leads,query]);
  const filteredProjects = useMemo(() => projects.filter(x => [x.name,x.client,x.status].join(" ").toLowerCase().includes(query.toLowerCase())), [query]);
  const filteredInvoices = useMemo(() => invoices.filter(x => [x.id,x.client,x.status].join(" ").toLowerCase().includes(query.toLowerCase())), [query]);
  const filteredTickets = useMemo(() => tickets.filter(x => [x.id,x.subject,x.client,x.status].join(" ").toLowerCase().includes(query.toLowerCase())), [tickets,query]);

  function addSampleLead() {
    const nextId = Math.max(0, ...leads.map(x => x.id)) + 1;
    setLeads([{ id: nextId, name: "New sample contact", company: "New prospect", service: "Needs qualification", stage: "New" }, ...leads]);
    setNotice("A sample lead was added in this browser session only.");
  }
  function advanceTicket(id: string) {
    setTickets(current => current.map(ticket => ticket.id === id ? { ...ticket, status: ticket.status === "Open" ? "In progress" : "Resolved" } : ticket));
    setNotice("Sample ticket status updated in this browser session only.");
  }

  return <main className="min-h-screen bg-slate-50">
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div><p className="text-xs font-bold uppercase tracking-[.2em] text-blue-700">Futurevision Technologies</p><h1 className="mt-2 text-3xl font-black tracking-tight text-slate-900">Business dashboard</h1><p className="mt-2 text-sm text-slate-600">A starter workspace for leads, delivery, billing, and customer support.</p></div>
        <span className="w-fit rounded-full border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800">DEMO DATA · NOT SECURE FOR LIVE USE</span>
      </div>

      <div className="mt-7 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
        <strong>Prototype notice:</strong> This dashboard has no login, database, access controls, or server-side persistence. All records are fictional examples and changes disappear when the page is refreshed. Do not enter real customer, financial, or confidential information.
      </div>

      <div className="mt-7 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Dashboard sections">
          {tabs.map(item => <button key={item} role="tab" aria-selected={tab===item} onClick={() => {setTab(item);setNotice("");}} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${tab===item ? "bg-slate-900 text-white" : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"}`}>{item}</button>)}
        </div>
        <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search this section…" aria-label="Search dashboard" className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-600 lg:max-w-xs" />
      </div>

      {notice && <p role="status" className="mt-4 rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-800">{notice}</p>}

      {tab === "Overview" && <section className="mt-7">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[[leads.length,"Open leads","Across the sample pipeline"],[projects.length,"Active projects","Illustrative project records"],[invoices.filter(x=>x.status!=="Paid").length,"Unpaid / draft invoices","Not connected to payments"],[tickets.filter(x=>x.status!=="Resolved").length,"Open support tickets","Sample support queue"]].map(([value,label,sub])=><article key={String(label)} className="rounded-xl border border-slate-200 bg-white p-5"><p className="text-sm font-medium text-slate-500">{label}</p><p className="mt-2 text-3xl font-black text-slate-900">{value}</p><p className="mt-1 text-xs text-slate-500">{sub}</p></article>)}
        </div>
        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          <article className="rounded-xl border border-slate-200 bg-white p-6"><h2 className="font-bold text-slate-900">Recent leads</h2><div className="mt-4 space-y-4">{leads.slice(0,3).map(x=><div key={x.id} className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3 last:border-0"><div><p className="font-semibold text-slate-800">{x.name}</p><p className="text-sm text-slate-500">{x.company} · {x.service}</p></div><span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800">{x.stage}</span></div>)}</div></article>
          <article className="rounded-xl border border-slate-200 bg-white p-6"><h2 className="font-bold text-slate-900">Latest support requests</h2><div className="mt-4 space-y-4">{tickets.slice(0,3).map(x=><div key={x.id} className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3 last:border-0"><div><p className="font-semibold text-slate-800">{x.subject}</p><p className="text-sm text-slate-500">{x.id} · {x.client}</p></div><span className="text-xs font-semibold text-slate-600">{x.status}</span></div>)}</div></article>
        </div>
      </section>}

      {tab === "Leads" && <section className="mt-7 rounded-xl border border-slate-200 bg-white p-6"><div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-lg font-bold">Lead pipeline</h2><p className="mt-1 text-sm text-slate-500">Track prospective customers and requested services.</p></div><button onClick={addSampleLead} className="rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-800">＋ Add sample lead</button></div><div className="mt-5 overflow-x-auto"><table className="w-full min-w-[620px] text-left text-sm"><thead className="text-xs uppercase text-slate-500"><tr><th className="pb-3">Contact</th><th className="pb-3">Company</th><th className="pb-3">Service</th><th className="pb-3">Stage</th></tr></thead><tbody>{filteredLeads.map(x=><tr key={x.id} className="border-t border-slate-100"><td className="py-4 font-semibold">{x.name}</td><td>{x.company}</td><td>{x.service}</td><td><span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800">{x.stage}</span></td></tr>)}</tbody></table>{filteredLeads.length===0&&<p className="py-8 text-center text-sm text-slate-500">No matching leads.</p>}</div></section>}

      {tab === "Projects" && <section className="mt-7 rounded-xl border border-slate-200 bg-white p-6"><h2 className="text-lg font-bold">Project delivery</h2><p className="mt-1 text-sm text-slate-500">Illustrative delivery milestones and progress.</p><div className="mt-5 space-y-5">{filteredProjects.map(x=><div key={x.id} className="border-b border-slate-100 pb-5 last:border-0"><div className="flex flex-wrap justify-between gap-2"><div><p className="font-semibold">{x.name}</p><p className="mt-1 text-sm text-slate-500">{x.id} · {x.client}</p></div><span className="h-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold">{x.status}</span></div><div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-blue-600" style={{width:`${x.progress}%`}} /></div><p className="mt-2 text-right text-xs font-semibold text-slate-500">{x.progress}%</p></div>)}</div>{filteredProjects.length===0&&<p className="py-8 text-center text-sm text-slate-500">No matching projects.</p>}</section>}

      {tab === "Invoices" && <section className="mt-7 rounded-xl border border-slate-200 bg-white p-6"><h2 className="text-lg font-bold">Invoices</h2><p className="mt-1 text-sm text-slate-500">Sample billing records only. No money is collected here.</p><div className="mt-5 overflow-x-auto"><table className="w-full min-w-[620px] text-left text-sm"><thead className="text-xs uppercase text-slate-500"><tr><th className="pb-3">Invoice</th><th className="pb-3">Client</th><th className="pb-3">Amount</th><th className="pb-3">Due</th><th className="pb-3">Status</th></tr></thead><tbody>{filteredInvoices.map(x=><tr key={x.id} className="border-t border-slate-100"><td className="py-4 font-semibold">{x.id}</td><td>{x.client}</td><td>{x.amount}</td><td>{x.due}</td><td>{x.status}</td></tr>)}</tbody></table>{filteredInvoices.length===0&&<p className="py-8 text-center text-sm text-slate-500">No matching invoices.</p>}</div></section>}

      {tab === "Support" && <section className="mt-7 rounded-xl border border-slate-200 bg-white p-6"><h2 className="text-lg font-bold">Customer support queue</h2><p className="mt-1 text-sm text-slate-500">Move sample tickets through the workflow.</p><div className="mt-5 space-y-3">{filteredTickets.map(x=><div key={x.id} className="flex flex-col justify-between gap-3 rounded-lg border border-slate-100 p-4 sm:flex-row sm:items-center"><div><p className="font-semibold">{x.subject}</p><p className="mt-1 text-sm text-slate-500">{x.id} · {x.client} · {x.priority} priority</p></div><div className="flex items-center gap-3"><span className="text-xs font-semibold text-slate-600">{x.status}</span>{x.status!=="Resolved"&&<button onClick={()=>advanceTicket(x.id)} className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-bold hover:bg-slate-50">Advance status</button>}</div></div>)}</div>{filteredTickets.length===0&&<p className="py-8 text-center text-sm text-slate-500">No matching tickets.</p>}</section>}

      <p className="mt-8 text-xs leading-5 text-slate-500">Prototype only. Sample records are fictional. Before live deployment, implement authenticated user accounts, server-side authorization, a protected database, audit logging, backups, privacy controls, and tested recovery procedures.</p>
    </div>
  </main>;
}

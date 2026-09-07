import { AdminShell, Button, StatusNotice } from "@web-framework/ui";

const items = [
  { label: "Overview", href: "/admin/full-auth/dashboard", current: true },
  { label: "Users", href: "#users" },
  { label: "Projects", href: "#projects" },
  { label: "Audit log", href: "#audit" },
  { label: "Settings", href: "#settings" },
];

export const metadata = { title: "Full-auth dashboard", robots: { index: false, follow: false } };

export default function FullAuthDashboardPage() {
  return (
    <AdminShell product="Atlas" items={items} user={<><strong className="block text-[var(--wf-text)]">Ada Operator</strong><span>Administrator · Preview</span></>} header={<div><p className="text-sm font-semibold">Overview</p><p className="text-xs text-[var(--wf-muted)]">Full account administration</p></div>}>
      <div className="grid gap-6">
        <StatusNotice title="Static security showcase">A production request must resolve a live Auth.js session and active administrator record before rendering this data.</StatusNotice>
        <section className="grid gap-4 sm:grid-cols-3">
          {[['Active users', '1,248'], ['Projects', '86'], ['Events today', '4,921']].map(([label, value]) => <article key={label} className="rounded-xl border border-[var(--wf-border)] bg-white p-5"><p className="text-sm text-[var(--wf-muted)]">{label}</p><p className="mt-2 text-3xl font-bold tracking-[-0.04em]">{value}</p></article>)}
        </section>
        <section className="overflow-hidden rounded-xl border border-[var(--wf-border)] bg-white">
          <header className="flex items-center justify-between border-b border-[var(--wf-border)] px-5 py-4"><div><h1 className="font-bold">Recent users</h1><p className="mt-1 text-sm text-[var(--wf-muted)]">Compact real-table administration pattern.</p></div><Button size="sm">Invite user</Button></header>
          <div className="overflow-x-auto"><table className="w-full min-w-[38rem] text-left text-sm"><thead className="bg-[var(--wf-subtle)] text-xs uppercase tracking-[0.08em] text-[var(--wf-muted)]"><tr><th className="px-5 py-3">User</th><th className="px-5 py-3">Role</th><th className="px-5 py-3">Status</th><th className="px-5 py-3">Last active</th></tr></thead><tbody className="divide-y divide-[var(--wf-border)]">{[['Mina Kaya','Editor','Active','4 min ago'],['Can Demir','Administrator','Active','28 min ago'],['Leyla Aras','Reviewer','Invited','Yesterday']].map((row) => <tr key={row[0]}>{row.map((cell) => <td key={cell} className="px-5 py-4">{cell}</td>)}</tr>)}</tbody></table></div>
        </section>
      </div>
    </AdminShell>
  );
}

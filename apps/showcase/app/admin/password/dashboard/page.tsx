import { AdminShell, Button, StatusNotice } from "@web-framework/ui";

const items = [
  { label: "Content", href: "/admin/password/dashboard", current: true },
  { label: "Navigation", href: "#navigation" },
  { label: "Applications", href: "#applications" },
  { label: "Site settings", href: "#settings" },
];

export const metadata = { title: "Password admin dashboard", robots: { index: false, follow: false } };

export default function PasswordDashboardPage() {
  return (
    <AdminShell product="Site Admin" items={items} user={<><strong className="block text-[var(--wf-text)]">Single operator</strong><span>Shared identity · Preview</span></>} header={<div><p className="text-sm font-semibold">Content</p><p className="text-xs text-[var(--wf-muted)]">Password-only administration</p></div>}>
      <div className="grid gap-6">
        <StatusNotice title="Know this mode's limits" tone="warning">There is no individual attribution, account recovery, MFA, or per-user revocation. Move to full auth when more than one person needs access.</StatusNotice>
        <section className="rounded-xl border border-[var(--wf-border)] bg-white">
          <header className="flex flex-col gap-3 border-b border-[var(--wf-border)] px-5 py-4 sm:flex-row sm:items-center sm:justify-between"><div><h1 className="font-bold">Published pages</h1><p className="mt-1 text-sm text-[var(--wf-muted)]">Simple settings-oriented administration.</p></div><Button size="sm">Add page</Button></header>
          <div className="divide-y divide-[var(--wf-border)]">{[['Home page','Published'],['Application information','Draft changes'],['Contact','Published']].map(([title,status]) => <article key={title} className="flex items-center justify-between gap-4 px-5 py-4"><div><h2 className="text-sm font-semibold">{title}</h2><p className="mt-1 text-xs text-[var(--wf-muted)]">{status}</p></div><Button variant="secondary" size="sm">Edit</Button></article>)}</div>
        </section>
      </div>
    </AdminShell>
  );
}

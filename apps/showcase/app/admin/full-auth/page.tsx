import { Button, ButtonLink, Field, Input, LoginCard, StatusNotice, fieldDescriptionIds } from "@web-framework/ui";

export const metadata = { title: "Full-auth administration" };

export default function FullAuthLoginPage() {
  return (
    <LoginCard
      product="Atlas Admin"
      title="Sign in to your account"
      description="For teams that need individual identity, roles, session revocation, and audit attribution."
      notice={<StatusNotice title="Reference mode" tone="warning">Auth.js and Prisma are not configured in the showcase. Use the maintained recipe in a target project.</StatusNotice>}
      footer={<><a className="underline" href="/admin/password">View password-only mode</a><span aria-hidden="true"> · </span><a className="underline" href="/">Back home</a></>}
    >
      <div className="grid gap-4">
        <Button variant="secondary" className="w-full" disabled>Continue with Google</Button>
        <div className="flex items-center gap-3 text-xs text-[var(--wf-muted)]"><span className="h-px flex-1 bg-[var(--wf-border)]" />or use email<span className="h-px flex-1 bg-[var(--wf-border)]" /></div>
        <Field id="full-auth-email" label="Email" required description="Use an individually managed administrator account.">
          <Input id="full-auth-email" name="email" type="email" autoComplete="email" disabled aria-describedby={fieldDescriptionIds("full-auth-email", { hasDescription: true })} />
        </Field>
        <Button className="w-full" disabled>Continue</Button>
        <ButtonLink href="/admin/full-auth/dashboard" variant="quiet" className="w-full">Preview authenticated shell</ButtonLink>
      </div>
    </LoginCard>
  );
}

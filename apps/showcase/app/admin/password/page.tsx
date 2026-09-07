import { Button, ButtonLink, Field, Input, LoginCard, StatusNotice, fieldDescriptionIds } from "@web-framework/ui";

export const metadata = { title: "Password-only administration" };

export default function PasswordAdminLoginPage() {
  return (
    <LoginCard
      product="Site Admin"
      title="Administrator access"
      description="A constrained single-operator gate without fake user accounts or default credentials."
      notice={<StatusNotice title="Reference mode" tone="warning">No password is configured. The production recipe requires a generated scrypt hash, rate limiting, CSRF, and a signed session cookie.</StatusNotice>}
      footer={<><a className="underline" href="/admin/full-auth">View full-auth mode</a><span aria-hidden="true"> · </span><a className="underline" href="/">Back home</a></>}
    >
      <div className="grid gap-4">
        <Field id="admin-password" label="Admin password" required description="Use the operator-generated credential configured outside source control.">
          <Input id="admin-password" name="password" type="password" autoComplete="current-password" disabled aria-describedby={fieldDescriptionIds("admin-password", { hasDescription: true })} />
        </Field>
        <Button className="w-full" disabled>Sign in</Button>
        <ButtonLink href="/admin/password/dashboard" variant="quiet" className="w-full">Preview protected shell</ButtonLink>
      </div>
    </LoginCard>
  );
}

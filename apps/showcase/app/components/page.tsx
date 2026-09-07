import {
  Button,
  ButtonLink,
  DialogCloseButton,
  DialogContent,
  DialogRoot,
  DialogTrigger,
  Field,
  Input,
  PageShell,
  Select,
  StatusNotice,
  Textarea,
  fieldDescriptionIds,
} from "@web-framework/ui";

export const metadata = { title: "Components" };

export default function ComponentsPage() {
  return (
    <PageShell
      eyebrow="Minimal white registry"
      title="Fixed components, flexible products"
      description="The agent composes these primitives instead of inventing a visual system for each screen."
      actions={<ButtonLink href="/" variant="secondary">Back home</ButtonLink>}
    >
      <div className="grid gap-12">
        <section>
          <h2 className="text-lg font-bold">Actions</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button>Primary action</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="quiet">Quiet action</Button>
            <Button variant="danger">Delete resource</Button>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div>
            <h2 className="text-lg font-bold">Form primitives</h2>
            <div className="mt-4 grid gap-5 rounded-xl border border-[var(--wf-border)] p-5">
              <Field id="project-name" label="Project name" required description="Shown to your team and customers.">
                <Input id="project-name" name="projectName" placeholder="Acme" required aria-describedby={fieldDescriptionIds("project-name", { hasDescription: true })} />
              </Field>
              <Field id="environment" label="Environment" required>
                <Select id="environment" name="environment" required defaultValue="production">
                  <option value="production">Production</option>
                  <option value="preview">Preview</option>
                </Select>
              </Field>
              <Field id="notes" label="Notes" description="Do not place secrets here.">
                <Textarea id="notes" name="notes" aria-describedby={fieldDescriptionIds("notes", { hasDescription: true })} />
              </Field>
            </div>
          </div>
          <div>
            <h2 className="text-lg font-bold">Status and confirmation</h2>
            <div className="mt-4 grid gap-4">
              <StatusNotice title="Draft saved" tone="success">The latest server draft is version 18.</StatusNotice>
              <StatusNotice title="Provider not configured" tone="warning">Add environment configuration before enabling this integration.</StatusNotice>
              <DialogRoot>
                <DialogTrigger>Open confirmation</DialogTrigger>
                <DialogContent
                  title="Delete example resource?"
                  description="This demonstrates the maintained custom confirmation pattern. The showcase performs no deletion."
                  footer={<><DialogCloseButton /><DialogCloseButton>Understood</DialogCloseButton></>}
                >
                  <p className="text-sm leading-6 text-[var(--wf-muted)]">Destructive dialogs name the exact target, explain the consequence, and retain a clear cancel action.</p>
                </DialogContent>
              </DialogRoot>
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}

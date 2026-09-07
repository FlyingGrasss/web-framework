# Auth.js and Prisma Admin Recipe

Use this recipe when administrators need individual identity, roles, audit attribution, provider login, recovery, or independent revocation.

## Required behavior

- Install and pin compatible Next.js, Auth.js, Prisma, adapter, and PostgreSQL driver versions.
- Copy the adapter models from the exact installed Auth.js Prisma adapter documentation; add the included `AdminAccount` concept after review.
- Prefer database sessions when immediate revocation is required.
- Manually provision the first administrator through a trusted operator process; OAuth profile data never grants admin access.
- Check current active/banned/deleted state in every protected action, route, and data-access operation.
- Revoke sessions when disabling an administrator.
- Keep the session projection minimal and never expose provider tokens.

Read the target's local Next.js authentication/data-security docs and the exact installed Auth.js/Prisma documentation before integration. This recipe intentionally does not freeze an adapter schema that may drift.

# Integration Notes

These modules are pure primitives. A target integration must additionally:

- parse and validate all required environment values at startup
- use a trusted deployment-specific client identity for shared rate limiting before password verification
- set a `__Host-admin_session` cookie with `HttpOnly`, `Secure`, `SameSite=Strict`, `Path=/`, and no `Domain`
- enforce exact origin and session-bound CSRF on every mutation
- delete the cookie with matching attributes during POST logout
- call the session guard in every protected Server Action and Route Handler
- keep the hashing/session code in the Node.js runtime

Do not add a plaintext `ADMIN_PASSWORD` fallback.

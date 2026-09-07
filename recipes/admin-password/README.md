# Password-Only Admin Recipe

Use only for a deliberately constrained single-operator surface. Choose full user authentication when multiple humans, attribution, recovery, MFA, granular roles, or individual revocation are required.

## Security contract

- Never store or compare a plaintext environment password.
- Generate a versioned `scrypt` hash with the offline tool; do not pass the password as a command argument.
- Apply shared atomic login limits before the memory-hard KDF and fail closed during limiter outages.
- Use a short-lived HMAC-signed, HttpOnly, Secure, SameSite=Strict host cookie.
- Validate the exact configured origin and a session-bound CSRF token for every mutation, including POST logout.
- Protect every action and route independently; an admin layout is not authorization.
- Rotate the session secret or increment the session version to revoke all stateless sessions.

The included modules are pure security primitives. Target-specific cookie, Server Action, Route Handler, trusted-IP, and Upstash integration must be implemented against installed Next.js and provider documentation and covered by integration tests.

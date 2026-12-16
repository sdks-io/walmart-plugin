# Rules for jobs Walmart APIs runs on its own

## access-token-expiry

- **silent**, auth/values: An access token reaches the end of its lifetime → The token expires after expires_in seconds and calls with it fail with 401 UNAUTHENTICATED; a client_credentials token has no refresh token. **Do:** Read the lifetime from expires_in instead of hard-coding it, and request a new token (another client_credentials request, or the refresh_token grant for delegated access) before it expires. *(docs `content/(get-started)/onboarding/authentication.mdx`; docs `content/(get-started)/onboarding/get-started-as-a-seller.mdx`; docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/conventions.md`; docs `content/(developer-resources)/guides/error-responses.mdx`; `background.1`)*

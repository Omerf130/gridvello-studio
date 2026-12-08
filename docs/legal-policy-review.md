# Legal policy review

The license, refund policy, and support policy are draft documents and remain unpublished by default. To review them locally, run `npm run dev` and open `/license`, `/refund-policy`, or `/support-policy`. Draft routes display an internal review label and send `noindex` metadata. The footer also exposes these links only in local development while the policies remain drafts.

Production publication requires both setting each policy's `status` to `published` in `src/data/policies.ts` and setting `POLICIES_PUBLISHED=true` in the deployment environment. Do not set the switch before the documents have completed legal and platform compliance review. Publishing policies does not activate checkout; the existing product purchase safeguards remain separate.

Review only in local development unless a deployment is explicitly protected. Vercel Preview deployments are not assumed private: before using one for policy review, enable Vercel Deployment Protection for the project (including preview deployments), restrict access to authorized reviewers, and verify that unauthenticated requests are blocked before setting published statuses or the publication switch. Do not rely on `noindex` as access control.

The canonical site origin is resolved centrally in `src/data/site.ts` from `SITE_URL` (with the configured production domain as the fallback). Set `SITE_URL` in deployment configuration when needed; no route-specific domain values are required.

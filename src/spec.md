# Specification

## Summary
**Goal:** Extend Junior PDF Hub to organize content by Class → Subject → Chapter, add an owner-only admin dashboard for managing content and uploads, support multiple file types, add a public Contact page, and ensure data persists across canister upgrades.

**Planned changes:**
- Add stable storage + upgrade/migration handling in the Motoko backend so hierarchy data and uploaded files/metadata survive canister upgrades.
- Replace the flat category model with a Class (5–10) → Subject → Chapter hierarchy and update backend APIs and frontend browsing flow accordingly.
- Add Internet Identity–gated admin/dashboard with owner-only authorization for CRUD on Class/Subject/Chapter and document upload/manage actions.
- Support uploading/downloading multiple file types (store original filename + MIME type); keep in-browser viewing only for PDFs and download-only UX for non-PDFs.
- Add a public Contact page reachable from navigation with phone/email placeholders and a simple config location to set values.
- Update user-facing branding/text to consistently use “Junior PDF Hub” (replace “EduLibrary”), including frontend README, and ensure no payments/Stripe text appears.

**User-visible outcome:** Users can browse materials by Class → Subject → Chapter and download files (PDFs viewable in-browser; other types download). The owner can log in to an admin area to manage the hierarchy and upload/manage documents, and data remains intact after canister upgrades. A Contact page is available from the main navigation.

# Easy Sourcing Solution — fixes and deployment guide

This is the updated project, not a web-ready ZIP to upload as a file. Extract it and copy its contents into the **root of your existing GitHub repository** (or copy the changed files listed below). The Vercel Git integration deploys commits to its production branch automatically.

## What changed

1. Header + footer logo: removed the Lovable-only `*.png.asset.json` URL which referenced an external asset absent from the ZIP. The project **does not contain the original full-resolution `ess-logo.png`**. The bundled `public/favicon.png` DOES contain the ESS brand mark; two transparent light/dark variants were created in `public/` and referenced by the header and footer. For an exact full-resolution logo, replace these assets if the original file becomes available.
2. Mobile header: logo, title, and menu now fit more comfortably without changing desktop breakpoint styling.
3. Sourcing form: smaller padding and gaps on phones, while retaining original desktop spacing at `sm` (640px) and up.
4. Vercel adapter: Nitro output explicitly targets the Vercel serverless runtime (instead of Lovable's Cloudflare-targeted default). The framework is declared in `vercel.json`.
5. Sourcing email handler: preserves the Resend server-side integration, requires properly configured credentials, handles upstream network errors, and exposes a manual email alternative to visitors if delivery fails. The success page appears only after the server reports success.
6. File upload limit is **3 MB combined, max 5 files**, reduced from 8 MB because file attachments are base64-encoded and sent through a Vercel Function with a 4.5 MB request-body limit.
7. `.gitignore` excludes local `.env` secrets and Vercel build files.

## IMPORTANT: Set up Resend (required for automatic form submission)

**Updating code alone cannot make the email form deliver if no Resend account / API key is configured.** The original code explicitly requires `RESEND_API_KEY`; the updated code also requires a verified `RESEND_FROM_EMAIL`.

1. Log in to **Resend** at https://resend.com/. Create an API key authorized to send email.
2. In Resend, add and **verify a domain you control**, such as `sysourcingsolutions.com`, using the DNS records Resend provides. If DNS is managed by Vercel, add the exact DNS records under Vercel's **Domains > DNS Records** for the domain. DNS records must match Resend's instructions.
3. Once verification is complete, pick a sender on your verified domain (example: `ESS Website <requests@sysourcingsolutions.com>`). The sending address does not need its own mailbox for the API to send, but the domain must be approved by Resend.
4. In **Vercel Dashboard > your project > Settings > Environment Variables**, add:

   - `RESEND_API_KEY` = your actual private Resend API key.
   - `RESEND_FROM_EMAIL` = `ESS Website <requests@sysourcingsolutions.com>` (or your own verified sender).

   Enable these for **Production** (and Preview if you need preview testing). **Do not** prefix the API key with `VITE_` or commit it to GitHub.
5. Redeploy the latest commit after changing environment variables. In the Vercel project, verify **Settings > Build and Deployment > Framework Preset** is `TanStack Start` rather than `Other` or plain `Vite`, if the preset chooser is available.
6. On the new live deployment, submit a **test sourcing enquiry** using a valid email address, wait for the success message, and check the inbox at `easysourcingsolution@gmail.com`, including Spam. Review Vercel **Runtime Logs** and Resend's **Emails/Logs** for delivery errors. A successful HTTP API response generally means accepted for sending, not a guarantee of inbox placement.

The receiving email address is hard-coded in `src/lib/sourcing.functions.ts` as `ESS_RECIPIENT`. Update it there if the business changes its inbox.

## Deploy — easiest from VS Code

1. **Download and extract** the updated ZIP. The extracted folder contains `public/`, `src/`, `vite.config.ts`, `package.json`, etc.
2. Open the **existing clone of your GitHub repo** in VS Code. If you do not have it on disk, clone the repo first using the terminal: `git clone https://github.com/knowledeagablejahil/snapshot-mimic-core.git`. (This clone command only works if your GitHub user has access to that repo.)
3. Copy the contents of the **extracted** `snapshot-mimic-core-main` folder into the root of that GitHub clone. **Overwrite matching files**. Do not copy an extra nesting folder and do not delete `.git`.
4. Open the terminal **inside the GitHub clone root** and run:

   ```bash
   git status
   git add -A
   git commit -m "Fix ESS logo, mobile sourcing form and Vercel email deployment"
   git push origin main
   ```

5. In Vercel, open **your project > Deployments** and confirm the latest production deployment is **Ready**. The live custom domain should show the changes after deployment. Refresh the website (mobile browser refresh or an incognito tab).
6. Set the Resend environment variables above if you have not yet done so, then **Redeploy** the updated commit.

## If editing directly on the GitHub website

Open each of these paths in the **existing GitHub repository**, click the **pencil** icon, replace the old file contents with those from the same path in the downloaded ZIP, and **Commit changes** to `main`:

- `src/components/site/Header.tsx`
- `src/components/site/Footer.tsx`
- `src/components/site/SourcingForm.tsx`
- `src/lib/sourcing.functions.ts`
- `src/routes/contact.tsx`
- `vite.config.ts`
- `.gitignore`

Also create `vercel.json` at the repository root (click **Add file > Create new file**), and upload both `ess-logo-dark.png` and `ess-logo-light.png` to the repository's **`public/` folder** (go to `public` first, then **Add file > Upload files**). You may also add `.env.example` and this guide.

Commit all edits to `main`. Multiple commits trigger multiple builds; preferably make a single commit from VS Code. Do **not** upload the ZIP itself as a blob inside GitHub; Vercel will not unpack it.

## Mobile regression checklist

- On home and product pages, the ESS symbol is visible on dark hero and light sticky header, at both desktop and phone widths.
- In the footer, the ESS symbol is visible (the old external asset URL is no longer used).
- On a narrow phone (320–390 CSS pixels), the header title and menu don't overlap; form inputs fit within the card without horizontal scroll.
- On a wide screen (1024px+), the form remains two-column where appropriate and retains the original roomy padding.
- Form validation catches missing fields; a submission with configured Resend returns the success message and creates an email.
- Uploading more than 3 MB of files produces a readable error before submission.
- If email is misconfigured or unavailable, the form displays an error and an **optional pre-filled email link**. That link opens an email application but does **not** send automatically; the visitor must send it and attach reference files manually.

## Limitations of this repair package

The source was inspected and TypeScript/TSX files parsed successfully, but a full npm build and live end-to-end email delivery test could not be performed in the offline analysis environment. Your Vercel/Resend deployment logs and test email are the final verification. No actual API credentials are included in this ZIP.

---

## Round 2 — logo, mobile product photos and contact form

This version was built locally (`bun run build`, Nitro `vercel` preset) and the sourcing form was submitted end-to-end in a real browser against a local dev server.

1. **Logo**
   - The header and footer now load `/ess-logo-light.png` and `/ess-logo-dark.png` directly from the `public/` folder instead of a build-hashed asset. These URLs are stable on every deployment, so the logo can no longer break when the asset file name changes.
   - Both files live in `public/` and are copied to the deployment root as `/ess-logo-*.png`.
2. **Product photos on phones**
   - Product category images no longer use `loading="lazy"`, so mobile browsers (including data-saver and low-power modes) load them even when they are below the fold.
   - The scroll-reveal animation now shows a block immediately when it is already on screen, and falls back to visible when `IntersectionObserver` is unavailable. Content can no longer stay invisible on a phone.
3. **Contact / sourcing form**
   - Only `RESEND_API_KEY` is required now. If `RESEND_FROM_EMAIL` is unset, Resend's `onboarding@resend.dev` sender is used (it delivers to the Resend account owner's own address).
   - If email delivery is unavailable, the form no longer dead-ends on an error. It prepares the full request and offers **Open email app** (pre-filled `mailto:`), **Send on WhatsApp** (pre-filled message) and **Copy details**.
   - `.env.example` lists both variables. Add them in **Vercel → Project → Settings → Environment Variables** for Production (and Preview), then redeploy.

### Why the form still needs one Vercel variable

A static site cannot send email by itself. `easysourcingsolution@gmail.com` has to be reached through an email provider, and Resend requires an API key tied to your account. Without `RESEND_API_KEY` the site now hands the visitor a one-tap pre-filled email or WhatsApp message instead of failing, but automatic delivery starts only once the key exists. Create a free key at https://resend.com/api-keys and paste it into Vercel's environment variables; nothing else needs to change.

# Netlify combined production build

1. netlify-build.mjs defaults to Github-codes24/instachat-user-panel
   revision 17638477ab4bd1b2b6bd55fd6be90b7c02c5fe90 on prajakta.
   This includes the authentication and signup changes from 8439f28.
   For a new release, verify the pushed revision with git ls-remote origin
   refs/heads/prajakta in the panel repository before updating the pin.
2. The build uses SSH even for a public repository. In Netlify, open Project
   configuration > Developer settings > Continuous deployment > Deploy key.
   Generate a read-only deploy key and add its public key to the panel GitHub
   repository under Settings > Deploy keys. Set its private key as
   `SSH_PRIVATE_KEY` in Netlify. The build script loads that key and verifies
   GitHub using the host keys published by GitHub's API over HTTPS. Only allow
   trusted builds to access private sources.
   Never put credentials in repository URLs, files or VITE_* variables.
3. Check the Builds scope for both Production and Deploy Previews.

   - VENDOR_COMMIT is optional. Remove stale overrides or set the full
     lowercase 40-character SHA from step 1.
   - VITE_API_BASE_URL = https://whatsapp-api-backend-van7.onrender.com

   Leave VENDOR_DIST and VITE_VENDOR_PANEL_URL unset. netlify.toml sets
   NODE_VERSION to 22.14.0 for both apps. The panel tracks its production
   channel settings URL. If changing API hosts also configure
   VITE_CHANNEL_SETTINGS_API_URL to match the target endpoint.
   Ensure the API allows the deployed HTTPS origin.
4. Use the landing repository root, npm run netlify:build and publish dist.
   Netlify installs landing dependencies including dev dependencies. The script
   fetches the pinned panel into a fresh temporary checkout, runs npm ci
   and npm run build, then sets VENDOR_DIST for the landing build only.
   If Netlify invokes npm run build with NETLIFY=true it runs the same
   combined build. Both paths use build:landing for the final Vite step.
   Confirm the deploy log shows Node 22.14.0 and the expected panel SHA.
   For a clean local reproduction use npm ci then npm run netlify:build
   with the same environment and SSH read access.
5. Verify / loads marketing, signup renders inside the dialog and an approved
   vendor can click Dashboard and refresh /dashboard without signing in again.
   Check /assets/ requests return JS or CSS. Keep public/_redirects unforced
   so real files take precedence over the panel history fallback.

## Local development

Build the existing Vendor Panel with npm run build first. The landing build reads
../../userpanel/instachat-user-panel/dist by default. For a separate CI checkout,
download the trusted panel build artifact into the build workspace and set
VENDOR_DIST to that directory before running npm run build. It must contain the
panel index.html and assets. Rebuild the landing bundle when the panel changes.

Configure VITE_API_BASE_URL consistently for both builds. The landing enquiry
service requires this setting. The API must allow the combined site origin.
Publish the resulting landing dist directory. Netlify uses public/_redirects.
Other hosts should serve existing static files, / as index.html and remaining
history routes as panel.html. Keep the panel at the root of the same origin.

The apps share the panel's JSON-encoded token and instachat.session via
localStorage. Separate origins have independent storage, including logout.
A session from an older standalone panel deployment will require signing in
again on the combined site. No tokens are transferred between origins.

## Navigation

Leave VITE_VENDOR_PANEL_URL empty for the combined site. Login / Signup opens a
dialog. The Sign Up tab embeds /signup/personal-information?embed=signup
from the panel. The query selects a layout and carries no credentials.
Login verifies the vendor with /api/vendor/me before saving the session.
Only clicking Dashboard navigates to /dashboard. The landing dev server serves the panel build directly, so
there is no second port to start. Use one hostname consistently.

For a separate panel deployment set VITE_VENDOR_PANEL_URL to its HTTPS
origin, without a route, and restart Vite or rebuild. This skips bundling
the panel. The panel must allow the landing origin to embed
its registration page. The setting configures destinations only. The existing bearer-token
API does not provide cross-origin sign-in or logout synchronization.
Use the combined site for shared sessions until the backend supports
cross-origin authentication. Never put a token in a link.

## Browser checks

With Chrome installed, run these commands in the landing directory after
building the panel. Each run uses an isolated Chrome context.
After npm run netlify:build, skip npm run build below and set VENDOR_DIST
to the absolute combined dist path for Vite preview only. The --fixture
check simulates vendor API responses to verify one login across Dashboard
navigation and reload. Run it separately from --login and --invalid.
The optional --invalid check sends one invalid login to the configured API.
The --login run requires an approved test vendor. Sign in directly
in Chrome. The check signs that account out through the panel.

    npm install --no-save --package-lock=false playwright-core
    npm run build
    node check.mjs
    node check.mjs --fixture
    node check.mjs --invalid
    node check.mjs --login

The chat input prepares a WhatsApp draft. Confirm the existing WhatsApp
destination before publishing. Live chatbot integration awaits a public API.

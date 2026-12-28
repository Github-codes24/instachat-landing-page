# Landing page and Vendor Panel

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
building the panel. The test uses an isolated Chrome context and no API fixtures.
The optional --invalid check sends one invalid login to the configured API.
The --login run requires an approved test vendor. Sign in directly
in Chrome. The check signs that account out through the panel.

    npm install --no-save --package-lock=false playwright-core
    npm run build
    node check.mjs
    node check.mjs --invalid
    node check.mjs --login

The chat input prepares a WhatsApp draft. Confirm the existing WhatsApp
destination before publishing. Live chatbot integration awaits a public API.

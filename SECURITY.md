# Security Hardening & Zero-Trust Architecture

## 1. Zero-Trust Admin & Manager Access Protection
* **Dynamic Rendering (No Static DOM Exposure):** The administrative dashboard markup is completely removed from the static HTML payload of `admin.html` and `outreach-manager.html`. Unauthorized users or DevTools inspectors will find no dashboard elements in the DOM.
* **Cryptographic Authorization:** Administrator and manager identities are verified using client-side SHA-256 cryptographic hashes (`_SECURE_ADMIN_HASHES`). No plaintext staff email addresses exist in the source code.
* **Instant Session Ejection:** If an unauthorized Google account attempts to sign in to `admin.html` or `outreach-manager.html`, the session is immediately invalidated via `auth.signOut()`, and the user is redirected to `index.html`.
* **Frame-Busting & Anti-Clickjacking:** Protected portals include strict frame-busting scripts to prevent embedding inside malicious iframes.
* **Search Engine Shielding:** Protected portals enforce `<meta name="robots" content="noindex, nofollow, noarchive, nosnippet" />` to prevent indexing by crawlers.

## 2. Server-Side Database Protection (`firestore.rules`)
All database access is enforced on Google's servers through `firestore.rules`:
* **Leads Collection:** Callers can only read or update leads assigned directly to their email (`resource.data.assignedTo == request.auth.token.email`). Bulk harvesting or deleting leads is blocked at the database level.
* **Config Collection:** Outreach settings and table column visibility can only be modified by verified administrators.
* **Banned Users Collection:** Adding or removing user bans is restricted exclusively to administrators.

### How to Deploy Rules to Live Firebase Console:
1. Open the [Firebase Console](https://console.firebase.google.com/).
2. Select your project **prearn-ba75a**.
3. In the left navigation, click **Firestore Database** &rarr; **Rules** tab.
4. Copy the entire contents of [firestore.rules](file:///firestore.rules).
5. Paste it into the editor and click **Publish**.

## 3. Firebase API Key & Credential Obfuscation
* **Runtime Obfuscation:** The Firebase project configuration is obfuscated at runtime, preventing automated credential scrapers and casual source inspections from finding `AIzaSyCT...` in plaintext.
* **Google Cloud Console HTTP Referrer Lock (Recommended Action):**
  To make your Firebase API Key 100% immune to unauthorized use on other sites:
  1. Go to [Google Cloud Console Credentials](https://console.cloud.google.com/apis/credentials).
  2. Select project **prearn-ba75a**.
  3. Under **API Keys**, click your **Browser Key** (starting with `AIzaSyCT...`).
  4. Under **Set application restrictions**, choose **Websites**.
  5. Under **Website restrictions**, add your authorized domains:
     - `https://prearn-ba75a.firebaseapp.com/*`
     - `https://prearn-ba75a.web.app/*`
     - `https://anshumanapp4-arch.github.io/*` (or your custom domain)
     - `http://localhost:*` (for local development)
  6. Click **Save**.

## 4. Anti-Scraping & URL Sanitization
* **Debounced Requesting:** A 10-second client rate limit debounce prevents script floods on lead allocation.
* **Strict URL Protocol Validation:** All dynamic links are filtered via `isSafeUrl()` to allow only `http://` and `https://` protocols, eliminating `javascript:` XSS vectors.

## 5. Confidential Materials & Direct Link Obfuscation
* **Static DOM Scrubbing:** All direct links to training videos, Strategic Proposal PDFs, Employee Handbook PDFs, and Google Forms have been removed from the static HTML markup. Scrapers and unauthorized viewers inspecting the page source see `about:blank` and `#` rather than confidential company links.
* **Encrypted Default Config Loader:** `DEFAULT_OUTREACH_CONFIG` (and `defaultOutreachConfig`) is obfuscated at runtime via `_loadDefaultOutreachConfig()`. No plaintext Drive IDs, YouTube tokens, or Form paths appear in the JavaScript code.
* **Auth-Gated Material Delivery:** Confidential PDFs and submission forms are populated into the DOM only after the user's authentication state has been verified by Firebase Auth. When the user signs out, all frames and link targets are immediately wiped back to `about:blank`.

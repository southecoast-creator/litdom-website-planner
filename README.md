# Litdom Website Planning Worksheet

A standalone, beginner-friendly website planning experience built with HTML5, CSS3 and vanilla JavaScript. It is designed for GitHub Pages and has an optional Google Apps Script email-delivery backend.

## Project files

```text
litdom-website-planner/
├── index.html
├── style.css
├── app.js
├── pdf-generator.js
├── README.md
└── google-apps-script/
    └── Code.gs
```

## Features

- Five guided planning stages: business foundation, audience, objectives, site structure/content, and visual/technical requirements.
- Radio buttons, checkboxes, select menus, text inputs and text areas.
- Conditional questions and required-field validation.
- Progress indicator, previous/next navigation and section editing.
- Browser autosave through `localStorage`.
- Final answer review.
- A4 Litdom Website Project Brief PDF generated in the browser with jsPDF.
- Optional email delivery through Google Apps Script and `MailApp`.
- Responsive layout, keyboard focus states, skip link and reduced-motion support.

## Run locally

Because the app loads jsPDF from a CDN, an internet connection is needed for PDF generation. The questionnaire itself can be opened as a static page, but using a local static server is recommended:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser. Alternatively, open `index.html` directly. Some browsers restrict storage or script behaviour for `file://` pages, so use a local server when testing autosave.

## Deploy the frontend to GitHub Pages

1. Create a GitHub repository, for example `litdom-website-planner`.
2. Upload `index.html`, `style.css`, `app.js`, `pdf-generator.js` and `README.md` to the repository root. The `google-apps-script` folder can also be included for source control; it is not executed by GitHub Pages.
3. Commit the files to the default branch.
4. Open **Settings → Pages** in the repository.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select the default branch and `/ (root)`, then save.
7. Wait for GitHub Pages to publish the site and open the URL shown in Settings → Pages.

No Node.js, package manager, bundler or build command is required.

## Configure optional email delivery

Email delivery is optional. PDF downloads work without Apps Script and without an email address.

### 1. Create the Apps Script project

1. Sign in to the Google account that should send the email.
2. Visit [script.google.com](https://script.google.com/) and create a new project.
3. Replace the starter content in `Code.gs` with the code in `google-apps-script/Code.gs`.
4. Save the project.

### 2. Deploy the web app

1. Select **Deploy → New deployment**.
2. Choose the deployment type **Web app**.
3. Set **Execute as** to **Me**.
4. Set **Who has access** to **Anyone**. This is required for a public GitHub Pages form to submit without requiring each visitor to sign in. Only do this if you accept that the endpoint is publicly callable.
5. Deploy and complete Google's authorisation flow for MailApp.
6. Copy the deployed Web App URL. It should end in `/exec` (not `/dev`).

### 3. Connect the frontend

Open `app.js` and find:

```js
const EMAIL_ENDPOINT = '';
```

Set the value to your deployed Apps Script `/exec` URL:

```js
const EMAIL_ENDPOINT = 'https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec';
```

Commit the change and allow GitHub Pages to redeploy. Do not put passwords, API keys or private credentials in this file. The Apps Script endpoint is public by design; it uses basic per-email rate limiting, but that is not a substitute for robust authentication or abuse protection.

### 4. Cross-origin behaviour and delivery status

Apps Script ContentService responses may redirect and are not a dependable readable cross-origin response for a static GitHub Pages frontend. This project therefore submits a simple form-encoded POST using `mode: 'no-cors'`. The browser receives an opaque response: it cannot inspect the Apps Script JSON result and cannot prove that MailApp delivered the email.

Accordingly, the interface says **“Your request was submitted”** and explicitly tells the visitor that delivery cannot be verified in the browser. It does not claim that the email was successfully delivered. The user should check their inbox and spam folder. The Apps Script code returns structured JSON for diagnostic use, and `doGet` can be opened directly to check that the deployment is reachable.

If you require verified delivery status in the interface, use a backend/proxy that supports an explicit CORS policy and returns a verifiable response. Do not change the frontend message to “Email sent” while using an opaque `no-cors` response.

## Privacy and data handling

- Worksheet answers are saved in `localStorage` on the visitor's browser. They are not sent to Litdom by the planning flow.
- Clearing browser storage or using a different device/browser can remove or make the saved answers unavailable. Users should download their PDF for safekeeping.
- When a visitor chooses email delivery, their email address and generated PDF are sent to the configured Apps Script endpoint. MailApp sends the attachment from the Google account that deployed the script.
- Do not ask visitors to enter highly sensitive personal, financial or confidential business information.
- Publish an appropriate privacy notice before using this on a public website. Explain the optional email delivery and how the submitted email/PDF are handled.

## Testing checklist

### Questionnaire
- [ ] All five stages render and stage navigation updates the progress indicator.
- [ ] Previous and Continue navigation work.
- [ ] Required questions block progression when unanswered.
- [ ] Radio buttons and checkboxes retain their selected values.
- [ ] Conditional questions appear for the relevant answer and disappear when no longer relevant.
- [ ] Changing a conditional parent answer clears the now-irrelevant child answer.
- [ ] Answers remain after refreshing the page in the same browser.
- [ ] Review displays completed answers under the correct headings.
- [ ] Edit section returns to the selected stage with answers intact.
- [ ] Start over clears saved answers only after confirmation.

### PDF
- [ ] jsPDF loads when the device is online.
- [ ] Download creates a readable PDF with the project name and generation date.
- [ ] All answered sections and values appear in the PDF.
- [ ] Long answers wrap without running off the page.
- [ ] Page numbers are present and correct.
- [ ] PDF download works without entering an email address.

### Email
- [ ] With no endpoint configured, the form explains that email delivery is unavailable and PDF download remains available.
- [ ] With the deployed `/exec` URL configured, a valid address submits a request.
- [ ] Invalid email addresses are rejected by the browser.
- [ ] The deployed Apps Script is authorised and can send a PDF attachment.
- [ ] The visitor is not told delivery is confirmed when the browser cannot inspect the response.
- [ ] The attachment opens as a PDF and contains the expected answers.

### Accessibility and responsive design
- [ ] The worksheet is usable with keyboard-only navigation.
- [ ] Focus indicators are visible.
- [ ] Form labels and grouped options are understandable to assistive technology.
- [ ] Layout works at narrow mobile widths and on desktop.
- [ ] Text remains readable at 200% zoom.
- [ ] Reduced-motion preferences are respected.

## Known limitations

- jsPDF is loaded from a CDN; PDF generation requires the CDN to be reachable. For a fully offline version, download and self-host the official jsPDF browser bundle and update the script reference in `index.html`.
- Email delivery is intentionally optional and is not configured until the Apps Script URL is added to `app.js`.
- `no-cors` prevents the frontend from verifying MailApp's result. The app reports this limitation honestly.
- Autosave is device- and browser-specific; there is no cloud synchronisation or account system.

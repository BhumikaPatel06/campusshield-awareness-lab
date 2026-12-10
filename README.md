# CampusShield — Ethical Hacking Lab 03

A clearly labelled classroom phishing-awareness simulation. It is not a real login portal. The only available account and code values are predefined dummy options; there is no credential capture, backend, browser storage, tracking, or email sending. The email example is an annotated educational exhibit.

## Run locally
Open `index.html` in a browser, or use VS Code Live Server. No dependencies are needed.

## Demonstration
1. Inspect the annotated example email and its warning signs.
2. Open the simulated login panel.
3. Submit with no selections to see required-field errors.
4. Select invalid dummy options to see validation errors.
5. Select `demo.student@example.test` and `DEMO1234` to see the awareness result.
6. Explain how attackers may misuse real credentials and how users can protect themselves.

## Vercel
Upload the three source files to a GitHub repository. Import the repository in Vercel. Select Other as the framework, leave build command empty, and use the repository root as the source/output directory if needed. Deploy the labelled training site only. Do not remove the training notices or add real credential fields, tracking, or a collection endpoint.

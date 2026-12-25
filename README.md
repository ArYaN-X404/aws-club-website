# AWS Club Website

A responsive single-page website for a student-led AWS Club. Built with plain HTML, CSS, and JavaScript—no frameworks, backend, or build step.

## Description

This site introduces the AWS Club, lists sample events and workshops with category filtering, shares beginner AWS service summaries with links to official documentation, includes a 5-question quiz for practice, and explains how interested students can apply.

## Features

- **Responsive single-page layout:** works from `360px` mobile screens to desktop with a sticky navbar and mobile menu button.
- **Club introduction (Hero + About):** clear overview with Learn, Build, and Connect cards.
- **Sample content banner:** clearly tells visitors that club details, events, and contact info are placeholders for demonstration.
- **Events and workshops:** rendered from `data.js` with working `All`, `Events`, and `Workshops` filter buttons.
- **AWS learning resources:** 6 core services (EC2, S3, Lambda, DynamoDB, IAM, CloudFront) with one-line explanations, example uses, and official links opening in new tabs.
- **Interactive quiz:** 5 multiple-choice questions on the services above, with instant feedback, explanation, final score, and restart button.
- **Join Us section:** eligibility, 3-step signup guide, and a configurable Google Form button (`FORM_URL` in `data.js`).
- **Accessible by default:** skip link, semantic HTML, visible keyboard focus rings, and `prefers-reduced-motion` support.

## Sample Content Note

All club details, event entries, dates (`Date to be announced`), contact email (`awsclub@example.edu`), social links, and the Google Form URL (`FORM_URL`) are **sample placeholders** for demonstration. No real people, statistics, or official AWS logos are used.

## Folder Structure

```text
aws-club/
├── index.html         # Single-page markup for all sections
├── style.css          # Dark navy + orange responsive theme
├── data.js            # Editable FORM_URL, events, resources, and quiz data
├── script.js          # Mobile menu, scroll spy, filters, rendering, quiz logic
├── architecture.svg   # AWS deployment architecture diagram
└── README.md          # Project documentation
```

## Run Locally

No installation or build tools required.

1. Download or clone the repository.
2. Open `aws-club/index.html` directly in any browser (works offline via `file://`).
3. Optional: run a local static server from inside `aws-club/`:
   ```bash
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000`.

To update the join form URL, edit `FORM_URL` at the top of `data.js`.

## Deploy with AWS Amplify Hosting

1. Push the project folder to a GitHub repository.
2. Sign in to the AWS Management Console and open **AWS Amplify**.
3. Choose **Create new app** and select **GitHub** as the source.
4. Pick your repository and branch (`main`).
5. Since there is no build step, keep the build command empty and set the output directory to `.` (or `aws-club` if deploying from a monorepo root).
6. Click **Save and deploy**. Amplify will build, serve the site over HTTPS, and redeploy on future pushes.

## AWS Services (Suggested & Active)

The task suggests **AWS Amplify**, **Amazon S3**, and **Amazon CloudFront**. Here is how each fits this project honestly:

| Service | Status in Current Setup | Role & Why It Is Used |
|---|---|---|
| **AWS Amplify Hosting** | **Active** | Connects to GitHub, auto-deploys static HTML/CSS/JS files on every push, handles HTTPS/SSL certificates, and manages static asset storage without a server. |
| **Amazon CloudFront** | **Active (managed by Amplify)** | Global CDN that caches site files at edge locations close to visitors for faster loading. Amplify configures and manages CloudFront automatically. |
| **Amazon S3** | **Optional / Alternative** | Object storage for static website files, event posters, PDFs, or future member uploads. Not created separately here because Amplify Hosting already stores the built static files. |

### When to use S3 + CloudFront vs. Amplify Hosting
- **Use AWS Amplify Hosting (Option 1 — used here):** fastest way to deploy a GitHub-connected static site with automatic CI/CD and built-in CloudFront.
- **Use Amazon S3 + CloudFront (Option 2 — alternative):** best when you want full manual control over a private S3 bucket (with Origin Access Control), custom caching policies, or dedicated storage for large event galleries and workshop PDFs.

## Architecture Diagram

![AWS Club Website AWS Architecture Diagram](architecture.svg)

## Live Link

- Live site: `https://<your-amplify-app-url>.amplifyapp.com` *(placeholder — replace after deploying)*

## Screenshots

- Desktop view (`1440px`): `screenshots/desktop.png` *(placeholder — add after capture)*
- Mobile view (`360px`): `screenshots/mobile.png` *(placeholder — add after capture)*

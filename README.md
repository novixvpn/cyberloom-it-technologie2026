# Cyberloom

A modern marketing website and portfolio built with Next.js (app router). This repository contains the Cyberloom public website, company pages, services, blog, and a lightweight email API route for contact forms.

**Project:**

- **Description:**: Marketing site showcasing services, portfolio, team, careers, and blog posts.
- **Purpose:**: Present Cyberloom's offerings and capture leads via contact/email forms.

**Tech Stack:**

- **Framework:**: Next.js 13+ (App Router)
- **Styling:**: Tailwind CSS / global CSS (see `app/globals.css`)
- **API:**: Serverless route at `app/api/send-email/route.ts` for sending contact emails

**Key Features:**

- **Pages:**: Home, About, Services, Portfolio, Blog, Careers, Contact, Privacy/Terms
- **Components:**: Reusable UI in `app/components` (Navbar, Footer, Hero, Features, Projects)
- **Blog:**: Static JSON-driven posts in `app/blog/blog.json`

**Local Development:**

1. Install dependencies:

```
npm install
```

2. Run the development server:

```
npm run dev
```

Open `http://localhost:3000` in your browser.

**Email / Contact:**

- The contact form posts to the API route at `app/api/send-email/route.ts`. Configure environment variables (SMTP or third-party API key) as needed before using in production.

**Deployment:**

- This project is ready for deployment on platforms that support Next.js (Vercel, Netlify, etc.). Ensure environment variables for email are set in the target environment.

**Contributing:**

- Feel free to open issues or pull requests. For small edits, update components under `app/components` and pages under `app`.

**Contact:**

- For questions about this repo, reach out to the project owner or use the website contact form.

---

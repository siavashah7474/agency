# Private admin (AI Office + Blog analytics) on webimot.com: setup

The admin area will live at **webimot.com/admin/ai-office** (office, list view and the worker Analytics view) and **webimot.com/admin/blog-analytics**. Clients can't see it:
- **Not linked:** nothing on the public site links to it.
- **Hidden from search:** search engines are told not to index it (`noindex`), and pages aren't cached.
- **Login required:** only your Supabase account can sign in. New sign-ups are switched off, and an email allow-list adds a second check.
- **Nothing loads before login:** the office code isn't downloaded until you've signed in.
- **Data is checked on the server:** the stats API checks your login itself, not only the page.

## Your steps (about 10 minutes, free)
1. **Create the project.** Sign up at supabase.com and create a project named **webimot**, in the EU (Frankfurt) region. Keep the database password somewhere safe.
2. **Add yourself.** Go to **Authentication → Users → Add user** and enter your email and a strong password. Tick "Auto confirm".
3. **Lock sign-ups.** Go to **Authentication → Sign In / Providers** and turn **off** "Allow new users to sign up".
4. **Copy the details.** Go to **Project Settings → API** and copy the **Project URL**, the **anon public** key and the **service_role** key. The service_role key is secret.
5. **On this Mac.** The site is built here, so create `client/.env.local` in the `webimot-agency-site` folder with:
   ```
   VITE_SUPABASE_URL=<Project URL>
   VITE_SUPABASE_ANON_KEY=<anon public key>
   VITE_ADMIN_EMAILS=<your email>
   ```
   (The anon key is meant to be public. The file is never committed.)
6. **In Vercel.** Go to project **webimotagency → Settings → Environment Variables**, Production, and add:
   - `SUPABASE_URL` = Project URL
   - `SUPABASE_SERVICE_ROLE_KEY` = service_role key
   - `ADMIN_EMAILS` = your email

   Adding the service_role key also switches on lead storage for the booking and contact forms, which the site already supports.
7. **Tell Claude "Supabase is ready".** Claude then:
   - adds the `/admin` routes and noindex headers to the release
   - publishes it
   - checks that the login page is the only thing a visitor can reach

## After that: real numbers instead of demo
Next, the office gets tables in Supabase (agents, tasks, events). Then each worker reports into them:
- The Blog & SEO agent and the daily IT check report from their scheduled tasks.
- Jack reports through a small form or API call.

The office and its Analytics view already read everything through one data source. Switching from demo to real data changes only that source; the dashboard stays the same.

# Private admin (AI Office + Blog analytics) on webimot.com: setup

The admin area will live at **webimot.com/admin/ai-office** (office, list view and the worker Analytics view) and **webimot.com/admin/blog-analytics**. Clients can't see it:
- **Not linked:** nothing on the public site links to it.
- **Hidden from search:** search engines are told not to index it (`noindex`), and pages aren't cached.
- **Login required:** only your Supabase account can sign in. New sign-ups are switched off, and the server only admits emails in `ADMIN_EMAILS`.
- **Nothing loads before login:** the office code isn't downloaded until you've signed in.
- **Data is checked on the server:** the stats API checks your login itself, not only the page.

## Your steps (about 5 minutes, free)
No keys need copying: the Vercel ↔ Supabase integration fills them in. The admin page reads its login settings from the server, and the database tables are created from the admin with one button.

1. **Connect Supabase.** Open vercel.com/marketplace/supabase → **Install** → team "siavashah7474's projects".
   - Create a database named **webimot** in the **Frankfurt (eu-central-1)** region.
   - Connect it to the project **webimotagency** (at least Production).
   - This creates your Supabase account through Vercel.
2. **Add yourself.** In Vercel → **Storage** → webimot → **Open in Supabase**:
   - **Authentication → Users → Add user**: your email and your own password. Tick "Auto confirm".
   - **Authentication → Sign In / Providers**: turn **off** "Allow new users to sign up".
3. **Name the admin.** In Vercel → webimotagency → **Settings → Environment Variables** (Production), add `ADMIN_EMAILS` = your email. Without it the server lets nobody in, by design.
4. **Tell Claude "done".** Claude then:
   - publishes the prepared release
   - checks that visitors only reach the login page

   You then sign in at webimot.com/admin/ai-office and click **Prepare the database** once.

## After that: real numbers instead of demo
Next, the office gets tables in Supabase (agents, tasks, events). Then each worker reports into them:
- The Blog & SEO agent and the daily IT check report from their scheduled tasks.
- Jack reports through a small form or API call.

The office and its Analytics view already read everything through one data source. Switching from demo to real data changes only that source; the dashboard stays the same.

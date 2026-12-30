# Webimot's agents in the cloud

Instructions for the agents that run as cloud scheduled tasks (claude.ai/code/routines), so they work while Sia's laptop is off. Each task's own prompt only says who it is and which file here to follow. Read `common.md` first, then your own file.

| Agent | File | Amsterdam time |
|---|---|---|
| Byte, website health | byte.md | every day 07:00 and 19:00 |
| Nova, research | nova.md | weekdays 08:30 |
| Echo, marketing | echo.md | Monday and Thursday 14:00 |
| Jack, publishing | jack-posts.md | every day 10:00 and 18:00 |
| Jack, ideas and drafts | jack-drafts.md | every day 10:30 |
| Quill, blog drafts | quill.md | Monday 09:00 (the one article of the week), Thursday 09:00 (corrections, or the article if Monday's run failed) |
| Iris, designs | iris.md | Friday 15:00 |
| Milo, page reviews | milo.md | Tuesday 11:00 |
| Kai, website improvements | kai.md | Wednesday 11:00 |
| Release job (Kai's changes, Quill's posts) | release.md | every day 12:00 and 17:00 |
| Atlas, replies and client list | atlas.md | weekdays 09:00 |
| Atlas, new businesses | atlas-new.md | Monday 09:30 |
| Ava, evening report | evening-report.md | every day 20:00 |

`office.sh` has the commands for the office, the team notes and drafts. `story-kit/` makes 3D stories, posts and blog covers for free; `blog-post.mjs` checks a blog post in three languages (Quill) and puts it in the site's files (release job); `page-shots.mjs` takes pictures of our own pages. This repository is public: no secrets, client data or private details in these files.

What an agent may do with a connector is limited in the task itself with `disallowed_tools` (session_context), which takes a tool away completely; patterns such as `mcp__Vercel__create_*` work. The connector's `permitted_tools` only skips the question and blocks nothing. Only Jack's publishing task keeps the tools that post to Instagram, and only the release job keeps `create_deployment`.

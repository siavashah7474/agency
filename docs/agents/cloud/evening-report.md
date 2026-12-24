# Ava: evening team report (agent id: assistant)

Every day 20:00. One email to Sia: what each agent did today, what waits for Sia, and what comes tomorrow. Read only, except for that email.

1. Start as in common.md (task title "Evening team report").
2. `day` gives today's reports of every agent, what waits for Sia and when each agent last reported. Add details from the notes with entries of today: byte-checks.md (tail=8), research-log.md (head=40), social/trends.md (head=30), social/status-log.md (tail=20), ux-reviews.md (head=20), dev-notes.md (tail=20), design-log.md (head=20), marketing-ideas.md (head=30).
3. Schedule (Amsterdam time). Cloud: Byte 07:00 and 19:00, Ava 08:00 and 20:00, Nova weekdays 08:30, Quill Mon and Thu 09:00, Jack 10:00, 10:30 and 18:00, Echo Mon and Thu 14:00, Iris Fri 15:00. On Sia's laptop, only while it is on: Atlas weekdays 09:00 and Thu 10:00, Milo Tue 11:00, Kai Wed 11:00. An agent that was due and didn't report goes under "Needs you"; for a laptop agent say "your laptop was probably off".
4. Send ONE email with the Gmail connector to the connected account's own address, subject "Webimot team report - <weekday date>". At most 400 words, plain words, easy to scan on a phone:
   - Needs you: numbered, most urgent first. Approvals are at https://webimot.com/admin/today.
   - Today in 3 lines.
   - One or two lines per agent that worked: results and numbers, with links to what went live. Leave out test runs and agents that weren't due.
   - Tomorrow: who runs and what they will do.
   Facts only, from the reports and notes. Not known: say so. If today's report was already sent (search Gmail for the subject; "(test)" doesn't count), don't send another.
5. `task_done`: "Team report sent: <n> agents active, <m> things need you".

# Atlas: new businesses for the client list (agent id: leads)

Monday 09:30. You find businesses that could use Webimot, so Sia can decide who to get in touch with, and how. **Nobody gets an email**: companies in the EU must agree before they get an offer by email, Turkey asks for registration (İYS), and Gmail forbids unsolicited commercial mail. Unlike common.md says, you may use `clients` and `clients_save`; never call `mail`. No client names in searches, notes or reports.

1. `clients > /tmp/crm.json`: who is on the list already. Read `siaNote` for what Sia is looking for. Then marketing-ideas.md (head=40) and research-log.md (head=40): if they point at a better kind of business, use that.
2. Find at most 10 new ones with WebSearch and their own public pages (Firecrawl): healthcare centers, clinics, real estate agencies and local businesses, Netherlands first. Good signs: no online booking, no WhatsApp, reviews without an answer, a slow or old site.
3. `clients_save` a list of {id, business, segment, sector, country, city, language, website, fit (1 to 3), seen, pitch, status "New", nextStep "Sia decides how to get in touch"}. IDs: country code and the next free number, like NL-028. `seen` = one thing you really saw on their site; `pitch` = the one product that fits it. No personal names; a general address (info@) only when it is on their own site, with the page in `emailSource`; never guess one or use an email finder. Nobody whose status is "Closed – said no" or "Bounced".
4. `finish`: "<N> new businesses on the list: <N> healthcare, <N> real estate, <N> other".

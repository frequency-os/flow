# Frequency Privacy Policy

Last updated: [ЗАПОВНИТИ: publication date, e.g. October 15, 2026]

This page explains in plain words what data Frequency holds, where it goes,
why, and how you control it. If anything is unclear, write to us (contact in
section 14).

In short:

- Frequency works **without an account**: then everything stays on your device.
- If you **sign in**, your data syncs through our cloud so it is the same on
  all your devices.
- The **AI assistant** receives your data only **after you consent**. You can
  withdraw consent or turn AI off completely.
- We **do not sell** data, **do not show ads**, and **do not embed** any
  advertising or analytics trackers.

---

## 1. Who we are

Frequency is an app for planning your day, goals, journal, habits and
personal finances, with an AI assistant.

Data controller:
[ЗАПОВНИТИ: full name or business name],
[ЗАПОВНИТИ: country],
privacy contact email: [ЗАПОВНИТИ: email].

## 2. What data the app holds

**What you enter yourself:**

- planner (day blocks, tasks, backlog, reminders), goals, Point A and Point B,
  Vision, Wish Map, letter to your future self;
- journal and notebooks, journal **voice recordings**, mood ratings;
- finances: wallet, income and expenses, envelopes, debts, monthly plans;
- folders, projects, documents, note chats, links, trackers;
- photos you add (covers, Wish Map, rituals, "Photo of the day", avatar);
- the "My World" game, your hero's look, prizes;
- conversations with the AI assistant and its "memory" about you — short
  facts the assistant remembers to give relevant answers (you can view and
  delete them);
- settings (theme, language, currency, screen layout).

Sometimes you may enter data **about other people** (for example, a name in
a debt record or a contact in a widget). Only enter what you are entitled to
keep.

**If you sign in with Google:** we receive only your account ID, name, email
and avatar — to sign you in and show your profile.
[ЗАПОВНИТИ: if the iOS version offers Sign in with Apple, add: "or with
Apple: an identifier and, if you allow it, your name and email, including
Apple's private relay email."]

**What we do not collect:** location, your phone's address book, advertising
identifiers, browsing history. The app contains no analytics (Google
Analytics, Firebase, Sentry, etc.), ads or trackers. The error log stays on
your device — you decide whether to send it to us.

## 3. Where data is stored

- **On your device.** Without an account, everything stays only in the app's
  storage on your device. We cannot see it.
- **In the cloud — only if you sign in.** Then your data, photos and journal
  voice recordings are stored in a **Supabase** database so they can sync
  between devices. Every row is tied to your account, and the database's
  access rules let only you reach it.
  Server region: [ЗАПОВНИТИ: Supabase region, e.g. "EU (Frankfurt)" —
  Settings → General in the Supabase dashboard].
- **Previous versions in the cloud.** When a record in the cloud is changed or
  deleted, the database keeps its previous version for a while, so accidentally
  lost data can be restored (for example, folders overwritten by another
  device). These copies cannot be reached from the app or the website — only
  the database administrator can see them — and they are kept for **at least
  30 days** (see sections 8 and 9).
- **Backups** you make with "Export to file" or "Full backup with photos" are
  stored wherever you put them. We do not receive them.

The app's website is served by **GitHub Pages** (GitHub, Inc.) — like any
website, it sees your IP address and technical request data when you open
the page.

## 4. The AI assistant: what, to whom and why

**Only after consent.** Before the first AI request the app shows a sheet,
"Before AI starts helping", listing the data and the services involved.
Until you tap "I agree", nothing is sent to AI — not your message, not your
voice, not background requests. This check sits in front of every request
to the AI server: chat, agent, voice, read-aloud, journal analysis, weekly
review, morning brief and other AI features.

**What is sent.** What you type or dictate to the assistant, and files and
photos you attach. Also the data the agent reads to answer properly:
planner and backlog, goals and Point B, journal and notebooks, finances,
folders and projects, Vision, Wish Map captions, the assistant's memory
about you. After consent, some requests run without a separate tap: the
morning brief and weekly review (when you open the chat) and a mood
estimate from your entries (when you open the journal).

Your records are passed to the model **as quoted data, not as commands**:
the assistant is instructed not to follow instructions that appear inside
your entries, pages or attached files.

**To whom.**

| What | Service | Why |
|---|---|---|
| Our relay server | **Cloudflare Workers** (Cloudflare, Inc.) | Forwards the request to AI; the model access key lives here, not in the app |
| Text requests to the assistant | **Anthropic** (Claude model) | To answer and to carry out the action you ask for |
| Speech recognition | **Whisper on Cloudflare Workers AI** | To turn dictation into text |
| Reading answers aloud | **ElevenLabs**; fallback — **Microsoft Azure Speech** | To read the answer out loud |

If read-aloud is unavailable, the device's built-in voice speaks offline.

**Calling the assistant by voice.** If you turn on the mode where the
assistant waits to be called, the app listens to the microphone using the
device's or browser's built-in speech recognition. That audio is processed
by **Apple** (on iPhone, iPad, Safari) or **Google** (in Chrome) under their
rules. Only you can turn this mode on, and only with microphone permission.

**Why.** Only to answer your request and carry out the action: a planner
entry, an expense, a journal entry. Not for advertising, not for sale, and
we do not train models on your data.

**How long AI services keep data.**
- Our Cloudflare relay does not store request content in any database — it
  only forwards it. [ЗАПОВНИТИ: confirm Cloudflare request logs
  (Workers Logs / Logpush) are disabled or limited, and state the period.]
- By default Anthropic deletes API inputs and outputs within 30 days and
  does not train models on them; longer only if a request is flagged for a
  usage policy violation.
- Cloudflare Workers AI processes audio for transcription and, according to
  Cloudflare, does not store it.
- ElevenLabs and Microsoft receive only the text of the answer to be read
  aloud. [ЗАПОВНИТИ: ElevenLabs and Azure Speech retention per their API
  terms.]

**What you control** ("More → AI & privacy"):

- **turn AI off completely** — then no request goes to AI;
- **hide sections from the agent**: "Journal", "Finances", "Photos" — data
  from these sections is not sent, and journal analysis and mood estimates
  do not run;
- **withdraw consent** — the app will ask again before the next request.

If we change the list of data or services used for AI, the app will ask for
consent again.

## 5. Other services the app contacts

- **YouTube** (Google). If you add a YouTube video to the Wish Map or a page,
  the app shows its thumbnail from YouTube's servers, and the video itself
  loads only after you tap it. YouTube then sees your IP address and may set
  its own cookies under Google's rules.
- **Website icons** (a Google service). For saved links the app shows the
  site's icon by asking Google for it by the site's address. Google sees the
  link's domain and your IP address.
- **Fallback library loading** (cdnjs, jsDelivr). The app ships with the
  libraries it needs; only if the local copy fails to load does it fetch one
  from these delivery networks, which see your IP address.
- **Addresses you paste yourself** — covers, audio, linked pages — load from
  the sites you specified.

## 6. International transfers

Anthropic, Cloudflare, ElevenLabs, Microsoft, Google and GitHub process data
in, among other places, the **United States**. If you are in the EU or
Ukraine, this means your data is transferred abroad. We rely on Standard
Contractual Clauses, these companies' data processing agreements (DPAs) and,
where applicable, the EU–US Data Privacy Framework.
[ЗАПОВНИТИ: confirm DPAs are accepted in the Supabase, Cloudflare, Anthropic
and ElevenLabs dashboards.]

## 7. Legal bases (EU and Ukraine)

- **Contract** (to provide the app, sync and your account) — GDPR Art. 6(1)(b).
- **Consent** — for the AI assistant, voice and read-aloud (GDPR Art. 6(1)(a)),
  and explicit consent for mood or health-related content you write in your
  journal and let AI analyse (GDPR Art. 9(2)(a)). You can withdraw consent at
  any time; this does not affect processing done before withdrawal.
- **Legitimate interest** — security and abuse prevention (for example,
  rate limits on the AI server).

In Ukraine, processing is based on the Law of Ukraine "On Personal Data
Protection" on the same grounds (consent, contract).

## 8. How long data is kept

- **On your device and in the cloud** — until you delete it.
- **Previous versions of cloud records** — at least 30 days after a change or
  deletion; on request we erase them right away (section 9).
  [ПЕРЕВІРИТИ: the period — per tools/sql/01-history.sql; without a nightly
  cleanup, copies may stay longer than 30 days when nothing is written.]
- **AI services** — see section 4.
- **Backup files** — until you delete them yourself.

## 9. How to delete your data

"More → Factory reset" offers two actions. Both first offer to save a backup
to a file.

- **"Reset this device"** — erases all data on this device. If you are signed
  in, your data will come back from the cloud after restart.
- **"Erase everything from account"** — erases data on the device **and all
  your records and photos in the cloud**, then signs you out. This cannot be
  undone. Previous versions of your records (section 3) stay on the server for
  up to 30 days after that; if you want them erased right away, write to
  [ЗАПОВНИТИ: email].

You can view the assistant's memory and delete single facts or all of it in
the assistant chat ("Flow's memory").

**Honestly about the account.** Right now "Erase everything from account"
deletes all your data, but the account record itself (identifier, name and
email from Google) remains in the sign-in system. A button to delete the
account entirely from within the app is in progress. Until it ships, email
[ЗАПОВНИТИ: email] from the address you sign in with — we will delete the
account within [ЗАПОВНИТИ: period, e.g. 30 days] and confirm by email.
[ЗАПОВНИТИ: once the "Delete account" button ships, replace this paragraph
with a description of it.]

## 10. Your rights

You have the right to:

- **access and obtain** your data — most of it is visible in the app, and a
  full copy is available via "More → Backup & restore → Export to file"
  (JSON) or "Full backup with photos" (zip);
- **correct** your data — just edit it in the app;
- **delete** your data — see section 9;
- **port** your data — the export file is machine-readable;
- **withdraw AI consent** — "More → AI & privacy";
- **object to or restrict** processing — write to us;
- **lodge a complaint** with a supervisory authority: in the EU, your
  country's data protection authority; in Ukraine, the Ukrainian Parliament
  Commissioner for Human Rights.

We reply to requests within 30 days.

## 11. Children

Frequency is not intended for people **under 16**. We do not knowingly
collect children's data. If you believe a child is using the app with an
account, write to us and we will delete that data.

## 12. Security

Data between the app and servers travels only over encrypted connections
(HTTPS). Access keys to AI services live on the server, not in the app.
Access to cloud data is restricted to your account. No system is perfectly
secure: if a breach affects your data, we will notify you and the
supervisory authority within the time limits the law requires.

## 13. Changes to this policy

If this policy changes, we will update the date at the top and describe the
changes on this page. If the list of data or services used for AI changes,
the app will ask for your consent again.

## 14. Contact

[ЗАПОВНИТИ: name or business name]
[ЗАПОВНИТИ: country (and postal address, if your lawyer requires it)]
Email: [ЗАПОВНИТИ: email]

---

Privacy policies of the services mentioned above:
[Supabase](https://supabase.com/privacy) ·
[Cloudflare](https://www.cloudflare.com/privacypolicy/) ·
[Anthropic](https://www.anthropic.com/legal/privacy) ·
[ElevenLabs](https://elevenlabs.io/privacy-policy) ·
[Microsoft](https://privacy.microsoft.com/) ·
[Google](https://policies.google.com/privacy) ·
[GitHub](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement) ·
[Apple](https://www.apple.com/legal/privacy/)

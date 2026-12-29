https://share.gemini.google/HoiO0nI97AvU
CIN checker

Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.
FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.
Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.
There is one task. It takes about 3 hours. Send everything from the Send your work tab by Wednesday, 30 December at 11:59 pm India time.
The task: build a CIN checker
Every Indian company has a 21-character Corporate Identity Number (CIN), for example L17110MH1973PLC019786. Every LLP has an LLPIN, for example AAA-1234. Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means:

Valid or not (and if not, exactly what is wrong)
Company or LLP
Listed or unlisted
State
Year of incorporation
Company type (public, private, one-person company, government company, …)
Research the CIN format yourself. Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

How we assess the project. AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:
How clear and pleasant it is to use, the first time, with no instructions
Layout, typography, spacing and colour
How it looks and works on a phone as well as on a laptop
What it shows when the input is empty, wrong, or very long

What to send
Live link to the page. It must open for anyone, without signing in.
Code repository. A public GitHub link, with all your code pushed.
Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
A video where you show us your project, as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.
Without the AI chats and the video, the project is not reviewed.

The video: show us your project, as you would in a live interview
Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.
We’d like to hear the story of your project:

 

What you built. Open the page and use it, the way a customer would.
How the parts connect. Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
The decisions you made. What did you choose, and why? What did you decide against?
How you steered the AI. What did you ask for, and where did you have to change its direction?
What the AI got wrong. Show us a real example.
How you fixed it. How did you notice, and what did you do?
Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

 

If you read from a script, we can’t take your project forward, because we can’t tell what you understand.
The next round: live, with your AI tools
If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

 

What we look at
Does it work? We’ll paste in tricky numbers.
Is it well designed? Would a first-time visitor understand it and enjoy it?
How do you prompt? Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
Do you understand what you built? Can you explain it simply?




Let's build a polished, production-grade FileSure CIN & LLPIN Checker web app that looks and works like it's ready to go live on filesure.in tomorrow—and also give you a clear breakdown of the architecture, edge cases, and what to keep in mind for your submission.
Let's generate the interactive web app first using web_code_canvas:generate_web_app.
FileSure — CIN & LLPIN Checker
Open
I have created the single-file FileSure — CIN & LLPIN Checker web application (index.html). It runs 100% locally in the browser with no external data requests, featuring:
Input workspace with a monospace bulk textarea, live line counter, large-batch warning (>500 lines), Cmd/Ctrl + Enter shortcut, Try sample batch button, and an interactive 21-character CIN anatomy strip in the empty state.
Strict pure-JS validation engine that normalizes whitespace/case, detects duplicates across the batch, differentiates CINs vs. LLPINs (with and without hyphens), checks every segment against official MCA rules (including legacy state codes like TS, OD, CG, UK), and reports all exact errors per row.
Responsive results dashboard with KPI summary cards, filter pills, instant search, expandable Segment Breakdown drawers (table on desktop, cards on mobile), Copy Valid, Export CSV, and toast notifications.

what can be improved as the future works



For a FileSure take-home review—especially the video walkthrough and the 30-minute live AI-steering round—the strongest "future works" answers show that you understand where syntax validation ends and real MCA/compliance engineering begins.

1. MCA Data & Regulatory Accuracy (Highest Interview Value)
Live MCA / FileSure master-data enrichment: Right now the checker only proves structural validity (a valid CIN/LLPIN can still belong to a struck-off, amalgamated, or non-existent entity). Add an optional lookup/badge hook for active status, registered name, ROC jurisdiction, and latest filing year.

ROC jurisdiction & state-code drift: Handle legacy state/ROC codes vs. re-mapped jurisdictions—for example, MCA's 16 February 2026 ROC reorganisation (creating new RDs/ROCs and moving foreign company filings to ROC Delhi-I) means state-only checks can lag real-world prefixes.
Beacon Filing

Foreign company registration numbers (FCN) & edge formats: Support Foreign Company Registration Numbers and stricter LLPIN prefix/serial checks alongside standard L/U CINs and AAA-1234 LLPINs.

2. Parsing & Practitioner Workflows (CAs, Lawyers, CSs)
Smart delimiter & source-label preservation: Allow tab/CSV paste (e.g., Entity Name<TAB>CIN) while keeping the original line index and optional reference label in exports.

Fuzzy typo & OCR suggestions: When a 21-char CIN fails one segment (e.g., O vs 0, I vs 1, swapped listing flag), surface a non-destructive "Did you mean?" hint instead of only a red error.

Batch provenance & auditability: Include ruleset version, timestamp, and input hash in CSV/JSON exports so compliance teams can attach checks to workpapers.

3. Scale, Architecture & Reliability
Web Worker parsing for large lists: Move validation and duplicate indexing off the main thread for multi-thousand-line pastes so typing and filtering stay at 60 fps.

Automated test suite + fixture corpus: Add unit tests covering boundary years, state/ROC edge cases, malformed Unicode/invisible characters (\u200B, non-breaking spaces), and duplicate normalization, plus CI checks.

URL-safe shareable presets (no PII): Support encoded sample batches in query params for quick demos without persisting user inputs.

4. Accessibility & Polish
Keyboard & screen-reader ergonomics: Announce filter counts via aria-live, support arrow/Enter navigation on expandable rows, and keep high-contrast status indicators beyond color alone.

How to Frame This in Your Video & Live Round
Pick 2 concrete items, not a wish list: (1) OCR/typo suggestions + invisible-character stripping (easy to live-code in a 30-minute round) and (2) Master-data enrichment + ROC-reorganisation awareness (shows product thinking for filesure.in).

State the trade-off: Explain why you kept v1 deterministic and zero-backend (instant feedback, zero auth/CORS friction, privacy for client lists).





languages used here,



In the FileSure CIN & LLPIN Checker (index.html), the entire application is built using three core web languages—with no frameworks or backend required:

HTML5 — structures the page layout, input textarea, KPI cards, filter pills, results table/mobile cards, expandable segment drawers, and accessibility attributes.

CSS3 — handles the visual design, typography, spacing, responsive desktop/mobile layout, status badges, drawer transitions, and toast notifications (using CSS custom properties/flexbox/grid).

JavaScript (ES6+) — powers the pure client-side validation engine (parsing, normalization, duplicate detection, CIN/LLPIN segment decoding, exact error reporting), search/filtering, CSV export, clipboard copy, keyboard shortcuts, and DOM rendering.

(For exporting results, it also generates CSV data dynamically in the browser.)





explain the cin and llpin checker in a real time experience



Picture a Chartered Accountant or legal analyst opening the checker with three minutes before a client call, pasting a messy export of entity IDs from a vendor sheet. A real-time CIN & LLPIN Checker turns raw strings into structured compliance intelligence before a single backend call is even needed.

1. Paste & Pre-Flight Normalization (0–100 ms)
The moment you paste lines into the box, the UI should clean the noise without silently destroying auditability:

Trim trailing spaces, normalize lowercase letters (l17110mh... -> L17110MH...), and tolerate optional hyphens in LLPINs (AAA1234 vs AAA-1234).

Update the live line counter and flag oversized pastes (e.g., 500+ lines) so you know whether processing will stay instant or chunk.

Flag duplicate entries across the batch so a repeated ID doesn't inflate entity counts.

2. Instant Structural Decoding (Client-Side)
Each line is routed by shape and checked against MCA format rules:

CIN (21 characters) — decoded into 6 segments:
Learning Center - CS Pratik K Shah

1.
Listing status (L = listed, U = unlisted)
Ujjivan Small Finance Bank

2.
5-digit industry/NIC code
Ujjivan Small Finance Bank

3.
2-letter state/ROC code (e.g., MH, DL, KA, TN)
Ujjivan Small Finance Bank

4.
4-digit incorporation year
Ujjivan Small Finance Bank

5.
3-letter entity type (PTC, PLC, OPC, NPL, etc.)

6.
6-digit registration number
Ujjivan Small Finance Bank

LLPIN (7-character pattern, e.g., AAA-1234) — separated from companies rather than mislabeled as a broken CIN, with chronological alpha series + numeric serial checks.

Malformed inputs — pinpoint which segment failed (bad length, future/impossible year, unknown state code, invalid listing flag) instead of a generic "Invalid."

3. Live Triage, Drawer Inspection & Export
Once the batch renders:

KPI strip + filters let you isolate Invalid, Duplicates, Listed, or LLPIN rows in one click.

Expandable segment drawer shows the decoded breakdown for any row—helpful when verifying whether a state code reflects historical incorporation rather than a later office shift.
myHQ

Copy Valid / Export CSV hands a clean list straight back to Excel or a compliance ticket.

4. Where "Real-Time" Still Has a Boundary
Syntax checks happen instantaneously in the browser, not live MCA registry verification. A structurally valid CIN can still belong to a struck-off, amalgamated, or non-existent entity—so in a production filesure.in flow, the checker acts as a fast gatekeeper before master-data lookup, director checks, or filing downloads.

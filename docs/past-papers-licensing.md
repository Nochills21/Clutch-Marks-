# Hosting past-paper PDFs: what the boards actually allow

Written 2026-11-16. Every claim below is quoted from the board's own published
policy, not inferred. Read this before adding a single board PDF to a bucket.

**Update 2026-11-26.** The owner has chosen to host question papers anyway:
`past_papers.hosted_paper_key` points into `public/papers/`, staged by
`scripts/stage-past-papers.ts`, and the archive opens that copy first (see
`docs/past-papers.md`). Nothing below is retracted — this analysis is why that is
a risk decision rather than a licensed one, and why the permission requests and
the centre-tenancy route are still the only ways to make it lawful.

## Where the estate stands today

Measured against the live database on 2026-11-16:

| Fact | Value |
|---|---|
| `past_papers` rows | 1,636 |
| Rows with a mark scheme | 1,048 |
| `paper_url` (board PDF link) set | **0** — every paper card links to the board's own page instead |
| `official_paper_url` (board's own per-paper link) set | **298 of 2,105** on 2026-11-25 — link-out only; no board bytes are stored |
| Mark schemes stored in our private `past-papers` bucket | 1,054 objects |
| Of those, files named `mark-schemes/pmt/…` (taken from the PhysicsAndMathsTutor mirror) | 768 objects, cited by 762 rows |
| Remaining stored schemes (UUID-named, origin unrecorded) | 286 |
| Buckets | all private (`past-papers`, `study-materials`, `lesson-resources`, `quiz-files`, `homework-uploads`) |

So the archive is link-out for question papers, and **self-hosted for mark
schemes** — served to any signed-in account, free, unmodified, through
`serve-material` since 2026-11-16. That is the one part of this estate with real
legal exposure: we are reproducing and electronically distributing files the
boards do not license us to host. Taking them out of the paid plan (done) removed
the "sale online" character Cambridge names, but it did not create a licence — the
route to a lawful hosted copy is still permission or a centre tenancy (below).

## The boards' positions

### Cambridge International

- Permission is refused for the things a revision site needs:
  "we do not grant permission for the use of complete examination papers, nor
  do we grant permission for electronic publication, in any format, of questions
  from past examination papers or for the reproduction of any mark schemes,
  examiners' reports, questions set in multiple choice form or music or language
  CDs" — [permission article](https://help.cambridgeinternational.org/hc/en-gb/articles/115004418469-How-do-I-apply-for-permission-to-use-Cambridge-copyrighted-material).
- Website publication is refused outright: "We are unable to give permission to
  publish past examination papers on any website or school intranet … there have
  been several incidents of misuse of our material (including its sale online)"
  — [website article](https://help.cambridgeinternational.org/hc/en-gb/articles/203544371-Can-I-reproduce-Cambridge-past-examination-papers-on-the-school-s-website-my-website).
- Teachers may download and print from the School Support Hub "for use with
  their students", but "these materials … cannot be used for publication or
  re-sale without our prior approval" —
  [classroom article](https://help.cambridgeinternational.org/hc/en-gb/articles/115004333125-Can-I-reproduce-Cambridge-past-examination-papers-for-use-in-the-classroom-with-my-students).

**Conclusion: no public or paywalled hosting of Cambridge papers or schemes.**

### Pearson Edexcel

- "All materials published by Edexcel are protected by copyright … may not be
  copied or made available electronically in whole or in part without
  permission from Pearson. This includes specifications, schemes of work, past
  question papers and mark schemes" —
  [Pearson copyright policy](https://qualifications.pearson.com/en/support/support-topics/exams/past-papers/pearson-copyright-policy.html).
- The only no-permission route is for **approved examination centres**, and it
  comes with conditions that a commercial platform cannot meet: use "for
  practice examinations or revision or for teaching purposes **within the
  centre**"; "you don't charge students or anyone else for any of these
  materials"; intranet/microsite copies must be "for use by the centre community
  only and **cannot be accessed publicly**" —
  [Pearson copyright details](https://support.pearson.com/uk/articles/en_US/Knowledge/Pearson-Copyright-Details).

**Conclusion: fine inside a school, not fine for a public product that charges.**

### OxfordAQA

- "All OxfordAQA … publications - including, for example, specifications,
  question papers, mark schemes … are subject to copyright and may not be
  reproduced in whole or in part without the prior written consent" —
  [policy on the use of materials](https://www.oxfordaqa.com/wp-content/uploads/2026/07/policy-on-the-use-of-oxfordaqa-materials-v1.1.pdf).
- The centre exception is the same shape as Pearson's (internal use, no charge) —
  [copyright for centres](https://www.oxfordaqa.com/wp-content/uploads/2026/07/OxfordAQA-copyright-for-centres.pdf).
- The press policy closes the website door explicitly: "OxfordAQA does NOT allow
  website reproduction of any copyright material on third-party websites", and
  even for the press it caps use at 50 % of a paper —
  [copyright for press](https://www.oxfordaqa.com/wp-content/uploads/2026/07/OxfordAQA-copyright-for-press-v1.1.pdf).

**Conclusion: no third-party website reproduction, at any price they publish.**

### AQA (not indexed yet, but the same drafting)

"All AQA publications … may not normally be reproduced in whole or in part
without the prior written permission of AQA" —
[copyright policy for centres](https://www.aqa.org.uk/about-us/who-we-are/our-standards/copyright-and-intellectual-property-policy/copyright-policy-for-centres).
OCR, Cambridge Assessment's UK board, uses the same centre-only carve-out.

## The routes that are actually legal

Ranked by how much of "PDFs on the website" they deliver versus what they cost.

### 1. Link out, host nothing (current shape, and the baseline)

Linking to a board's own page is not reproduction and is the reason
`paper_url` is empty today. A plain `<a href>` to a board page is safe; a proxy,
cache, mirror or "download for me" endpoint is not — those copy the bytes.

Cost: none. Delivers: the paper opens on the board's site, not inside the app.
This is also what `mathwizard.co.uk` and similar link-only sites do.

### 2. Student-supplied copies, private to that student (already built)

A student who has their own copy uploads it to their own folder in
`homework-uploads` for marking (`SolvedPaperMarker`). That is the user's own
copy, used for their own marking, never shared, never listed, never downloadable
by anyone else. It is the one place a real board PDF may live in this product.
Do not "improve" it into a shared cache, an admin gallery or a reuse pool — that
turns a private copy into distribution.

### 3. A centre tenancy: sell the school, not the student

The only carve-out all three boards publish is *inside an approved centre*: the
centre's teachers may copy and make papers available to their own students,
provided nobody is charged for the material and it is not public. A SaaS can sit
inside that carve-out as the centre's tool, not as a publisher:

- one private tenant per school, content uploaded by that school's staff;
- access limited to that school's verified accounts (staff + their students);
- no sale of the papers to students, no cross-tenant sharing, no public URL;
- contract makes the school the licensor/controller and the platform a
  processor; the school warrants it only uploads what it is entitled to use;
- ideally no export/download of board PDFs from the platform.

This is exactly how an LMS or a school Google Drive works, and it is the only
route that puts full papers "in the website" lawfully at scale. It is a
different product (B2B, per-school), not a switch on the current one.

### 4. Written permission for a narrow extract

Worth one email per board, but expect refusals on the current terms: Cambridge
denies electronic publication of questions and any mark schemes; OxfordAQA denies
third-party website reproduction; Pearson has no public-site licence. A request
for, say, one question per topic with a full attribution block might be granted
by a board that a blanket request would not — but no board currently publishes
such a licence, and the answer arrives in weeks, not days.

### 5. Do not bother with these

- **Fair use / fair dealing.** Four-factor US fair use fails on every factor that
  matters: commercial product, whole works, and a direct market substitute for
  the boards' own past-paper pages. UK/EU fair dealing for instruction is
  non-commercial and limited to illustration; a subscription product is neither.
- **Public domain.** Exam papers are decades from expiry; nothing in the archive
  is out of copyright.
- **Collective licences (CLA and friends).** They cover books, journals and
  press cuttings for internal business copying — not exam-board papers for
  commercial electronic redistribution.
- **Aggregator mirrors (PhysicsAndMathsTutor and similar).** Those sites host the
  same unlicensed copies; sourcing from them does not create a licence, and
  knowingly taking files from an infringing mirror is worse than linking to the
  board. The 1,054 objects already in `past-papers` came from that direction.
- **Scraping / bulk download** from board sites: their terms forbid it and it is
  the behaviour their policies are written to stop.
- **Iframing a board's viewer.** Framing is not copying, but boards' terms forbid
  presenting their material inside another product, and the real files often sit
  behind teacher logins anyway.

## Recommended order of work

1. **Stop self-hosting mark schemes we cannot licence.** Convert the 1,048
   `mark_scheme_url` values that point into `past-papers` to board links, and
   delete the 1,054 objects, or keep them only for rows where a licence exists.
   This is the whole legal exposure today; everything else is already link-out.
2. **Keep the link-out archive** as the default, with attribution and "opens on
   the board's site" wording (it already says this).
3. **Keep student uploads private and per-user.** No shared paper library, ever.
4. **If full PDFs inside the app is the goal, build the centre tenancy** —
   per-school private storage, staff uploads, no student charge for the papers,
   no public access.
5. **Send the permission requests anyway** and file the replies; a documented
   refusal is what makes the link-out decision defensible if a board ever
   complains, and a documented grant is the only way to host.

## How the two obvious competitors do it

Checked 2026-11-16, because "they host them" is the argument this doc exists to
answer.

### Save My Exams

- It **does host** the board files. Every course page is titled "… Past Papers
  [PDFs & Mark Schemes]" and lists Question Paper / Mark Scheme / Examiner's
  Report downloads per session, Cambridge CIE (0500) included —
  [example](https://www.savemyexams.com/igcse/english-language/cie/past-papers).
  Downloads are served from Save My Exams, not linked to the boards.
- They state a licence: "These papers are published under the exam boards' public
  copyright licences and include the original mark schemes" —
  [explainer](https://www.savemyexams.com/learning-hub/support/are-save-my-exams-questions-from-past-papers/).
- **No board publishes such a licence.** AQA states the opposite: "AQA materials
  must not be reproduced on third party websites – in any format … You may link
  to documents on the AQA public website"; Cambridge refuses electronic
  publication of questions and any mark schemes; OxfordAQA refuses third-party
  website reproduction; Pearson allows only non-public centre use. SME's own
  terms also say it and the boards "share no formal contract, affiliation,
  endorsement or association" — [terms](https://www.savemyexams.com/terms/).
  So the claimed basis is unverifiable from outside, and not copyable.
- Crucially, **board papers are the free tier**: "with a free account, you'll
  only be able to download past papers and mark schemes"; the subscription buys
  authored notes, questions, mock exams and model answers, and even mark schemes
  for its *own* questions are non-downloadable "due to copyright reasons" —
  [help centre](https://www.savemyexams.com/contact/). Nobody on that site is
  paying for a board file; they are paying for the authored product around it.

### Physics & Maths Tutor

- It genuinely hosts board papers and mark schemes as files.
- The operator is Gosici Services Ltd, registered in the northern part of
  Cyprus, and the resources are free and advertising-funded; PDFs are
  "password protected to try and prevent people from stealing them" —
  [legal notices](https://www.physicsandmathstutor.com/legal-notices),
  [contact/FAQ](https://www.physicsandmathstutor.com/contact).
- None of that is a licence. It is the shape of unlicensed redistribution with a
  reduced enforcement profile: offshore entity, no charge for the papers, ads
  rather than subscriptions, and files engineered to slow copying.

### What the pattern actually is

Both sites host board files free and sell something else — authored questions
(SME), tutoring and ads (PMT). Neither publishes a licence, because none exists;
they run on the boards' forbearance, at a scale where a takedown would be a
one-page correspondence rather than a fight. What they do *not* do is put a
board PDF behind a paywall.

### What the difference tells you

The boards' published remedy is a takedown and, for commercial re-use, a claim.
They police sale hardest — Cambridge names "incidents of misuse of our material
(including its sale online)" as the reason for its blanket refusal. A
subscription product incorporated in the US, billed by Stripe, hosted on Vercel
and storing the files in Supabase is the easiest possible target, and it is the
one profile all three boards describe as forbidden. "PMT does it" is not a
licence; it is a different risk appetite in a different jurisdiction.

## The uncomfortable summary

No board sells or grants permission for a third-party site to host its papers.
Cambridge and OxfordAQA say so explicitly; Pearson and AQA allow copies only
inside a centre, free to its own students. A paid public platform cannot host
board PDFs lawfully today — but a school-facing tenancy can, and a student's own
uploaded copy already does.

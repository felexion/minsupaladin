# Community Cultural Consultant Outreach Proposal

**Status:** Proposal only. **No team member will contact any professor, agency, organization, or community member until our Grand Leader (Lead Developer) approves this plan.**

**Prepared by:** Edrian T. Yata (Historical Researcher, Japanese era and epilogue), in coordination with Sam Vincent N. Crisostomo (Historical Researcher, American era and 1938-1941 bridge)

**Purpose:** This document proposes who the MINSUPaladin team should approach for Gate 3 cultural review ([content guidelines](../content-guidelines.md#4-the-review-process)), how first contact is made and by whom, what specific items we will ask consultants to review, how the team will handle limited time if professors are unavailable, and how consent and review outcomes are recorded in `docs/research/reviews/`.

---

## 1. Who to approach

MINSUPaladin centers on **Maguindanaon** and **Manobo** history and communities, so cultural review must cover both communities rather than treating Mindanao as one group. Specific individual names and office contacts remain `TODO(research)` until approved by the Lead Developer (and, where appropriate, endorsed by our GEC110 instructor).

### Primary channels (standard outreach)

- **University faculty and Mindanao Studies scholars**
  - History, Anthropology, or Mindanao/Indigenous Studies faculty at our own university and partner Mindanao universities, starting with referrals from our GEC110 instructor.
  - *Best suited for:* Historical framing, respectful terminology, anti-stereotype review, and trusted introductions to community elders or organizations.
- **National Commission on Indigenous Peoples (NCIP) regional or provincial offices**
  - NCIP offices serving Cotabato and upland Manobo communities.
  - *Best suited for:* Guidance on respectful cultural protocols, Free and Prior Informed Consent (FPIC) principles, and identifying appropriate upland community representatives.
- **Local historians and public cultural preservation agencies**
  - Documented local historians and public cultural bodies in Cotabato and the Bangsamoro Autonomous Region in Muslim Mindanao (BARMM).
  - *Best suited for:* Checking historical place names, wartime Cotabato context (1942-1945), and community-preferred terminology.
- **Established Maguindanaon and Manobo community organizations**
  - Recognized elder councils, cultural bearers, or local community organizations, approached **only** through a faculty referral or formal institutional introduction, never cold outreach.
  - *Best suited for:* Reviewing lived cultural representation, language terms, material culture details, and consent boundaries around wartime refuge narratives or oral histories.

### Secondary channels (if senior faculty are unavailable due to limited time)

- **Mindanao Studies research staff and graduate researchers**
  - Research assistants, archivists, or graduate students in History, Anthropology, or Mindanao Studies who may have more schedule flexibility than senior faculty.
- **Campus cultural offices and recognized Bangsamoro / Indigenous student organizations**
  - University Indigenous Peoples (IP) or Muslim/Bangsamoro student associations and campus cultural affairs desks.
  - *Important scope limit:* Feedback from peers or student organizations is useful for catching obvious stereotypes and terminology issues, but **does not substitute for full Gate 3 community cultural review** on sacred knowledge, language text, or real refuge sites. Any dossier reviewed only at this level stays `"verified": false` until full Gate 3 review is completed.

---

## 2. How first contact is made and by whom

No outreach of any kind (email, chat message, phone call, or in-person visit) happens until the Lead Developer approves this proposal. Once approved, first contact follows four steps:

1. **Prepare the outreach packet (Historical Researchers: Sam Vincent N. Crisostomo and Edrian T. Yata)**
   - Draft a short, plain-English invitation letter explaining what MINSUPaladin is (a non-combat, educational interactive story for GEC110), why we are asking for cultural review, what exact feedback we need, how long it will take, and that participation is completely voluntary.
   - Assemble a clean **Review Packet** containing only the specific text excerpts, questions, or map labels that need checking (never raw `.ink` code, JSON files, or unorganized drafts).
2. **Approve the contact list and message (Lead Developer, plus GEC110 instructor endorsement if needed)**
   - The Lead Developer reviews and approves the exact list of people or offices to approach, the invitation letter, and the Review Packet before anything is sent.
   - For external offices (such as NCIP or community organizations), request a brief formal endorsement note from our GEC110 instructor so recipients can verify that this is a legitimate student academic project.
3. **Send first contact (Historical Researchers, copying the Lead Developer)**
   - Sam Vincent N. Crisostomo and Edrian T. Yata send the approved inquiry using official university email (or through a faculty introduction), keeping the Lead Developer copied on all official correspondence.
   - Every invitation must explicitly state:
     - The exact time requested (for example, a 10-15 minute asynchronous written check or a 20-30 minute consultation).
     - That the consultant may decline any question, decline the request altogether, or request anonymity in project credits.
     - That no language text, oral history, or place name will be published without their documented consent.
4. **Log responses and hand off required edits (Historical Researchers)**
   - Record all feedback and consent boundaries in `docs/research/reviews/` (see Section 5).
   - Share required revisions directly with the Narrative Designers (Marek John S. Balabat and Jeorge Elisha Aniel Llovit), the SVG Map Developer (Rizza Mae Wagas Colis), and the Frontend Developer before any affected file is finalized.

---

## 3. What we will ask consultants to review

Consultants will only be asked to review specific cultural and representation questions directly tied to [content guidelines](../content-guidelines.md#3-cultural-respect-rules) and open items tracked in [`sources-needed.md`](sources-needed.md) and [`outline-era2-epilogue.md`](../narrative/outline-era2-epilogue.md):

- **Community self-names and historical terminology**
  - Confirm respectful use of community self-names across both eras, specifically whether Ramil's upland community should be named **Manobo** or **Obo Monuvu** (as used in the Era 2 Kidapawan source) and how the community's location stays consistent between Era 1 and Era 2.
  - Confirm clear, non-reductive framing of historical terms such as "Moro" and "Lumad."
- **Maguindanaon or Manobo language text**
  - Check any proposed non-English word, greeting, or cultural term before it enters dialogue, UI, or dossiers. **Hard rule:** If a word has not been checked by a fluent speaker or cultural consultant, it stays out of the game and plain English is used instead.
- **Material culture and daily-life details**
  - Review how the Maguindanaon brass betel box is depicted in Era 2 (specifically whether keeping family letters inside it or trading it during wartime rice shortages is culturally plausible and respectful).
  - Check upland agricultural details on Ramil's Era 2 path (such as what staple seed crops an upland household in Cotabato/Kidapawan would prioritize saving for the next planting season).
- **Anti-stereotype and agency check**
  - Review character portrayals, dialogue choices, and visual/map motifs to confirm that Maguindanaon and Manobo communities are depicted with dignity and agency, never as inherently violent, passive, or "primitive."
- **Sacred knowledge and wartime refuge boundaries (`sanctuary_sites_1942`)**
  - Confirm that no rituals, sacred places, genealogies, or restricted cultural practices appear anywhere in the story or map.
  - Confirm whether using general terrain categories (forest, marsh, upland, town) without naming specific real refuge areas or real wartime families is the most respectful approach unless documented consent is obtained.
- **Portrayal of wartime hardship and displacement**
  - Confirm that colonial dispossession (Era 1) and Japanese-era displacement and food scarcity (Era 2) are portrayed factually and soberly without sensationalism or spectacle.

---

## 4. Contingency plan for limited time

Because the project operates under a tight academic schedule that often overlaps with busy exam and grading periods when professors have little or no time to entertain student consultations, the team needs a realistic fallback plan. This contingency allows the team to stay on schedule **without rushing, fabricating, or violating [content guidelines](../content-guidelines.md#4-the-review-process).**

### Non-negotiable rules that still apply under limited time

- **Never fake or rush Gate 3:** A hurried informal chat or an unanswered email does **not** count as Gate 3 approval.
- **Never set `"verified": true` without both Gate 2 and Gate 3:** In [`data/dossiers.json`](../../data/dossiers.json), any dossier that has not completed both source verification (Gate 2) and documented community cultural review (Gate 3) **must remain `"verified": false`** so the game honestly displays its unverified draft badge.
- **Lead Developer approval is still required first:** Even fast-track outreach does not begin until the Lead Developer approves it.

### Three-step limited-time workflow

1. **Step 1: Use a short 10-15 minute asynchronous "Micro-Review" checklist**
   - Instead of asking busy professors or consultants to read the entire script or book a long meeting, Historical Researchers (once approved by the Lead Developer) send a **1-page written checklist** with 5 focused yes/no or short-answer questions:
     - Preferred community naming across Eras 1 and 2 (`Manobo` vs. `Obo Monuvu`, plus Maguindanaon framing).
     - Respectful portrayal of the Maguindanaon brass betel box in Era 2.
     - Confirmation of upland staple seed crops for Scene 2.2b.
     - Confirmation that generic refuge terrain types (forest, marsh, upland, town) with no real refuge site names are appropriate for `sanctuary_sites_1942`.
     - Any immediate stereotype or wording red flags in the short scene summaries.
   - A busy professor can reply to a 1-page email checklist in 10-15 minutes without scheduling a call.
2. **Step 2: Use secondary outreach channels if faculty cannot respond in time**
   - If targeted professors decline due to workload or do not respond after a reasonable wait (for example, 48 hours), send at most one polite follow-up and do not pressure busy reviewers.
   - With Lead Developer approval, send the same 1-page Micro-Review checklist to the secondary channels in Section 1 (Mindanao Studies research staff/graduate researchers, public cultural desks, or recognized campus Bangsamoro/IP student organizations for a preliminary sensitivity screen).
   - Clearly label the difference in `docs/research/reviews/` between a **full Gate 3 community cultural review** and a **preliminary terminology/sensitivity check**.
3. **Step 3: Apply Safe Scope-Down and submit honestly as unverified draft content if no Gate 3 reviewer is available in time**
   - If limited time prevents completing full Gate 3 review before submission, the team executes a **Safe Scope-Down** rather than shipping unreviewed or disrespectful content:
     - **Keep `"verified": false` on all unreviewed dossiers:** Every dossier lacking documented Gate 3 sign-off stays `"verified": false` in [`data/dossiers.json`](../../data/dossiers.json), showing the game's built-in unverified draft badge as explicitly permitted during development by [content guidelines](../content-guidelines.md#4-the-review-process).
     - **Keep language in plain English:** Remove or hold back any unchecked Maguindanaon or Manobo words until a fluent speaker or consultant reviews them.
     - **Keep refuge sites strictly generic:** Do not place any real wartime refuge site names, real sacred sites, or unconsented oral histories in the story or Sanctuary Map. Keep `sanctuary_sites_1942` strictly at the general terrain level (forest, marsh, upland, town) and clearly labeled as unverified draft content.
     - **Stick to verified public facts for cultural items:** Avoid inventing rituals or customs, keep all open cultural questions flagged as `TODO(research)`, and cite only verified published sources.
     - **Log outreach transparently:** Commit a dated status record in `docs/research/reviews/` summarizing which offices or roles were approached (without private contact details), why Gate 3 remained pending due to limited time, and the safeguards applied, leaving a clean handoff if review continues later.

---

## 5. How consent and review outcomes are recorded in `docs/research/reviews/`

Every completed consultation (and, if the limited-time contingency is triggered, any documented outreach status log) is recorded inside `docs/research/reviews/` as a Markdown file committed via Pull Request to `develop`.

### Privacy and verification rules

- **Never commit private personal data:** Do not commit personal phone numbers, personal email addresses, home addresses, or raw screenshots of private messages to the repository.
- **Credit only with explicit permission:** Record a consultant's real name only if they explicitly gave written permission to be credited by name. Otherwise, record only their role/affiliation or an anonymized label (for example, `Consultant A (Mindanao Studies faculty)`).
- **Store raw consent records privately:** Signed consent forms or email approvals are archived privately by the Historical Researchers and the Lead Developer. The Markdown file in `docs/research/reviews/` records only the summary, exact scope of consent, and archive date.
- **Audit trail before flipping `"verified": true`:** No Historical Researcher may change `"verified": false` to `"verified": true` in [`data/dossiers.json`](../../data/dossiers.json) unless a matching Gate 3 review record exists in `docs/research/reviews/` **and** all factual citations are recorded in [`bibliography.md`](bibliography.md).

### File naming convention

Store one lowercase, hyphenated Markdown file per review or status update:

- Completed review: `docs/research/reviews/YYYY-MM-DD-<short-topic>.md` (example: `docs/research/reviews/YYYY-MM-DD-era2-terminology.md`)
- Pending outreach status log (if limited time triggers Safe Scope-Down): `docs/research/reviews/YYYY-MM-DD-gate3-status.md`

### Required fields in every `docs/research/reviews/` file

Each review record committed to `docs/research/reviews/` must include the following fields:

- **Header details:** Date of review, Historical Researcher who recorded it, review type (`Full Gate 3 Cultural Review`, `Preliminary Terminology Check`, or `Outreach Status Log`), consultant name or anonymized role label, review format (asynchronous checklist, email, video call, or in-person meeting), and exact scope reviewed (scene IDs, dossier IDs, or map labels).
- **Consent recorded:** Explicit `Yes / No / Pending` confirmation for (1) permission to apply feedback in MINSUPaladin, (2) permission to credit the consultant by name, and (3) permission and exact scope for any specific language terms, place names, or oral history, plus who privately archived the raw proof of consent and the date received.
- **Feedback and required changes:** A bulleted list of every correction, concern, or condition raised by the consultant (or, for an outreach status log, a summary of outreach attempts and safeguards applied).
- **Resolution and Gate 3 status:** The Pull Request number where edits were applied, whether Gate 3 is `Complete` or `Pending (Safe Scope-Down applied)`, and the exact list of dossier IDs eligible for `"verified": true` once Gate 2 source checks are also complete.

---

## Appendix A: Draft first-contact letter for cultural consultants

**Status:** Draft only. **Do not send this letter to any professor, office, organization, or community member until the Lead Developer approves both the outreach plan and the contact list.**

**Subject:** Request for brief cultural review: GEC110 student educational project on Cotabato history (MINSUPaladin)

Dear [Title and Name of Recipient],

Good day. My name is [Edrian T. Yata / Sam Vincent N. Crisostomo], and I am writing on behalf of our student team in GEC110 at [University Name]. We are building an educational, non-combat interactive history game called MINSUPaladin that introduces students to Maguindanaon and Manobo history in Cotabato from the American colonial period (1899-1941) through the Japanese occupation (1942-1945) to the present day.

Before we finalize any cultural details in our story, we want to make sure Maguindanaon and Manobo communities are represented accurately and respectfully. We are writing to ask if you might spare 10 to 15 minutes to review a short 1-page written checklist (or, if you prefer, a brief 20 to 30 minute conversation at your convenience). We will send only plain-English scene excerpts and specific questions, never raw game files.

Specifically, we are hoping for guidance on five questions:

1. Preferred community self-names and framing across our two eras (in particular, whether our upland Cotabato/Kidapawan storyline should use Manobo or Obo Monuvu, alongside respectful framing of Maguindanaon history).
2. Whether our Era 2 portrayal of a Maguindanaon family's brass betel box (keeping family letters inside it and possibly trading it during wartime food shortages) is culturally plausible and respectful.
3. What staple seed crops an upland farming household in the Cotabato/Kidapawan area would realistically prioritize saving during wartime shortages.
4. Whether keeping wartime refuge options on our map at the level of general terrain types (forest, marsh, upland, town) without naming real refuge sites is the most respectful approach.
5. Any wording, terminology, or stereotype concerns you notice in our short scene summaries.

Participation is completely voluntary. You are welcome to skip any question, decline this request if your schedule is full, or ask to remain anonymous in our project credits. We also follow strict consent boundaries: no Maguindanaon or Manobo language terms, oral histories, sacred or restricted practices, or real refuge place names will appear in the game without documented permission.

If you are open to helping, or if you know a colleague or community organization who might be better suited, please reply to this email and we will send over the 1-page review packet. I have also copied our team's Lead Developer, Luis Philip Denis D. Bentoso, for transparency.

Thank you very much for your time and consideration.

Respectfully,

[Edrian T. Yata / Sam Vincent N. Crisostomo]
Historical Researcher, MINSUPaladin Team (GEC110)
[University Name]
[Official University Email]
Cc: Luis Philip Denis D. Bentoso (Grand Leader Developer)
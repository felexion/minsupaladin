# Historical Researcher

**Team members:** Sam Vincent N. Crisostomo, Edrian T. Yata

> Subject-matter researchers responsible for historical accuracy, primary and secondary source verification, and contextual annotations across both eras and the present-day epilogue.

## You own

| Area | Files |
| --- | --- |
| Dossiers: documents, clauses, links, map sites | `data/dossiers.json` |
| Research notes, source lists, review records | `docs/research/` (create it) |
| The `"verified"` flag | You are the only ones who set it to `true` |

**Suggested split** (the Lead Developer confirms):

| Researcher | Eras | Writing partner |
| --- | --- | --- |
| Sam Vincent N. Crisostomo | American era (1899 – 1930s) + bridge (1938 – 1941) | Marek John S. Balabat |
| Edrian T. Yata | Japanese occupation (1942 – 1945) + epilogue | Jeorge Elisha Aniel Llovit |

## Responsibilities

1. **Supply historical anchors.** Before writers draft a scene, give them the facts, dates, places, and sources it rests on.
2. **Verify everything players see:** story text, dossiers, map labels, and dates in the UI. See [content guidelines → accuracy rules](../content-guidelines.md#2-accuracy-rules).
3. **Write and maintain dossiers.** Include the summary, sources, and clause texts for the Decree Analyzer, the links for the Archival Bridge, and the site information for the Sanctuary Map.
4. **Review narrative PRs.** Approve only when every claim is sourced or clearly fictional.
5. **Coordinate cultural review** with community consultants. Record the outcome in `docs/research/reviews/`.
6. **Sign off.** Set `"verified": true` only after both the source check and the cultural review ([review process](../content-guidelines.md#4-the-review-process)).

## Current placeholder dossiers to verify

| Id | What to check |
| --- | --- |
| `act_787_1903` | Full text and enactment date of Act No. 787. Are the 4 paraphrased clauses fair? Add a clause about local or customary law if the act has one. |
| `act_926_1903` | Public Land Act provisions: homestead limits, and how unregistered or customary land was treated |
| `ca_141_1936` | How it relates to Act No. 926 |
| `ca_441_1939` | National Land Settlement Administration: settlement areas (Koronadal, Allah valleys) and dates |
| `sanctuary_sites_1942` | Replace with sites based on oral history and documented refuge areas, with consent |
| Story text | Spanish departure and American arrival in Cotabato (1899); Japanese arrival in Cotabato (1942); IPRA 1997; Bangsamoro 2019 |

## Where to look

- **Laws:** Official Gazette (officialgazette.gov.ph), Lawphil (lawphil.net), Chan Robles Virtual Law Library, and the *Public Laws of the Philippine Commission*.
- **Reports:** Annual Reports of the Governor of the Moro Province, and Reports of the Philippine Commission (search HathiTrust and Internet Archive for scanned copies).
- **Scholarship:** start with standard histories of Muslim Mindanao and of the Cotabato and Manobo uplands. Write down every book you use in `docs/research/bibliography.md`.
- **Local sources:** university libraries in Mindanao, NCIP records, and local historians.
- **Oral history:** only with consent and through the cultural review process.

Record full citations: author, title, publisher or archive, year, and page or section.

## Adding a dossier

See the [dossier schema](../architecture.md#dossier-schema-datadossiersjson). A minimal entry:

```json
{
  "id": "example_act_1910",
  "title": "Act No. ___: Short descriptive title",
  "era": "american",
  "year": 1910,
  "type": "decree",
  "verified": false,
  "summary": "One or two plain-language sentences.",
  "sources": [{ "citation": "Full citation", "note": "What still needs checking" }],
  "links": []
}
```

You don't need to code: edit the JSON in GitHub's web editor or VS Code, and CI tells you if anything is wrong. Commas and quotes matter in JSON. VS Code underlines mistakes in red.

## First tasks (Milestone 1)

- [ ] Read the [content guidelines](../content-guidelines.md).
- [ ] Create `docs/research/bibliography.md` and `docs/research/sources-needed.md`, listing what each era needs.
- [ ] Verify or correct the placeholder dossiers in the table above.
- [ ] Give the Narrative Designers a list of historical anchors per era, so they can outline scenes.
- [ ] With the SVG Map Developer, list the places, rivers, and boundaries the map needs, with a source for each.
- [ ] Propose how the team will reach community cultural consultants (through the university, NCIP, or local organizations).

## Definition of done (for your PRs)

- [ ] Every claim has a full citation.
- [ ] Paraphrases are labeled and checked against the original wording.
- [ ] `"verified"` stays `false` until the cultural review is recorded.
- [ ] CI passes (it checks dossier ids and links).

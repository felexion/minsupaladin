# Map sources: `assets/maps/`

Candidate base maps and data for `assets/maps/mindanao.svg`.

**Rule (from the SVG Map Developer task):** use only public-domain maps or OpenStreetMap data with attribution.

**Exception (approved by the lead dev, 2026-12-07):** land, coastline and present-day boundaries come from the faeldon/philippines-json-maps copy of the COD-AB boundaries (§1.6), which is CC BY-IGO, not public domain. OSM is used for water only (§1.1).

**Status:** Draft. Every row marked `TODO(research)` needs a teammate to confirm it before the source is used. Following `AGENTS.md` Rule 4, this file does not invent any facts, dates or sources.

- Owner: Rizza Mae Wagas Colis (SVG Map & Spatial UI Developer)
- Branch: `docs/map-tokens-and-extent` (first version: `docs/map-sources-and-layers`, merged)
- Last updated: 2026-12-13

---

## 1. Approved candidates

### 1.1 OpenStreetMap (OSM)

| Field | Value |
| --- | --- |
| Use | **Water only** (updated 2026-12-08). Land and present-day boundaries come from §1.6. |
| Features used | Pulangi River (relation 12223862, ≈ 294 km), Rio Grande de Mindanao (relation 12456616, ≈ 147 km), Lake Lanao (relation 5288263, ≈ 352 km²), Lake Mainit (relation 3642222, ≈ 135 km²), Liguasan Marsh (relation 12230886, ≈ 452 km²) |
| Excluded from the result | Small ponds the name filter also matched: two ways named "Lake Lanao" and one named "Lake Mainit" far from the real lakes (each under 0.3 km²), "Lanao Banwang Lake", "Lanao Kapanglao Lake". Only the five relations above are used. |
| License | Open Database License (ODbL) 1.0 |
| License page | https://www.openstreetmap.org/copyright |
| Attribution guideline | https://osmfoundation.org/wiki/Licence/Attribution_Guidelines |
| How we got it | Overpass API query (below), run in Overpass Turbo (https://overpass-turbo.eu) on 2026-12-13, exported as GeoJSON. OSM data timestamp in the export: 2026-12-13T06:36:51Z. The query uses a fixed box around the map extent (`docs/map/structure.md` §4), so anyone can run it again. |
| Era coverage | All (water layers) |
| Caveat | OSM shows the coastline as it is today. Reclaimed land in coastal cities will appear in historical eras. This is acceptable at schematic scale. Flag it if a scene depends on a historical shoreline. |

**Query used (Overpass QL):**

```
[out:json][timeout:180][bbox:4.1,116.2,12.85,127.3];
(
  nwr["waterway"="river"]["name"~"Pulangi|Pulangui|Mindanao|Rio Grande",i];
  nwr["natural"="water"]["name"~"Lanao|Mainit",i];
  nwr["natural"="wetland"]["name"~"Liguasan|Ligawasan",i];
);
out body;
>;
out skel qt;
```

**Required attribution.** The game shows the map as a non-interactive image, so the credit must also say the data is under the ODbL:

> Contains information from OpenStreetMap, which is made available at openstreetmap.org under the Open Database License (ODbL). © OpenStreetMap contributors. https://www.openstreetmap.org/copyright

`TODO(lead dev): decide where the in-game credit appears (map corner, credits screen, or both).`

### 1.2 Atlas de Filipinas / Atlas of the Philippine Islands (1899–1900)

| Field | Value |
| --- | --- |
| Use | Reference for georeferencing and tracing the `american` era (1899 onward): place names, settlements, rivers as mapped at the time |
| Author / publisher | Maps drawn under the direction of Fr. José Algué, S.J. (Manila Observatory). Published by the U.S. Coast and Geodetic Survey. U.S. edition: Washington, Govt. Print. Off., 1900 (Senate doc. 138, 56th Cong., 1st sess.) |
| License | Public domain in the U.S. (published before 1929). Wikimedia Commons tags its copy "PD US expired". |
| Copies to use | Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Atlas_of_the_Philippine_Islands_1899_(maps_only).pdf |
| | HathiTrust: https://catalog.hathitrust.org/Record/001272591 |
| | Smithsonian Libraries (western Mindanao plate): https://library.si.edu/es/image-gallery/101328 |
| Relevant plates | No. 27 *Mindanao Oriental*; No. 28 *Mindanao Occidental y Joló*; the Palawan (*Paragua*) plates. `TODO(research): confirm the Palawan plate numbers.` |
| Era coverage | `american` |
| Caveats | Do **not** use scans from commercial dealers or from the David Rumsey collection. Their image terms have not been checked as public domain. |
| | `TODO(research): confirm the work's copyright status under Philippine law. Commons notes a work must be out of copyright in both the U.S. and the source country.` |

### 1.3 Moro Province, Annual Report (1904)

| Field | Value |
| --- | --- |
| Use | Text source for 1903-era district boundaries. Possible map source, not yet checked. |
| Coverage | From the organization of the Moro Province (July 25, 1903) to Aug. 31, 1904 |
| License | Public domain in the U.S. (published before Jan. 1, 1929), per its Wikimedia Commons record |
| Copy | https://archive.org/download/aaf7627.0001.001.umich.edu/aaf7627.0001.001.umich.edu.pdf |
| Era coverage | `american` |
| Caveat | `TODO(research): check whether the report contains a district map. If it doesn't, district lines must be traced from another approved map, or drawn schematically and labeled as approximate.` |

### 1.4 U.S. Army Map Service (AMS) wartime series, Perry-Castañeda Library (PCL)

| Field | Value |
| --- | --- |
| Use | Most detailed candidate for the `bridge` and `japanese` eras: terrain, upland areas, rivers, settlements |
| Series | **S401** *Philippine Islands* 1:500,000 (1944–) |
| | **S651** *Mindanao* 1:100,000 (1944–) |
| | Sulu Archipelago 1:50,000 series. `TODO(research): confirm the series number.` |
| Index page | https://maps.lib.utexas.edu/maps/philippines.html |
| License | Works of the U.S. federal government. The S401 index record (Stanford Digital Repository) states the work is in the public domain. `TODO(research): confirm the rights statement on each S651 and Sulu sheet actually used.` |
| Era coverage | `bridge`, `japanese` |

### 1.5 U.S. Army Map Service S501, 1:250,000 (1954–)

| Field | Value |
| --- | --- |
| Use | Terrain reference only. It is postwar, so don't use it for era-specific features. |
| License | Public domain. UC Berkeley lists it among its digitized public-domain materials: https://digicoll.lib.berkeley.edu/record/105098 |
| Era coverage | Reference only |

### 1.6 COD-AB administrative boundaries, via faeldon/philippines-json-maps (approved)

| Field | Value |
| --- | --- |
| Use | Land and coastline for all eras (`map_land`), and present-day provinces for the `epilogue` layer |
| Source | Philippines Subnational Administrative Boundaries (COD-AB), from NAMRIA and PSA, published by OCHA on the Humanitarian Data Exchange: https://data.humdata.org/dataset/cod-ab-phl |
| Copy used | https://github.com/faeldon/philippines-json-maps, `latest/geojson/regions/medres/` (matched to PSGC 3Q 2026) |
| License | CC BY-IGO (attribution). Scripts in the faeldon repo are MIT. `TODO(research): confirm the license version on the HDX page.` |
| Approval | Lead dev, 2026-12-07 (exception to the task rule above) |
| Processing | See `docs/map/structure.md` §4: clipped to the map extent, simplified at 500 m, islands under 1 km² dropped, slivers filled |
| Caveats | The boundaries are approximate (NAMRIA). Lake Lanao is not cut out of Lanao del Sur, so lakes come from OSM (§1.1). In PSGC 3Q 2026, Sulu is in Region IX, not BARMM. |

**Required attribution:**

> Administrative boundaries: NAMRIA and PSA, via OCHA (COD-AB), CC BY-IGO. Simplified from faeldon/philippines-json-maps.

### 1.7 "Southern Philippines, 1941–1945" (Hogan, 1992), candidate

| Field | Value |
| --- | --- |
| Use | Candidate for `bridge`-era province boundaries (1940–41), and for upland areas (its shading marks land 3,500 ft and above) |
| Source | Hogan, D. W., Jr. (1992). *U.S. Army Special Operations in World War II* (CMH Pub 70-42). U.S. Army Center of Military History. Image via the National Archives: https://www.archives.gov/files/research/military/ww2/philippine/images/map-southern-philippines-l.jpg |
| License | Work of the U.S. federal government, so public domain in the U.S. `TODO(research): confirm the book does not credit this map to a third party.` |
| Coverage | Mindanao and the Visayas. Sulu and Palawan are not on it. |
| Caveat | Small scale (50-mile scale bar). Georeferenced with Polynomial 1, the mean error was about 17 km. Not yet used. |
| Era coverage | `bridge` (candidate) |

---

## 2. Rejected candidates

| Source | Why rejected |
| --- | --- |
| Natural Earth | Public domain, but its most detailed scale is 1:10 million. That is too coarse for upland refuges and barter routes. |
| Google Maps / Google satellite imagery | Its terms don't allow making new maps from its data. This also fails the task rule. |
| macoymejia/geojsonph | Derived from GADM and PhilGIS, with no license file. GADM does not allow redistribution. Its boundaries are also out of date (ARMM, not BARMM). |
| Commercial dealer and David Rumsey scans of the Atlas de Filipinas | Their image terms haven't been checked as public domain. Use the Commons or HathiTrust copies instead (§1.2). |

---

## 3. Features the map must show (to start with the researchers)

The features come from the project proposal (§III, §5.2). The "Source" column is for the **map geometry**, not the historical claim. Historical claims belong in `data/dossiers.json`.

| Feature | Era(s) | Geometry source | Status |
| --- | --- | --- | --- |
| Mindanao, Sulu Archipelago, Palawan (land and coast) | all | COD-AB via faeldon (§1.6) | Ready |
| Coastline | all | COD-AB via faeldon (§1.6) | Ready |
| Pulangi / Rio Grande de Mindanao | all | OSM (§1.1) | Ready to trace. `TODO(research): confirm the course matches the 1903–1945 maps (§1.2, §1.4)` |
| Liguasan Marsh | all | OSM (§1.1) | Ready to trace. `TODO(research): confirm its historical extent (§1.4)` |
| Cotabato town | all | §1.2, §1.4 | `TODO(research)` |
| Upland areas | all | §1.4 (contours / relief), or §1.7 (3,500 ft and above) | Highlighted on the map (lead dev, 2026-12-08). `TODO(research): which uplands to shade` |
| Lake Lanao, other major rivers | all | OSM (§1.1) | Ready to trace |
| Moro Province (1903) and its districts | `american` | §1.3, or §1.2 if it shows them | `TODO(research): find a boundary source` |
| Zamboanga (Moro Province capital) | `american` | §1.2 | `TODO(research)` |
| Lanao, Cotabato, Davao (regions) | `american`, `japanese` | §1.2, §1.4 | `TODO(research): agree which historical boundaries to show` |
| Basak rice barter routes | `japanese` | §1.4 for terrain; route line from researchers | `TODO(research): route source` |
| Upland shelters (open / strained / closed states) | `japanese` | §1.4 for terrain | `TODO(research): real or composite, and which ones` |
| Refuge based on Mt. Kitubod (renamed; same location, per team decision on 2026-12-03) | `american` | §1.4 for terrain | `TODO(research): exact location from researchers. TODO(narrative): replacement name. Pending community cultural consultant review (README "Draft content").` |
| Present-day boundaries (provinces, BARMM) | `epilogue` | COD-AB via faeldon (§1.6) | Ready |

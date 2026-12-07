# Iran Wetlands Observatory (IWO)

**Bilingual (Persian RTL / English LTR) Scientific WebGIS, Remote-Sensing & Ecological Intelligence Platform for All 28 Official Ramsar Sites of Iran**

- **Live Permanent Web Application (Cloudflare Pages):** [https://iran-wetlands-observatory.pages.dev](https://iran-wetlands-observatory.pages.dev)
- **Live Ecological AI Diagnostic Gateway (Cloudflare Workers AI):** [https://iwo-ai-diagnostic-gateway.fazeli1977-cf.workers.dev](https://iwo-ai-diagnostic-gateway.fazeli1977-cf.workers.dev)
- **Android Field Application (Signed APK v1.0.0 — 96.13 MiB):** [Download `Iran-Wetlands-Observatory-v1.0.0.apk`](https://github.com/fazeli1977-dot/Iran-Wetlands-Observatory/releases/download/v1.0.0/Iran-Wetlands-Observatory-v1.0.0.apk)
- **APK SHA-256 Checksum:** `15bbc6f914d630362044bb4a4cff5f99d83e3499112122b69b8886cad1ef5b20`

---

## 1. Mission & Non-Negotiable Scientific Governance

**Iran Wetlands Observatory (IWO)** delivers cross-validated, provenance-tracked registry, spatial, taxonomic, hydro-climatic, satellite, and scenario-modeling intelligence across **all 28 wetlands of international importance in Iran** designated under the Ramsar Convention (from `IR36` Miankaleh Peninsula to recent designations `IR2369` Zarivar, `IR2539` Barm Alvan, `IR2558` Gandoman, and `IR2601` Gahar Lake — totaling **1,494,451.18 hectares**).

Every module enforces five strict scientific rules:

1. **Zero Mock / Zero Synthetic Data Policy:** No placeholder numbers, synthetic polygons, fabricated charts, or stock imagery exist anywhere in the platform. Every metric carries explicit source attribution, reference date, license, and deterministic derivation methodology. Where authoritative records do not exist, the UI explicitly renders **`Data Not Available`**.
2. **Official RSIS Authority & Legal Designation Separation:** All 28 site profiles are cross-validated against the official Ramsar Sites Information Service (`RSIS` 34-column export dated `2026-11-13`) and 27 standalone Ramsar Information Sheets (`RIS`, noting transparently that standalone `IR1940RIS.pdf` for Kani Barazan is absent from the official archive while its tabular RSIS record and official vector polygon are verified). Legal statuses — **Ramsar Site**, **UNESCO MAB Biosphere Reserve** (8 overlapping sites), **UNESCO World Heritage Site** (0 overlaps), and **Montreux Record** (6 active priority sites + 1 restored/removed site `IR49` Alagol/Almagol/Ajigol) — are never conflated.
3. **Critical GIS Spatial Join Integrity (`v_idris != Ramsar Site No.`):** In Ramsar GeoServer/GeoNode shapefiles (`sites.zip` and `features_param_idrvis.zip`), `v_idris` is an internal RIS version identifier, **never** the Ramsar Site Number. Spatial layers are joined exclusively via verified site-name mapping, Iran bounding-box validation, and RSIS coordinate containment checks. **12 sites** with official vector shapefiles render authoritative polygons (`EPSG:4326`), while the **16 sites** lacking official archive shapefiles render verified RSIS centroids paired with 27 official static registry maps (`PDF/JPG/PNG/BMP`) — zero hand-drawn or approximated boundaries.
4. **Taxonomic Monographs vs. Citizen/Global Occurrence Separation:** **1,688 unique scientific taxa** (`3,577` site-taxon records) and **215 cataloged scientific studies** extracted from RIS flora/fauna annexes, taxonomic monographs (`IR38taxo.pdf`, `IR41taxo.pdf`), management plans, COP7–COP15 national reports, and RAM advisory missions are strictly separated from external observational feeds (`GBIF` live API occurrences).
5. **Conditional Multi-Year AI Scenarios:** Quantitative ecological stress/resilience indices coupled with **Cloudflare Workers AI** generate **conditional multi-year projections** grounded in documented hydro-climatic trends — explicitly disclosing inputs, data dates, assumptions, uncertainty bounds, and mandatory specialist field-review disclaimers.

---

## 2. System Architecture & Eight Specialized Modules

| # | Module | Core Capabilities & Verified Data Scope |
|---|---|---|
| 1 | **National Dashboard** | Cross-validated KPIs for all 28 sites (`1,494,451.18 ha`), provincial & wetland-type distribution, Ramsar Criteria 1–9 matrix, Montreux Record tracker (`6 active + 1 restored`), threat & ecosystem-service breakdowns. |
| 2 | **Interactive WebGIS Atlas** | Multi-layer MapLibre GL WebGIS featuring 12 official vector boundaries, 16 official RSIS point markers, 8 neighboring transboundary context wetlands, geodesic area comparison, and embedded official static registry maps. |
| 3 | **Wetlands Explorer** | Real-time bilingual search, sorting, and multi-faceted filtering across province, wetland system, Ramsar criteria, Montreux status, management plan status, UNESCO MAB overlap, and spatial/document coverage. |
| 4 | **Wetland Dossier (28 Sites)** | Dedicated dossier per wetland (`#/wetland/IR36` .. `#/wetland/IR2601`): RSIS 34-column metadata, inline PDF/map viewer (`RIS`, `RAM`, `COP`, management plans), legal overlap audit, threats, and verified Wikimedia Commons (`CC0/CC-BY/CC-BY-SA`) photography with author attribution. |
| 5 | **Biodiversity & Studies** | Searchable catalog of `1,688` documented taxa and `215` scientific/official publications vs. live `GBIF` occurrence queries with explicit methodological distinction. |
| 6 | **Monitoring & Temporal Comparison** | Multi-year Sentinel-2 L2A seasonal surface-water visual comparison (`112` verified scenes with acquisition date, sensor, cloud cover & spatial resolution) alongside `1981–2025` ERA5 / Open-Meteo precipitation, temperature, water-balance, and aridity OLS trend analytics. |
| 7 | **AI Diagnostic & Scenarios** | Deterministic ecological risk scoring + **Cloudflare Workers AI** bilingual executive synthesis, risk matrix, 3-to-5-year conditional hydrological scenarios, and restoration recommendations flagged for expert review. |
| 8 | **Sources & Methodology** | Complete data catalog of the 3 baseline archives, SHA-256 provenance audit, `v_idris` GIS rule documentation, external API licenses/rate-limits, and gap transparency ledger. |

---

## 3. Multi-Platform Delivery (Cloudflare Edge, Local Web Bundle & Android APK)

### A. Instant Online Access
Open [https://iran-wetlands-observatory.pages.dev](https://iran-wetlands-observatory.pages.dev) in any desktop, tablet, or mobile browser (PWA offline-capable Service Worker included).

### B. Android APK Installation (Offline-Ready Field Companion)
1. Download [**Iran-Wetlands-Observatory-v1.0.0.apk**](https://github.com/fazeli1977-dot/Iran-Wetlands-Observatory/releases/download/v1.0.0/Iran-Wetlands-Observatory-v1.0.0.apk) from GitHub Releases (or check `releases/release-manifest.json`).
2. Verify SHA-256 checksum (`releases/Iran-Wetlands-Observatory-v1.0.0.apk.sha256`):
```powershell
Get-FileHash .\Iran-Wetlands-Observatory-v1.0.0.apk -Algorithm SHA256
```
3. Transfer to your Android device (Android 8.0+) and install. All 28 wetland dossiers, GIS vector polygons, biodiversity catalogs, and Sentinel-2 baseline previews are bundled for offline field inspection, while live GBIF, Open-Meteo, and Cloudflare Workers AI diagnostics connect seamlessly when online.

### C. Running the Standalone Compiled Web Package Locally
This public distribution includes the pre-compiled production web application inside `web-app/` plus zero-dependency local launchers:
```bash
python3 run_observatory_local.py
# Or on Windows, double-click: Start-Observatory-Windows.bat
```

---

## 4. High-Resolution Platform Screenshots (Web RTL/LTR & Mobile)

### 1. National Dashboard (Persian RTL — 28 Official Iranian Ramsar Sites)
![National Dashboard (Persian RTL — 28 Official Iranian Ramsar Sites)](docs/screenshots/01-national-dashboard-fa-rtl.png)

### 2. National Dashboard (English LTR — Cross-Validated RSIS Indicators)
![National Dashboard (English LTR — Cross-Validated RSIS Indicators)](docs/screenshots/02-national-dashboard-en-ltr.png)

### 3. Interactive WebGIS Atlas (12 Official Vector Polygons + 16 RSIS Point Sites)
![Interactive WebGIS Atlas (12 Official Vector Polygons + 16 RSIS Point Sites)](docs/screenshots/03-interactive-webgis-atlas.png)

### 4. Wetlands Explorer (Instant Search, Ramsar Criteria & Montreux Filtering)
![Wetlands Explorer (Instant Search, Ramsar Criteria & Montreux Filtering)](docs/screenshots/04-wetlands-explorer-filters.png)

### 5. Wetland Dossier — Lake Urmia (IR38: RSIS Registry, UNESCO MAB & RIS Documents)
![Wetland Dossier — Lake Urmia (IR38: RSIS Registry, UNESCO MAB & RIS Documents)](docs/screenshots/05-wetland-dossier-urmia-ir38.png)

### 6. Wetland Dossier — Kani Barazan (IR1940: Transparent Missing RIS PDF Audit & Official Vector Polygon)
![Wetland Dossier — Kani Barazan (IR1940: Transparent Missing RIS PDF Audit & Official Vector Polygon)](docs/screenshots/06-wetland-dossier-kanibarazan-ir1940-gap.png)

### 7. Biodiversity & Scientific Studies (1,688 Taxa & 215 Studies Separated from GBIF Occurrences)
![Biodiversity & Scientific Studies (1,688 Taxa & 215 Studies Separated from GBIF Occurrences)](docs/screenshots/07-biodiversity-and-studies.png)

### 8. Temporal Satellite & Hydro-Climate Monitoring (Sentinel-2 L2A & ERA5/Open-Meteo Series)
![Temporal Satellite & Hydro-Climate Monitoring (Sentinel-2 L2A & ERA5/Open-Meteo Series)](docs/screenshots/08-monitoring-sentinel2-climate.png)

### 9. AI Ecological Diagnostic & Conditional Multi-Year Scenarios (Cloudflare Workers AI)
![AI Ecological Diagnostic & Conditional Multi-Year Scenarios (Cloudflare Workers AI)](docs/screenshots/09-ai-diagnostic-workers-ai.png)

### 10. Sources, Data Provenance & GIS Methodology (v_idris Join Rule & 3 Official Archives)
![Sources, Data Provenance & GIS Methodology (v_idris Join Rule & 3 Official Archives)](docs/screenshots/10-sources-and-methodology.png)

### 11. Android & Mobile Responsive Viewport (412x915 HiDPI with Bottom Field Navigation)
![Android & Mobile Responsive Viewport (412x915 HiDPI with Bottom Field Navigation)](docs/screenshots/11-mobile-android-responsive-view.png)

---

## 5. Creator & Scientific Software Engineering Attribution

- **Creator & Lead Architect:** Alireza Fazeli Sani
- **Email:** [alirezafazeli@live.com](mailto:alirezafazeli@live.com)
- **GitHub:** [https://github.com/fazeli1977-dot](https://github.com/fazeli1977-dot)
- **LinkedIn:** [https://www.linkedin.com/in/alireza-fazeli-sani-a7b41644/](https://www.linkedin.com/in/alireza-fazeli-sani-a7b41644/)

---

## 6. License & Data Rights

Platform executable package and software engineering artifacts are distributed under the **MIT License** (`LICENSE`). Official Ramsar Convention RSIS records, RIS documents, national COP reports, and Wikimedia Commons media retain their respective official open-registry and Creative Commons (`CC0`, `CC-BY`, `CC-BY-SA`) attributions.

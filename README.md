# Iran Wetlands Observatory (IWO)

**Scientific Bilingual (English LTR / Persian RTL) WebGIS, Remote-Sensing & Analytical AI Platform for All 28 Official Iranian Ramsar Wetlands**

[![RSIS Registry](https://img.shields.io/badge/Ramsar_RSIS-28_Official_Sites_(2026--11--13)-0b5d7a)](https://iran-wetlands-observatory.pages.dev)
[![Scientific Policy](https://img.shields.io/badge/Data_Integrity-Zero_Mock_%2F_Full_Provenance-1b7f5c)](https://iran-wetlands-observatory.pages.dev/#/methodology)
[![Live Cloudflare Pages](https://img.shields.io/badge/Live_Demo-Cloudflare_Pages-f38020)](https://iran-wetlands-observatory.pages.dev)
[![Workers AI Gateway](https://img.shields.io/badge/Edge_AI-Cloudflare_Workers_AI-d97706)](https://iwo-ai-diagnostic-gateway.fazeli1977-cf.workers.dev/api/health)
[![Android APK](https://img.shields.io/badge/Android_APK-v1.0.0_Offline_Ready-3ddc84)](https://github.com/fazeli1977-dot/Iran-Wetlands-Observatory/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-slate)](LICENSE)

![Iran Wetlands Observatory Social Preview](docs/screenshots/social-preview-1280x640.png)

## 1. Live Cloud Deployment & Android APK Release

| Distribution Channel | Endpoint / Artifact | Verification & Notes |
| :--- | :--- | :--- |
| **Permanent Live Web App** | [https://iran-wetlands-observatory.pages.dev](https://iran-wetlands-observatory.pages.dev) | Hosted on **Cloudflare Pages** (Global Edge CDN, HTTPS, SPA & PWA caching) |
| **Analytical AI Edge Gateway** | [https://iwo-ai-diagnostic-gateway.fazeli1977-cf.workers.dev/api/health](https://iwo-ai-diagnostic-gateway.fazeli1977-cf.workers.dev/api/health) | **Cloudflare Workers + Workers AI** conditional ecological scenario engine |
| **Android Mobile App (APK)** | [`Iran-Wetlands-Observatory-v1.0.0.apk`](https://github.com/fazeli1977-dot/Iran-Wetlands-Observatory/releases/latest) | **96.13 MiB** Capacitor Android package with bundled offline dataset & maps |
| **Production Web Bundle** | `web-app/` | Pre-built static production distribution with verified JSON, GeoJSON & official PDFs |

### Cryptographic Checksum Verification (Android APK)

- **Package Filename:** `Iran-Wetlands-Observatory-v1.0.0.apk`
- **Package Size:** `96.13 MiB`
- **SHA-256 Checksum:** `15bbc6f914d630362044bb4a4cff5f99d83e3499112122b69b8886cad1ef5b20`

Verify the downloaded APK integrity in PowerShell before installing on Android:

```powershell
Get-FileHash .\Iran-Wetlands-Observatory-v1.0.0.apk -Algorithm SHA256
# Expected: 15BBC6F914D630362044BB4A4CFF5F99D83E3499112122B69B8886CAD1EF5B20
```

## 2. Scientific Governance & Non-Negotiable Data Integrity Rules

**Iran Wetlands Observatory (IWO)** enforces four strict scientific and geospatial invariants verified by automated pre-release audits:

1. **Zero Mock / Synthetic Data Policy (`Full Data Provenance`):** No placeholder numbers, synthetic charts, fabricated coordinates, or approximated polygon boundaries exist anywhere in the platform. Every indicator, document, image, species record, and scenario displays its authoritative source, publication/retrieval date, license, and computation method. Where an official record does not exist in primary archives (for example, the missing standalone `IR1940RIS.pdf` for **Kani Barazan**), the system explicitly reports `Data Not Available`.
2. **Authoritative Ramsar Registry & Legal Status Disambiguation:** All **28 official Iranian Ramsar Sites** (`IR36` Miankaleh through `IR2601` Lake Gahar, totaling **1,494,451.18 ha** in the official RSIS `2026-11-13` export) are cross-validated without conflating legal regimes: **Ramsar Sites (28)**, **Montreux Record** (**6 currently active** + **1 rehabilitated and removed**: `IR43` Alagol, Ulmagol & Ajigol Lakes), **UNESCO Biosphere Reserves (8 documented overlaps)**, and **UNESCO World Heritage Sites (0 overlaps among the 28 Ramsar wetlands)**.
3. **Critical GIS Join Rule (`v_idris != Ramsar Site No.`):** In official Ramsar GeoNode/GeoServer shapefiles (`sites.zip` and `features_param_idrvis.zip`), `v_idris` is an internal RIS version identifier rather than the Ramsar Site Number. IWO enforces verified name, extent, and containment joins across the **12 official vector polygon boundaries (`EPSG:4326`)** and serves the remaining **16 sites lacking official vector shapefiles** via authoritative RSIS reference coordinates paired with **37 official archival registration maps (`PDF/JPG/PNG/BMP`)**.
4. **Taxonomic Monographs vs. Observational Occurrence Separation:** IWO maintains strict epistemic separation between **1,688 documented taxa across 215 scientific and official RIS/taxonomic studies** (`IR38taxo.pdf`, `IR41taxo.pdf`, `IR38_lit*.pdf`, and 27 `RIS` dossiers) and external global occurrence datasets (such as GBIF or iNaturalist), preserving author, publication date, geographic scope, and source citation.

## 3. Platform Architecture & Eight Core Scientific Modules

| # | Module | Route | Key Verified Capabilities & Data Scope |
| :-: | :--- | :--- | :--- |
| 1 | **National Dashboard** | `#/` | 28-site national synthesis (`1,494,451.18 ha`), Montreux tracker, provincial & wetland-type metrics, GIS/RIS completeness matrix |
| 2 | **Interactive WebGIS Atlas** | `#/atlas` | MapLibre GL JS multi-layer cartography: 12 official vector polygons, 16 RSIS centroids, 8 neighboring transboundary wetlands, geodesic area audit |
| 3 | **Wetlands Explorer** | `#/explorer` | Real-time search, multi-criteria filtering (province, Ramsar Criteria 1-9, Montreux status, management plan, spatial/document tier) |
| 4 | **Wetland Dossier** | `#/wetland/:id` | Per-site registry profile, embedded viewer for official `RIS`/`RAM`/`COP`/management PDFs & static maps, 48 licensed Wikimedia/official photos |
| 5 | **Biodiversity & Studies** | `#/biodiversity` | 1,688 documented species taxa & 215 studies with strict separation between formal taxonomic monographs and observational records |
| 6 | **Monitoring & Comparison** | `#/monitoring` | ERA5 / Open-Meteo hydro-climatic series & Sentinel-2 L2A STAC imagery metadata with mandatory date, sensor, cloud-cover & resolution tags |
| 7 | **AI Diagnostic & Scenarios** | `#/diagnostics` | Deterministic quantitative stress core + Cloudflare Workers AI conditional multi-year scenarios with explicit assumptions, uncertainty & expert-review notice |
| 8 | **Sources & Methodology** | `#/methodology` | Cryptographic 3-archive catalog, deduplication ledger, index formulas, open-data licenses, and transparent archival limitation registry |

## 4. High-Resolution Platform Screenshots (English LTR Web & Android Mobile)

### 4.1. National Dashboard (Light)

> Executive scientific overview of Iran's 28 official Ramsar wetlands (IR36-IR2601), registered surface area, spatial polygon vs. point coverage, and Zero-Mock policy verification.

![National Dashboard (Light)](docs/screenshots/01-national-dashboard-en-light.png)

### 4.2. National Dashboard (Dark)

> Cross-validated national KPIs across all 28 Iranian Ramsar sites (1,494,451.18 ha), Montreux conservation alerts, UNESCO MAB overlaps, and RSIS archive provenance in dark mode.

![National Dashboard (Dark)](docs/screenshots/02-national-dashboard-en-dark.png)

### 4.3. Interactive WebGIS Atlas (12 Polygons + 16 RSIS Points)

> MapLibre GL JS spatial observatory displaying 12 official vector polygons (EPSG:4326), 16 authoritative RSIS centroids, 8 transboundary context wetlands, and strict v_idris separation.

![Interactive WebGIS Atlas (12 Polygons + 16 RSIS Points)](docs/screenshots/03-interactive-webgis-atlas-en.png)

### 4.4. Wetlands Explorer & Multi-Faceted Filters

> Instant filtering and sorting across all 28 designations by province, wetland class, Ramsar Criteria (1-9), Montreux Record status, management plan availability, and data coverage.

![Wetlands Explorer & Multi-Faceted Filters](docs/screenshots/04-wetlands-explorer-filters-en.png)

### 4.5. Wetland Dossier - Lake Urmia (IR38)

> Full ecological and legal registry profile for Lake Urmia (IR38), integrating official RIS/RAM/COP archival PDFs, UNESCO Biosphere Reserve distinction, hydrological threats, and licensed media.

![Wetland Dossier - Lake Urmia (IR38)](docs/screenshots/05-wetland-dossier-urmia-ir38-en.png)

### 4.6. Wetland Dossier - Kani Barazan (IR1940 Transparent Gap)

> Explicit provenance disclosure demonstrating the Zero-Mock policy where standalone IR1940RIS.pdf is absent from the archive while verified RSIS tabular metadata and official vector GIS remain active.

![Wetland Dossier - Kani Barazan (IR1940 Transparent Gap)](docs/screenshots/06-wetland-dossier-kanibarazan-ir1940-en.png)

### 4.7. Biodiversity, Taxonomic Studies & GBIF Separation

> Searchable repository of 1,688 documented species taxa and 215 scientific/RIS studies, strictly separating formal taxonomic monographs from external observational occurrence records.

![Biodiversity, Taxonomic Studies & GBIF Separation](docs/screenshots/07-biodiversity-and-studies-en.png)

### 4.8. Sentinel-2 L2A & ERA5 Hydro-Climatic Monitoring

> Controlled time-series and satellite observation workspace pairing ERA5 / Open-Meteo climate trends with Sentinel-2 L2A metadata (acquisition date, sensor, cloud cover, and spatial resolution).

![Sentinel-2 L2A & ERA5 Hydro-Climatic Monitoring](docs/screenshots/08-monitoring-sentinel2-climate-en.png)

### 4.9. Conditional Ecological Risk & AI Diagnostic Scenarios

> Evidence-grounded risk matrix and conditional multi-year scenarios powered by Cloudflare Workers AI, complete with explicit input provenance, uncertainty bounds, and mandatory expert scientific review.

![Conditional Ecological Risk & AI Diagnostic Scenarios](docs/screenshots/09-ai-diagnostic-workers-ai-en.png)

### 4.10. Data Provenance, Methodology & Archive Audit Ledger

> Full inventory of the three foundational Ramsar/GeoServer archives, deduplication rules, geodesic area formulas, external service licenses, and documented archival limitations.

![Data Provenance, Methodology & Archive Audit Ledger](docs/screenshots/10-sources-and-methodology-en.png)

### 4.11. Android Mobile View - National Dashboard (Dark)

> Executive scientific overview of Iran's 28 official Ramsar wetlands (IR36-IR2601), registered surface area, spatial polygon vs. point coverage, and Zero-Mock policy verification.

![Android Mobile View - National Dashboard (Dark)](docs/screenshots/11-mobile-android-dashboard-en.png)

### 4.12. Android Mobile View - Lake Urmia Dossier (Light)

> Capacitor-packaged Android responsive layout optimized for field inspections, offline archival lookup, bottom-tab navigation, and touch-friendly conservation status cards.

![Android Mobile View - Lake Urmia Dossier (Light)](docs/screenshots/12-mobile-android-dossier-en.png)

## 5. Public Release Repository Contents & Offline Static Preview

```text
Iran-Wetlands-Observatory/
|-- web-app/                  # Complete production static web build + verified GeoJSON/JSON/PDFs
|-- docs/                     # Scientific & technical documentation + 13 high-res EN screenshots
|-- LICENSE                   # MIT Open-Source Software License
+-- README.md                 # Comprehensive English release, architecture & verification guide
```

To inspect the packaged production web build locally without any external build step:

```bash
python -m http.server 4173 --directory web-app
# Open http://127.0.0.1:4173 in any modern browser
```

## 6. Technical & Scientific Documentation Index

| Document | Scope |
| :--- | :--- |
| [`docs/TECHNICAL_AND_SCIENTIFIC_ARCHITECTURE.md`](docs/TECHNICAL_AND_SCIENTIFIC_ARCHITECTURE.md) | Iran Wetlands Observatory (IWO) — Scientific & Technical Architecture |

## 7. Creator, Scientific Stewardship & License

- **Architect & Lead Developer:** **Alireza Fazeli Sani**
- **Email:** [alirezafazeli@live.com](mailto:alirezafazeli@live.com)
- **GitHub:** [https://github.com/fazeli1977-dot](https://github.com/fazeli1977-dot)
- **LinkedIn:** [https://www.linkedin.com/in/alireza-fazeli-sani-a7b41644/](https://www.linkedin.com/in/alireza-fazeli-sani-a7b41644/)
- **License:** Released under the [MIT License](LICENSE). Official Ramsar Convention (`RSIS`) archival documents, maps, and licensed Wikimedia Commons photographs retain their respective upstream attributions and open licenses as documented per record inside the platform.

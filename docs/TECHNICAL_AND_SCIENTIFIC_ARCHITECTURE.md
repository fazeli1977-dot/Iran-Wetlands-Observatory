# Iran Wetlands Observatory (IWO) — Scientific & Technical Architecture

**Version:** 1.0.0 | **Release Date:** 2026-12-07  
**Lead Architect & Maintainer:** Alireza Fazeli Sani (`alirezafazeli@live.com`)

---

## 1. Non-Negotiable Scientific Governance
1. **Zero-Mock / Zero-Synthetic Data Policy:** Every indicator, spatial boundary, map, species entry, chart, and scenario carries full provenance (`source`, `date`, `license`, `methodology`). Missing metrics explicitly render as `Data Not Available`.
2. **Strict Legal & Conservation Taxonomy:** Official designations—**Ramsar Site**, **Montreux Record**, **UNESCO Biosphere Reserve**, **UNESCO World Heritage**, and Iran's national protected categories—are strictly separated without conflation.
3. **Conditional AI Scenarios:** Multi-year projections act strictly as **conditional scenarios** driven by quantitative ecological indices and Cloudflare Workers AI, disclosing input timestamps, assumptions, uncertainty bounds, and mandatory specialist review.

---

## 2. Archival Ingestion & Geospatial Pipeline
- **Archive I (`wetlands.zip` — 50 files):** Official RSIS tabular export (`2026-11-13`, 34 columns across all **28 Ramsar Sites of Iran**, `IR36`–`IR2601`), RIS dossiers, RAM advisory reports, management plans, and COP national reports.
- **Archive II (`محدوده و نقشه ها.zip`):** Official static registration maps (`PDF/JPG/PNG` plus header-verified extensionless `BMP` for Gavkhouni) and shapefile archive `features_param_idrvis.zip`.
- **Archive III (`sites.zip`):** Individual site GIS packages reconciled via spatial and attribute verification.
- **Topological Invariant (`v_idris != Ramsar Site ID`):** Internal RSIS feature identifier `v_idris` is never directly joined to Ramsar site codes. Validated output yields **12 RFC 7946 `EPSG:4326` vector polygons** and **16 documented RSIS point-reference sites**, transparently disclosing archival gaps (including missing `IR1940RIS.pdf` for Kani Barazan).

---

## 3. Biodiversity & Remote Sensing Standards
- **Taxonomic vs. Observational Split:** Peer-reviewed/archival records (`IR38taxo.pdf`, `IR41taxo.pdf`, `IR38_lit*.pdf`, RIS flora/fauna schedules) are explicitly separated from global citizen-science/occurrence feeds (GBIF / iNaturalist).
- **Optical & Climate Telemetry:** Temporal comparisons mandate sensor name, acquisition date, cloud-cover percentage, spatial resolution, and transparent API error states.

---

## 4. Multi-Platform Cloud & Mobile Architecture
- **Modular Bilingual Frontend:** Typed `FA-RTL` / `EN-LTR` architecture spanning 8 modules (National Dashboard, Interactive WebGIS Atlas, 28-Site Explorer, Wetland Dossier, Biodiversity & Studies, Temporal Monitoring, AI Diagnostic Scenarios, Sources & Methodology).
- **Cloud Edge Hosting:** Production web platform on **Cloudflare Pages** (https://iran-wetlands-observatory.pages.dev) paired with **Cloudflare Workers / Workers AI** (https://iwo-ai-diagnostic-gateway.fazeli1977-cf.workers.dev).
- **Android Field APK:** Offline-capable Capacitor build (`Iran-Wetlands-Observatory-v1.0.0.apk`, `96.13 MiB`, SHA-256 `15bbc6f914d630362044bb4a4cff5f99d83e3499112122b69b8886cad1ef5b20`).

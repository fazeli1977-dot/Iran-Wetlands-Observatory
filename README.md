# Iran Wetlands Observatory (IWO)

**Open-Science Bilingual (`EN-LTR` / `FA-RTL`) WebGIS, Sentinel-2 & ERA5 Eco-Hydrological Observatory, Conditional AI Scenario Engine & Offline Android Field APK for All 28 Official Iranian Ramsar Wetlands (`IR36`-`IR2601`)**

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.24945565.svg)](https://doi.org/10.5281/zenodo.24945565)
[![Live WebGIS](https://img.shields.io/badge/Live_WebGIS-Cloudflare_Pages-0b5d7a?style=for-the-badge&logo=cloudflare)](https://iran-wetlands-observatory.pages.dev) [![Workers AI](https://img.shields.io/badge/Edge_AI-Workers_AI-f38020?style=for-the-badge&logo=cloudflare)](https://iwo-ai-diagnostic-gateway.fazeli1977-cf.workers.dev/api/health) [![Android APK](https://img.shields.io/badge/Android_APK-v1.0.0_(96.1_MiB)-2ea44f?style=for-the-badge&logo=android)](https://github.com/fazeli1977-dot/Iran-Wetlands-Observatory/releases/latest) [![RSIS 28 Sites](https://img.shields.io/badge/Ramsar_RSIS-28_Sites_(1.49M_ha)-1d4ed8?style=for-the-badge)](docs/RAMSAR_28_SITES_SCIENTIFIC_REGISTRY.md) [![MIT License](https://img.shields.io/badge/License-MIT-334155?style=for-the-badge)](LICENSE)

![IWO Social Preview](docs/screenshots/social-preview-1280x640.png)

---

## 1. Live Production Endpoints & Field Distribution

| Channel | Direct Link / Artifact | Technical Scope |
|:---|:---|:---|
| **Live WebGIS App** | [https://iran-wetlands-observatory.pages.dev](https://iran-wetlands-observatory.pages.dev) | Cloudflare Pages CDN, Bilingual EN/FA, PWA |
| **Workers AI API** | [`https://iwo-ai-diagnostic-gateway.fazeli1977-cf.workers.dev/api/health`](https://iwo-ai-diagnostic-gateway.fazeli1977-cf.workers.dev/api/health) | Cloudflare Workers AI conditional scenario engine |
| **Android Field APK** | [`Iran-Wetlands-Observatory-v1.0.0.apk`](https://github.com/fazeli1977-dot/Iran-Wetlands-Observatory/releases/latest) | **96.13 MiB** offline-capable Capacitor Android APK |
| **28-Site Registry** | [`docs/RAMSAR_28_SITES_SCIENTIFIC_REGISTRY.md`](docs/RAMSAR_28_SITES_SCIENTIFIC_REGISTRY.md) | Complete audited catalog of all 28 Iranian Ramsar sites |
| **Architecture Spec** | [`docs/TECHNICAL_AND_SCIENTIFIC_ARCHITECTURE.md`](docs/TECHNICAL_AND_SCIENTIFIC_ARCHITECTURE.md) | Geospatial join rules, data governance & system spec |

### Cryptographic Integrity Check (Android APK)
```powershell
Get-FileHash .\Iran-Wetlands-Observatory-v1.0.0.apk -Algorithm SHA256
# Expected SHA-256: 15BBC6F914D630362044BB4A4CFF5F99D83E3499112122B69B8886CAD1EF5B20
```

---

## 2. Scientific Governance & Four Non-Negotiable Data Invariants

1. **Zero-Mock / Zero-Synthetic Data (`100% Provenance`):** Every metric, polygon, map, species record, and scenario discloses source, date, license, and formula. Upstream absences (e.g., missing standalone `IR1940RIS.pdf` for **Kani Barazan**) explicitly display `Data Not Available`.
2. **Strict Legal Disambiguation:** All **28 official Iranian Ramsar Sites** (`1,494,451.18 ha` in RSIS `2026-11-13`) strictly separate **Ramsar Sites (28)**, **Montreux Record (6 active + 1 removed: `IR43`)**, **UNESCO MAB (8 overlaps)**, and **UNESCO World Heritage (0 overlaps)**.
3. **Topological Join Rule (`v_idris != Ramsar Site No.`):** `v_idris` is an internal RIS revision ID. Verified spatial/name reconciliation yields **12 `EPSG:4326` vector polygons** and **16 RSIS point-reference sites** paired with **37 official archival maps**.
4. **Taxonomic Monographs vs. Occurrence Separation:** **1,688 documented species taxa across 215 cited studies** (`IR38taxo.pdf`, `IR41taxo.pdf`, `IR38_lit*.pdf`, 27 `RIS` dossiers) are strictly isolated from `GBIF`/`iNaturalist`.

```mermaid
flowchart LR
    A["RSIS Archives, PDFs & Official GIS"] --> B["Spatial Audit (v_idris != Site ID)"]
    B --> C["Open Data (12 Polygons, 16 Points, 1,688 Taxa)"]
    D["Sentinel-2 L2A STAC + ERA5 Climate"] --> E["Quantitative Eco-Hydrological Core"]
    C --> E
    E --> F["Cloudflare Workers AI (Conditional Scenarios)"]
    C --> G["Cloudflare Pages WebGIS + Offline Android APK"]
    F --> G
```

---

## 3. Direct Open Datasets for GIS & Remote-Sensing Researchers (`QGIS` / `Python`)

| Path in Repository | Format | Scientific Content |
|:---|:---|:---|
| `web-app/data/ramsar_sites_28_bilingual_db.json` | `JSON` | Master bilingual (`EN`/`FA`) database for all 28 Ramsar sites |
| `web-app/data/gis/iran_ramsar_polygons_12.geojson` | `GeoJSON` | 12 verified official Ramsar vector boundaries (`EPSG:4326`) |
| `web-app/data/gis/iran_ramsar_points_28.geojson` | `GeoJSON` | Authoritative RSIS centroids for all 28 Iranian Ramsar sites |
| `web-app/data/gis/iran_ramsar_points_16_no_polygon.geojson` | `GeoJSON` | 16 sites lacking upstream vector shapefiles (point + official map) |
| `web-app/data/gis/neighboring_transboundary_context_8.geojson` | `GeoJSON` | 8 regional/transboundary context wetlands (separated from Iran's 28) |
| `web-app/data/biodiversity_catalog.json` | `JSON` | 1,688 documented flora/fauna taxa linked to monographs & RIS files |
| `web-app/data/studies_catalog.json` | `JSON` | 215 scientific monographs, RAM missions, plans & COP reports |
| `web-app/data/phase7_monitoring_baseline.json` | `JSON` | Sentinel-2 L2A & ERA5/Open-Meteo baseline hydro-climatic series |
| `web-app/data/phase8_ai_quantitative_baseline.json` | `JSON` | Multi-criteria quantitative ecological stress & uncertainty matrix |

---

## 4. High-Resolution Visual Walkthrough (WebGIS & Android APK)

### 4.1. National Dashboard (Light)
> 28-site national synthesis (1,494,451.18 ha) and Zero-Mock provenance.

![4.1. National Dashboard (Light)](docs/screenshots/01-national-dashboard-en-light.png)

### 4.2. National Dashboard (Dark)
> Montreux conservation alerts, UNESCO MAB overlaps, and RSIS audit KPIs.

![4.2. National Dashboard (Dark)](docs/screenshots/02-national-dashboard-en-dark.png)

### 4.3. Interactive WebGIS Atlas
> MapLibre GL JS: 12 EPSG:4326 polygons, 16 RSIS points, 8 regional sites.

![4.3. Interactive WebGIS Atlas](docs/screenshots/03-interactive-webgis-atlas-en.png)

### 4.4. Multi-Faceted Explorer
> Filter by province, Ramsar Criteria 1-9, Montreux, and management plan.

![4.4. Multi-Faceted Explorer](docs/screenshots/04-wetlands-explorer-filters-en.png)

### 4.5. Lake Urmia Dossier (IR38)
> Official RIS/RAM/COP PDFs, hydrological stressors, and licensed media.

![4.5. Lake Urmia Dossier (IR38)](docs/screenshots/05-wetland-dossier-urmia-ir38-en.png)

### 4.6. Kani Barazan Gap Disclosure (IR1940)
> Transparent disclosure of missing upstream standalone IR1940RIS.pdf.

![4.6. Kani Barazan Gap Disclosure (IR1940)](docs/screenshots/06-wetland-dossier-kanibarazan-ir1940-en.png)

### 4.7. Biodiversity & 215 Studies
> 1,688 documented taxa strictly separated from GBIF occurrence records.

![4.7. Biodiversity & 215 Studies](docs/screenshots/07-biodiversity-and-studies-en.png)

### 4.8. Sentinel-2 L2A & ERA5 Monitoring
> Optical & hydro-climatic series with mandatory sensor/cloud/res metadata.

![4.8. Sentinel-2 L2A & ERA5 Monitoring](docs/screenshots/08-monitoring-sentinel2-climate-en.png)

### 4.9. Ecological Risk & Cloudflare Workers AI
> Deterministic stress matrix + conditional AI scenarios & uncertainty.

![4.9. Ecological Risk & Cloudflare Workers AI](docs/screenshots/09-ai-diagnostic-workers-ai-en.png)

### 4.10. Provenance & Archive Ledger
> 3-archive catalog, geodesic equations, licenses, and limitation ledger.

![4.10. Provenance & Archive Ledger](docs/screenshots/10-sources-and-methodology-en.png)

### 4.11. Android APK - Dashboard
> Offline-capable Capacitor Android build for field wetland specialists.

![4.11. Android APK - Dashboard](docs/screenshots/11-mobile-android-dashboard-en.png)

### 4.12. Android APK - Site Dossier
> Touch-optimized mobile wetland dossier with bundled offline GIS & RSIS.

![4.12. Android APK - Site Dossier](docs/screenshots/12-mobile-android-dossier-en.png)

---

## 5. Instant Local Reproducibility (Zero-Build Preview)

```bash
git clone https://github.com/fazeli1977-dot/Iran-Wetlands-Observatory.git
cd Iran-Wetlands-Observatory
python run_observatory_local.py
```

---

## 6. How to Cite (`BibTeX` & `CITATION.cff`)

```bibtex
@software{fazeli_sani_2026_iwo,
  author  = {Fazeli Sani, Alireza},
  title   = {{Iran Wetlands Observatory (IWO): Bilingual Scientific WebGIS & Ecological Intelligence Platform for Iran's 28 Ramsar Sites}},
  version = {1.0.0},
  year    = {2026},
  url     = {https://iran-wetlands-observatory.pages.dev},
  note    = {https://github.com/fazeli1977-dot/Iran-Wetlands-Observatory}
}
```

---

## 7. Architect, Stewardship & License

- **Architect & Lead Developer:** **Alireza Fazeli Sani**
- **Email:** [alirezafazeli@live.com](mailto:alirezafazeli@live.com)
- **GitHub:** [https://github.com/fazeli1977-dot](https://github.com/fazeli1977-dot)
- **LinkedIn:** [https://www.linkedin.com/in/alireza-fazeli-sani-a7b41644/](https://www.linkedin.com/in/alireza-fazeli-sani-a7b41644/)
- **License:** [MIT License](LICENSE). Upstream RSIS documents, maps, Sentinel-2/ERA5 series, and Wikimedia media retain their open licenses.

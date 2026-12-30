# GramInfra Watch

**Rural infrastructure inspection and repair tracking for gram panchayats.**

**Live demo:** [Open GramInfra Watch](https://tharun-graminfra.onrender.com/) (free static site, browser-local fictional data).

Formerly InfraWatch AI, this project focuses on last-mile public services: village roads and causeways, handpumps and tanks, irrigation canals, solar streetlights, anganwadis, primary health centres and community sanitation. The previous urban implementation is retained in Git history and the `archive/urban-prototype` branch.

## Problem and solution

A village may have few alternative routes or water sources; a small asset failure can interrupt essential services for a large share of local households. GramInfra provides a lightweight register and transparent inspection queue, where an operator records an observation, estimates affected households, routes work to the responsible rural team, logs repair stages, and records evidence before closure. It supports the intent of SDGs 6, 9 and 11, and LSDG themes of water sufficiency, healthy villages, and self-sufficient infrastructure. No real-world impact or government affiliation is claimed.

## What works in the public demo

- Responsive earthy farmland/panchayat interface (no external maps, fonts or credentials needed).
- Village and facility-category filters, fictional schematic map and condition summaries.
- Register new facilities with age, previous maintenance and rural facility type.
- File structured issue reports with asset-specific categories, service impact, estimated affected households and inspection evidence; responsible teams are derived automatically.
- Deterministic inspection priority with a documented scoring rule; no model probability is claimed.
- Repair tracking: Open → Assigned → In progress → Resolved, with a verification note required at closure and chronological stage history.
- Maintenance triage index prioritizes qualified inspections based on condition, age, time since servicing and open reports.
- Browser-local persistence, resettable fictional demo and filtered CSV export (formula injection escaped).

**Data:** All four villages, schematic locations and sample assets are fictional. No GPS or official asset registry is used. The public demo does not authenticate, contact real crews, issue emergency advice, upload photographs, or sync across devices. Closing a report in the demo does not prove that a real repair occurred. Do not enter sensitive personal data.

## Run locally

```bash
git clone https://github.com/Tharun-111/InfraWatch-AI.git
cd InfraWatch-AI
npm --prefix frontend ci
npm --prefix frontend test
npm --prefix frontend run dev
```

Open http://localhost:5173. For production: `npm --prefix frontend run build` then serve `frontend/dist`.

## Architecture and model boundaries

```
React + Vite UI
  ├─ src/domain/rural.js: facility catalog, validation, triage, repair workflow, CSV
  ├─ src/pages/InfraWatchPrototype.jsx: interface
  ├─ src/pages/rural.css: responsive village theme
  └─ browser localStorage: demo state (not a multi-user database)
```

Original Express/MongoDB API and FastAPI/YOLO/RandomForest scaffold are preserved and their asset categories/seed/maintenance encoding updated to rural vocabulary. It is **not connected to the deployed standalone frontend**. The original API includes unfinished frontend modules, and the ML model is trained on synthetically generated labels; the YOLO weights are not provided. Do not interpret the scaffold as a validated production service or run it against an existing database. The backend sample seed refuses to modify a non-empty database. Public image analysis is intentionally unavailable, rather than presenting simulated detections as real.

### Scoring

Inspection score is the sum of service-impact points (10/30/50), `min(25, ceil(households/10)*2)` and observed-evidence points (5 for visible damage, 5 monsoon exposure, 10 essential service, 10 lack of alternative), capped at 100. Maintenance index adds condition (0/30/55), age (max 12), 3 points per 30 days since maintenance (max 20), 10 per unresolved issue (max 20), capped at 100. Urgent ≥75, high ≥45, medium ≥25, routine otherwise. These are illustrative, non-calibrated policy weights; field teams must review and tune them.

The same input yields the same score. A report's household estimate may overlap with other reports, so estimates are never aggregated into claims of unique people affected.

## Verification

`npm --prefix frontend test` runs domain tests; `npm --prefix frontend run build` builds the production static app. Test cases cover rural fixture references, input validation, priority ordering, legal stage progression, maintenance scoring, and spreadsheet-safe export.

## License

See [LICENSE](LICENSE).

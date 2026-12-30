# Rural domain interface

The deployed static application uses the testable module `frontend/src/domain/rural.js`: `seed`, `makeAsset`, `makeReport`, `scoreReport`, `assetScore`, `advance`, and `exportReports`. It persists locally rather than making REST requests.

Rural facility and issue types are defined in the domain catalog. Each issue is associated with an asset and responsible team. Work progresses from Open to Assigned to In progress to Resolved, with evidence required to resolve. The local policy weights are documented in the README.

The Express and FastAPI services in this repository are legacy integration scaffolds. Rural model enums, synthetic example data and assignment categories have been adapted, but the existing database-backed API is not connected to the public app and is not end-to-end verified. See route files for available experimental endpoints. Do not expose these services publicly without implementing and reviewing authorization, persistence, model validation and deployment hardening.

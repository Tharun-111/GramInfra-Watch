# GramInfra Watch deployment

The public rural demo is a static React/Vite application. Build using `npm --prefix frontend ci && npm --prefix frontend test && npm --prefix frontend run build` and publish `frontend/dist`. On Render set the repository branch to `apexera`, root directory `frontend`, build command `npm ci && npm test && npm run build`, and publish path `dist`. No credentials, model files, database or paid instance are required. State is browser-local and fictional.

The older separate Express/MongoDB/Python deployment scaffold is not used by this public demo. This release does not certify a backend deployment.

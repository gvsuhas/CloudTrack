# CloudTrack frontend

The React client displays a cloud inventory and calculates cost estimates from the resources in view. See the [project README](../README.md) for database setup, API routes and screenshots.

## Local development

Start the API on port 5000 using the [backend instructions](../README.md#run-locally). From the client directory, run these commands.

```powershell
npm ci
npm run dev
```

Open the local URL printed by Vite. The [development proxy](vite.config.js) forwards requests under `/api` to Express. Keep the MongoDB URI and JWT signing key in the server environment.

## Where to make changes

| Area | Files and behavior |
| --- | --- |
| Session | [AuthContext.jsx](src/context/AuthContext.jsx) restores the signed-in user and handles demo access. [api.js](src/services/api.js) handles requests and session expiry. |
| Inventory | [App.jsx](src/App.jsx) loads saved rows and adds read-only samples when selected. [inventory.js](src/data/inventory.js) filters rows and adds costs in cents. |
| Resource management | [Resources.jsx](src/pages/Resources.jsx) filters and paginates the table. [ResourceForm.jsx](src/pages/ResourceForm.jsx) handles creation and editing. |
| Reporting | [Dashboard.jsx](src/pages/Dashboard.jsx) and [Analytics.jsx](src/pages/Analytics.jsx) use the same inventory. [Profile.jsx](src/pages/Profile.jsx) reports personal totals separately. |

## Check a change

Run `npm run lint` and `npm run build`. With a fresh personal account, add a $185 resource. The five examples bring the total to $792.50. Clear the sample checkbox and confirm that only the $185 entry remains across the three inventory views. Refresh to check persistence and remember that the checkbox resets on reload.

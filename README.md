# CloudTrack

CloudTrack helps you track AWS, Azure and Google Cloud resources in one inventory. Enter each resource’s estimated monthly cost in USD to compare providers, spot expensive resources and project annual spending.

CloudTrack uses manually entered estimates. It does not connect to provider billing accounts or provision cloud infrastructure.

## Explore the app

- **Dashboard** shows resource counts, running and stopped totals, monthly estimates and provider distribution. The cost curve compares up to ten resources in inventory order.
- **Resources** lets you add, edit and delete your own entries. Search by name, type or region and filter by provider or status.
- **Analytics** breaks down costs and counts by provider. Annual projection equals the monthly estimate multiplied by 12. Stopped resources count toward costs.
- **Profile** lets you update your name, change your password and sign out.

### Sample data and personal accounts

Choose **Explore demo** to try the interface without registering. Demo inventory changes stay in the browser. The six-month chart uses illustrative data.

Signed-in users can include five read-only examples alongside their MongoDB records. Clear **Include 5 sample resources in totals and charts** to see only saved entries. The checkbox defaults to enabled after a reload. With samples alone, the monthly total is **$607.50**. Adding a $180 resource brings the combined estimate to **$787.50**.

## Run locally

Use Git, Node.js 24 with npm, and either a running local MongoDB instance or a MongoDB Atlas cluster.

### 1. Prepare the backend

Run these commands in PowerShell for a fresh checkout.

```powershell
git clone https://github.com/gvsuhas/CloudTrack.git
Set-Location CloudTrack/server
npm ci
node setup.js
```

The setup script creates `server/.env` and preserves any existing file. Keep credentials out of Git. The public [configuration template](server/.env.example) lists the settings.

| Variable | Configuration |
| --- | --- |
| `MONGODB_URI` | Defaults to `mongodb://127.0.0.1:27017/cloudtrack`. For Atlas, use the driver URI with the database name `cloudtrack`, a database user and an allowed client IP. |
| `JWT_SECRET` | Setup generates a random signing key. The server requires at least 32 characters. |
| `PORT` | Defaults to `5000`. If changed, update the proxy in [vite.config.js](client/vite.config.js). |

Start the API from the same terminal.

```powershell
npm start
```

Wait for **CloudTrack API ready**, then open [the health endpoint](http://localhost:5000/api/health). Keep this terminal running.

### 2. Start the frontend

Open a second terminal at the repository root.

```powershell
Set-Location client
npm ci
npm run dev
```

Open the URL printed by Vite, usually [localhost:5173](http://localhost:5173). Vite forwards requests under `/api` to Express.

## Architecture

| Layer | Implementation |
| --- | --- |
| [Frontend](client/src) | React, Vite, React Router, Tailwind CSS, Recharts and Axios |
| [API](server/index.js) | Node.js, Express and request validation |
| [Authentication](server/auth.js) | bcryptjs password hashing and JWT sessions in HTTP-only cookies |
| [Storage](server/models.js) | MongoDB with Mongoose, with resources scoped to the signed-in user |

## API reference

Send JSON bodies and include the `X-CloudTrack: 1` header on writes. Keep the session cookie for authenticated requests.

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check API availability |
| POST | `/api/auth/register` | Create an account |
| POST | `/api/auth/login` | Start a session |
| GET, PATCH | `/api/auth/me` | Read or update the profile |
| POST | `/api/auth/logout` | End the session |
| GET, POST | `/api/resources` | List or create resources |
| GET, PUT, DELETE | `/api/resources/:id` | Read, update or remove one resource |

## Verification

From the repository root, run the validation tests, frontend lint checks and production build after installing both sets of dependencies.

```powershell
npm --prefix server test
npm --prefix client run lint
npm --prefix client run build
```

For an optional integration test, start the API on port 5000 with a **disposable test database**. Run `node server/smoke.js` from the repository root in another terminal. It creates two test accounts and checks sign-in, validation, ownership, persistence and resource operations. The accounts remain in the test database.

If registration cannot reach the API, check the health endpoint first. If the server stops during startup, verify the database URI, Atlas database credentials and IP access list. Restart the API after changing environment settings.

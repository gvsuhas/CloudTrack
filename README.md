# CloudTrack — Cloud resource and cost dashboard

CloudTrack helps you track AWS, Azure and Google Cloud resources in one inventory. Enter each resource’s estimated monthly cost in USD to compare providers, spot expensive resources and project annual spending.

CloudTrack uses manually entered estimates. It does not connect to provider billing accounts or provision cloud infrastructure.

[Run locally](#run-locally) · [Screenshots](#screenshots) · [API reference](#api-reference) · [Verification](#verification) · [Code0 activities](#ai-development-experience)

![Dashboard with five running resources, one stopped resource and a monthly estimate of $792.50](docs/screenshots/dashboard.webp)

## Explore the app

- **Dashboard** shows resource counts, running and stopped totals, monthly estimates and provider distribution. The cost curve compares up to ten resources in inventory order.
- **Resources** lets you add, edit and delete your own entries. Search by name, type or region and filter by provider or status.
- **Analytics** breaks down costs and counts by provider. Annual projection equals the monthly estimate multiplied by 12. Stopped resources count toward costs.
- **Profile** lets you update your name, change your password and sign out.

### Sample data and personal accounts

Choose **Explore demo** to try the interface without registering. Demo inventory changes stay in the browser. The six-month chart uses illustrative data.

Signed-in users can include five read-only examples alongside their MongoDB records. Clear **Include 5 sample resources in totals and charts** to see only saved entries. The checkbox defaults to enabled after a reload. With samples alone, the monthly total is **$607.50**. Adding a $185 resource brings the combined estimate to **$792.50**. Profile reports the personal total of **$185.00**.

## Screenshots

The walkthrough follows a new account from the initial sample view to its first saved resource. Select an image to inspect it at full size.

| 1. Start with five examples | 2. Add an Azure resource |
| --- | --- |
| ![Sample dashboard with $607.50 in estimates and an illustrative six-month curve](docs/screenshots/sample.webp) | ![Add resource form with a monthly estimate of $185](docs/screenshots/add-resource.webp) |
| **3. Check the saved entry** | **4. Compare provider costs** |
| ![One editable record and five read-only samples](docs/screenshots/resources.webp) | ![Analytics with a $9,510 annual projection and $132.08 average monthly cost per resource](docs/screenshots/analytics.webp) |

The example named **Stripe Payment Gateway** is a manually entered inventory record. Its $185 estimate raises the Azure subtotal from $335 to $520. AWS contributes $187.50 and Google Cloud contributes $85.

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
| [Frontend](client/README.md) | React, Vite, React Router, Tailwind CSS, Recharts and Axios |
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

The three server unit tests cover input cleanup and owner exclusion, invalid resource values, and password limits. The screenshot walkthrough shows a separate check of the interface. After saving the Azure entry, Resources and Analytics both showed six entries totaling $792.50. Multiplying by 12 gives $9,510, and dividing by six gives $132.08 per entry after rounding.


From the repository root, run the validation tests, frontend lint checks and production build after installing both sets of dependencies.

```powershell
npm --prefix server test
npm --prefix client run lint
npm --prefix client run build
```

For an optional integration test, start the API on port 5000 with a **disposable test database**. Run `node server/smoke.js` from the repository root in another terminal. It creates two test accounts and checks sign-in, validation, ownership, persistence and resource operations. The accounts remain in the test database.

If registration cannot reach the API, check the health endpoint first. If the server stops during startup, verify the database URI, Atlas database credentials and IP access list. Restart the API after changing environment settings.

## Known limitations

- Estimates depend on manual entries and include stopped resources. The annual projection assumes unchanged costs for 12 months.
- The dashboard compares up to ten resources. The sample six-month curve is illustrative. CloudTrack does not store historical invoices.
- Sample resources are included by default after each reload. Clear the sample checkbox for personal totals.

## AI development experience

I used the Code0 extension in VS Code for planning and review. I also used ChatGPT for implementation, debugging and documentation.

### 1. Planning the MERN application

Code0 proposed a folder structure, database schemas, API endpoints, frontend pages and a testing plan. I reviewed and approved the plan, then checked the application locally by registering an account and adding resources. The planning task produced a design document. The application code was developed separately.

### 2. Reviewing the frontend

Code0 identified missing page content and API integration in the early dashboard prototype. I opened Resources and Analytics and confirmed that they displayed headings without inventory or charts. After implementation, In a separate account, I compared the three pages using two saved entries and five sample entries. All three showed seven resources and a monthly estimate of $2,307.50.

### 3. Reviewing the API and MongoDB integration

Code0 traced the authentication and resource routes and suggested a separate dashboard statistics endpoint, server-side filters and an Axios credentials change. I checked the saved records in MongoDB Atlas against the Resources page. Both entries referenced the registered user. Their monthly estimates were $180 and $1,520. The five sample entries appeared only in the interface, explaining why the dashboard showed seven resources and $2,307.50.

I retained the existing implementation for this small inventory. React calculates totals and filters the loaded rows, and Vite proxies relative API requests in development. Moving pagination to the server would also require calculating totals across all matching records. The Atlas check confirmed stored ownership references. Testing access from another account is a separate check.

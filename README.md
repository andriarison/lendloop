# LendLoop

**Borrow what you need. Lend what you don’t.**

LendLoop is a tool-lending board for a neighborhood. Neighbors list tools, ask to borrow them for a few days, and approve or decline requests. n8n sends the notifications and the overdue reminders.

**Try it:** [lendloop.antoniornv.com](https://lendloop.antoniornv.com). Sign up with your email address, then request a tool. [Demo neighbors](#demo-neighbors) answer within seconds, so one person can try both sides of a loan.

<p>
  <a href="https://nextjs.org"><img src="https://cdn.simpleicons.org/nextdotjs/000/fff" height="28" alt="Next.js"></a>&nbsp;&nbsp;
  <a href="https://www.typescriptlang.org"><img src="https://cdn.simpleicons.org/typescript" height="28" alt="TypeScript"></a>&nbsp;&nbsp;
  <a href="https://www.convex.dev"><img src="https://cdn.simpleicons.org/convex" height="28" alt="Convex"></a>&nbsp;&nbsp;
  <a href="https://clerk.com"><img src="https://cdn.simpleicons.org/clerk" height="28" alt="Clerk"></a>&nbsp;&nbsp;
  <a href="https://n8n.io"><img src="https://cdn.simpleicons.org/n8n" height="28" alt="n8n"></a>&nbsp;&nbsp;
  <a href="https://tailwindcss.com"><img src="https://cdn.simpleicons.org/tailwindcss" height="28" alt="Tailwind CSS"></a>&nbsp;&nbsp;
  <a href="https://ui.shadcn.com"><img src="https://cdn.simpleicons.org/shadcnui/000/fff" height="28" alt="shadcn/ui"></a>&nbsp;&nbsp;
  <a href="https://bun.sh"><img src="https://cdn.simpleicons.org/bun/000/fff" height="28" alt="Bun"></a>&nbsp;&nbsp;
  <a href="https://vitest.dev"><img src="https://cdn.simpleicons.org/vitest" height="28" alt="Vitest"></a>&nbsp;&nbsp;
  <a href="https://www.docker.com"><img src="https://cdn.simpleicons.org/docker" height="28" alt="Docker"></a>
</p>

![Public page with the tagline, the sign-in button and example loan cards](docs/images/home.webp)

| Browse tools                                                 | Incoming requests with automation activity                                                    |
| ------------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| ![Tool cards with a category filter](docs/images/tools.webp) | ![Requests showing a sent notice, a waiting notice and a reminder](docs/images/incoming.webp) |

## Contents

- [How it works](#how-it-works)
- [Run it locally](#run-it-locally)
- [Requirements and proof](#requirements-and-proof)
- [Security decisions](#security-decisions)
- [Data minimization](#data-minimization)
- [Reliability](#reliability)
- [Known limitations](#known-limitations)
- [What changes in production](#what-changes-in-production)

## How it works

```mermaid
flowchart LR
  subgraph Browser
    UI["Next.js app"]
  end
  Clerk["Clerk<br/>sign-in and tokens"]
  subgraph Convex
    Functions["Queries and mutations<br/>access rules"]
    DB[("Database")]
    Scheduler["Scheduler<br/>retries"]
    HTTP["HTTP endpoints"]
  end
  subgraph n8n
    Events["Loan events"]
    Reminders["Overdue reminders<br/>every day at 9"]
    Errors["Error handler"]
  end
  UI -->|sign in| Clerk
  UI -->|token| Functions
  Functions <--> DB
  Functions -->|same transaction| Scheduler
  Scheduler -->|"HMAC-signed webhook"| Events
  Reminders -->|"HMAC-signed requests"| HTTP
  HTTP <--> DB
  Events -.->|on failure| Errors
  Reminders -.->|on failure| Errors
```

A loan change and its notification are saved in one transaction. The webhook goes out afterwards, so a loan never waits for n8n.

```mermaid
sequenceDiagram
  participant B as Borrower
  participant C as Convex
  participant N as n8n
  B->>C: Request a tool
  C->>C: Save the loan and a pending notification
  C-->>B: Request sent
  C->>N: Signed event
  alt n8n accepts it
    N-->>C: 200
    C->>C: Mark as delivered
  else n8n is down
    C->>C: Keep as pending
    C->>N: Retry after 15 s, 1 min, 5 min, 30 min
  end
```

### Project structure

| Path                            | Holds                                                     |
| ------------------------------- | --------------------------------------------------------- |
| [`app/`](app)                   | Routes and layouts                                        |
| [`features/`](features)         | One folder per domain: `auth`, `tools`, `loans`, `admin`  |
| [`components/`](components)     | Shared components, with shadcn/ui in `components/ui/`     |
| [`convex/`](convex)             | Database schema, functions and HTTP endpoints             |
| [`convex/model/`](convex/model) | Domain rules: access, dates, loan transitions, signatures |
| [`n8n/`](n8n)                   | Exported workflows, setup script and their tests          |

## Run it locally

You need [Bun](https://bun.sh), Docker with Compose, and a free [Clerk](https://clerk.com) account.

### 1. Install

```bash
bun install
cp n8n/.env.example n8n/.env
```

### 2. Set up Clerk

1. Create an application in the [Clerk dashboard](https://dashboard.clerk.com).
2. Activate the [Convex integration](https://dashboard.clerk.com/apps/setup/convex) and copy the Frontend API URL.
3. In **Sessions** > **Customize session token**, add the two claims Convex needs to address notifications. Keep any claim already there:

   ```json
   {
     "email": "{{user.primary_email_address}}",
     "name": "{{user.full_name}}"
   }
   ```

4. Add both API keys to `.env.local`, as shown in [`.env.example`](.env.example).

### 3. Start Convex

Run Convex on your machine so that it can reach n8n on `localhost`:

```bash
bunx convex deployment select local
bun run dev:backend
```

Convex asks for its environment variables. Keep it running and set them in a second terminal. Create each secret with `openssl rand -hex 32`:

```bash
bunx convex env set CLERK_JWT_ISSUER_DOMAIN https://your-app.clerk.accounts.dev
bunx convex env set N8N_WEBHOOK_URL http://localhost:5678/webhook/loan-events
bunx convex env set CONVEX_TO_N8N_SECRET
bunx convex env set N8N_TO_CONVEX_SECRET
```

The last two commands ask for the value, which keeps secrets out of your shell history.

### 4. Start n8n

Put the same two secrets and a third one, `N8N_ENCRYPTION_KEY`, in `n8n/.env`. Then run:

```bash
docker compose up
```

A one-time service creates the credentials from `n8n/.env`, imports the three workflows and publishes them. The first start can take a few minutes. Open <http://localhost:5678> to create the n8n owner account and see the executions.

### 5. Start the app

```bash
bun run seed
bun run dev
```

Open <http://localhost:3000>. The seed adds two fictional lenders and twelve tools.

### Demo neighbors

One person can try both sides of a loan. The seeded neighbors, marked "(demo)", act on their own:

- They approve a request for their tools after 8 seconds, and confirm the return after the last day.
- Noah asks for each tool that you list after 12 seconds, so you can answer as a lender.

They use the same rules as members, in [`convex/demo.ts`](convex/demo.ts). Without the seed, nothing acts on its own.

### Test accounts

One account per role lets you follow a loan from each side. Create these users in the Clerk dashboard of your development instance, or sign up in the app. Clerk accepts the code `424242` for these addresses and sends no email.

| Address                           | Role     | Use it to                                  |
| --------------------------------- | -------- | ------------------------------------------ |
| `lender+clerk_test@example.com`   | Lender   | List a tool, answer requests, close a loan |
| `borrower+clerk_test@example.com` | Borrower | Request a tool, receive a reminder         |
| `admin+clerk_test@example.com`    | Admin    | View every loan, remove any tool           |

Sign in once with each account, so that Convex knows it. Then promote the admin and give the borrower an overdue loan:

```bash
bunx convex run users:setRole '{"email":"admin+clerk_test@example.com","role":"admin"}'
bunx convex run seed:run '{"overdueBorrowerEmail":"borrower+clerk_test@example.com"}'
```

Open each account in its own browser profile or private window to see both sides at once.

### Put it online

[`docs/deployment.md`](docs/deployment.md) covers Vercel, Convex, Clerk and n8n in production.

### Environment variables

| Name                                | Where                 | Purpose                                         |
| ----------------------------------- | --------------------- | ----------------------------------------------- |
| `NEXT_PUBLIC_CONVEX_URL`            | `.env.local`          | Convex address, written by the Convex CLI       |
| `NEXT_PUBLIC_SITE_URL`              | `.env.local`, host    | Public address, for canonical links and sitemap |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | `.env.local`          | Clerk key for the browser                       |
| `CLERK_SECRET_KEY`                  | `.env.local`          | Clerk key for the Next.js server                |
| `NEXT_PUBLIC_CLERK_SIGN_IN_URL`     | `.env.local`, host    | Sends visitors to `/sign-in`                    |
| `NEXT_PUBLIC_CLERK_SIGN_UP_URL`     | `.env.local`, host    | Sends visitors to `/sign-up`                    |
| `CONVEX_DEPLOY_KEY`                 | Host only             | Lets the production build update Convex         |
| `CLERK_JWT_ISSUER_DOMAIN`           | Convex                | Accepts only tokens from your Clerk application |
| `N8N_WEBHOOK_URL`                   | Convex                | Address of the loan events workflow             |
| `CONVEX_TO_N8N_SECRET`              | Convex and `n8n/.env` | Signs events sent to n8n                        |
| `N8N_TO_CONVEX_SECRET`              | Convex and `n8n/.env` | Signs requests sent to Convex                   |
| `N8N_ENCRYPTION_KEY`                | `n8n/.env`            | Encrypts the credentials stored by n8n          |
| `CONVEX_SITE_URL`                   | `n8n/.env`            | Address of the Convex HTTP endpoints            |

### Scripts

| Command               | Does                                       |
| --------------------- | ------------------------------------------ |
| `bun run dev`         | Starts the app                             |
| `bun run dev:backend` | Starts Convex and pushes changes           |
| `bun run seed`        | Adds demo data. Safe to run again.         |
| `bun run test`        | Runs the tests                             |
| `bun run check`       | Runs format, lint, types and tests at once |
| `bun run build`       | Builds the app                             |

## Requirements and proof

The tests run the real Convex functions in memory with `convex-test`, and the real signature check taken from the exported n8n workflow.

| Requirement                                       | Code                                                                                                           | Proof                                                                               |
| ------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Public list with name and category only           | [`convex/tools.ts`](convex/tools.ts), [`app/page.tsx`](app/page.tsx)                                           | [`authorization.test.ts`](convex/authorization.test.ts): signed-out visitors        |
| Only signed-in users list, request and browse     | [`convex/model/auth.ts`](convex/model/auth.ts)                                                                 | [`authorization.test.ts`](convex/authorization.test.ts): signed-out visitors        |
| Users change only their own listings              | [`convex/model/tools.ts`](convex/model/tools.ts)                                                               | [`authorization.test.ts`](convex/authorization.test.ts): tool ownership             |
| Admins remove listings, view loans, trust lenders | [`convex/users.ts`](convex/users.ts), [`features/admin/`](features/admin)                                      | [`authorization.test.ts`](convex/authorization.test.ts): admin functions            |
| Request a date range, approve, decline, return    | [`convex/loans.ts`](convex/loans.ts), [`convex/model/loans.ts`](convex/model/loans.ts)                         | [`loans.test.ts`](convex/loans.test.ts)                                             |
| Availability and category filter                  | [`features/tools/tool-browser.tsx`](features/tools/tool-browser.tsx)                                           | Manual. Date rules are covered by [`loans.test.ts`](convex/loans.test.ts)           |
| My listings, My requests, Incoming requests       | [`features/tools/`](features/tools), [`features/loans/`](features/loans)                                       | Manual                                                                              |
| Workflow 1: notify on request and status change   | [`convex/notifications.ts`](convex/notifications.ts), [`loan-events.json`](n8n/workflows/loan-events.json)     | [`notifications.test.ts`](convex/notifications.test.ts)                             |
| Workflow 2: daily overdue reminders               | [`convex/reminders.ts`](convex/reminders.ts), [`overdue-reminders.json`](n8n/workflows/overdue-reminders.json) | [`http.test.ts`](convex/http.test.ts): overdue loans                                |
| Signatures checked in both directions             | [`convex/model/signatures.ts`](convex/model/signatures.ts)                                                     | [`http.test.ts`](convex/http.test.ts), [`workflows.test.ts`](n8n/workflows.test.ts) |
| No secrets in code or exported JSON               | [`n8n/setup.sh`](n8n/setup.sh)                                                                                 | [`workflows.test.ts`](n8n/workflows.test.ts): exported workflows                    |
| Idempotent write-back                             | [`convex/reminders.ts`](convex/reminders.ts)                                                                   | [`http.test.ts`](convex/http.test.ts): reminder write-back                          |
| Retries and visible failures                      | [`convex/notifications.ts`](convex/notifications.ts), [`error-handler.json`](n8n/workflows/error-handler.json) | [`notifications.test.ts`](convex/notifications.test.ts): when n8n is down           |
| Bonus: activity on each loan                      | [`features/loans/loan-activity.tsx`](features/loans/loan-activity.tsx)                                         | Manual                                                                              |

### Verification status

- **Automated:** the tests above, plus format, lint, types and build in CI.
- **Checked in a browser:** every page and journey, with the real components and Convex functions running in memory. The two member screenshots show the real components with sample data.
- **Checked online:** a real Clerk sign-up that reaches Convex, and the public page.
- **Checked in two browsers:** a borrower’s request with its live answer, and a lender’s listing with its live request and approval, against a cloud Convex deployment.
- **Checked against a real n8n 3.7.5:** a fresh install, both workflows, the error workflow, refused signatures, a duplicate event, and an outage followed by a retry. The Convex functions ran in memory, and the reminder schedule was shortened.
- **Not checked yet:** n8n together with a local Convex deployment and a signed-in browser.

## Security decisions

- **Convex decides, the interface only hides buttons.** Each function reads the identity from the verified token, never from an argument.
- **Roles live in the database.** No public function changes a role. Promotion needs access to the Convex deployment.
- **Pages never redirect to protect data.** They show a sign-in message, and Convex refuses the call. A server redirect could loop when the server and the browser disagree about a session.
- **Demo neighbors cannot be impersonated.** Their identity starts with `seed`, and every Clerk identity starts with an `https` issuer.
- **The build refuses an incomplete Clerk secret key**, because Clerk would treat everyone as signed out without an error.
- **Admins cannot edit someone else’s listing.** They can remove it, which is what moderation needs.
- **Each direction has its own secret.** A leaked secret exposes one direction only.
- **Signatures cover the time, the path and the exact body** with HMAC-SHA256. A captured request cannot be sent to another endpoint, changed, or replayed after 5 minutes.
- **Comparison takes constant time**, so response times reveal nothing about a signature.
- **n8n listens on `127.0.0.1` only**, and its credentials are created from environment variables at startup.

## Data minimization

| Who                 | Receives                                                            |
| ------------------- | ------------------------------------------------------------------- |
| Visitors            | Name and category of available tools                                |
| Signed-in neighbors | Tool details, lender name, booked dates without borrower names      |
| Lender and borrower | Their own loans, with each other’s name                             |
| n8n loan events     | Event ID and type, tool name, dates, recipient name and email       |
| n8n reminders       | Loan ID, tool name, end date, days overdue, borrower name and email |

No email address is ever sent to the browser. A test checks this.

## Reliability

- **Nothing is lost when n8n is down.** The loan is saved, and the app shows the notice as waiting. Convex tries 5 times. After about 2.5 hours, the app shows the notice as not sent.
- **A crashed send is still retried.** Each attempt schedules the next one before it sends, and the next one stops if delivery is confirmed.
- **Failed notices can be sent again:** `bunx convex run notifications:retryFailed`.
- **Duplicate events are ignored.** Each notification has one ID, which n8n remembers.
- **One reminder per loan per day.** Convex stores one record for each loan and date, so a second run records nothing new.
- **HTTP calls from n8n try 3 times.** Remaining failures start the error workflow, which logs the failed step and its reason.

## Known limitations

- Notifications and reminders are logged mocks. To send real emails, replace the two “Log mock” nodes with an email node.
- n8n can send a reminder twice if it stops between sending it and saving its status.
- n8n remembers an event before it sends the message. If a real email node failed at that point, the retry would count as a duplicate.
- Local n8n only runs reminders while the computer is on.
- Days follow UTC, so a loan can become overdue a few hours early or late for some neighbors.
- Only the lender can mark a loan as returned. A late tool stays booked until then.
- Lists show the 200 most recent rows, without pagination.
- A cloud Convex deployment cannot call n8n on `localhost`. Use local Convex, or a temporary tunnel such as `cloudflared tunnel --url http://localhost:5678`.

## What changes in production

- **n8n:** run it on an always-on server with PostgreSQL, HTTPS, backups and a private editor. Expose only the webhook path.
- **Messages:** use a real email provider, with an idempotency key for each event.
- **Alerts:** send the error workflow to Slack or a pager, and watch for days without a reminder run.
- **Secrets:** keep them in a secret manager and accept two values during a rotation.
- **Abuse:** limit how many listings and requests a user can create per hour.
- **Data:** delete old activity and remove personal data when an account closes.
- **Growth:** paginate the lists and store lender status instead of computing it.
- **Delivery:** deploy Convex and Next.js together from `prod` after CI passes.

See [the demo script](docs/demo-script.md) for a three-minute tour.

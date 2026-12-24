# Put LendLoop online

The app runs on Vercel, the data on Convex and the accounts on Clerk. n8n runs on your own server and can come later.

Follow the steps in order: Convex refuses a deployment while one of its variables is missing.

## Before you start

- **A domain you own.** Clerk needs one in production, and `*.vercel.app` does not work. A subdomain is enough. This guide uses `lendloop.example.com`: replace it everywhere.
- **Access to the DNS records** of that domain.
- **Accounts** on Vercel, Convex and Clerk.

Merging into `prod` publishes the site once Vercel is connected. [`vercel.json`](../vercel.json) turns off deployments for every other branch.

## 1. Clerk

1. In the [Clerk dashboard](https://dashboard.clerk.com), open the **Development** menu, select **Create production instance** and clone the development settings.
2. Enter `lendloop.example.com` and add the DNS records shown on the **Domains** page. They can take up to 48 hours to spread. On Cloudflare, set each record to **DNS only**: Clerk cannot check a proxied record.
3. Activate the [Convex integration](https://dashboard.clerk.com/apps/setup/convex) again. Clerk does not copy integrations.
4. In **Sessions** > **Customize session token**, check that the `email` and `name` claims from the [README](../README.md#2-set-up-clerk) are there. Without them, notices have no address.
5. If you offer Google or another social sign-in, add your own OAuth credentials. The shared ones only work in development. Otherwise, turn it off.
6. Deploy the certificates when the dashboard offers it.

Keep the Frontend API URL, such as `https://clerk.lendloop.example.com`, for the next step.

## 2. Convex

1. In the [Convex dashboard](https://dashboard.convex.dev), create the production deployment of the project.
2. Set its four variables. Each command asks for the value, which keeps secrets out of your shell history:

   ```bash
   bunx convex env set --prod CLERK_JWT_ISSUER_DOMAIN
   bunx convex env set --prod N8N_WEBHOOK_URL
   bunx convex env set --prod CONVEX_TO_N8N_SECRET
   bunx convex env set --prod N8N_TO_CONVEX_SECRET
   ```

   | Name                      | Value                                                 |
   | ------------------------- | ----------------------------------------------------- |
   | `CLERK_JWT_ISSUER_DOMAIN` | The Frontend API URL of the Clerk production instance |
   | `N8N_WEBHOOK_URL`         | `https://n8n.example.com/webhook/loan-events`         |
   | Both secrets              | New values, one `openssl rand -hex 32` for each       |

   Set `N8N_WEBHOOK_URL` even if n8n is not online yet. See [step 5](#5-n8n).

3. In the settings of the production deployment, generate a **production deploy key** that allows `deployment:deploy`.

## 3. Vercel

1. [Import the repository](https://vercel.com/new). Vercel reads the build command from `vercel.json`.
2. Check that the production branch is `prod`.
3. Add these variables for the **Production** environment only:

   | Name                                | Value                                               |
   | ----------------------------------- | --------------------------------------------------- |
   | `CONVEX_DEPLOY_KEY`                 | The deploy key from step 2                          |
   | `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | The Clerk key that starts with `pk_live_`           |
   | `CLERK_SECRET_KEY`                  | The Clerk key that starts with `sk_live_`           |
   | `NEXT_PUBLIC_CLERK_SIGN_IN_URL`     | `/sign-in`                                          |
   | `NEXT_PUBLIC_CLERK_SIGN_UP_URL`     | `/sign-up`                                          |
   | `NEXT_PUBLIC_SITE_URL`              | `https://lendloop.example.com`, with no final slash |

   Leave `NEXT_PUBLIC_CONVEX_URL` out. The build sets it to the production address.

4. Add `lendloop.example.com` in **Domains**, with the DNS record that Vercel shows. On Cloudflare, use **DNS only** here too.
5. Deploy. Each deployment builds the site first, then updates Convex.

## 4. First accounts

Production starts with no users and no tools.

1. Sign up on the site, then make your account an admin:

   ```bash
   bunx convex run --prod users:setRole '{"email":"you@example.com","role":"admin"}'
   ```

2. For a demo, add the fictional lenders and tools. They answer requests on their own, so skip this for real neighbors:

   ```bash
   bunx convex run --prod seed:run
   ```

## 5. n8n

The site works without n8n. Loans are saved, and each notice shows as waiting, then as not sent after about 2.5 hours.

To send them, use a server with Docker and a second address, such as `n8n.example.com`, that points to it:

1. Copy the repository to the server and create `n8n/.env` from [`n8n/.env.example`](../n8n/.env.example). Use the two secrets from step 2, a new `N8N_ENCRYPTION_KEY` and `CONVEX_SITE_URL=https://<your-production-deployment>.convex.site`.
2. Start n8n behind HTTPS:

   ```bash
   export N8N_DOMAIN=n8n.example.com
   docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d
   ```

3. Create the owner account. Only the signed webhook is public, so open the editor through a tunnel, then go to <http://localhost:5678>:

   ```bash
   ssh -L 5678:localhost:5678 you@your-server
   ```

4. Send the notices that failed before n8n was online:

   ```bash
   bunx convex run --prod notifications:retryFailed
   ```

The workflows log their messages instead of sending emails. See the [known limitations](../README.md#known-limitations).

## 6. Check the site

```bash
curl -sI https://lendloop.example.com | head -1
curl -s https://lendloop.example.com/robots.txt
curl -s https://lendloop.example.com/sitemap.xml
curl -s -o /dev/null -w '%{http_code}\n' https://n8n.example.com/webhook/loan-events \
  -H 'content-type: application/json' \
  -H "x-lendloop-timestamp: $(date +%s)" \
  -H 'x-lendloop-signature: forged' \
  -d '{"eventId":"fake"}'
```

Expect `200`, your real address in both files, and `401` from n8n because the signature is forged. Then, in a browser:

- Sign up, list a tool, and find it on the home page while signed out.
- With a second account, request it, then approve the request from the first one.
- Look for “Approval notice sent” on the loan once n8n is online.

## Go back to an earlier version

In Vercel, open an earlier deployment and select **Instant Rollback**. This restores the site only. To restore the Convex functions too, revert the commit on `preprod` and merge it into `prod`.

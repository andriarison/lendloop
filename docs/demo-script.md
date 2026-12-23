# Demo script

A three-minute tour. Before recording, follow the [local setup](../README.md#run-it-locally), sign in as the borrower in one window and as a lender in another. Keep the n8n executions page open.

## 1. The public page (20 s)

Open the home page signed out. Point out that each tool shows only a name and a category.

## 2. A request triggers a notification (40 s)

1. As the borrower, request one of the lender’s tools.
2. In n8n, open the new “LendLoop: loan events” execution and its mock message.
3. As the lender, approve the request. The loan shows “Approval notice sent”.

## 3. A forged webhook is rejected (25 s)

```bash
curl -i http://localhost:5678/webhook/loan-events \
  -H 'content-type: application/json' \
  -H "x-lendloop-timestamp: $(date +%s)" \
  -H 'x-lendloop-signature: forged' \
  -d '{"eventId":"fake"}'
```

n8n answers `401` and logs no message.

## 4. n8n goes down, then recovers (45 s)

1. Stop n8n:

   ```bash
   docker compose stop n8n
   ```

2. Mark the loan as returned. It is saved, and the notice shows as waiting.
3. Start n8n again:

   ```bash
   docker compose up -d --no-deps n8n
   ```

4. The notice changes to sent at the next retry, 15 seconds to 5 minutes later.

## 5. Reminders never repeat (40 s)

1. In n8n, run “LendLoop: overdue reminders” by hand.
2. The overdue loan shows “Reminder sent”.
3. Run it again. The list of overdue loans is empty, and the loan still shows one reminder.

## 6. Roles (10 s)

Sign in as the admin. Mark a lender as trusted, then remove a listing.

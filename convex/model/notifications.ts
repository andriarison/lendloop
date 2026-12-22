import { internal } from "../_generated/api"
import type { Doc } from "../_generated/dataModel"
import type { MutationCtx } from "../_generated/server"

type NewNotification = Pick<
  Doc<"notifications">,
  "loanId" | "recipientId" | "kind"
>

export async function enqueueNotification(
  ctx: MutationCtx,
  notification: NewNotification
): Promise<void> {
  const notificationId = await ctx.db.insert("notifications", {
    ...notification,
    state: "pending",
    attempts: 0,
    lastError: null,
    deliveredAt: null,
  })
  await ctx.scheduler.runAfter(0, internal.notifications.dispatch, {
    notificationId,
  })
}

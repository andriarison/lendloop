/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as constants from "../constants.js";
import type * as demo from "../demo.js";
import type * as http from "../http.js";
import type * as loans from "../loans.js";
import type * as model_auth from "../model/auth.js";
import type * as model_dates from "../model/dates.js";
import type * as model_demo from "../model/demo.js";
import type * as model_errors from "../model/errors.js";
import type * as model_loanViews from "../model/loanViews.js";
import type * as model_loans from "../model/loans.js";
import type * as model_notifications from "../model/notifications.js";
import type * as model_signatures from "../model/signatures.js";
import type * as model_tools from "../model/tools.js";
import type * as model_validators from "../model/validators.js";
import type * as notifications from "../notifications.js";
import type * as reminders from "../reminders.js";
import type * as seed from "../seed.js";
import type * as tools from "../tools.js";
import type * as users from "../users.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  constants: typeof constants;
  demo: typeof demo;
  http: typeof http;
  loans: typeof loans;
  "model/auth": typeof model_auth;
  "model/dates": typeof model_dates;
  "model/demo": typeof model_demo;
  "model/errors": typeof model_errors;
  "model/loanViews": typeof model_loanViews;
  "model/loans": typeof model_loans;
  "model/notifications": typeof model_notifications;
  "model/signatures": typeof model_signatures;
  "model/tools": typeof model_tools;
  "model/validators": typeof model_validators;
  notifications: typeof notifications;
  reminders: typeof reminders;
  seed: typeof seed;
  tools: typeof tools;
  users: typeof users;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {};

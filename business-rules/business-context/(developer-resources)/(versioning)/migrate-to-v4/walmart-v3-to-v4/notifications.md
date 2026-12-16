---
title: "Walmart V3 → V4: Webhook notifications"
---

# Webhook notifications: V3 → V4

Read [conventions.md](conventions.md) first. Auth, headers, pagination, errors and data types change on every call and are not repeated here.

**Treat every notifications migration as blocked until the user confirms the V4 model.**

V3 subscribes a webhook URL to an **event type** (`PO_CREATED`, `OFFER_UNPUBLISHED`, …) in one call. V4 splits
this into a **destination** (`createDestination`: where to deliver) and a **subscription**
(`createSubscription/{notification-type}`). In the V4 spec, though, `notification-type` is a **delivery channel**
(`EMAIL`, `WEBHOOKS`, `SMS`, `PULL`, `MOBILE_PUSH`), not an event type. The request and response bodies of
`createDestination`, `createSubscription`, `sendTestNotification` and the subscription reads are untyped objects
marked "not yet finalized". The V4 spec also doesn't describe the payloads Walmart sends to your endpoint.

So the operation routes below are firm, but field mapping is not possible yet (BC-NTF-01, BC-NTF-02).
Leave V3 webhook code in place and raise it.

## Operation map

| V3 call | V4 operation(s) | Kind | Confidence | Behaviour changes |
|---|---|---|---|---|
| `POST /v3/webhooks/subscriptions` <br>`createSubscription` | `POST /v4/notifications/destinations` (`createDestination`)<br>`POST /v4/notifications/subscriptions/{notification-type}` (`createSubscription`) | split | medium | [BC-NTF-01](#bc-ntf-01), [BC-NTF-02](#bc-ntf-02) |
| `GET /v3/webhooks/subscriptions` <br>`getAllSubscriptions` | `GET /v4/notifications/destinations` (`getDestinations`)<br>`GET /v4/notifications/subscriptions/{notification-type}` (`getSubscription`) | split | low | [BC-NTF-01](#bc-ntf-01) |
| `DELETE /v3/webhooks/subscriptions/{subscriptionId}` <br>`deleteSubscription` | `DELETE /v4/notifications/{notification-type}/subscriptions/{subscription-id}` (`deleteSubscriptionById`) | direct | medium | [BC-NTF-01](#bc-ntf-01) |
| `PATCH /v3/webhooks/subscriptions/{subscriptionId}` <br>`updateSubscription` | `DELETE /v4/notifications/{notification-type}/subscriptions/{subscription-id}` (`deleteSubscriptionById`)<br>`POST /v4/notifications/subscriptions/{notification-type}` (`createSubscription`) | workflow | low | [BC-NTF-01](#bc-ntf-01), [BC-NTF-03](#bc-ntf-03) |
| `POST /v3/webhooks/test` <br>`testNotification` | `POST /v4/notifications/{notification-type}/test-notification` (`sendTestNotification`) | direct | medium | [BC-NTF-01](#bc-ntf-01) |

### V3 calls in this area with no V4 equivalent

Removing any of these is a behaviour change: raise it (see [index.md](index.md#raising-behaviour-changes)). Leave the V3 call in place until the user decides; see [no-v4-equivalent.md](no-v4-equivalent.md).

| V3 call | Why | Closest V4 capability (not a drop-in) |
|---|---|---|
| `GET /v3/webhooks/eventTypes` <br>`getEventTypes` | No event-type catalogue in V4; notification-type is a delivery channel. | — |

## `createSubscription`: `POST /v3/webhooks/subscriptions`

- **V4:** `POST /v4/notifications/destinations`, operation `createDestination` (seller-communications-notifications). SDK: TS `client.notifications.createDestination` · Py `client.notifications.create_destination` · C# `client.Notifications.CreateDestination`
- **V4:** `POST /v4/notifications/subscriptions/{notification-type}`, operation `createSubscription` (seller-communications-notifications). SDK: TS `client.notifications.createSubscription` · Py `client.notifications.create_subscription` · C# `client.Notifications.CreateSubscription`
- **Kind:** split; **confidence:** medium
- **Behaviour changes to raise:** [BC-NTF-01](#bc-ntf-01), [BC-NTF-02](#bc-ntf-02)

**Request body**

| V3 field | V4 field | How |
|---|---|---|
| `events[].eventUrl` | **none** | [BC-NTF-01](#bc-ntf-01); Likely the destination's webhookConfig (untyped). |
| `events[].authDetails` | **none** | [BC-NTF-01](#bc-ntf-01); Likely the destination's webhookConfig (untyped). |
| `events[].headers` | **none** | [BC-NTF-01](#bc-ntf-01) |
| `events[].eventType` | **none** | [BC-NTF-01](#bc-ntf-01); No event-type field in V4. |
| `events[].eventVersion` | **none** | [BC-NTF-01](#bc-ntf-01); Possibly payloadVersion (only documented on getSubscription). |
| `events[].resourceName` | **none** | [BC-NTF-01](#bc-ntf-01) |
| `events[].status` | **none** | [BC-NTF-01](#bc-ntf-01) |

## `getAllSubscriptions`: `GET /v3/webhooks/subscriptions`

- **V4:** `GET /v4/notifications/destinations`, operation `getDestinations` (seller-communications-notifications). SDK: TS `client.notifications.getDestinations` · Py `client.notifications.get_destinations` · C# `client.Notifications.GetDestinations`
- **V4:** `GET /v4/notifications/subscriptions/{notification-type}`, operation `getSubscription` (seller-communications-notifications). SDK: TS `client.notifications.getSubscription` · Py `client.notifications.get_subscription` · C# `client.Notifications.GetSubscription`
- **Kind:** split; **confidence:** low
- **Behaviour changes to raise:** [BC-NTF-01](#bc-ntf-01)

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `eventType` | **none** | [BC-NTF-01](#bc-ntf-01) |
| `resourceName` | **none** | [BC-NTF-01](#bc-ntf-01) |
| `status` | **none** | [BC-NTF-01](#bc-ntf-01) |
| `subscriptionId` | **none** | Use getSubscriptionById (also needs notification-type). |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `events[]` | **none** | [BC-NTF-01](#bc-ntf-01); Destinations come back as getDestinations.channels[] (channelId, channelName, type, webhookConfig, status); subscription bodies are untyped. |

## `deleteSubscription`: `DELETE /v3/webhooks/subscriptions/{subscriptionId}`

- **V4:** `DELETE /v4/notifications/{notification-type}/subscriptions/{subscription-id}`, operation `deleteSubscriptionById` (seller-communications-notifications). SDK: TS `client.notifications.deleteSubscriptionById` · Py `client.notifications.delete_subscription_by_id` · C# `client.Notifications.DeleteSubscriptionById`
- **Kind:** direct; **confidence:** medium
- **Behaviour changes to raise:** [BC-NTF-01](#bc-ntf-01)

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `subscriptionId` | `subscription-id` |  |
| *(new)* | `notification-type` | Required; store it alongside the subscription id. |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `subscriptionId` | **none** | Response body untyped. |
| `message` | **none** | Response body untyped. |

## `updateSubscription`: `PATCH /v3/webhooks/subscriptions/{subscriptionId}`

- **V4:** `DELETE /v4/notifications/{notification-type}/subscriptions/{subscription-id}`, operation `deleteSubscriptionById` (seller-communications-notifications). SDK: TS `client.notifications.deleteSubscriptionById` · Py `client.notifications.delete_subscription_by_id` · C# `client.Notifications.DeleteSubscriptionById`
- **V4:** `POST /v4/notifications/subscriptions/{notification-type}`, operation `createSubscription` (seller-communications-notifications). SDK: TS `client.notifications.createSubscription` · Py `client.notifications.create_subscription` · C# `client.Notifications.CreateSubscription`
- **Kind:** workflow; **confidence:** low
- **Behaviour changes to raise:** [BC-NTF-01](#bc-ntf-01), [BC-NTF-03](#bc-ntf-03)

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `subscriptionId` | **none** | Delete it, then create a new subscription; the id changes. |

## `testNotification`: `POST /v3/webhooks/test`

- **V4:** `POST /v4/notifications/{notification-type}/test-notification`, operation `sendTestNotification` (seller-communications-notifications). SDK: TS `client.notifications.sendTestNotification` · Py `client.notifications.send_test_notification` · C# `client.Notifications.SendTestNotification`
- **Kind:** direct; **confidence:** medium
- **Behaviour changes to raise:** [BC-NTF-01](#bc-ntf-01)

**Request body**

| V3 field | V4 field | How |
|---|---|---|
| `eventType` | **none** | [BC-NTF-01](#bc-ntf-01) |
| `eventUrl` | **none** | [BC-NTF-01](#bc-ntf-01) |
| `authDetails` | **none** | [BC-NTF-01](#bc-ntf-01) |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `message` | **none** | Response body untyped. |

## Behaviour changes

Follow the protocol in [index.md](index.md#raising-behaviour-changes): every change below that the code touches goes into the migration report, and 🛑 blocking ones stop the migration of that code path until the user decides.

### BC-NTF-01

**V4 notification bodies are not defined and event types are missing** — 🛑 blocking

- **V3:** Subscriptions carry eventType, eventVersion, resourceName, eventUrl, authDetails, headers, status.
- **V4:** Destination and subscription request/response bodies are untyped ("not yet finalized"); notification-type is a channel (EMAIL, WEBHOOKS, SMS, PULL, MOBILE_PUSH).
- **Impact:** There is no way to express which events to receive, or how to authenticate the webhook, from the spec alone.
- **Agent action:** Stop and raise it. Leave the V3 subscription code in place.

### BC-NTF-02

**Webhook payloads Walmart sends are not specified for V4** — 🛑 blocking

- **V3:** Event payloads (e.g. PO_CREATED) are documented per eventType/eventVersion.
- **V4:** Not described in the V4 specs.
- **Impact:** Receivers (webhook handlers) can't be migrated or tested.
- **Agent action:** Stop and raise it. Don't change webhook receiver code.

### BC-NTF-03

**Subscriptions can't be updated in place** — ℹ️ changed

- **V3:** PATCH /v3/webhooks/subscriptions/{id} (e.g. pause via status, change URL).
- **V4:** Delete and re-create; the id changes.
- **Impact:** Pausing or URL rotation becomes delete + create, with a gap in delivery.
- **Agent action:** Raise it.


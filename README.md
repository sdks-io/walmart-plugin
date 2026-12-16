# Walmart APIs SDK Plugin

A plugin whose skills teach a coding agent to install and use the APIMatic-generated **Walmart APIs SDK**, in C#/.NET, Python, TypeScript. Every SDK fact the skills state is grounded in the SDK's own source and generated documentation, not in what a model remembers about this API.

## What's inside

One skill set per language. The entry point is that language's getting-started skill, which carries what is specific to this SDK; the rest are API-agnostic and describe how to use any SDK the same generator produces.

| Language | Skill prefix | Skills |
| --- | --- | --- |
| C#/.NET | `dotnet-` | `dotnet-authentication`, `dotnet-calling-endpoints`, `dotnet-client-initialization`, `dotnet-configuration-resilience`, `dotnet-error-handling`, `dotnet-getting-started`, `dotnet-integrate-walmart-apis`, `dotnet-models`, `dotnet-testing`, `dotnet-upgrade-walmart-apis` |
| Python | `python-` | `python-authentication`, `python-calling-endpoints`, `python-client-initialization`, `python-configuration-resilience`, `python-error-handling`, `python-event-streams`, `python-file-handling`, `python-getting-started`, `python-integrate-walmart-apis`, `python-models`, `python-testing`, `python-upgrade-walmart-apis` |
| TypeScript | `typescript-` | `typescript-authentication`, `typescript-calling-endpoints`, `typescript-client-initialization`, `typescript-configuration-resilience`, `typescript-error-handling`, `typescript-event-streams`, `typescript-getting-started`, `typescript-integrate-walmart-apis`, `typescript-models`, `typescript-testing`, `typescript-upgrade-walmart-apis` |

## Migrating from Walmart V3

`walmart-v3-to-v4-migration` (under `skills/migration/`, for every language) is the entry point for moving code that calls the Walmart Marketplace V3 APIs over raw HTTP to V4. It opens the V3 → V4 migration guide that ships in this plugin, at `business-rules/business-context/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/`, says which pages to read for each V3 call, and hands off to the language's integrate skill and the planner, which classify every call (Migrate / Blocked / Stays on V3) and write the V4 code with the SDK. The guide covers every V3 operation: its V4 replacement, the parameter and field mappings, and the behaviour changes to raise with the user.

The integrate skills point to it too, so an agent asked to "migrate this to V4" or "integrate Walmart" in V3 code reaches the guide either way.

## Business rules

`business-rules/` holds the business rules of the Walmart V4 APIs (`rules.md` is the index, `operations/` one file per service) and the business context the rules cannot carry, including the migration guide above. The integrate skills and the planner read them while planning.

## Agents

| Agent | What it does |
| --- | --- |
| `walmart-apis-planner` | Writes `walmart-apis-plan.md`, the plan and its contract sheet, before any project code is written, and revises it in place. `dotnet-integrate-walmart-apis`, `typescript-integrate-walmart-apis` and `python-integrate-walmart-apis` each start it once the SDK is installed or its source reached, on the main agent's own model. |

How each host gets it:

- **Claude Code** loads it from `scoped/agents/` with the plugin and lists it as `apimatic-walmart-v4:walmart-apis-planner`. Its file sets `model: inherit`, so it runs on the main agent's model.
- **Where no subagent tool lists it** (a host that doesn't load a plugin's agents, or subagents turned off), the main agent says so in one line and writes the plan itself before any code.

## Install

Install it into Claude Code, Cursor, VS Code (Copilot) and Codex with one command:

```
npx context-plugins install sdks-io/walmart-plugin
```

In Claude Code you can also add this repository as a marketplace and install by name:

```
/plugin marketplace add <path to a clone of this repository>
/plugin install apimatic-walmart-v4
```

Then ask a usage question (e.g. *"how do I authenticate this SDK?"*) or ask it to migrate your Walmart V3 code to V4 to trigger the relevant skill.

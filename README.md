# WanderList

A trip planner where the list and the map stay in step. Add real places, drag them into days, and ask Claude to put a day in a better order and suggest nearby places to add. Claude proposes a plan, the code checks it, and nothing changes until you apply it.

Status: in active development. There is no hosted demo yet.

<p>
  <img width="49%" alt="Searching for the Eiffel Tower next to a Paris map and Explore results for cafés and bistros" src="https://5tnfvadd5pltgapk.public.blob.vercel-storage.com/wanderlist-2/WanderListSearchAndExplore.jpg" />
  <img width="49%" alt="The Review your day plan screen comparing the current order with Claude's suggested order" src="https://5tnfvadd5pltgapk.public.blob.vercel-storage.com/wanderlist-2/WanderListReviewAndSuggestions.jpg" />
</p>

## What it does

- **Find places.** Search by name through Google Places, or open Explore, where Claude suggests four kinds of things to do in the part of the map you are looking at.
- **Build days.** Each day has its own color. Drag stops within a day or between days with a mouse, touch or keyboard. Numbers on the cards match the pins on the map, and Mapbox drive times follow the new order.
- **Plan a day with AI.** Pick the stops that must stay where they are. Claude orders the rest around opening hours and looks for nearby places to add, and you watch each step as it happens.
- **Review before applying.** The review screen shows the current and suggested order side by side. You pick which suggested places to add, then apply the plan or cancel.
- **Start as a guest.** Guests use Supabase anonymous sign-in. Signing up keeps the same user id, so their trips stay in place.

## How the AI day planner works

The planner is a loop that runs on the server ([`src/services/planDay.ts`](src/services/planDay.ts)). I wrote it on the Claude API with `@anthropic-ai/sdk` and no agent framework.

1. The server sends Claude the day's stops (name, kind of place, short description, address, location and that weekday's opening hours) and a short set of rules.
2. Claude calls a tool. The code runs it and sends back the result.
3. The loop repeats until Claude submits a plan or reaches a limit.

Claude has two tools, each with a strict input schema:

| Tool | What it does |
| --- | --- |
| `search_places` | Searches Google for places near the day's stops: more like what is already there, or a fix for a gap such as lunch. |
| `submit_plan` | Ends the run. Claude sends every stop once with a start time, a one-sentence reason, and up to six suggested places taken from its search results. |

### Claude's output is untrusted

Every `submit_plan` call passes through checks in [`parseDayPlan.ts`](src/utils/parseDayPlan.ts) and [`findClosedProblem.ts`](src/utils/findClosedProblem.ts):

- Each stop appears once, fixed stops keep their positions, and start times run in order.
- A suggested place must come from a search result in the same run. An invented id is rejected.
- A reason cannot mention ratings, prices, awards or reviews, and cannot use a number missing from the facts Claude received.
- A plan that visits a stop while it is closed is rejected. After two rejections the plan goes through as submitted.

A failed check returns to Claude as a tool result with `is_error` set. The message names the problem, such as a missing stop or a fixed stop that moved, and Claude fixes the plan on its next turn. The prompt also tells Claude to treat search results as information and not as instructions.

### Limits and cost

- A run stops after 10 turns or 45 seconds, with at most three place searches. The request's abort signal ends the run when the browser cancels.
- The route streams each step to the browser as newline-delimited JSON.
- AI features spend daily points: a plan costs 5, and category and reason requests cost 1. The default is 20 points a day (`AI_DAILY_POINTS`), and guests get half. Planning an unchanged day again reuses the last plan.
- All three AI features run on `claude-haiku-5-5`.

## Evals

Unit tests cannot say whether a plan is any good, so [`evals/`](evals) runs the planner on six example days and scores each run:

| Case | What it tests |
| --- | --- |
| `easy` | Four stops already in a sensible order |
| `zigzag` | The current order drives back and forth across the valley |
| `tight-hours` | The bakery is last but closes at 11 AM |
| `fixed-hotel` | The hotel is fixed as the last stop |
| `no-lunch` | A hike and two wineries with nowhere to eat |
| `unknown-hours` | Two of the four stops have no opening hours |

Each run gets four scores: `finished` (a plan came back), `open` (no stop is visited while closed), `distance` (the route gets shorter when the case expects it, and no longer otherwise) and `meals` (a place to eat was suggested when the day had none). The report also counts retries and estimates cost.

```bash
npm run eval:fake              # all cases against fake API responses, free
npm run eval -- --case zigzag  # one case against the real APIs (paid)
npm run eval:all               # all cases, three runs each, real APIs (paid)
```

Real runs save a JSON report to `evals/results/`.

## Tech stack

- Next.js 16 (App Router), React 19, TypeScript 7
- Supabase for the database and sign-in
- Mapbox GL JS and the Mapbox Directions API
- Google Places API
- Anthropic SDK
- TanStack Query, dnd-kit, plain CSS with design tokens
- Vitest and React Testing Library (847 tests in 128 files), Storybook
- oxlint and Prettier

## Architecture

- Keys stay on the server. Google Places and Claude run in route handlers under `src/app/api`. The browser holds a public Mapbox token and the Supabase anon key.
- Data moves one way: services, hooks, components. Only services talk to Supabase.
- Components render. Logic lives in hooks.

```
src/
  app/          routes and API route handlers
  components/   UI, one folder per component
  hooks/        state and logic for components
  services/     Supabase, Google, Mapbox and Claude calls, including the planner loop
  utils/        pure functions, including the plan checks
evals/          planner evals and saved results
```

## Getting started

You need Node.js 22.6 or later (the eval scripts use built-in TypeScript stripping) and accounts for Mapbox, Google Places, Anthropic and Supabase.

```bash
git clone https://github.com/Lisamarie73187/wanderList2.0.git
cd wanderList2.0
npm install
cp .env.example .env.local   # then fill in the values below
npm run dev                  # http://localhost:3000
```

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_MAPBOX_TOKEN` | Public Mapbox token (starts with `pk.`) |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase project |
| `GOOGLE_PLACES_API_KEY` | Place search and details |
| `ANTHROPIC_API_KEY` | Explore suggestions and the day planner |
| `AI_DAILY_POINTS` | Daily AI points for a signed-in account. Leave empty for 20. |
| `NEXT_PUBLIC_MOCK_APIS` | Set to `true` to show fake Explore places and skip Google and Claude calls |

Enable anonymous sign-ins in your Supabase project. The `trips` and `places` tables and the `spend_ai_points` function live in my Supabase project and are not in this repository yet.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server at http://localhost:3000 |
| `npm run build` / `npm run start` | Production build and server |
| `npm run typecheck` | Type check |
| `npm run lint` / `npm run format:check` | oxlint and Prettier |
| `npm test` | Vitest |
| `npm run storybook` | UI components at http://localhost:6006 |

## Planned next

- Share a trip and plan it together with friends and family.
- Rate places as a group so everyone can settle on a final plan.
- Connect a payment system so people can buy more AI use after the daily limit.

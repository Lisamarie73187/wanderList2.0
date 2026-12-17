# CLAUDE.md

## Project

- Stack: Next.js 16 (App Router), React 19, TypeScript 7. Linting with oxlint, formatting with Prettier. npm.
- Styling: plain CSS, one file per component (see Styling). Design tokens are in `src/styles/tokens.css`. No CSS library.
- Data: Supabase (`@supabase/supabase-js`), accessed only from `services/`. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local`. Maps use Mapbox GL JS; set `NEXT_PUBLIC_MAPBOX_TOKEN` in `.env.local` (see `.env.example`).
- Commands:
  - `npm run dev`: start the dev server at http://localhost:3000
  - `npm run build`: typecheck and production build
  - `npm run start`: serve the production build
  - `npm run typecheck`: typecheck only
  - `npm run lint`: lint
  - `npm run format`: format with Prettier
  - `npm run format:check`: check formatting without changing files
  - `npm test`: run tests (Vitest and React Testing Library)
  - `npm run storybook`: browse the UI components at http://localhost:6006
  - `npm run build-storybook`: build the static Storybook

## How to work

- Read the surrounding code first and match its patterns before adding new ones.
- For changes that touch 3 or more files, outline the plan first and wait for my OK before editing.
- A request that names the exact changes, like "fix these nits", counts as the OK. Otherwise outline first.
- Keep changes scoped to the task. Don't refactor unrelated code; mention it instead.
- Ask before adding a dependency.
- Before calling a task done, run typecheck, lint, and tests, and fix what fails.
- If existing code breaks a rule here, follow the rule in new code and flag the conflict. Don't rewrite the old code unasked.

## Git

- Never commit or push unless I ask.
- Working on `main` is fine.
- Never commit `docs/PRD.md`. Keep it untracked.
- For stacked PRs, say which branch each PR is based on. Retarget to `main` once the base merges.
- The dev server runs on port 3002. Never stop it.
- Keep commits small and focused on one change.

## Components

- Arrow functions only. Named exports only, no default exports.
- Exception: files where a tool requires a default export (Next.js `page`, `layout` and `error` files, Storybook stories, config files).
- Destructure props in the signature. Name the props interface `<Component>Props` and declare it above the component.
- No spread props (`{...props}`). Pass each prop by name.
- Exception: a feature component (not a `components/ui/` primitive) may take one data object, like `place`, instead of one prop per field. Pass the object itself, never spread it. Extra values that are not part of the object stay separate named props.

```tsx
interface ProjectCardProps {
  title: string;
  onSelect: (id: string) => void;
}

export const ProjectCard = ({ title, onSelect }: ProjectCardProps) => { ... };
```

- Components handle rendering only. No fetching, data shaping, or business rules. If there's more than a few lines of logic before the `return`, move it into a hook.
- Short inline event handlers that only pass a value along are fine. Put anything with logic above the `return`.
- Keep JSX to simple expressions, with no logic inside it.
- Never pass React nodes as props, like `drawer={<Body />}`. `children` is only for wrapping content. For different layouts, make different components.
- A page file only picks which component to render. Split by state into separate components, with no branching in the page JSX.
- One job per component. Split at ~100 lines or when it renders more than one distinct section.
- Max 200 lines per file.
- Render every state the hook exposes: loading, error, empty, success. Use early returns.
- List keys are stable ids, never the array index.

## Markup

- No wrapper `div`s that do nothing. Return a fragment or the child directly.
- Don't create a component that only renders a plain element around `children`. Use the element directly.
- Toggle buttons set `aria-pressed`.
- Use semantic elements: `button` for actions, `a` for navigation, `ul`/`li` for lists, `section`, `nav`, `header`, `main`, `form`, `label`.
- Never put `onClick` on a `div` or `span`.
- Every input has a label. Meaningful images get alt text; decorative ones get `alt=""`.
- Everything works with the keyboard alone.

## Hooks and logic

Data flows one way: service → hook → component.

| Layer | Lives in | Does | Never |
| --- | --- | --- | --- |
| Service | `services/` | Plain async functions that call the API or Supabase. Typed in and out. | Import React |
| Hook | `hooks/` or co-located `use*.ts` | Wraps services, owns state, loading, errors, and business logic. Returns data already shaped for the UI. | Return JSX |
| Util | `utils/` | Pure functions for calculations and transforms. | Have side effects |
| Component | `components/` | Renders what the hook returns. | Call `fetch`, axios, or the Supabase client |

```ts
// services/projects.ts
export const getProjects = async (): Promise<Project[]> => { ... };

// hooks/useProjects.ts
export const useProjects = () => {
  // calls getProjects, tracks loading and error
  return { projects, isLoading, error };
};

// components/ProjectList.tsx
export const ProjectList = () => {
  const { projects, isLoading, error } = useProjects();
  if (isLoading) return <Spinner />;
  if (error) return <ErrorMessage error={error} />;
  if (!projects.length) return <EmptyState />;
  return (
    <ul>
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          title={project.title}
          onSelect={handleSelect}
        />
      ))}
    </ul>
  );
};
```

- One concern per hook. Return an object, not a tuple, when it returns more than two values.
- Data hooks are reusable: no component-specific formatting inside them. Shape for a specific screen in a separate hook if needed.
- Compute derived values during render. Don't store them in state, and don't use `useEffect` to calculate them. `useEffect` is only for syncing with things outside React.
- Don't add `useMemo` or `useCallback` by default. Use them for a measured performance problem or a dependency that must stay stable.
- Keep state as local as possible. Lift it only when two components need it. Past two levels of prop drilling, use composition or context.

## Conditionals

- Avoid `if`/`else` chains, `switch` statements, and nested ternaries that map a value to a result. Use a typed object map instead.

```ts
const statusLabel: Record<Status, string> = {
  draft: 'Draft',
  published: 'Published',
  archived: 'Archived',
};

const label = statusLabel[status];
```

- Type maps as `Record<Union, Value>` so TypeScript errors when a case is missing.
- The same goes for rendering: map a value to a component instead of branching in JSX.
- Early returns for loading, error, and empty states are fine. They're guard clauses, not branching logic.
- Don't build class names by joining strings, which leaves stray spaces. Give each variant a named constant and pick between them.

## Error handling

- Services throw on failure. They don't return `null` or hide the error.
- Hooks catch errors and expose them as `error`.
- Components show a friendly message for `error`, never the raw exception text.
- Never swallow an error: no empty `catch`, and no `catch` that only logs.
- Wrap each route in an error boundary.

## Reusable UI

- Shared primitives (Button, Input, Card, Modal) live in `components/ui/`. Check there before building a new one.
- Any element used in two or more places, or with its own fallback state (photo, badge, card title), becomes a `components/ui/` primitive.
- Use the `components/ui/` primitives instead of writing your own headings, inputs, buttons, error messages or loading placeholders.
- Put new primitives under `buttons/`, `inputs/` or `text/` when they fit one.
- Every UI component has a Storybook story.
- Primitives are presentational: props in, markup out. No data fetching or app-specific logic.
- Extend with props or variants instead of copying a component to change one thing.
- Primitives take named props such as `text`. Use `children` only to wrap other content.

## TypeScript

- `strict` on. No `any`. Prefer `unknown` and narrow it.
- Don't silence type errors with `@ts-ignore`, `as any`, or the non-null `!`. Fix the type.
- `interface` for object shapes and props. `type` for unions and utility types.
- Type API responses at the service boundary so everything above it is typed.

## Styling

- Use the project's styling system only. No inline styles.
- A component's CSS lives in that component's folder, next to `index.tsx`, and is named after the component. Global CSS is only for tokens and resets.
- A class used by two components lives in the CSS of the route that renders them. Never copy it into both.
- No hard-coded colors, spacing, or font sizes. Use theme tokens or CSS variables.

## Naming

- Components: `PascalCase`. Hooks: `useThing`. Handlers: `handleClick`. Callback props: `onSelect`. Booleans: `isOpen`, `hasError`, `canEdit`.
- A file is named after the component or hook it exports.
- No magic strings or numbers. Put them in named constants in `UPPER_SNAKE_CASE`, like `MAX_UPLOAD_MB`.
- A component's fixed values go in `constants.ts` in its folder. Typed maps stay in the component file. Services and hooks keep their constants at the top of the file.
- Relative imports include the `.ts` or `.tsx` extension.

## Folder structure

```
src/
  app/                   Next.js routes and page layouts: page.tsx, layout.tsx, error.tsx
  components/
    ui/                  reusable primitives, exported from ui/index.ts
      buttons/           button components
      inputs/            form fields
      text/              headings and other text
    ProjectList/         every component gets its own folder
      index.tsx
      ProjectList.css
      useProjectList.ts  hook used only by this component
      constants.ts
      types.ts
      ProjectSkeleton/   subcomponent used only by this component
        index.tsx
  hooks/                 shared hooks
  services/              API and Supabase calls
  utils/                 pure functions
  types/                 shared types
```

A hook or subcomponent used by one component lives in that component's folder. Only shared hooks go in `hooks/`.

## Testing

- React Testing Library. Test what the user sees and does, not implementation details.
- Query by role or label (`getByRole`, `getByLabelText`) before `getByTestId`.
- Write tests when I ask. Unit test pure functions in `utils/` and the logic in hooks.
- Mock at the service boundary, not inside components.
- Mock data must match the real API's shape and units. Check it against the real response or the generated types before writing tests on it.

## Don't

- Don't leave `console.log`, commented-out code, or TODOs.
- No comments in code. Use clear names instead. The only exception is a tool directive that changes behavior, such as `oxlint-disable-next-line`. Section labels in `tokens.css` are also allowed.
- Don't hard-code secrets or API keys. Use environment variables.

## Gotchas

- Components are server components by default. Add `'use client'` to a file that uses state, effects or event handlers, including any that passes `onClick` to a button.
- `verbatimModuleSyntax` is on: import types with `import type`.
- `erasableSyntaxOnly` is on: no `enum`, `namespace`, or constructor parameter properties. Use union types.

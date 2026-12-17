<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Exam listings are sample records in `src/data/exams.ts`, mapped to display rows in `src/lib/exam-rows.ts`; components never read the raw data directly. Why: one place to swap in a real data source later.
- Home section, Central/State filter and view mode live in the `/` route's search params (defaults omitted). Why: shareable links and back-button support.
- Dates are ISO strings formatted with `src/lib/dates.ts`; anything depending on "today" renders only after hydration via `useToday()`. Why: server and browser timezones differ.
- Colors come only from tokens in `src/styles.css`; no black or hard-coded color utilities. Why: owner requires a light, navy-on-white look.
- The site header lives in `src/routes/__root.tsx`; pages render only `<main className="page-enter ...">` and their footer. Why: the header stays in place while pages change, so navigation feels smooth.
- Exam details are one shared route, `/exam/$section/$id`, fed by `findRow` in `src/lib/exam-rows.ts`. Why: owner wants the same detail page for all four sections.
- Every route sets `staticData.sitemap`; `/sitemap.xml` (`src/lib/sitemap.ts`) is built from those decisions. Why: new public pages reach Google without a hand-kept list.
- Public pages set a self-referencing canonical and `og:url` on the published site address, with search keywords in the title and description. Why: owner wants search traffic.
- Qualification matching lives in `src/lib/qualification.ts` (`matchesExam`); every exam in all four sections carries `minQualification` (plus `streams` when the degree matters), and the visitor's level and degree are the `/` route's `qual` and `deg` search params. Why: one rule for who can apply, shareable like the other filters.
- Exam logos are map outlines in `public/maps/<state-slug>.svg` (`india.svg` for central), drawn by `StateMap` as a CSS mask so the colour comes from tokens. Why: owner wants a state map per exam, with no hard-coded colours.

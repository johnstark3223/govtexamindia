# Project memory

## Product intent & audience

- App includes a "Marks Calculator" page with its own route; users access the app via the Bolt preview panel.
- Users are non-technical enough to need help with preview/environment issues, not just code.

## Brand personality & voice

- Not yet inferred from explicit preferences; keep responses plain and reassuring for preview/environment troubleshooting.

## Visual design & UX direction

- No specific visual choices inferred yet; maintain consistency with existing page/route structure (React Router–style navigation).
- Avoid changing patterns without need; type check, tests, and production build are used as verification gates.

## Decisions, constraints & rationale

- Framework: Vite + React.
- Preview availability depends on installed packages; a prior session was cut off by a plan usage limit ("Streaming failed"), leaving dependencies uninstalled and the dev server unable to start. Fix: reinstall packages and verify dev server command, type check, tests, and build before telling the user the preview is ready.
- Preview troubleshooting flow: verify packages → verify dev server command → check page files exist → confirm checks pass → advise user to open/refresh or restart the preview pane.

## Open questions & assumptions

- Assumption: the user's plan usage limit was the root cause of the earlier outage; future interruptions may recur.
- No `.bolt/prompt` exists yet; no explicit global user instructions have been given.
- Full product scope, design system, and styling approach not yet established or stated by the user.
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

## CAIRN demo (project rules)
- The app is the static CAIRN site in `public/cairn/` (single `index.html`, vanilla JS, hash routes). It mirrors the `site/` folder of the user's cairn-demo repo and must stay a drop-in replacement for it: same file names and layout, no build step, no React. Why: the folder is handed back to that repo.
- `src/routes/index.tsx` only redirects `/` to `/cairn/index.html`. Do not rebuild sections as React routes.
- New UI on the Overview must read figures from the site's existing data and helpers (FACTS, OPS, PLAN, FC, savingsCalc); never hard-code or recompute a figure differently. Why: every number must agree across sections.
- The offline worker (`sw.js`) must not register on Lovable preview hosts or inside iframes.
- The repo's own tests (`tests/`, `tools/`) are not in this project; run them from a scratch checkout of cairn-demo with the refreshed `site/index.html` copied in.

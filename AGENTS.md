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
- Landing copy lives only in `src/components/landing/content.ts`; design variants import it. Why: variants must differ in design, never in text.
- Each design variant is one file in `src/components/landing/Variant*.tsx`, chosen by the `v` search param on `/`. Why: variants stay comparable and removable one by one.
- A variant file holds only the first three screens; every later block lives in `src/components/landing/Sections.tsx` and is rendered by each variant inside its wrapper. Why: the owner has not picked a variant, so later blocks are built once and take the variant accent.
- A variant sets its accent by overriding `--brand` / `--brand-gradient` on its wrapper; components use `text-brand`, `bg-brand`, `text-brand-gradient`. Why: one accent per variant without hard-coded colours.
- Chain icons (`chainIcons`, `causeIcons`) and the CTA live in `src/components/landing/shared.tsx`, matched to content arrays by index. Why: all variants show the same icon per chain link.
- The page backdrop grid is the `bg-grid` utility rendered once in `src/routes/index.tsx`, not per variant. Why: one background for every variant.

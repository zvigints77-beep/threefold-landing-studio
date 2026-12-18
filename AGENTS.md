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
- Landing copy lives only in `src/components/landing/content.ts`; components import it. Why: the owner's text is edited in one place and never rewritten in markup.
- The owner chose design A; `src/components/landing/VariantA.tsx` holds the first three screens and `Sections.tsx` every later block. Do not reintroduce a variant switcher or the `v` search param. Why: the other variants were rejected.
- The accent is the `--brand` / `--brand-gradient` tokens in `src/styles.css`; components use `text-brand`, `bg-brand`, `text-brand-gradient`. Why: one accent without hard-coded colours.
- Icons matched to content arrays by index (`chainIcons`, `causeIcons` in `shared.tsx`, `checkIcons`, `guaranteeIcons` in `Sections.tsx`) and the CTA live beside the components, not in content. Why: content stays plain text.
- The page backdrop grid is the `bg-grid` utility rendered once in `src/routes/index.tsx`. Why: one background for the whole page.
- The first-screen chain is `src/components/landing/HeroChain.tsx`; its moving "limit" marker pauses on hover, does not start under reduced motion, and has no stop button. Why: the owner removed the button.
- Visitor consent goes only through `src/lib/consent.ts`; its defaults script (`src/lib/consent-defaults.ts`) stays the first head script in `__root.tsx`, and the plate lives in `src/components/landing/CookieBanner.tsx`. Why: one stored answer that the analytics actually follows.
- A white block is a section with the `band-light` class (`src/styles.css`), which re-declares the colour tokens for a light palette; `Section` in `Sections.tsx` takes `light`. Do not hard-code light colours in components. Why: the same components render on both backgrounds.

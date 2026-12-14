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
- Landing page sections live in `src/components/arezzo/`; menu data in `src/data/pizzas.ts`, search/filter logic in `src/lib/menu-filter.ts` (tested in `src/test/menu-filter.test.ts`). Why: data and rules stay testable apart from animation code.
- Scroll animations use GSAP ScrollTrigger via `src/components/arezzo/gsap.ts` and Lenis via `smooth.ts`; every effect must skip under prefers-reduced-motion. Why: one registration point, accessible fallback.
- Images use numbered individual WebP CDN pointers; menu-photos.ts maps full/thumbnail versions of the same source, preserving corresponding supplied photos and using ingredient-specific generated photos for missing flavors. Never show sprite grids. Why: accurate flavor identity and light loading.
- OvenScene uses a shared SVG photograph coordinate space, mouth clipping and a foreground metal crop; PrepStory owns the single reversible timeline and swaps raw/baked only behind the mask. Why: aligned physical occlusion at all viewport sizes.

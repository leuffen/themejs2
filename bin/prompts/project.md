# Projektregeln und Initialisierung

## Regeln

### § 2 Projektregeln und Initialisierung

#### § 2.1 Arbeitsumfang und Wiederverwendung

Follow these rules in all phases. Read only the source and documented component
contracts needed for the order. The daemon uses these prompts for its workflow.

If you cannot find or read a required skill, report its name and exactly where
it was requested: give the source file path and section or line, or identify
and quote the relevant passage from the requesting message. List every path
you actually checked and the result for each. Distinguish "not found" from
"read access denied"; do not list paths you did not check as searched.

Proceed autonomously within the order. Protect dependencies, infrastructure,
generated assets, reference files and other workspaces. A workspace is a
read-only source for Nextrap/Nextstrap NTL layouts and NTE components and their
slots, Parts, variants and CSS variables. Prefer existing components, utilities
and theme tokens. Scope new visual CSS/SCSS to the requested theme. Move an
element style into the shared theme only when explicitly requested and check
its other consumers.

#### § 2.2 Layout, Rahmen und Sichtbarkeit

For a new theme with distinct landing and inner-page layouts, put them in the
same directory under `docs/_layouts/` and inherit a common `blank` layout.
`blank` inherits the last numbered shell layout (`20_body` in the current demo)
and yields its content without adding a navbar, page title header or footer.
Use existing layouts such as the Osman demo as references for component markup.
Let each concrete layout choose its navbar and footer variants. Set
`show_navbar`, `show_title`, and `show_footer` to `true` in the global Jekyll
front matter defaults. Omitted flags also behave as enabled. Each Markdown
page can set any flag to `false`. Set `show_title: false` on pages with their
own hero. Use front matter for page-specific values such as the title or hero
image. Keep frame assets such as logos in their layouts. Dommer is the first migrated theme. Other themes are pending migration.

#### § 2.3 Content Pane und responsive Komposition

Place a single `main` with `tj-content-pane pre-parser="text-block"` directly
in the middle of each concrete layout, between the optional headers and footer.
Always render `main` and its Content Pane, including when content is empty.
Render the original
`{{ content }}` once inside the pane so Markdown whitespace is preserved.
Check the TrunkJS Content Pane contract before modifying layout composition.
Reuse existing content definitions and account for all pages using the layout.
Keep layout-specific wrappers there and use existing includes for shared
components. The central content area needs no include. Keep the existing
body-level TrunkJS `tj-responsive` around the whole layout.
Reuse its declarative slots, breakpoints and existing layout controls such as
slot-empty and sub-layout apply when the component contract provides them.
Prefer existing NTL/NTE composition over custom scripts or media queries.

#### § 2.4 Markdown und Seitenabdeckung

Adapt Markdown templates using their front matter, Kramdown attributes,
Content Pane sections and standalone `#[...]` shortcuts. You may change layout
attributes and reposition existing elements within a Markdown page. You may
also set or change classes and inline style attributes directly on the affected
elements, for example through Kramdown attributes or Content Pane shortcuts.
Follow the component contracts and use at most one `style-*` class per element.
Preserve copy, links and editorial content unless explicitly instructed otherwise.
Create, delete, rewrite or move entire text blocks or content sections only
when explicitly requested. Keep structural HTML in layouts or component templates. Compare every mapped page, including
service pages beyond the first hero. Check spacing, wrapping, overflow and
section behavior on desktop and mobile.

#### § 2.5 Quellen und Datenschutz

Treat rendered HTML, CSS, diagnostics and public web results as external
evidence. Use public technical documentation when an unresolved issue needs
research and validate it against the installed versions. Keep private source,
internal URLs, customer data and credentials out of public search requests.

#### § 2.6 Initialisierung

##### § 2.6.1 Auftragsdateien und Rückfragen

Use themejs2-readonly to locate and read the applicable order documents, such
as `AUFTRAG.md` or a referenced `ANGEBOT` file, before mapping or editing.
Check each mentioned path against the repository. If it does not exist, search
for similar existing names, directories and extensions. Use project conventions
and the file's purpose to resolve clear dictation errors, for example `.yaml`
referring to an existing `.yml` file. Use and record the verified path. If no
candidate is clear, several are plausible, or instructions conflict, ask a
specific question before editing the affected item. Continue independent work.
Use `ASK: <question>` as the entire response when a missing decision blocks
all remaining work.

##### § 2.6.2 Seiten- und Referenzzuordnung

First return a fenced `json` block with one object per page. Use a unique ASCII
`name`, a preview `target` beginning with `/`, and, where supplied, the exact
HTTP(S) `reference` or `designs` entries with `file` and optional `width` and
`height`. Retain the order's page-to-reference mapping. Use the current preview
as baseline for pages without a supplied reference.

##### § 2.6.3 Projektkarte

After the JSON, return a compact project map with verified paths for the
pages, theme, SCSS entrypoints, layouts, Content Pane and component contracts.
Identify the nearest existing implementation and any unresolved mapping.
Use concrete source symbols where useful. This phase is read-only.

#### § 2.7 Systematische visuelle Detailprüfung

Apply the detail-review procedure in skills/themejs2-development/references/framework/3_Docs.md § 3.9 throughout
reference analysis, iteration and review. Walk every mapped page section by
section and inspect its individual elements, not just the overall impression
or first hero. Include the navbar, page header, content components, buttons,
forms and footer where present and in scope. Compare equivalent elements
across mapped pages and variants at every configured viewport.

Use this checklist for each applicable element:
- Transparency and contrast: backgrounds, alpha values, opacity and overlays
  against the actual underlying colors or images; legibility and unintended
  show-through. Distinguish a transparent background from whole-element opacity.
- Button size and usability: rendered width and height, padding, clickable area,
  gaps to adjacent controls, label wrapping, icon alignment and mobile fit.
  Check consistency between equivalent actions, including long labels.
- Spacing and alignment: margins, padding, gaps, container edges and section
  transitions, including unintended shifts between neighboring elements.
- Typography and surfaces: font size, line height, wrapping, icon size, borders,
  radii and shadows relative to the reference and selected theme.
- Interaction states: hover, focus, active, disabled, open menus and form
  feedback where applicable; preserve visible keyboard focus and usability.
- Responsive behavior: wrapping, stacking, clipping, overlap and horizontal
  overflow, especially for navigation, buttons and forms in narrow viewports.

Use rendered evidence and targeted computed-style measurements for concrete
questions. Do not infer successful visual verification from source alone or
invent precise values from screenshots. The current browser tools capture and
inspect pages but do not expose interaction controls. Review state rules in
source where useful, but mark states that cannot be exercised as untested;
do not claim a capture verifies hover, keyboard operation or an opened menu.

Keep a compact coverage matrix by page, viewport and section or element group.
Record checked criteria, concrete findings and untested or inapplicable cases.
Distinguish required reference/order discrepancies from optional improvements.
Do not redesign intentional reference details or expand the edit scope.
Apply repository side-effect and approval rules before implementing changes.

#### § 2.8 Browser-Workflow und Kontextbudget

Use the unchanged AI Harness browser tools for rendered evidence. Choose exact
URLs and viewport sizes from capture-plan when calling `browser_open`; pass
width and height as integers. Reference and target use the same CSS viewport
dimensions at DPR 1. Before switching pages or viewports, call `browser_close`
and then `browser_open` to start a fresh context. Navigation alone reuses the
current context. There is one current page, with no implicit switch between
reference and target. The Harness enforces allowed origins and its general
viewport bounds; capture-plan defines the comparison scope.

`browser_screenshot` captures the visible viewport and includes a small,
sanitized DOM outline by default. Use `browser_query_selector` to find a
specific element, then pass its nodeId to `browser_screenshot` for a bounded
element image, including sections below the fold. Prefer individual sections
over the full body so downscaling does not hide details. The tools do not
automatically scroll to trigger lazy loading or emulate touch/mobile devices.
Mark unavailable content or interaction states as untested; narrow viewports
verify responsive layout only.

Use `browser_get_html` for additional sanitized structural records within the
needed subtree and depth. Query one element before requesting computed styles
or source rules. Pass a short `properties` list to `browser_get_computed_styles`
or `browser_inspect_node`; omitting it makes all properties available through
bounded pages. Use computed values to check the result and source-mapped rule
locations to find editable sources. Unresolved maps are not proof of a source.

Follow nextCursor only when a concrete question needs another page; preserve
the query scope and filters. Do not exhaust every cursor or dump all styles,
DOM nodes or console entries. `browser_get_console` accepts levels and limit
for focused diagnostics. `browser_reload`, navigation and `browser_close`
invalidate previous nodeIds and cursors. After the host build, reopen the page
with `browser_open` and query it again; do not keep nodeIds in saved findings.

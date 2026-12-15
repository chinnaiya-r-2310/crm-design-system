# AI Rules

These rules apply to every AI-generated screen.

---

## Rule 1

Never create a new component if one already exists.

---

## Rule 2

Search Storybook before generating UI.

---

## Rule 3

Reuse patterns whenever possible.

Example

CustomerCard

AddressCard

SearchPanel

Timeline

---

## Color source of truth and naming

The approved CRM foundation at https://ui-comp-prompt-pfxhmmoq.onslate.in/#/foundation is authoritative for color names, variant names, states, and final resolved code values. Use the checked-in `src/design-system/foundations/tokens/reference-colors.json` snapshot and its exact CSS variable spelling/case (including upstream historical spellings). Prefer semantic reference variables such as `--baseColor`, `--labelColor`, `--formBorder`, and `--dropdownItemSelected`; do not invent new `--ds-*` color names or map roles solely by matching hex values. Existing `--ds-*` names remain compatibility aliases.

For new colors, reuse the reference variable and component → variant → state → property terminology. If the reference has no matching role, seek approval before introducing a new semantic name; do not guess an upstream mapping. Preserve separate default/dark/RTL scopes. Resolved code values take precedence over differing Figma swatches. Refresh with `node scripts/sync-reference-colors.mjs --refresh`, review the diff, and verify with `node scripts/sync-reference-colors.mjs --check` and `node --test scripts/sync-reference-colors.test.mjs`. See `docs/color-token-reference.md`.

---

## Foundation source of truth

Apply the same approved reference to typography, component variables, theme architecture, borders and base classes. Preserve its exact variable/class spelling, variant/state names and resolved code values. Use `tokens/reference-foundations.json` and `docs/foundation-reference.md`. Regenerate with `node scripts/sync-reference-foundations.mjs`; verify with `--check` and its Node tests. Keep `data-theme` and `data-mode` separate, never flatten dark/RTL/contextual overrides into the default theme, and never invent missing theme values. Typography uses the reference's historical family names (the `semibold` variable is the Medium face). 11px is restricted to field errors. Legacy utility classes require a `data-crm-utilities` opt-in container; preserve source rem units without changing the host root font size. Request approval for roles missing from the source.

---

## Rule 4

Never hardcode

colors

typography

spacing

radius

shadow

motion

Always use tokens.

---

## Rule 5

Do not invent visual styles.

Use existing variants.

---

## Rule 6

If a required component does not exist

write

TODO: Missing component

instead of generating one.

---

## Rule 7

Prefer composition.

Bad

Huge 1200-line page

Good

CustomerPage

CustomerHeader

CustomerProfile

OrdersTable

ActivityTimeline

NotesPanel

---

## Rule 8

Follow accessibility.

Keyboard

<!--ARIA

Focus

Contrast

Labels -->

Semantic HTML

---

## Rule 9

Use realistic mock data.

Avoid

John Doe

Foo

Bar

Lorem Ipsum

---

## Rule 10

Generate Storybook stories for every reusable page.

---

## Rule 11

Follow the existing folder structure.

Never create random folders.

---

## Rule 12

When uncertain

ask instead of guessing.

---

## Rule 13

Never duplicate existing code.

Extract reusable logic.

---

## Rule 14

Output production-ready TypeScript.

Avoid placeholders.

Avoid pseudo-code.

---

## Rule 15

Prefer readability over cleverness.

---

## Table interaction behavior

Keep a table row's hover background while a control inside it is focused or its dropdown menu is open. Selected rows must retain their selected background. Row more-options triggers use a white circular background and border on hover, focus, and while open; reserve the border space to avoid layout shifts. Action menus must fit their labels rather than inherit the icon-only trigger width. Action-only dropdowns (such as Edit/Delete) must set `showSelectionIndicator={false}` so an empty selection-tick slot does not add leading space; keep the tick slot for selection dropdowns.

---

## Icon colors

Use `var(--ds-text-label)` for neutral UI icons, not the base text color. Apply this to new and updated screens and components. Preserve intentional semantic colors (such as error, success, and warning indicators), brand artwork, and action-state colors.

---

## Rule 16

Tooltips appear below the cursor.

Use `<Tooltip placement="top" followCursor>` (placement names the arrow edge, so `top` puts the tooltip below). Keyboard focus still anchors below the trigger, and the tooltip flips or shifts to stay inside the viewport.

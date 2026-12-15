# CRM foundation reference

The approved source is https://ui-comp-prompt-pfxhmmoq.onslate.in/#/foundation. Resolved code values, original CSS variable spelling, component/variant/state names, and utility class names are authoritative. `tokens/reference-foundations.json` stores typography, component variables, architecture, borders, base/color classes and the separately published `data/theme-colors.json` matrix. `reference-colors.json` remains the canonical light color catalog; its reviewed compatibility mappings are unchanged.

## Regeneration and validation

```bash
node scripts/sync-reference-colors.mjs --refresh
node scripts/sync-reference-foundations.mjs --refresh
node scripts/sync-reference-colors.mjs --check
node scripts/sync-reference-foundations.mjs --check
node --test scripts/sync-reference-colors.test.mjs scripts/sync-reference-foundations.test.mjs
npm run build-storybook
```

Review source and generated diffs. Offline regeneration omits `--refresh`. Run color sync before foundation sync: the latter adds variables only when the canonical catalog does not already define them. All imports are local snapshots at runtime except Puvi web fonts, loaded from the existing Zoho CDN; offline environments require locally hosted/licensed font assets.

## Typography

Use `--crm-base-font-size`, `--crm-small-font-size`, etc. rather than inventing size names. The source's historical font names are intentional: `--crm-font-semibold` uses Zoho_Puvi_Medium, and `--crm-font-bold` uses Zoho_Puvi_SemiBold. Those face families are registered directly. Existing numeric `--ds-font-weight-*` values and token APIs remain available. `--ds-font-family-base` and size aliases now reference CRM variables. Legacy line-height values match the approved type styles (H2 22px, H3 20px, XS 13px). 11px is restricted to field errors unless UX approves otherwise. Roboto Mono is for code editors only; Roboto and special loading/calendar sizes are documented without globally replacing Puvi.

## Themes and modes

Use the exact source ids and independent attributes:

```html
<html data-theme="crimson" data-mode="dark">
```

All 13 themes and three modes (`default`, `lite`, `dark`) are emitted in separate root scopes. 300 source variables are tracked per theme/mode; absent or malformed cells inherit canonical values and are listed in `tokens/reference-foundation-issues.json`. Scoped component dark values remain under `[data-mode="dark"]`; contextual/RTL overrides are retained in the snapshot rather than applied globally.

```js
import { applyCrmTheme } from '@chinnaiya-r-2310/design-system';
import '@chinnaiya-r-2310/design-system/style.css';
const restore = applyCrmTheme('crimson', 'dark');
// restore() removes/restores prior attributes when the host view unmounts.
```

Storybook has CRM Theme / CRM Mode toolbar controls. Theme Architecture also offers an interactive, cleanup-aware preview. The existing ThemeManager stays headless: consumers may call applyCrmTheme from their theme-change subscription. This does **not** guarantee all legacy hardcoded component/pattern styles support dark mode. Only values present in the source are imported; no full dark palette or semantic mappings are invented.

## Borders and base classes

Preserve exact source classes (`.br_border1`, `.br5`, `.mL10`, `.alignRight`, `.flexAlignCenter`) and expressions. Utilities are bundled but scoped using the zero-specificity opt-in wrapper to avoid global `.title`, `.disabled`, `.dN` collisions:

```html
<div data-crm-utilities>
  <div class="br_border1 br5 pL10 pR10">Reference utilities</div>
</div>
```

Numeric families expand only the reference ranges and steps. The original rem expressions remain rem: the host root font size is **not** changed. Therefore upstream `.f{n}` classes rely on the source's root-size assumption; prefer named CRM size variables for new work. Border/color declarations preserve `var(...)` references so theme changes propagate.

## Source issues and future additions

See `reference-foundation-issues.json` for excluded declarations and missing theme cells. Missing thin/medium family aliases, unresolved LESS, malformed CSS and unavailable external sprite URLs are not guessed. Existing gallery icons should be used instead of the excluded upstream sprite class. Keep source scope/RTL notes in the component-variable catalog. New design work must reuse reference names and component → variant → state → property terminology. Request approval for absent roles rather than inventing names or inferring semantic equivalence from identical values.

## Storybook pages

- Typography → All Typography
- Colors → All Colors (approved palette and component variants)
- Component Colors → All Variables (full variable/scope inventory)
- Theme Architecture → Themes And Modes
- Reference Utilities → Borders / Base Classes

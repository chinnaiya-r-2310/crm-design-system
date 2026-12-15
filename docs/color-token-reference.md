# Approved color reference

Source: https://ui-comp-prompt-pfxhmmoq.onslate.in/#/foundation

The source's **resolved CRM code values** are final, including where its Figma swatches differ. The offline snapshot is `src/design-system/foundations/tokens/reference-colors.json`. Preserve its variable spelling and case exactly, including historical names such as `--oulinePrimaryBackground`. The Colors story uses the source's Brand colors and Component colors structure, component names, variants, states and property labels. All variables are available in a searchable third tab.

## CSS and compatibility

The generated reference block in `design-tokens.css` exposes the original variables directly. It includes complete gradients and alpha colors, not approximations built from gradient stops. CRM theme values take precedence over upstream component defaults; scoped dark/RTL overrides are not flattened into the default theme.

`reference-color-mapping.json` records reviewed semantic mappings from the existing nested DTCG token paths. Corresponding `--ds-*` declarations reference the original CRM variables, and `color.json` retains the reference's final solid color and alpha plus a `crm.referenceVariable` extension. All existing public token names remain available. Unmapped legacy roles are retained rather than guessing semantic equivalence from identical colors. Component prop APIs are not renamed; the foundation documents the approved reference variant names without breaking existing callers.

## Source quality

The reference currently contains a malformed upstream value, `--lyte-step-box-active-before-bg: #F9C6A1)`. It is preserved under `excluded` in the snapshot with a reason, but not emitted as CSS. The importer rejects unbalanced parentheses to prevent upstream errors from breaking the Storybook build. No replacement value is guessed.

## Naming new colors

1. Search the approved reference for the semantic role first.
2. Reuse the exact CSS variable and reference component → variant → state → property labels.
3. Do not introduce another `--ds-*` color namespace or rename source variables for stylistic consistency.
4. If no reference role exists, request approval before adding a new semantic token. A matching hex alone is not a mapping.
5. Keep brand/design-only swatches explicitly marked when the reference has no code variable.
6. Preserve theme scopes. Do not import a dark-only value into the default theme.

## Updating

```bash
# Fetch the authoritative reference and regenerate the local CSS and mapped JSON.
node scripts/sync-reference-colors.mjs --refresh

# Regenerate offline from the reviewed snapshot.
node scripts/sync-reference-colors.mjs

# Verify determinism, mappings, variant coverage, aliases, and alpha.
node scripts/sync-reference-colors.mjs --check
node --test scripts/sync-reference-colors.test.mjs
npm run build-storybook
```

Review snapshot and generated diffs before committing a refresh. Newly introduced source roles are imported into the catalog/CSS; new legacy-to-source compatibility mappings require explicit semantic review. Existing `docs/reports/color-token-comparison.html` is a historical pre-migration audit, not the current source of truth.

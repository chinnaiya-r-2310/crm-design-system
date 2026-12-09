# Trial and Upgrade

## Topband Variations

A separate top-band-only comparison story composes the shared NextGenTopBand, Button, Icon, and Tooltip components. Three treatments emphasize Upgrade without button surfaces: an upgrade-first stack with an edition caption, an accent-rail group with an underlined link, and an arrow-led invitation. These reuse the existing link-primary Button variant for keyboard access, with no filled background or button border. The fourth treatment uses the existing outline-blue Button in small size for a compact Upgrade action. The trial label uses a quieter text color so Upgrade stands out. Each retains CRM Onboarding immediately before Search. Upgrade and onboarding remain visual entry points; no purchase flow is implied. Search works independently in every example. Narrow previews scroll horizontally rather than compressing the shared header controls.

Four additional treatments build on the fourth example's small blue-outline button: trailing arrow, pill-shaped outline, softly tinted outline, and leading upward arrow. Only the Upgrade action UI changes; edition text, divider, onboarding, and other topband controls retain the same layout.

The story checks all eight trial labels and upgrade actions, onboarding placement, search opening/closing, and the absence of homepage content. V1 and the original four treatments are unchanged.

## Accent rail — Full page

A separate story shows treatment 2, Accent rail, in the complete CRM homepage with the TLS banner hidden. It reuses the same treatment markup as the topband comparison: a slim blue rail, Enterprise - Trial label, underlined Upgrade action, divider, and CRM Onboarding before Search. The original V1 and all eight topband comparisons remain unchanged.

The story checks homepage content, the accent-rail treatment and link styling, profile status, onboarding placement, and search opening/closing. Upgrade and onboarding remain visual-only entry points.

## V1

Reuses the Homepage screen from Design System → Patterns → CRM Screens, rendering the shared TLS homepage with its banner hidden. A rocket entry point sits immediately before Search in the top band, following the supplied reference's blue-tinted rounded treatment. The icon uses the existing `CrmRocketFlow` gallery asset, not the uploaded screenshot.

The shared top band accepts optional `beforeSearch` content. Existing consumers render identically when it is omitted. The homepage forwards the optional content without duplicating navigation or dashboard code.

The rocket is labeled CRM Onboarding in its accessible name and tooltip. A stacked Enterprise-Trial label and underlined UPGRADE action precede a vertical divider, followed by CRM Onboarding immediately before Search. This keeps onboarding separate from subscription controls while using the existing light top-band palette. No subscription or purchase behavior is specified or connected in V1.

Validation: the story checks the entry point, its position before Search, and that search opens and closes normally.

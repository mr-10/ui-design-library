# unslop

A skill for Claude Code, Codex and Google Antigravity that turns vibecoded, AI-looking UI into a designed interface with its own character. It audits the screen for slop first — purple gradients, glows, emoji labels, shouty copy, uneven spacing — then sets a direction from the product itself and fixes the screen pass by pass: spacing, color, icons, copy, type, layout, details, visuals and motion. Works on dashboards, apps and landing pages in Next.js, React, Vue, Svelte, Tailwind or plain HTML/CSS, and even on a live site from just a link.

- **Category:** design-systems
- **Source:** [heydamir/unslop](https://github.com/heydamir/unslop) — by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), CC BY 4.0
- **Tags:** ai-agents, skill, redesign, polish, anti-slop, dashboards, landing-pages, design-review, free

## Preview

![unslop preview](preview.png)

(Example "after" dashboard from the unslop repo, © Damir Sokolovsky, CC BY 4.0.)

## What's inside

- `SKILL.md` — the audit → direction → passes workflow, with a signs-of-slop checklist.
- `references/` — deep notes on visuals, effects, design tokens, RTL and CJK screens, and finished examples to learn from.
- `scripts/` — snapshot a live site to a local HTML copy, and render a short "unslopping itself" story video (needs Playwright + ffmpeg).
- Installed locally as a custom skill at `~/workspace/custom-skills/unslop/`; source clone kept at `~/workspace/design/unslop/`.

## Colors

No fixed palette — unslop derives one accent and tinted neutrals from the product, keeps the chrome quiet, and puts the richness into one or two memorable moments of content.

## Fonts

No fixed typeface — type is chosen per product during the direction pass, with a deliberate scale instead of default sizes.

## Spacing / radius

Deliberate spacing scale and consistent radius are part of the spacing and details passes; uneven, model-typed spacing is one of the slop signs it removes.

## Source code

Skill files live in the source repo — install from there (Claude Code plugin, or copy `skills/unslop` into your skills folder). Credit Damir Sokolovsky and link back to the repository, per CC BY 4.0.

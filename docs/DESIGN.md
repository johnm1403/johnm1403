# Profile design direction

Paper: https://app.paper.design/file/01M8HF5XXE91N9YFMJTDHGWPMV/p-1-0
Source brand: Martinsoft Brand file in Paper. Contains the original logo and wordmark, no formal token system or written rules.

Graphite studio: dark GitHub surfaces, original multicolour mark, restrained blue links, clear editorial typography. Palette: #0D1117 canvas, #161B22 surface, #30363D border, #F0F6FC text, #B1BAC4 secondary, #58A6FF links. Helvetica Neue for artwork; GitHub-native type in body. Spacing: 8/16/24/32/48px. Preserve logo geometry and colours.

The revised masthead and Swift Half feature are PNG exports from Paper, with no external dependencies. All meaningful information also appears as accessible Markdown. GitHub does not permit arbitrary README CSS or scripts; the preview is an approximation, not a replacement website.

## Local review

Run `bun install` then `bun run preview`. Open preview/index.html in a browser. Regenerate after editing README.md. The preview reads the actual README; no remote GitHub mutations occur. A dark masthead remains legible on GitHub's light theme too.

## Content still needed

- Select 2–4 projects and supply contribution, outcome, public URL, and current/archived status. Do not invent metrics or reveal private client work.

## Publication

John approved publication on 28 November 2026. Publish to the public johnm1403/johnm1403 repository on its default branch, with README.md in the root. Future pushes to the default branch update the public profile.

Review content every few months; no reminder has been scheduled.

## Confirmed profile details

LinkedIn: https://linkedin.com/in/johnmartinsoft
Instagram: https://www.instagram.com/martinsoft/
Current priorities: Martinsoft, iOS development, and founding/hosting Swift Half (confirmed by John).

## Personal + community revision

Uses John's supplied portrait in an arch frame, a larger introduction, a cyan Martinsoft rule and a cream Swift Half feature. Swift Half uses the original Paper logo export, preserving its geometry. Social badges are separate linked images so each target remains clickable.

Paper artboard: “02 — Personal + community profile”. Artwork exports: profile-header.png and swift-half-feature.png, with optimized copies used in README.md. Run `bun scripts/artwork.js` after replacing the source exports, then `bun run preview`. Social badge SVGs are reproducible source assets. Portrait is used without retouching.

All visual text is also represented in Markdown or descriptive image alt text. The static artwork scales on phones; important links and introductory content remain in native text. Selected project images and impact statements still need John's selection and factual details.

## Circular portrait revision

Portrait now uses a circular crop with a 6px Martinsoft green (#93F25C) ring. Masthead gradient: #122C48 → #161B22 → #203329. Social links use compact two-part badges with vector LinkedIn, Instagram and globe icons; no arrow decoration. Each badge is independently clickable and wraps naturally on narrow screens.

Mobbin reference reviewed for profile structure: https://mobbin.com/screens/cdffaaa6-2f1b-405a-a0bf-09228c4fa748 — Uxcel's circular avatar and gradient header; the final palette follows Martinsoft.

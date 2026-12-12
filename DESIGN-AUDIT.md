# GTM Lab design, UX and engineering review

December 11, 2026 · Local branch `redesign/field-guide` · Baseline `bddff1a`

**Recommendation** — Lead with the four case studies. A recruiter can inspect Will’s reasoning and sources without inventing a company or filling out a form. The builder demonstrates how those decisions connect to a simulated pipeline. Both paths should be obvious on the first screen.

[Open the local prototype](http://127.0.0.1:3011/) · [Compare the screenshots](outputs/field-guide/review.html) · [Explore Decagon](http://127.0.0.1:3011/decagon)

The comparison and its screenshots live in the ignored local outputs folder. The original site at [gtm-lab.xyz](https://gtm-lab.xyz/) was viewed only. No deployment or remote Git action was performed.

## What changed and why

| Priority | Observed on the original site | Redesign and rationale |
| --- | --- | --- |
| High | A full workspace form precedes the strongest interview material. On the phone, the first screen gives little indication that the company studies exist. | The first screen offers **Explore case studies** and **Build a plan**. The cases appear first. The builder retains the original example, three primary questions, optional fields, validation and disclosures. |
| High | A manually sourced case and an input-based simulation are very different experiences. A visitor could mistake the optional website field for a research tool. | The gallery names the research and proposal boundary. Overview cards separate company facts from the recommended approach. The builder retains the website limitation and labels generated strategy and simulated metrics. Users can reopen data explanations on small screens. |
| High | The original phone header hides Demo and About. Tall menus and wide account tables are hard to use on short or narrow displays. | All destinations remain visible. The workspace menu scrolls independently, closes with Escape and returns focus. Researched records and simulated comparison tables stack with labels. The seven-stage pipeline remains intentionally pannable within its panel. |
| High | Evaluation stopped progression while Negotiation offered a button that could not advance. | Evaluation can progress to Negotiation. The latter displays “Final open stage”. The model still does not create a win from advancing a card. |
| Medium | Identical navy covers and small repeated labels make fast comparison hard. The homepage preview looks interactive in places where it is static. | A shared mountain mark, illustrated route, editorial serif headings and four original covers give the site a recognizable identity. Navy and white remain the base. The warm accent guides attention. The Decagon preview uses the two existing proposed priorities and links to the real workspace. |
| Medium | Three dialog implementations handle keyboard focus and background scrolling differently. Some inline links change views while leaving readers far down the page. | One shared focus hook handles sources, provenance and account sheets. Background scrolling locks consistently. Internal view changes return to the top. Case links use the direct routes. |
| Medium | Company titles duplicated the site name and the standalone type check failed before the redesign. | The layout applies the title suffix once. The existing Wrangler generates local runtime declarations from the built Worker config. The optional D1 binding is typed and remains unconfigured. No database, dependency or hosted service was added. |

### Measured discovery change

| Chrome viewport | Original gallery start | Local gallery start | Distance saved |
| --- | ---: | ---: | ---: |
| 1,350 × 840 | 1,031 px | 663 px | 368 px |
| 390 × 844 | 1,652 px | 688 px | 964 px |

Measured from the document top to the start of the gallery section, with fonts loaded. The full case names still require a short scroll on these screens. Both opening actions are visible. The tradeoff is that typing into a fresh form now requires a jump or scroll. This prioritizes the recruiter visit. These are layout measurements, not evidence of improved conversion or comprehension.

## Content and functionality

- **Out2Win** retains eight researched brands, three priorities, 14 references, the separate research scoring formula and unsent outreach. Its snapshot was reviewed October 6, 2026.
- **Nike, Decagon and Anduril** each retain three organizations and two proposed priorities from October 8. The respective contexts are retail partners, support workflows and public programs. An account listing does not establish a customer relationship or buying intent. Private pipeline and revenue remain unknown.
- **Custom workspaces** use the existing server route and deterministic fallback. The optional AI path produces qualitative hypotheses. Neither path retrieves company facts. The application calculates fictional accounts and performance. Saved projects remain in the current browser, capped at eight. Hidden test fixtures remain excluded.
- **Scope** included the route and error pages, global styles, client components, case registers, generator, scoring, optional AI integration, API, local storage, metadata, public assets, tests, build configuration, Worker and unused auth/database examples. Research files and formulas were left intact. This was a presentation and software review. The underlying source publications were not independently re-audited.

## Engineering review and remaining priorities

| Priority | Current behavior and risk | Next action |
| --- | --- | --- |
| Before relying on paid generation | `app/api/generate/route.ts` allows six attempts per client over ten minutes per process. Instances do not share counters. The map retains expired entries, and the body-size check trusts Content-Length. The limit message says one minute. | Keep the deterministic path for the portfolio. Before enabling paid traffic, enforce a bounded body read, expire entries, align the message with the window and verify an overall spending limit. No credential or paid call was needed here. |
| Before relying on saved work | `components/GtmApp.tsx` ignores failed storage writes. A quota or privacy restriction could make a session appear saved. Delete is immediate. | Add a visible persistence warning and an undo action if visitors begin depending on saved scenarios. Avoid entering sensitive customer data. |
| Before extending the model | The illustrative generator may interpret a subscription-support example as consumer retention. The scoring code uses fixed weights, a weighted-value multiplier of 0.86 and a coverage ratio based on weighted pipeline. The board previews up to four cards per stage. | Keep model outputs illustrative. Check which business profile the example selects, explain those assumptions next to the figures and disclose truncated stage lists before using the tool for operating decisions. |
| Before a broader launch | A shared client component imports the case registers, simulation logic and screens. Its built chunk is about 203 KiB before transport compression. The new textured WebP is about 506 KiB. The existing social preview still uses the previous artwork. | Measure cold loads on a real phone and a constrained connection. Consider a smaller phone illustration and lazy loading secondary panels if measured startup warrants it. Review the social image and preview URL before publishing. |
| Maintenance | `GtmApp.tsx` still combines landing, navigation, saved projects and nine simulation views. Legacy rules in `app/globals.css` overlap newer workspace styles. View selection and project history are mainly client state. Reloading a case restores its overview. | Extract screens and retire superseded selectors incrementally. Add stable section links only if interviewers need to share individual views. Preserve existing company URLs. |
| Accessibility and quality | Keyboard and touch checks covered representative paths. Small labels, contrast across legacy screens, tab semantics, text zoom and assistive technology deserve a dedicated pass. Some existing tests match source strings instead of exercising interactions. | Test VoiceOver and Safari on hardware, 200% zoom and keyboard-only use. Keep a small repeatable browser suite for the critical flows when adding CI support. |

## Verification record

- Inspected the live homepage and all four company overviews in Chrome at 1,350 × 840 and 390 × 844. The development server ran on the loopback interface.
- Checked the local homepage at widths of 320, 390, 600, 768, 801, 1,024, 1,350, 1,440 and 1,920 pixels. No document overflow. Pipeline and Revenue stayed together when the workflow wrapped.
- Navigated nine views in each of the four researched workspaces and one generated workspace at 320, 390, 1,024, 1,350 and 1,440 pixels. **225 view checks** passed without uncaught page errors or document overflow. Inspected representative screenshots manually.
- Exercised case navigation, project switching, filtering and empty results, account briefs, source dialogs, Escape and focus return, touch navigation, form validation including collapsed fields, stage advancement, browser persistence, reopening and deletion in an isolated test profile. Confirmed the missing route returned 404. A deliberately intercepted 503 response tested the browser fallback without a paid request.
- The existing build and all **9 tests** passed. Extended the homepage assertion to cover the headline, four cases, working anchor targets and section order. ESLint, TypeScript and Git whitespace checks passed. The existing scripts were run with the bundled Node and pnpm tools. Run `npm test`, then `npm run typecheck` and `npm run lint` in a normal project shell. Restart the development server if a build invalidates Vite’s dependency cache.
- Chrome viewport and touch emulation do not establish physical device or cross-browser compatibility. No production write, external AI request, load test, independent security assessment, user study or formal accessibility certification was performed.

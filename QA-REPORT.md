# V10 QA report

## Source changes

- Started from the supplied V9 project archive.
- Added responsive CSS hardening for narrow phones, touch controls, safe-area viewport behavior, RTL/LTR wrapping and mobile card layouts.
- Added a lightweight animated binary Matrix background with reduced-motion and visibility handling.
- Replaced the empty Kali logo asset with a local Al Harith cyber shield mark and refreshed the developer avatar; bundled Noto Sans Arabic regular/bold font files with their license.
- Added local SVG icon fallbacks for cases where the external Lucide CDN is unavailable.
- Rebuilt the PDF writer with explicit page/image/content objects and byte-accurate cross-reference offsets.
- Updated the Service Worker cache name to `alharith-v10` and documented static-site limitations.

## Automated checks performed

- JavaScript syntax check with Node.js.
- HTML parsing and duplicate-ID check.
- Required local assets and Service Worker cache version check.
- PDF generation source review: page objects, image XObjects, content streams, byte offsets and trailer are generated per page.
- Responsive CSS breakpoints and reduced-motion rules reviewed.

## Manual checks still required

The build environment does not emulate every real iOS/Android browser and device. Before production sign-off, verify the published site on physical Chrome Android, Safari iOS and Firefox Android devices, including PDF open/print/share, PNG save, Arabic font rendering, WhatsApp handoff, PWA cache refresh and all screen widths.

## Important

No backend was added. The website cannot confirm WhatsApp delivery or store registrations centrally. PDF and PNG are personal downloads only. PDF pages are image-based, so text selection/search is not supported.
- Added class-based selected-state fallbacks so card highlighting does not depend solely on CSS `:has()` support.
- Added local Noto Sans Arabic font assets to the PWA precache and updated the PWA manifest to use the new local icon.
- PDF serialization was exercised with a mock canvas source and inspected with `pdfinfo` / `pdfimages`: the test output contained valid A4 pages and embedded image objects. This validates PDF structure, not the final Arabic canvas appearance on every physical phone.

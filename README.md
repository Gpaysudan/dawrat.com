# Al Harith Training Center — V10

A static, client-side enrollment experience for Al Harith Training Center. It can be hosted on GitHub Pages and does not require a backend or database.

## V10 highlights

- Responsive layout hardened for small phones, tablets, desktop, RTL Arabic and LTR English.
- Lightweight animated green Matrix-style binary background, with reduced-motion support and mobile performance limits.
- Updated local SVG brand mark and developer avatar; icon fallbacks remain available if the external Lucide CDN cannot load.
- Updated typography stacks with Cairo / Noto Sans Arabic / system fallbacks.
- Rebuilt image-based A4 PDF export with valid PDF object offsets, page image streams and cross-browser Blob downloads.
- PNG export remains a personal local copy; PDF and PNG do not open WhatsApp and are not sent to the center.
- WhatsApp text remains the primary submission route; the trainee must press Send in WhatsApp.
- Full program and nine specialization options remain in place.
- Service Worker cache updated to `alharith-v10`.

## Important limitations

- This is a static website. It does not centrally receive, store or track enrollment requests.
- Opening WhatsApp does not prove that a message was sent or received.
- PDF and PNG files are generated locally in the browser and remain the trainee's personal copy unless they share them themselves.
- PDF output is image-based to preserve Arabic layout consistently. Text in the PDF is not selectable/searchable.
- Cairo and Lucide are progressively enhanced from external CDNs when online. Local Noto Sans Arabic font files and inline icon fallbacks keep the interface usable if those CDNs are unavailable.
- Discount codes are client-side only and cannot be protected from inspection or tampering without a backend.
- Prices, discounts and course availability require approval from the center.

## Publish on GitHub Pages

1. Back up the current repository.
2. Extract the ZIP and copy all files into the repository root, replacing the old files.
3. Commit and push the changes.
4. Open the published site once online so the updated Service Worker can install.
5. On mobile, if an old layout remains cached, close all site tabs and clear the site's cached data / reload after the new deployment has completed.

## Recommended acceptance tests

- Test 320px, 360px, 390px, 430px, 768px, 1024px and desktop widths.
- Test current Chrome Android, Safari iOS and Firefox Android.
- Complete all four course choices, including the full path and a specialization.
- Save the PDF and PNG, open each file, and verify all content is visible.
- Test Arabic and English, dark and light themes, reduced motion, offline launch and WhatsApp handoff.

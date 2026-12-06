# BlueThree intellectual property review

## Design and implementation policy
Use reference sites for functional requirements, not as a source of proprietary code, text, graphics or distinctive branding. Preserve independently implemented booking, navigation, carousels, accessibility and SEO. Obtain client approval for brand-level changes.

## Current repository observations
- SiteDocument uses Noto Sans and Roboto Slab via next/font/google. No standalone proprietary font file was identified by filename in the inspected tree. Verify upstream font licenses and retain applicable notices.
- Existing LICENSE reserves original materials and expressly preserves third-party rights. It does not establish ownership or authorize third-party use.
- The current CSS includes BlueThree-specific design tokens. Token renaming and small visual adjustments alone do not establish independent creation.
- Accessibility copy was rewritten without changing client-supplied feature lists. Guest-information and featured-experience headings were localized.

## Outstanding release checks
- Obtain written permission or provenance for each photograph, especially booking-platform-sourced images. Record source, owner, license, permitted use and evidence. Do not assume a hotel listing grants reuse rights.
- Verify logo and review-platform brand usage requirements, rating accuracy and applicable platform terms.
- Compare the exact Hilton reference pages against current Spanish and English pages for copied passages, distinctive visual composition and assets. The reference pages were not inspected in this pass.
- Review source history and dependency licenses; no conclusion about complete source provenance is made here.
- Run ESLint, TypeScript and production build, and compare desktop/mobile screenshots. These checks were not available during this repository-only pass.
- Have qualified counsel assess copyright, trademark and applicable jurisdictions before treating the site as legally cleared.

## Asset register template
| Asset path | Original source | Rights holder | Permission/license | Evidence | Status |
| --- | --- | --- | --- | --- | --- | --- |
| Hotel photographs | Client or listing platform | To confirm | To confirm | Written authorization required | Pending |
| Noto Sans / Roboto Slab | Google Fonts | Upstream authors | Verify upstream notices | License files | Pending |
| Review platform marks | Google / Tripadvisor | Respective owners | Verify brand terms | Applicable terms | Pending |

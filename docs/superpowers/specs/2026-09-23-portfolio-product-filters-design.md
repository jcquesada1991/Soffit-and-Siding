# Portfolio Product Filters — Design

## Purpose

Make the project portfolio easier to browse by product while preserving the truthful editorial rule that one physical installation is one project. The page will show real, curated work in **Soffit**, **Metal Siding**, and **Metal Fascia** categories.

## Current state

`/projects` contains five real installations in one two-column card grid. Cards can carry product labels, but visitors cannot filter them. Each project page has a gallery and lightbox. The visual system is bilingual and uses static HTML, generated Tailwind CSS, responsive WebP assets, and no client-side framework.

## Chosen approach

Add a small, accessible client-side filter control to the existing portfolio index. A project carries one or more product data values and remains a single card regardless of how many systems it includes. The filter operates in place, supports keyboard use, and shows an honest empty state if there are no matching projects.

This is preferred to separate category sections (which duplicate cards) or separate category URLs (which add navigation and SEO complexity before it is needed).

## Photo editorial selection

The provided set contains 43 JPEGs: several byte-identical duplicates, multiple phone/video screen captures, and several strong original photographs. Only original, finished work with an understandable field of view will be shipped. Screenshots, duplicates, and low-information details are rejected.

| New installation | Product labels | Selected source photos | Editorial handling |
|---|---|---|---|
| White Residential Soffit | Soffit, Metal Fascia | `q.jpeg`, `10.51.52 AM (1-3).jpeg`, `11.00.33 AM.jpeg`, `11.38.30 AM.jpeg` | Retain natural daylight; crop only to improve framing. |
| Black Soffit & Fascia Residence | Soffit, Metal Fascia | `10.51.52 AM (4-5).jpeg`, `11.02.31 AM (4).jpeg` | Retain crisp contrast and true black finish. |
| Wood-Look Cladding & Soffit Detail | Metal Siding, Soffit, Metal Fascia | `11.02.31 AM (7).jpeg` | Use only if perceptual comparison confirms it is not already represented by an existing gallery. |
| Commercial Interior Metal Panels | Soffit | `11.03.31 AM (1-5).jpeg`, `11.03.31 AM (8).jpeg` | Keep commercial context and straight architectural lines. |
| Covered Patio Soffit & Fascia | Soffit, Metal Fascia | `11.34.49 AM11.jpeg`, `11.34.50 AM.jpeg`, `11.34.50 AM12.jpeg` | Crop distracting foreground and make only restrained exposure/color corrections. |

The existing `Wood-Look Cladding & Soffit Residence` gallery must be compared before adding its potential matching source so that this work is updated rather than duplicated if it is the same property.

## Asset treatment

- Preserve originals; create named, optimized WebP derivatives in a project-specific folder.
- Produce 1920px full images and 720px thumbnails with consistent orientation.
- Use non-generative, conservative crop/exposure/white-balance adjustments only. Do not synthesize materials, fixtures, architecture, or sky.
- Keep no generated review artifacts in the repository root.

## Content and SEO

- Use descriptive but location-neutral titles until the owner confirms a city/project name.
- Keep English and Spanish content synchronized through existing `data-en` / `data-es` conventions.
- Update `ItemList` count, descriptions, Open Graph description, sitemap, and each new gallery's `ImageGallery` schema.
- Add accurate image alts based on visible systems, without asserting unverified certification or installation details.

## Verification

- Run the CSS build and static HTML validation checks already defined by the web project.
- Serve the site locally and verify filters, language toggles, gallery lightbox, keyboard navigation, mobile layout, broken-resource status, console output, sitemap, and every new project page.
- Compare desktop and mobile screenshots with the published `/projects` baseline before requesting publication approval.


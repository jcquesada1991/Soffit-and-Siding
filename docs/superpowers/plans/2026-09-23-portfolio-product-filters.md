# Portfolio Product Filters Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Curate the supplied completed-installation photos into truthful portfolio galleries and let visitors browse every portfolio project by Soffit, Metal Siding, or Metal Fascia.

**Architecture:** The static portfolio index remains the source of cards and gains declarative `data-products` values and filter buttons. New project pages follow the existing static gallery/lightbox pattern; all photo derivatives live under their own `images/projects/<slug>/` directory. The sitemap and ItemList are updated in lockstep so the public pages and search metadata agree.

**Tech Stack:** Static HTML, vanilla JavaScript, Tailwind CSS 3.4, responsive WebP assets, Playwright CLI.

---

### Task 1: Curate and create responsive image derivatives

**Files:**
- Create: `images/projects/white-residential-soffit/01.webp` through `05.webp` and thumbnail variants
- Create: `images/projects/black-soffit-metal-fascia/01.webp` through `03.webp` and thumbnail variants
- Create: `images/projects/modern-soffit-ceiling/01.webp` through `03.webp` and thumbnail variants
- Create: `images/projects/commercial-interior-metal-panels/01.webp` through `06.webp` and thumbnail variants
- Create: `images/projects/covered-patio-soffit-fascia/01.webp` through `03.webp` and thumbnail variants

- [ ] **Step 1: Copy only the selected originals non-destructively into a session staging directory**

  Use these photo groups, excluding byte-identical duplicates and phone/video captures:

  ```text
  white-residential-soffit: q.jpeg; 10.51.52 AM (1), (2), (3); 11.38.30 AM
  black-soffit-metal-fascia: 10.51.52 AM (4), (5); 11.02.31 AM (4)
  modern-soffit-ceiling: 11.02.30 AM; 11.02.31 AM (8), (9)
  commercial-interior-metal-panels: 11.03.31 AM (1), (2), (3), (4), (5), (8)
  covered-patio-soffit-fascia: 11.34.49 AM11; 11.34.50 AM; 11.34.50 AM12
  ```

- [ ] **Step 2: Make conservative, non-generative derivatives**

  Use a deterministic conversion pipeline: orient from EXIF, correct exposure/white balance only when needed, and crop only to eliminate non-product clutter. Keep the physical material, building geometry, lights, and sky untouched.

  ```powershell
  ffmpeg -i source.jpeg -vf "scale='min(1920,iw)':-2" -c:v libwebp -q:v 88 full.webp
  ffmpeg -i source.jpeg -vf "scale=720:-2:force_original_aspect_ratio=decrease,pad=720:540:(ow-iw)/2:(oh-ih)/2" -c:v libwebp -q:v 82 thumb.webp
  ```

- [ ] **Step 3: Inspect every derivative at full size and reject artifacts**

  Verify no perspective distortion, altered materials, oversharpening, or visible source-app UI remains. Keep only visual improvements that could have come from ordinary photo editing.

- [ ] **Step 4: Commit the finished image assets**

  ```bash
  git add images/projects
  git commit -m "assets: add curated soffit and fascia galleries"
  ```

### Task 2: Add the five project galleries

**Files:**
- Create: `projects/white-residential-soffit.html`
- Create: `projects/black-soffit-metal-fascia.html`
- Create: `projects/modern-soffit-ceiling.html`
- Create: `projects/commercial-interior-metal-panels.html`
- Create: `projects/covered-patio-soffit-fascia.html`

- [ ] **Step 1: Copy the established gallery page structure, not a visual approximation**

  Use `projects/mobile-home-metal-siding.html` as the compact source template. Every image button must include `data-full`, responsive `srcset` where available, an accurate visual `alt`, width/height, and lazy loading after the hero image.

- [ ] **Step 2: Implement consistent descriptive copy**

  Use neutral titles and copy, because no confirmed owner, address, or city has been supplied:

  ```text
  White Residential Soffit — Residential • South Florida — Aluminum soffit and matching white fascia captured across the finished eaves.
  Black Soffit & Metal Fascia — Residential • South Florida — Deep-black vented soffit paired with crisp metal fascia along the roofline.
  Modern Soffit Ceiling — Residential • South Florida — Clean dark soffit ceiling panels with integrated recessed lighting.
  Commercial Interior Metal Panels — Commercial • South Florida — Finished interior metal ceiling and wall-panel details in a commercial setting.
  Covered Patio Soffit & Fascia — Residential • South Florida — A covered outdoor area finished with dark metal soffit and fascia.
  ```

  Add English and Spanish translations through the existing `translatable`, `data-en`, and `data-es` pattern. The Spanish product label is `Fascia Metálica`.

- [ ] **Step 3: Add page-level search metadata**

  For each page add a canonical URL, Open Graph title/description/image, and an `ImageGallery` JSON-LD object whose name and description match the visible title and copy.

- [ ] **Step 4: Commit the gallery pages**

  ```bash
  git add projects
  git commit -m "feat: add new soffit and fascia project pages"
  ```

### Task 3: Add taxonomy filters and all project cards

**Files:**
- Modify: `projects.html:13,133-225,JavaScript footer`

- [ ] **Step 1: Update portfolio metadata and add the filter control**

  Change `numberOfItems` to `10`; append the five new canonical project URLs to `itemListElement`; update the description to name Metal Fascia. Above the grid, add an accessible button group with `data-filter` values `all`, `soffit`, `siding`, and `fascia`.

  ```html
  <div class="flex flex-wrap gap-3 mb-10" aria-label="Filter projects by product">
    <button type="button" class="project-filter is-active" data-filter="all" aria-pressed="true">All Projects</button>
    <button type="button" class="project-filter" data-filter="soffit" aria-pressed="false">Soffit</button>
    <button type="button" class="project-filter" data-filter="siding" aria-pressed="false">Metal Siding</button>
    <button type="button" class="project-filter" data-filter="fascia" aria-pressed="false">Metal Fascia</button>
  </div>
  ```

- [ ] **Step 2: Add `data-products` to all ten project cards and append new cards**

  Existing cards receive truthful values based on visible labels: facade `siding`; modern exterior `siding soffit fascia`; wood-look residence `siding soffit`; hangar `siding`; mobile home `siding`. New cards use: white residence `soffit fascia`; black residence `soffit fascia`; modern ceiling `soffit`; commercial interior `soffit`; patio `soffit fascia`.

- [ ] **Step 3: Add a deterministic filter implementation and empty state**

  ```js
  document.querySelectorAll('.project-filter').forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      document.querySelectorAll('.project-filter').forEach((item) => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      let count = 0;
      document.querySelectorAll('[data-project-card]').forEach((card) => {
        const visible = filter === 'all' || card.dataset.products.split(' ').includes(filter);
        card.hidden = !visible;
        if (visible) count += 1;
      });
      document.getElementById('projectFilterEmpty').hidden = count !== 0;
    });
  });
  ```

- [ ] **Step 4: Commit taxonomy UI and content**

  ```bash
  git add projects.html
  git commit -m "feat: filter portfolio by soffit siding and fascia"
  ```

### Task 4: Update discoverability and validate the local site

**Files:**
- Modify: `sitemap.xml`
- Modify: `assets/css/site.css` and `assets/css/projects.css` only through `npm run build:css` if the filter utilities introduce new Tailwind classes

- [ ] **Step 1: Add the five canonical project URLs to the sitemap**

  Include exactly the five pages created in Task 2; do not add raw image URLs, staging files, or any source JPEG.

- [ ] **Step 2: Build CSS and start a local server**

  ```bash
  npm run build:css
  npx serve -l 4173 .
  ```

- [ ] **Step 3: Run production-equivalent browser checks**

  Visit `/projects`, each of the ten galleries, and `/sitemap.xml`. On desktop and a 390px mobile viewport: test every filter, language toggle, card navigation, lightbox opening, Escape, and arrow-key navigation. Confirm no failed resources, no console errors, and no horizontal overflow.

- [ ] **Step 4: Commit final site metadata and generated CSS**

  ```bash
  git add sitemap.xml assets/css/site.css assets/css/projects.css
  git commit -m "chore: update portfolio sitemap and styles"
  ```

### Task 5: Prepare approval evidence without publishing

**Files:**
- Modify: `docs/superpowers/specs/2026-09-23-portfolio-product-filters-design.md`

- [ ] **Step 1: Record final published-candidate inventory in the design record**

  Update the selection table with resulting project folder names and final photo counts, then add local verification results.

- [ ] **Step 2: Commit the audit record**

  ```bash
  git add docs/superpowers/specs/2026-09-23-portfolio-product-filters-design.md
  git commit -m "docs: record portfolio curation verification"
  ```

- [ ] **Step 3: Request publication approval**

  Present screenshots and the branch diff. Do not push to `main` or trigger Hostinger auto-deploy until Julio gives explicit approval for publication.


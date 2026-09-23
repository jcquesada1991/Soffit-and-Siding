# Reliable Project Filters Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make each portfolio filter visibly show only matching projects, while keeping matching projects first in DOM order for robust fallback behavior.

**Architecture:** Keep the existing category metadata on each `data-project-card`. Add a page-scoped CSS rule with greater specificity than Tailwind's `.block` utility so the semantic `hidden` attribute reliably controls layout. The handler re-appends matching cards first and non-matching cards afterward before setting their hidden state.

**Tech Stack:** Static HTML, vanilla JavaScript, Tailwind-generated CSS, Playwright browser verification.

---

### Task 1: Make hidden project cards visually hidden

**Files:**
- Modify: `projects.html:64,288`

- [ ] **Step 1: Verify the production failure is reproducible**

Run: `playwright-cli -s=filters open https://soffitandsidingmiami.com/projects`, then click `[data-filter='soffit']` and evaluate `JSON.stringify([...document.querySelectorAll('[data-project-card]')].map(card => ({hidden: card.hidden, display: getComputedStyle(card).display})))`.

Expected: cards that are `hidden: true` still report `display: "block"` because the Tailwind `.block` class overrides the browser's default hidden rule.

- [ ] **Step 2: Add the minimal visual override**

Add this page-scoped CSS alongside the existing filter styles in `projects.html`:

```css
[data-project-card][hidden] {
  display: none !important;
}
```

- [ ] **Step 3: Make category ordering deterministic**

Replace the final one-line filter script in `projects.html` with this handler:

```html
<script>
  const filterButtons = document.querySelectorAll('.project-filter');
    const projectGrid = projectCards[0]?.parentElement;
  const projectCards = Array.from(document.querySelectorAll('[data-project-card]'));
  const emptyState = document.getElementById('projectFilterEmpty');

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      const matching = projectCards.filter((card) => filter === 'all' || card.dataset.products.split(' ').includes(filter));
      const nonMatching = projectCards.filter((card) => !matching.includes(card));

      [...matching, ...nonMatching].forEach((card) => projectGrid.appendChild(card));
      projectCards.forEach((card) => { card.hidden = !matching.includes(card); });
      filterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      emptyState.hidden = matching.length !== 0;
    });
  });
</script>
```

- [ ] **Step 4: Verify each filter in the local static site**

Serve the worktree with `python -m http.server 4173`, then use Playwright to assert the visible card counts: All Projects = 10, Soffit = 7, Metal Siding = 5, Metal Fascia = 4. For each selected filter, assert every non-matching card has computed `display: "none"` and the first visible card contains the selected product value.

- [ ] **Step 5: Verify responsive visual behavior**

Capture screenshots at 1440×1000 and 390×844 after selecting Soffit and Metal Fascia. Confirm that only matching cards appear, controls remain usable, and no blank card gaps remain.

- [ ] **Step 6: Commit**

```bash
git add projects.html docs/superpowers/plans/2026-09-23-reliable-project-filters.md
git commit -m "fix: make portfolio filters reliably hide cards"
```

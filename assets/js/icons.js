(() => {
  const paths = {
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    language: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',
    arrow_forward: '<path d="M5 12h14M14 7l5 5-5 5"/>',
    arrow_back: '<path d="M19 12H5M10 7l-5 5 5 5"/>',
    arrow_downward: '<path d="M12 4v16M7 15l5 5 5-5"/>',
    chevron_left: '<path d="m15 18-6-6 6-6"/>',
    chevron_right: '<path d="m9 18 6-6-6-6"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
    construction: '<path d="m14 6 4-4 4 4-4 4M3 21l8-8M5 7l12 12M3 5l2-2 16 16-2 2z"/>',
    description: '<path d="M6 3h8l4 4v14H6zM14 3v5h5M9 13h6M9 17h6"/>',
    grid_view: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
    view_column: '<rect x="3" y="4" width="18" height="16"/><path d="M9 4v16M15 4v16"/>',
    local_shipping: '<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
    precision_manufacturing: '<path d="M4 21v-7l5-3 3 2 4-3 4 3v8zM8 21v-4h8v4M8 7a4 4 0 1 1 8 0"/>',
    verified: '<path d="m12 2 3 2 4-.2.8 3.8L22 11l-2.2 3.4-.8 3.8-4-.2-3 2-3-2-4 .2-.8-3.8L2 11l2.2-3.4.8-3.8 4 .2z"/><path d="m8 11 2.5 2.5L16 8"/>',
    workspace_premium: '<circle cx="12" cy="9" r="6"/><path d="m8 14-1 8 5-3 5 3-1-8M9 9l2 2 4-4"/>',
    speed: '<path d="M4 17a9 9 0 1 1 16 0M12 17l5-7"/><path d="M7 17h10"/>',
    verified_user: '<path d="M12 3 20 6v6c0 5-3.4 8-8 9-4.6-1-8-4-8-9V6z"/><path d="m8 12 2.5 2.5L16 9"/>',
    shield: '<path d="M12 3 20 6v6c0 5-3.4 8-8 9-4.6-1-8-4-8-9V6z"/>',
    bolt: '<path d="m13 2-8 12h7l-1 8 8-12h-7z"/>',
    check_circle: '<circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/>',
    mail: '<rect x="3" y="5" width="18" height="14"/><path d="m3 7 9 6 9-6"/>'
  };

  const render = (element) => {
    const name = (element.firstElementChild?.tagName === 'svg' ? element.dataset.icon : element.textContent).trim();
    if (!paths[name]) return;
    if (element.dataset.icon === name && element.firstElementChild?.tagName === 'svg') return;
    element.dataset.icon = name;
    element.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
  };

  const renderAll = (root = document) => root.querySelectorAll?.('.material-symbols-outlined').forEach(render);
  document.addEventListener('DOMContentLoaded', () => {
    renderAll();
    new MutationObserver((mutations) => mutations.forEach((mutation) => {
      if (mutation.target.classList?.contains('material-symbols-outlined')) render(mutation.target);
      mutation.addedNodes.forEach((node) => { if (node.nodeType === 1) renderAll(node); });
    })).observe(document.body, { childList: true, subtree: true, characterData: true });
  });
})();

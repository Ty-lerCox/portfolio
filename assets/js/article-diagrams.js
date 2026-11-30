async function renderDiagrams() {
  if (!window.mermaid) return;
  window.mermaid.initialize({ startOnLoad: false, theme: 'dark', suppressErrorRendering: true });
  const sources = document.querySelectorAll('.article-body .language-mermaid');
  for (const [index, source] of sources.entries()) {
    const wrapper = source.closest('.highlighter-rouge, pre') || source;
    try {
      const { svg } = await window.mermaid.render('article-diagram-' + index, source.textContent.trim());
      const diagram = document.createElement('div');
      diagram.className = 'article-diagram';
      diagram.innerHTML = svg;
      const drawing = diagram.querySelector('svg');
      drawing.style.minWidth = Math.ceil(drawing.viewBox.baseVal.width * 0.9) + 'px';
      diagram.tabIndex = 0;
      diagram.setAttribute('role', 'region');
      diagram.setAttribute('aria-label', 'Scrollable diagram');
      wrapper.replaceWith(diagram);
    } catch {
      // The original diagram source remains readable if rendering fails.
    }
  }
}

renderDiagrams();

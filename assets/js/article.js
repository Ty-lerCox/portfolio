const article = document.querySelector('.article-body');
const contents = document.querySelector('.article-contents');
const headings = article.querySelectorAll('h2[id]');

if (contents && headings.length > 1) {
  for (const heading of headings) {
    const link = document.createElement('a');
    link.href = '#' + encodeURIComponent(heading.id);
    link.textContent = heading.textContent;
    contents.querySelector('nav').append(link);
  }
  contents.querySelector('details').open = matchMedia('(min-width: 55rem)').matches;
  contents.hidden = false;
}

const viewer = document.querySelector('.image-viewer');
if (typeof viewer.showModal === 'function') {
  const enlarged = viewer.querySelector('img');
  for (const image of document.querySelectorAll('.article-image img, .article-body img')) {
    let link = image.closest('a');
    if (link && link.href !== image.src) continue;
    if (!link) {
      link = document.createElement('a');
      link.href = image.src;
      image.replaceWith(link);
      link.append(image);
    }
    link.setAttribute('aria-label', image.alt ? 'Enlarge ' + image.alt : 'Enlarge article image');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.shiftKey || event.altKey || event.metaKey) return;
      event.preventDefault();
      enlarged.src = image.src;
      enlarged.alt = image.alt;
      viewer.showModal();
    });
  }
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
}

if (navigator.clipboard) {
  function enableCopy(button, getText) {
    const label = button.textContent;
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(getText());
        button.textContent = 'Copied';
      } catch {
        button.textContent = 'Copy unavailable';
      }
      window.setTimeout(() => { button.textContent = label; }, 1800);
    });
    button.hidden = false;
  }

  const copyLink = document.querySelector('#copy-article');
  enableCopy(copyLink, () => location.href);
  for (const block of article.querySelectorAll('div.highlighter-rouge')) {
    if (block.classList.contains('language-mermaid')) continue;
    const code = block.querySelector('.rouge-code') || block.querySelector('code');
    if (!code) continue;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'copy-code';
    button.textContent = 'Copy code';
    block.prepend(button);
    enableCopy(button, () => code.textContent);
  }
}

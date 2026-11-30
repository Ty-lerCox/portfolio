const field = document.querySelector('#writing-search');
const result = document.querySelector('#writing-result');
const years = document.querySelectorAll('.writing-year');

field.closest('label').hidden = false;

function updateWritingList() {
  const terms = field.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  let total = 0;
  for (const year of years) {
    let matches = 0;
    for (const row of year.querySelectorAll('.writing-row')) {
      const text = row.dataset.index.toLowerCase();
      row.hidden = !terms.every(term => text.includes(term));
      if (!row.hidden) matches++;
    }
    year.hidden = matches === 0;
    total += matches;
  }
  result.textContent = terms.length === 0 ? '' : total === 0
    ? 'No articles match your search.'
    : `${total} matching ${total === 1 ? 'article' : 'articles'}`;
}

field.addEventListener('input', updateWritingList);
updateWritingList();

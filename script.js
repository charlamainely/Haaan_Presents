(() => {
  const files = Array.isArray(window.libraryFiles) ? window.libraryFiles : [];
  const labels = { presentations: 'Presentation', reports: 'Report', writing: 'Writing', public: 'Public file' };
  const symbols = { presentations: '↗', reports: '≡', writing: 'Aa', public: '↓' };
  const grid = document.getElementById('file-grid');
  const empty = document.getElementById('empty-state');
  document.getElementById('nav-count').textContent = files.length;
  document.getElementById('all-count').textContent = files.length;
  document.getElementById('file-total').textContent = `${files.length} ${files.length === 1 ? 'file' : 'files'} & counting`;
  function element(tag, className, text) {
    const node = document.createElement(tag);
    node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function render(category) {
    grid.replaceChildren();
    const selected = files.filter(file => category === 'all' || file.category === category);
    empty.hidden = selected.length > 0;
    empty.querySelector('h3').textContent = files.length ? 'Nothing on this shelf just yet.' : "A little space for what's next.";
    selected.forEach(file => {
      const url = new URL(file.href, window.location.href);
      if (!['http:', 'https:', 'file:'].includes(url.protocol)) return;
      const card = element('a', 'file-card');
      card.href = url.href;
      const preview = element('div', `card-preview ${labels[file.category] ? file.category : 'public'}`);
      preview.setAttribute('aria-hidden', 'true');
      preview.append(element('span', 'card-type', labels[file.category] || 'File'), element('span', 'card-symbol', symbols[file.category] || '↗'));
      const body = element('div', 'card-body');
      body.append(element('h3', '', file.title), element('p', '', file.description || 'Open this file.'));
      const meta = element('div', 'card-meta');
      meta.append(element('span', '', file.date || labels[file.category] || 'File'), element('span', '', 'Open ↗'));
      body.append(meta);
      card.append(preview, body);
      grid.append(card);
    });
  }
  document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    render(button.dataset.category);
  }));
  render('all');
})();

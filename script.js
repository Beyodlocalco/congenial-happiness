(() => {
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  const search = document.querySelector('#market-search');
  if (search) {
    const cards = [...document.querySelectorAll('.product-card')];
    const stores = [...document.querySelectorAll('.store-card')];
    const chips = [...document.querySelectorAll('.filter-chip')];
    const labels = { home: 'HOME & LIVING', gifts: 'GIFTS & GOODS', wellness: 'WELLNESS & CARE', pantry: 'PANTRY & TABLE' };
    cards.forEach((card, index) => {
      const category = card.querySelector('.item-category');
      const number = card.querySelector('.item-number');
      if (category) category.textContent = labels[card.dataset.category] || 'LOCAL FIND';
      if (number) number.textContent = String(index + 1).padStart(2, '0');
    });
    const noResults = document.querySelector('#no-results');
    const params = new URLSearchParams(location.search);
    let activeFilter = params.get('category') || 'all';
    const normalize = value => value.toLowerCase().trim();
    function update() {
      const query = normalize(search.value);
      let shown = 0;
      cards.forEach(card => {
        const matches = (activeFilter === 'all' || card.dataset.category === activeFilter) && (!query || normalize(card.textContent + ' ' + card.dataset.search).includes(query));
        card.hidden = !matches;
        if (matches) shown++;
      });
      stores.forEach(store => { store.hidden = !!query && !normalize(store.textContent + ' ' + store.dataset.search).includes(query); });
      noResults.hidden = shown !== 0;
      chips.forEach(chip => chip.classList.toggle('active', chip.dataset.filter === activeFilter));
    }
    chips.forEach(chip => chip.addEventListener('click', () => { activeFilter = chip.dataset.filter; update(); }));
    search.addEventListener('input', update);
    update();
  }
  const form = document.querySelector('#apply-form');
  if (form) form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const content = [...new FormData(form)].map(([label, value]) => `${label}: ${value}`).join('\n');
    const status = document.querySelector('#form-status');
    try {
      await navigator.clipboard.writeText(`Hello Beyond Local!\n\n${content}`);
      status.textContent = 'Your introduction is copied. Open Instagram and paste it into a message to @beyondlocal.co.';
    } catch {
      status.textContent = 'Your introduction is ready. Copy the form details and send them to @beyondlocal.co on Instagram.';
    }
  });
})();

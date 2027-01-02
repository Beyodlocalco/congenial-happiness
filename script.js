(() => {
  if (!document.querySelector('.skip-link')) { const skip = document.createElement('a'); skip.className = 'skip-link'; skip.href = '#main'; skip.textContent = 'Skip to content'; document.body.prepend(skip); }
  const footerLinks = document.querySelector('.site-footer .footer-links');
  if (footerLinks && !footerLinks.querySelector('a[href="privacy.html"]')) { [['Privacy','privacy.html'],['Terms','terms.html'],['Cookies','cookies.html'],['Refunds','refunds.html'],['Accessibility','accessibility.html']].forEach(([label,href]) => { const a=document.createElement('a'); a.href=href; a.textContent=label; footerLinks.append(a); }); }
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealTargets = document.querySelectorAll('.local-favorites,.home-manifesto,.local-stores,.home-instagram,.join-strip');
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    revealTargets.forEach(section => { section.classList.add('reveal-on-scroll'); observer.observe(section); });
  }
  const heroImage = document.querySelector('.cinema-hero > img');
  if (heroImage && !reduceMotion) {
    let frame = 0;
    window.addEventListener('scroll', () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const hero = heroImage.closest('.cinema-hero');
        if (hero) heroImage.style.transform = `translateY(${Math.min(window.scrollY * 0.12, 56)}px) scale(1.04)`;
        frame = 0;
      });
    }, { passive: true });
  }
  const search = document.querySelector('#market-search');
  if (search) {
    const cards = [...document.querySelectorAll('.product-card')];
    const stores = [...document.querySelectorAll('.store-card')];
    const chips = [...document.querySelectorAll('.filter-chip')];
    const labels = { home: 'HOME & LIVING', gifts: 'GIFTS & GOODS', wellness: 'WELLNESS & CARE', pantry: 'PANTRY & TABLE' };
    cards.forEach((card, index) => {
      const category = card.querySelector('.item-category');
      const number = card.querySelector('.item-number');
      if (category && !category.textContent.trim()) category.textContent = labels[card.dataset.category] || 'LOCAL FIND';
      if (number) number.textContent = String(index + 1).padStart(2, '0');
    });
    const noResults = document.querySelector('#no-results');
    const resultsCount = document.querySelector('#results-count');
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
      if (noResults) noResults.hidden = shown !== 0;
      if (resultsCount) resultsCount.textContent = `${shown} ${shown === 1 ? 'local find' : 'local finds'}`;
      chips.forEach(chip => {
        const selected = chip.dataset.filter === activeFilter;
        chip.classList.toggle('active', selected);
        chip.setAttribute('aria-pressed', String(selected));
      });
    }
    chips.forEach(chip => chip.addEventListener('click', () => { activeFilter = chip.dataset.filter; update(); }));
    search.addEventListener('input', update);
    update();
  }
  const form = document.querySelector('#apply-form');
  if (form) form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const content = [...values.entries()].filter(([key]) => key !== 'Consent').map(([label, value]) => `${label}: ${value || 'Not provided'}`).join('\n');
    const message = `Hello Beyond Local!\n\n${content}`;
    const status = document.querySelector('#form-status');
    const fallback = document.querySelector('#copy-fallback');
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(message);
      status.textContent = 'Copied to your device. Nothing was sent. Open Instagram and paste it into a message to @beyondlocal.co.';
      fallback.hidden = true;
    } catch {
      fallback.value = message;
      fallback.hidden = false;
      fallback.focus();
      fallback.select();
      status.textContent = 'Nothing was sent. Your prepared message is shown below; select and copy it if you want to contact @beyondlocal.co on Instagram.';
    }
  });
  // This notice discloses the site's essential-only local preference; it is not consent to optional tracking.
  try {
    if (localStorage.getItem('bl-privacy-notice-dismissed') !== 'yes') {
      const notice = document.createElement('aside');
      notice.className = 'privacy-notice';
      notice.setAttribute('aria-label', 'Privacy and cookies notice');
      notice.innerHTML = '<p><strong>Privacy note</strong> This site uses only an essential local preference when you dismiss this notice. Analytics and advertising tracking are off. <a href="cookies.html">Cookie details</a></p><button type="button" aria-label="Dismiss privacy notice">Got it</button>';
      notice.querySelector('button').addEventListener('click', () => {
        try { localStorage.setItem('bl-privacy-notice-dismissed', 'yes'); } catch {}
        notice.remove();
      });
      document.body.append(notice);
    }
  } catch {}
})();

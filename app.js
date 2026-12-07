// Category filter chips + quick-view book modal
(function () {
  const chips = document.querySelectorAll('.chip[data-filter]');
  const cards = document.querySelectorAll('.book-card');
  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      const f = chip.dataset.filter;
      cards.forEach((card) => {
        card.style.display = (f === 'All' || card.dataset.cat === f) ? 'flex' : 'none';
      });
    });
  });

  const modal = document.getElementById('bookModal');
  if (!modal) return;
  const mCover = document.getElementById('mCover');
  const mCat = document.getElementById('mCat');
  const mTitle = document.getElementById('mTitle');
  const mAuthor = document.getElementById('mAuthor');
  const mPrice = document.getElementById('mPrice');
  const mSummary = document.getElementById('mSummary');
  const mClose = document.getElementById('mClose');

  function openModal(card) {
    mCover.src = card.dataset.cover;
    mCover.alt = card.dataset.title + ' cover';
    mCat.textContent = card.dataset.cat;
    mTitle.textContent = card.dataset.title;
    mAuthor.textContent = 'by ' + card.dataset.author;
    mPrice.textContent = card.dataset.price;
    mSummary.textContent = card.dataset.summary;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  }
  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  cards.forEach((card) => {
    card.addEventListener('click', () => openModal(card));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(card); }
    });
  });
  mClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
})();

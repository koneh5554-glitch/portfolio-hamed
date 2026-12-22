document.addEventListener('DOMContentLoaded', () => {
  // Thème clair / sombre
  const themeToggle = document.getElementById('themeToggle');
  if (localStorage.getItem('theme') === 'light') {
    document.body.classList.add('light-mode');
    if (themeToggle) themeToggle.textContent = '☀️';
  }
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('light-mode');
      const isLight = document.body.classList.contains('light-mode');
      localStorage.setItem('theme', isLight ? 'light' : 'dark');
      themeToggle.textContent = isLight ? '☀️' : '🌙';
    });
  }

  // Bouton langue FR / EN
  const langToggle = document.getElementById('langToggle');
  if (langToggle) {
    const savedLang = localStorage.getItem('lang') || 'FR';
    langToggle.textContent = savedLang;
    langToggle.addEventListener('click', () => {
      const next = langToggle.textContent === 'FR' ? 'EN' : 'FR';
      langToggle.textContent = next;
      localStorage.setItem('lang', next);
    });
  }

  // Menu mobile
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  // Filtrage des projets (projets.php)
  const filterButtons = document.querySelectorAll('[data-filter]');
  const searchInput = document.getElementById('projectSearch');
  const projectCards = document.querySelectorAll('.project-item');
  const resultCount = document.getElementById('resultCount');

  function filterProjects() {
    if (!projectCards.length) return;
    const activeBtn = document.querySelector('[data-filter].btn-gold');
    const activeCat = activeBtn ? activeBtn.getAttribute('data-filter') : 'all';
    const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
    let visible = 0;

    projectCards.forEach((card) => {
      const cat = card.getAttribute('data-category');
      const text = card.getAttribute('data-search').toLowerCase();
      const matchCat = activeCat === 'all' || cat === activeCat;
      const matchQuery = !query || text.includes(query);

      if (matchCat && matchQuery) {
        card.style.display = 'flex';
        visible++;
      } else {
        card.style.display = 'none';
      }
    });

    if (resultCount) {
      resultCount.textContent = `${visible} projet(s) trouvé(s)`;
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => {
        b.classList.remove('btn-gold');
        b.classList.add('btn-outline');
      });
      btn.classList.remove('btn-outline');
      btn.classList.add('btn-gold');
      filterProjects();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', filterProjects);
  }

  // Copie email (contact.php)
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const email = copyBtn.getAttribute('data-email');
      navigator.clipboard.writeText(email).then(() => {
        const original = copyBtn.textContent;
        copyBtn.textContent = 'Copié !';
        setTimeout(() => { copyBtn.textContent = original; }, 2000);
      });
    });
  }

  // Formulaire de contact AJAX (contact.php)
  const contactForm = document.getElementById('contactForm');
  const formAlert = document.getElementById('formAlert');
  if (contactForm && formAlert) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Envoi en cours...';

      try {
        const formData = new FormData(contactForm);
        const res = await fetch('contact_process.php', {
          method: 'POST',
          body: formData
        });
        const data = await res.json();

        formAlert.style.display = 'block';
        if (data.success) {
          formAlert.style.background = 'rgba(16, 185, 129, 0.12)';
          formAlert.style.border = '1px solid rgba(16, 185, 129, 0.35)';
          formAlert.style.color = '#6ee7b7';
          formAlert.textContent = data.message;
          contactForm.reset();
        } else {
          formAlert.style.background = 'rgba(244, 63, 94, 0.12)';
          formAlert.style.border = '1px solid rgba(244, 63, 94, 0.35)';
          formAlert.style.color = '#fda4af';
          formAlert.textContent = data.message || 'Une erreur est survenue.';
        }
      } catch (err) {
        formAlert.style.display = 'block';
        formAlert.style.background = 'rgba(244, 63, 94, 0.12)';
        formAlert.style.border = '1px solid rgba(244, 63, 94, 0.35)';
        formAlert.style.color = '#fda4af';
        formAlert.textContent = 'Erreur réseau. Vous pouvez écrire directement à hamed.kone24@inphb.ci.';
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Envoyer le message';
      }
    });
  }
});

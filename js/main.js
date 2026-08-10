document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // THEME SWITCHER — DEFAULT: LIGHT
  // ==========================================
  const themeToggle = document.getElementById('theme-toggle');
  const htmlElement = document.documentElement;

  const savedTheme = localStorage.getItem('theme');

  // Default is LIGHT. Only use dark if explicitly saved.
  if (savedTheme === 'dark') {
    htmlElement.setAttribute('data-theme', 'dark');
  } else {
    htmlElement.setAttribute('data-theme', 'light');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = htmlElement.getAttribute('data-theme');
      if (currentTheme === 'light') {
        htmlElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
      } else {
        htmlElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
      }
    });
  }

  // ==========================================
  // HEADER SCROLL EFFECT
  // ==========================================
  const header = document.getElementById('site-header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  // ==========================================
  // RESPONSIVE MOBILE MENU
  // ==========================================
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
      document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });

    // Close menu when any nav link is clicked
    document.querySelectorAll('.UnderlineNav-item').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
      });
    });

    // Close menu on outside click
    document.addEventListener('click', (e) => {
      if (navLinks.classList.contains('open') && !navLinks.contains(e.target) && !hamburger.contains(e.target)) {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

  // ==========================================
  // SCROLL ANIMATIONS (IntersectionObserver)
  // ==========================================
  const animatedEls = document.querySelectorAll('.fade-in-up');
  if (animatedEls.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    animatedEls.forEach(el => observer.observe(el));
  } else {
    // Fallback: show all immediately
    animatedEls.forEach(el => el.classList.add('visible'));
  }

  // ==========================================
  // DYNAMIC SEARCH & FILTERING (BLOG & PORTFOLIO)
  // ==========================================
  const searchInput = document.getElementById('search-input');
  const filterTabs = document.querySelectorAll('.filter-tab');
  const cards = document.querySelectorAll('.project-card, .post-card');
  const noResults = document.getElementById('no-results');
  const loadMoreBtn = document.getElementById('load-more-btn');

  let currentCategory = 'all';
  let searchQuery = '';

  function filterItems() {
    let visibleCount = 0;

    cards.forEach(card => {
      const isSimulatedHidden = card.classList.contains('simulated-hidden');

      const titleEl = card.querySelector('.project-title, .post-title');
      const descEl = card.querySelector('.project-description, .post-excerpt');

      const title = titleEl ? titleEl.textContent.toLowerCase() : '';
      const desc = descEl ? descEl.textContent.toLowerCase() : '';

      let tags = [];
      card.querySelectorAll('.project-tech-tag, .service-tag, .post-category-badge, .project-badge').forEach(tag => {
        tags.push(tag.textContent.toLowerCase());
      });

      const cardCategory = (card.getAttribute('data-category') || '').toLowerCase();

      const matchesCategory = currentCategory === 'all' || cardCategory === currentCategory;
      const matchesSearch = !searchQuery || title.includes(searchQuery) || desc.includes(searchQuery) || tags.some(t => t.includes(searchQuery));

      if (matchesCategory && matchesSearch && !isSimulatedHidden) {
        card.style.display = 'flex';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    if (noResults) {
      noResults.style.display = visibleCount === 0 ? 'block' : 'none';
    }
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      filterItems();
    });
  }

  if (filterTabs.length > 0) {
    filterTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        filterTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        currentCategory = tab.getAttribute('data-filter').toLowerCase();
        filterItems();
      });
    });
  }

  // ==========================================
  // LOAD MORE (BLOG)
  // ==========================================
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      loadMoreBtn.disabled = true;
      loadMoreBtn.textContent = 'Carregando...';

      setTimeout(() => {
        const hiddenArticles = document.querySelectorAll('.post-card.simulated-hidden');
        if (hiddenArticles.length > 0) {
          hiddenArticles.forEach(article => {
            article.classList.remove('simulated-hidden');
            filterItems();
          });
          loadMoreBtn.style.display = 'none';
        } else {
          loadMoreBtn.textContent = 'Todos os posts carregados';
        }
      }, 800);
    });
  }
});

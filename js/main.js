document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // THEME SWITCHER (CLARO / ESCURO)
  // ==========================================
  const themeToggle = document.getElementById('theme-toggle');
  const htmlElement = document.documentElement;
  
  // Check local storage or system preferences
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  
  if (savedTheme === 'light' || (!savedTheme && systemPrefersLight)) {
    htmlElement.setAttribute('data-theme', 'light');
  } else {
    htmlElement.setAttribute('data-theme', 'dark');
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
  // RESPONSIVE MOBILE MENU
  // ==========================================
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
    });
    
    // Close menu when link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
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
      // Ignore load-more posts if they are currently marked as simulated-hidden
      const isSimulatedHidden = card.classList.contains('simulated-hidden');
      
      const title = card.querySelector('.project-title, .post-title').textContent.toLowerCase();
      const desc = card.querySelector('.project-description, .post-excerpt') ? card.querySelector('.project-description, .post-excerpt').textContent.toLowerCase() : '';
      
      let tags = [];
      card.querySelectorAll('.project-tag, .post-category, .post-tag').forEach(tag => {
        tags.push(tag.textContent.toLowerCase());
      });
      
      const cardCategory = card.getAttribute('data-category') ? card.getAttribute('data-category').toLowerCase() : '';
      
      // Match category
      const matchesCategory = currentCategory === 'all' || cardCategory === currentCategory;
      
      // Match query
      const matchesSearch = title.includes(searchQuery) || 
                            desc.includes(searchQuery) || 
                            tags.some(tag => tag.includes(searchQuery));
      
      if (matchesCategory && matchesSearch && !isSimulatedHidden) {
        card.style.display = 'flex';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });
    
    // Toggle No Results warning
    if (noResults) {
      if (visibleCount === 0) {
        noResults.style.display = 'block';
      } else {
        noResults.style.display = 'none';
      }
    }
  }

  // Search input listener
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      filterItems();
    });
  }

  // Category filter click listener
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
  // LOAD MORE SIMULATION (BLOG FEED)
  // ==========================================
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      loadMoreBtn.disabled = true;
      loadMoreBtn.textContent = 'Carregando...';
      
      setTimeout(() => {
        // Reveal hidden articles
        const hiddenArticles = document.querySelectorAll('.post-card.simulated-hidden');
        
        if (hiddenArticles.length > 0) {
          hiddenArticles.forEach(article => {
            article.classList.remove('simulated-hidden');
            // If they match current filter, display them
            filterItems();
          });
          
          loadMoreBtn.style.display = 'none'; // Hide button after loading everything
        } else {
          loadMoreBtn.textContent = 'Todos os posts carregados';
        }
      }, 1000);
    });
  }
});

// ══════════════════════════════════════
//  CARE PHARMA — script.js
//  Day 5: Full Build
// ══════════════════════════════════════


// ── 1. DATE DISPLAY ──
const dateElement = document.getElementById('headerDate');
if (dateElement) {
  const today = new Date();
  const options = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  };
  dateElement.textContent = today.toLocaleDateString('en-GB', options);
}


// ── 2. GRAB ELEMENTS ──
const navLinks    = document.querySelectorAll('.nav-link');
const articles    = document.querySelectorAll('article');
const searchInput = document.getElementById('searchInput');
const countNumber = document.getElementById('countNumber');
const emptyState  = document.getElementById('emptyState');
const hamburger   = document.getElementById('hamburger');
const siteNav     = document.getElementById('siteNav');


// ── 3. STATE ──
let currentCategory = 'all';
let currentSearch   = '';


// ── 4. FILTER FUNCTION ──
function filterArticles() {
  let visibleCount = 0;

  articles.forEach(function(article) {
    const category = article.dataset.category;
    const keywords = article.dataset.keywords || '';
    const title    = article.querySelector('h3').textContent.toLowerCase();
    const body     = article.querySelector('.article-excerpt') ?
                     article.querySelector('.article-excerpt').textContent.toLowerCase() : '';
    const catLabel = article.querySelector('.category').textContent.toLowerCase();
    const search   = currentSearch.toLowerCase();

    const categoryMatch =
      currentCategory === 'all' ||
      category === currentCategory;

    const searchMatch =
      search === '' ||
      title.includes(search) ||
      body.includes(search) ||
      catLabel.includes(search) ||
      keywords.includes(search);

    if (categoryMatch && searchMatch) {
      article.classList.remove('hidden');
      visibleCount++;
    } else {
      article.classList.add('hidden');
    }
  });

  countNumber.textContent = visibleCount;

  if (visibleCount === 0) {
    emptyState.style.display = 'block';
  } else {
    emptyState.style.display = 'none';
  }
}


// ── 5. NAV CLICK HANDLER ──
navLinks.forEach(function(link) {
  link.addEventListener('click', function(event) {
    event.preventDefault();

    navLinks.forEach(function(l) { l.classList.remove('active'); });
    this.classList.add('active');
    currentCategory = this.dataset.category;

    // Sync mobile search
    const mobileSearch = document.getElementById('searchInputMobile');
    if (mobileSearch) {
      currentSearch = '';
      mobileSearch.value = '';
      if (searchInput) searchInput.value = '';
    }

    filterArticles();

    // Close mobile nav after selection
    if (siteNav) siteNav.classList.remove('open');
    if (hamburger) hamburger.classList.remove('open');

    // Scroll to articles on mobile
    if (window.innerWidth < 768) {
      const grid = document.querySelector('.articles-grid');
      if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


// ── 6. SEARCH HANDLERS ──
function handleSearch(value) {
  currentSearch = value;
  // Sync both search inputs
  if (searchInput) searchInput.value = value;
  const mobileSearch = document.getElementById('searchInputMobile');
  if (mobileSearch) mobileSearch.value = value;
  filterArticles();
}

if (searchInput) {
  searchInput.addEventListener('input', function() {
    handleSearch(this.value);
  });

  searchInput.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
      handleSearch('');
      this.blur();
    }
  });
}

const mobileSearchInput = document.getElementById('searchInputMobile');
if (mobileSearchInput) {
  mobileSearchInput.addEventListener('input', function() {
    handleSearch(this.value);
  });
}


// ── 7. HAMBURGER MENU ──
if (hamburger && siteNav) {
  hamburger.addEventListener('click', function() {
    this.classList.toggle('open');
    siteNav.classList.toggle('open');
  });
}


// ── 8. READ TIME CALCULATOR ──
articles.forEach(function(article) {
  const text      = article.textContent;
  const wordCount = text.trim().split(/\s+/).length;
  const minutes   = Math.ceil(wordCount / 200);

  const categoryEl = article.querySelector('.category');
  if (categoryEl) {
    const readTimeEl = document.createElement('p');
    readTimeEl.classList.add('read-time');
    readTimeEl.textContent = '⏱ ' + minutes + ' min read';
    categoryEl.insertAdjacentElement('afterend', readTimeEl);
  }
});


// ── 9. FOOTER NAV LINKS ──
const footerNavLinks = document.querySelectorAll('.footer-nav');
footerNavLinks.forEach(function(link) {
  link.addEventListener('click', function(event) {
    event.preventDefault();
    const category = this.dataset.category;
    currentCategory = category;

    navLinks.forEach(function(l) { l.classList.remove('active'); });
    const matchingNav = document.querySelector(
      '.nav-link[data-category="' + category + '"]'
    );
    if (matchingNav) matchingNav.classList.add('active');

    filterArticles();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});


// ── 10. SCROLL FADE-IN ANIMATIONS ──
const fadeElements = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

fadeElements.forEach(function(el) {
  observer.observe(el);
});


// ── 11. ARTICLE CLICK — NAVIGATE TO DETAIL PAGE ──
articles.forEach(function(article) {
  article.addEventListener('click', function(event) {
    // Only navigate if they didn't click the read-btn directly
    if (!event.target.classList.contains('read-btn')) {
      const id = this.dataset.id;
      if (id) {
        window.location.href = 'Pages/articles.html?id=' + id;
      }
    }
  });
});


// ── 12. RUN ON LOAD ──
filterArticles();

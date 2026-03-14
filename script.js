// ══════════════════════════════════════
//  CARE PHARMA — script.js
//  Day 4: Filtering, Search, Interactivity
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


// ── 2. GRAB ALL THE ELEMENTS WE NEED ──
const navLinks    = document.querySelectorAll('.nav-link');
const articles    = document.querySelectorAll('article');
const searchInput = document.getElementById('searchInput');
const countNumber = document.getElementById('countNumber');
const emptyState  = document.getElementById('emptyState');


// ── 3. TRACK CURRENT STATE ──
let currentCategory = 'all';
let currentSearch   = '';


// ── 4. THE FILTER FUNCTION ──
function filterArticles() {

  let visibleCount = 0;

  articles.forEach(function(article) {

    const category = article.dataset.category;
    const keywords = article.dataset.keywords || '';
    const title    = article.querySelector('h3').textContent.toLowerCase();
    const body     = article.querySelector('p:not(.category)').textContent.toLowerCase();
    const catLabel = article.querySelector('.category').textContent.toLowerCase();
    const search   = currentSearch.toLowerCase();

    // Check 1: Does this article match the active category?
    const categoryMatch =
      currentCategory === 'all' ||
      category === currentCategory;

    // Check 2: Does this article match the search term?
    // Now searches title, body, category label AND keywords
    const searchMatch =
      search === '' ||
      title.includes(search) ||
      body.includes(search) ||
      catLabel.includes(search) ||
      keywords.includes(search);

    // If BOTH checks pass — show the article
    if (categoryMatch && searchMatch) {
      article.classList.remove('hidden');
      visibleCount++;
    } else {
      article.classList.add('hidden');
    }

  });

  // Update the article counter
  countNumber.textContent = visibleCount;

  // Show or hide the empty state message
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

    navLinks.forEach(function(l) {
      l.classList.remove('active');
    });

    this.classList.add('active');
    currentCategory = this.dataset.category;
    filterArticles();

  });

});


// ── 6. SEARCH HANDLER ──
searchInput.addEventListener('input', function() {
  currentSearch = this.value;
  filterArticles();
});


// ── 7. READ TIME CALCULATOR ──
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


// ── 8. SMOOTH SCROLL FOR NAV LINKS ──
document.querySelector('.articles-grid').scrollIntoView
  !== undefined && navLinks.forEach(function(link) {
  link.addEventListener('click', function() {
    if (window.innerWidth < 768) {
      document.querySelector('.articles-grid').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});


// ── 9. SEARCH INPUT — CLEAR ON ESCAPE ──
searchInput.addEventListener('keydown', function(event) {
  if (event.key === 'Escape') {
    this.value    = '';
    currentSearch = '';
    filterArticles();
    this.blur();
  }
});


// ── 10. RUN FILTER ON PAGE LOAD ──
filterArticles();
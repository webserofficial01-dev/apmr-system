

document.addEventListener('DOMContentLoaded', function() {

  // ============ SET CURRENT YEAR ============
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ============ MOBILE MENU TOGGLE ============
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.querySelector('ul').classList.toggle('active');
      menuToggle.textContent = navMenu.querySelector('ul').classList.contains('active') ? '✕' : '☰';
    });
    // Close menu on link click
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.querySelector('ul').classList.remove('active');
        menuToggle.textContent = '☰';
      });
    });
  }

  // ============ ACTIVE NAV LINK ON SCROLL ============
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  function updateActiveNav() {
    const scrollY = window.pageYOffset + 100;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) link.classList.add('active');
        });
      }
    });
  }

  // ============ NAVBAR SCROLL EFFECT ============
  const navbar = document.getElementById('navbar');
  function handleScroll() {
    if (window.scrollY > 50) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
    updateActiveNav();
    toggleBackToTop();
    animateOnScroll();
    animateCounters();
  }
  window.addEventListener('scroll', handleScroll);

  // ============ SCROLL REVEAL ANIMATION ============
  function animateOnScroll() {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(el => {
      const windowHeight = window.innerHeight;
      const top = el.getBoundingClientRect().top;
      if (top < windowHeight - 80) el.classList.add('active');
    });
  }
  // Initial call
  setTimeout(animateOnScroll, 100);

  // ============ COUNTER ANIMATION ============
  let countersAnimated = false;
  function animateCounters() {
    if (countersAnimated) return;
    const counters = document.querySelectorAll('[data-count]');
    const firstCounter = counters[0];
    if (!firstCounter) return;
    const rect = firstCounter.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      countersAnimated = true;
      counters.forEach(counter => {
        const target = +counter.getAttribute('data-count');
        const duration = 2000;
        const start = performance.now();
        function update(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          counter.textContent = Math.floor(eased * target) + (target >= 100 ? '+' : '+');
          if (progress < 1) requestAnimationFrame(update);
          else counter.textContent = target + '+';
        }
        requestAnimationFrame(update);
      });
    }
  }

  // ============ WORKS FILTER ============
  const filterBtns = document.querySelectorAll('.filter-btn');
  const workCards = document.querySelectorAll('.work-card');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      workCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          card.classList.remove('hide');
          card.style.animation = 'fadeIn 0.5s ease';
        } else {
          card.classList.add('hide');
        }
      });
    });
  });

  // ============ REVIEW SYSTEM (localStorage) ============
  const STORAGE_KEY = 'apmr_reviews';
  const reviewForm = document.getElementById('reviewForm');
  const reviewsList = document.getElementById('reviewsList');
  const formMessage = document.getElementById('formMessage');
  const avgNumber = document.querySelector('.avg-number');
  const avgCount = document.querySelector('.avg-count');

  // Default sample reviews
  const defaultReviews = [
    {
      name: 'Rajesh Kumar',
      rating: 5,
      comment: 'Excellent service! Got my gaming PC built here with amazing performance. A.P. Mohanraj sir is very knowledgeable and gave me the best advice. Highly recommended!',
      date: new Date(Date.now() - 86400000 * 3).toISOString()
    },
    {
      name: 'Priya Sharma',
      rating: 5,
      comment: 'APMR SYSTEM installed 8 CCTV cameras at my shop. The work was professional, neat, and the prices were very reasonable. Mobile app for viewing works perfectly!',
      date: new Date(Date.now() - 86400000 * 7).toISOString()
    },
    {
      name: 'Mohammed Faizal',
      rating: 4,
      comment: 'Got my Samsung phone screen replaced here. Original quality screen used and quick service. Only took 2 hours. Will definitely come back for any tech needs.',
      date: new Date(Date.now() - 86400000 * 14).toISOString()
    },
    {
      name: 'Anita R',
      rating: 5,
      comment: 'Bought a laptop for my daughter\'s online classes. Great price, genuine product, and excellent after-sales support. The owner personally explained everything.',
      date: new Date(Date.now() - 86400000 * 21).toISOString()
    },
    {
      name: 'Suresh Babu',
      rating: 5,
      comment: 'My office computer network was completely setup by APMR SYSTEM. 25 systems connected, Wi-Fi configured, server installed — everything works flawlessly!',
      date: new Date(Date.now() - 86400000 * 30).toISOString()
    }
  ];

  function getReviews() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultReviews));
    return defaultReviews;
  }

  function saveReviews(reviews) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
  }

  function getInitials(name) {
    return name.trim().split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
  }

  function formatDate(iso) {
    const d = new Date(iso);
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  }

  function renderStars(rating) {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  }

  function updateAverageRating(reviews) {
    if (!reviews.length) {
      avgNumber.textContent = '0.0';
      avgCount.textContent = '0 reviews';
      return;
    }
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    const avg = (sum / reviews.length).toFixed(1);
    avgNumber.textContent = avg;
    avgCount.textContent = reviews.length + ' review' + (reviews.length !== 1 ? 's' : '');
  }

  function displayReviews() {
    const reviews = getReviews();
    // Sort newest first
    reviews.sort((a, b) => new Date(b.date) - new Date(a.date));
    updateAverageRating(reviews);
    if (!reviews.length) {
      reviewsList.innerHTML = '<p class="no-reviews">No reviews yet. Be the first to share your experience!</p>';
      return;
    }
    reviewsList.innerHTML = reviews.map(r => `
      <div class="review-card">
        <div class="review-header">
          <div class="reviewer-info">
            <div class="reviewer-avatar">${getInitials(r.name)}</div>
            <div>
              <div class="review-name">${escapeHtml(r.name)}</div>
              <div class="review-date">${formatDate(r.date)}</div>
            </div>
          </div>
          <div class="review-stars">${renderStars(r.rating)}</div>
        </div>
        <div class="review-comment">${escapeHtml(r.comment)}</div>
      </div>
    `).join('');
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  if (reviewForm) {
    reviewForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('reviewerName').value.trim();
      const comment = document.getElementById('reviewComment').value.trim();
      const ratingEl = document.querySelector('input[name="rating"]:checked');

      if (!name || !comment || !ratingEl) {
        formMessage.className = 'form-message error';
        formMessage.textContent = '⚠️ Please fill all fields and select a rating!';
        return;
      }

      const newReview = {
        name,
        rating: parseInt(ratingEl.value),
        comment,
        date: new Date().toISOString()
      };

      const reviews = getReviews();
      reviews.push(newReview);
      saveReviews(reviews);
      displayReviews();
      reviewForm.reset();
      formMessage.className = 'form-message success';
      formMessage.textContent = '✅ Thank you! Your review has been posted successfully.';

      setTimeout(() => {
        formMessage.className = 'form-message';
        formMessage.textContent = '';
      }, 4000);

      // Smooth scroll to reviews
      document.getElementById('reviewsList').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  displayReviews();

  // ============ CONTACT FORM ============
  const contactForm = document.getElementById('contactForm');
  const contactMessage = document.getElementById('contactMessage');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      contactMessage.className = 'form-message success';
      contactMessage.textContent = '✅ Message sent successfully! We will contact you soon.';
      contactForm.reset();
      setTimeout(() => {
        contactMessage.className = 'form-message';
        contactMessage.textContent = '';
      }, 4000);
    });
  }

  // ============ BACK TO TOP BUTTON ============
  const backToTop = document.getElementById('backToTop');
  function toggleBackToTop() {
    if (window.scrollY > 400) backToTop.classList.add('show');
    else backToTop.classList.remove('show');
  }
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ============ SMOOTH SCROLL FOR ANCHOR LINKS ============
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId.length < 2) return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ============ SERVICE CARD RIPPLE EFFECT ============
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(30, 136, 229, 0.08), #fff 50%)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.background = '#fff';
    });
  });

  // ============ INITIAL ANIMATIONS ============
  handleScroll();

  console.log('%c🛠️ APMR SYSTEM Website Loaded Successfully!', 'color: #1e88e5; font-size: 16px; font-weight: bold;');
  console.log('%cOwned by A.P. Mohanraj', 'color: #14467a; font-size: 13px;');
});

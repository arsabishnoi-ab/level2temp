(function() {
  'use strict';

  var HEADER_SHRINK_THRESHOLD = 80;

  // Sticky header shrink on scroll
  var header = document.getElementById('siteHeader');
  if (header) {
    function updateHeader() {
      if (window.scrollY > HEADER_SHRINK_THRESHOLD) {
        header.classList.add('shrink');
      } else {
        header.classList.remove('shrink');
      }
    }
    window.addEventListener('scroll', function() { requestAnimationFrame(updateHeader); }, { passive: true });
    updateHeader();
  }

  // Progress bar (gold line at top)
  var progressBar = document.getElementById('progressBar');
  if (progressBar) {
    function updateProgress() {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var pct = h > 0 ? (window.scrollY / h) * 100 : 0;
      progressBar.style.width = pct + '%';
    }
    window.addEventListener('scroll', function() { requestAnimationFrame(updateProgress); }, { passive: true });
    window.addEventListener('load', updateProgress);
    updateProgress();
  }

  // Parallax on hero (when not carousel)
  var heroMedia = document.getElementById('heroMedia');
  if (heroMedia && !heroMedia.classList.contains('hero-carousel')) {
    heroMedia.classList.add('parallax');
    function parallax() {
      var y = window.scrollY * 0.3;
      heroMedia.style.transform = 'translate3d(0, ' + (y * 0.5) + 'px, 0)';
    }
    window.addEventListener('scroll', function() { requestAnimationFrame(parallax); }, { passive: true });
  }

  // Hero carousel: 5–6 images on main screen, auto-rotate
  var heroSlides = document.querySelectorAll('.hero-slide');
  var heroDots = document.getElementById('heroCarouselDots');
  if (heroSlides.length > 0 && heroDots) {
    var heroCurrent = 0;
    var heroTimer;
    function showHeroSlide(i) {
      heroCurrent = (i + heroSlides.length) % heroSlides.length;
      heroSlides.forEach(function(s, idx) { s.classList.toggle('active', idx === heroCurrent); });
      heroDots.querySelectorAll('span').forEach(function(d, idx) { d.classList.toggle('active', idx === heroCurrent); });
    }
    heroSlides.forEach(function(_, i) {
      var dot = document.createElement('span');
      dot.setAttribute('aria-label', 'Go to image ' + (i + 1));
      dot.addEventListener('click', function() { showHeroSlide(i); });
      heroDots.appendChild(dot);
    });
    heroDots.querySelectorAll('span')[0].classList.add('active');
    heroTimer = setInterval(function() { showHeroSlide(heroCurrent + 1); }, 5000);
  }

  // Mobile nav toggle
  var navToggle = document.getElementById('navToggle');
  var mainNav = document.getElementById('mainNav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function() {
      mainNav.classList.toggle('open');
    });
  }

  // Hero booking bar: link to booking (no prefill on index, handled on booking page from sessionStorage if needed)
  // Room card: auto-cycle through all photos on hover
  var roomCards = document.querySelectorAll('.room-card[data-images]');
  roomCards.forEach(function(card) {
    var wrap = card.querySelector('.room-card-image-wrap');
    if (!wrap) return;
    var imgs = wrap.querySelectorAll('img');
    if (imgs.length < 2) return;
    var primary = imgs[0];
    var secondary = imgs[1];
    if (!secondary.classList.contains('crossfade-img')) return;
    var urlsStr = card.getAttribute('data-images');
    if (!urlsStr) return;
    var urls = urlsStr.split(',').map(function(s) { return s.trim(); }).filter(Boolean);
    if (urls.length < 2) return;
    var idx = 0;
    var interval;
    card.addEventListener('mouseenter', function() {
      secondary.classList.add('active');
      idx = 0;
      primary.style.opacity = '1';
      secondary.style.opacity = '0';
      secondary.setAttribute('src', urls[1]);
      interval = setInterval(function() {
        idx = (idx + 1) % urls.length;
        var nextIdx = (idx + 1) % urls.length;
        var showPrimary = (idx % 2) === 0;
        if (showPrimary) {
          primary.setAttribute('src', urls[idx]);
          primary.style.opacity = '1';
          secondary.style.opacity = '0';
          secondary.setAttribute('src', urls[nextIdx]);
        } else {
          secondary.setAttribute('src', urls[idx]);
          secondary.style.opacity = '1';
          primary.style.opacity = '0';
          primary.setAttribute('src', urls[nextIdx]);
        }
      }, 2500);
    });
    card.addEventListener('mouseleave', function() {
      secondary.classList.remove('active');
      primary.style.opacity = '1';
      secondary.style.opacity = '0';
      primary.setAttribute('src', urls[0]);
      if (interval) clearInterval(interval);
    });
  });

  // Service cards: auto-cycle photos on hover
  var serviceCards = document.querySelectorAll('.service-card[data-images]');
  serviceCards.forEach(function(card) {
    var wrap = card.querySelector('.service-card-images');
    if (!wrap) return;
    var imgs = wrap.querySelectorAll('img');
    if (imgs.length < 2) return;
    var primary = imgs[0];
    var secondary = imgs[1];
    if (!secondary.classList.contains('service-crossfade')) return;
    var urlsStr = card.getAttribute('data-images');
    if (!urlsStr) return;
    var urls = urlsStr.split(',').map(function(s) { return s.trim(); }).filter(Boolean);
    if (urls.length < 2) return;
    var idx = 0;
    var interval;
    card.addEventListener('mouseenter', function() {
      secondary.classList.add('active');
      idx = 0;
      primary.style.opacity = '1';
      secondary.style.opacity = '0';
      secondary.setAttribute('src', urls[1]);
      interval = setInterval(function() {
        idx = (idx + 1) % urls.length;
        var nextIdx = (idx + 1) % urls.length;
        var showPrimary = (idx % 2) === 0;
        if (showPrimary) {
          primary.setAttribute('src', urls[idx]);
          primary.style.opacity = '1';
          secondary.style.opacity = '0';
          secondary.setAttribute('src', urls[nextIdx]);
        } else {
          secondary.setAttribute('src', urls[idx]);
          secondary.style.opacity = '1';
          primary.style.opacity = '0';
          primary.setAttribute('src', urls[nextIdx]);
        }
      }, 2500);
    });
    card.addEventListener('mouseleave', function() {
      secondary.classList.remove('active');
      primary.style.opacity = '1';
      secondary.style.opacity = '0';
      primary.setAttribute('src', urls[0]);
      if (interval) clearInterval(interval);
    });
  });

  // Testimonials carousel: auto-advance every 4s, pause on hover
  var track = document.getElementById('testimonialsTrack');
  if (track) {
    var slides = track.querySelectorAll('.testimonial-slide');
    var total = slides.length;
    var current = 0;
    var timer;
    function goTo(i) {
      current = (i + total) % total;
      track.style.transform = 'translateX(-' + (current * 100) + '%)';
    }
    function next() {
      goTo(current + 1);
    }
    function startTimer() {
      timer = setInterval(next, 4000);
    }
    function stopTimer() {
      if (timer) clearInterval(timer);
    }
    track.parentElement.addEventListener('mouseenter', stopTimer);
    track.parentElement.addEventListener('mouseleave', startTimer);
    startTimer();
  }

  // Map popup (location section)
  var openMapBtn = document.getElementById('openMapBtn');
  var closeMapBtn = document.getElementById('closeMapBtn');
  var mapPopup = document.getElementById('mapPopup');
  if (openMapBtn && mapPopup) {
    openMapBtn.addEventListener('click', function() {
      mapPopup.classList.add('open');
      mapPopup.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  }
  if (closeMapBtn && mapPopup) {
    closeMapBtn.addEventListener('click', function() {
      mapPopup.classList.remove('open');
      mapPopup.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    });
  }
  if (mapPopup) {
    mapPopup.addEventListener('click', function(e) {
      if (e.target === mapPopup) {
        mapPopup.classList.remove('open');
        mapPopup.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      }
    });
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && mapPopup.classList.contains('open')) {
        mapPopup.classList.remove('open');
        mapPopup.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      }
    });
  }

  // Location section: animate when in view
  var locationSection = document.getElementById('location');
  if (locationSection && 'IntersectionObserver' in window) {
    var locObs = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('location-inview');
        }
      });
    }, { rootMargin: '0px 0px -80px 0px', threshold: 0.1 });
    locObs.observe(locationSection);
  } else if (locationSection) {
    locationSection.classList.add('location-inview');
  }
})();

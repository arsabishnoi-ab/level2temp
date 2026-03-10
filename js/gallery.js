(function() {
  'use strict';

  var GALLERY_ITEMS = [
    { src: 'https://images.unsplash.com/photo-1623718649591-311775a30c43?w=600&q=80', category: 'rooms', caption: 'Serenity Lodge' },
    { src: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&q=80', category: 'rooms', caption: 'Room & view' },
    { src: 'https://images.unsplash.com/photo-1564078516393-cf04bd966897?w=600&q=80', category: 'rooms', caption: 'Lodge interior' },
    { src: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=600&q=80', category: 'views', caption: 'Scenic view' },
    { src: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600&q=80', category: 'rooms', caption: 'Bedroom' },
    { src: 'https://images.unsplash.com/photo-1695124566076-9e510f268acf?w=600&q=80', category: 'common', caption: 'Space' },
    { src: 'https://images.unsplash.com/photo-1562438668-bcf0ca6578f0?w=600&q=80', category: 'rooms', caption: 'Room detail' },
    { src: 'https://images.unsplash.com/photo-1623718649591-311775a30c43?w=600&q=80', category: 'views', caption: 'Mountain view' },
    { src: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&q=80', category: 'common', caption: 'Dining area' },
    { src: 'https://images.unsplash.com/photo-1564078516393-cf04bd966897?w=600&q=80', category: 'common', caption: 'Lobby' },
    { src: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=600&q=80', category: 'views', caption: 'Valley view' },
    { src: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600&q=80', category: 'food', caption: 'Breakfast' },
    { src: 'https://images.unsplash.com/photo-1695124566076-9e510f268acf?w=600&q=80', category: 'food', caption: 'Dinner' },
    { src: 'https://images.unsplash.com/photo-1562438668-bcf0ca6578f0?w=600&q=80', category: 'rooms', caption: 'Suite' }
  ];

  var currentFilter = 'all';
  var visibleItems = [];
  var lightboxIndex = 0;

  function renderGallery() {
    var container = document.getElementById('galleryMasonry');
    if (!container) return;
    container.innerHTML = GALLERY_ITEMS.map(function(item, index) {
      var show = currentFilter === 'all' || item.category === currentFilter;
      return '<div class="gallery-item' + (show ? '' : ' filter-hidden') + '" data-category="' + item.category + '" data-index="' + index + '">' +
        '<img src="' + item.src + '" alt="' + (item.caption || '') + '" loading="lazy">' +
        '<p class="gallery-caption">' + (item.caption || '') + '</p></div>';
    }).join('');

    visibleItems = currentFilter === 'all'
      ? GALLERY_ITEMS.slice()
      : GALLERY_ITEMS.filter(function(i) { return i.category === currentFilter; });
  }

  function bindGalleryClicks() {
    var container = document.getElementById('galleryMasonry');
    if (!container) return;
    container.addEventListener('click', function(e) {
      var item = e.target.closest('.gallery-item');
      if (!item || item.classList.contains('filter-hidden')) return;
      var idx = parseInt(item.getAttribute('data-index'), 10);
      openLightbox(idx);
    });
  }

  function openLightbox(index) {
    var item = GALLERY_ITEMS[index];
    if (!item) return;
    var overlay = document.getElementById('galleryLightbox');
    var imgEl = document.getElementById('galleryLightboxImg');
    var counterEl = document.getElementById('galleryLightboxCounter');
    var captionEl = document.getElementById('galleryLightboxCaption');
    if (!overlay || !imgEl) return;

    lightboxIndex = index;
    imgEl.src = item.src;
    imgEl.alt = item.caption || '';
    if (counterEl) counterEl.textContent = (index + 1) + ' / ' + GALLERY_ITEMS.length;
    if (captionEl) captionEl.textContent = item.caption || '';

    overlay.style.display = 'flex';
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (typeof gtag === 'function') gtag('event', 'gallery_opened');
  }

  function closeLightbox() {
    var overlay = document.getElementById('galleryLightbox');
    if (overlay) {
      overlay.style.display = 'none';
      overlay.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  }

  function showLightboxIndex(i) {
    var total = GALLERY_ITEMS.length;
    lightboxIndex = (i + total) % total;
    var item = GALLERY_ITEMS[lightboxIndex];
    var imgEl = document.getElementById('galleryLightboxImg');
    var counterEl = document.getElementById('galleryLightboxCounter');
    var captionEl = document.getElementById('galleryLightboxCaption');
    if (imgEl && item) imgEl.src = item.src;
    if (counterEl) counterEl.textContent = (lightboxIndex + 1) + ' / ' + total;
    if (captionEl) captionEl.textContent = item.caption || '';
  }

  function bindFilters() {
    document.getElementById('galleryFilters').addEventListener('click', function(e) {
      var btn = e.target.closest('button[data-filter]');
      if (!btn) return;
      document.querySelectorAll('#galleryFilters button').forEach(function(b) { b.classList.remove('active'); });
      btn.classList.add('active');
      currentFilter = btn.getAttribute('data-filter');
      renderGallery();
    });
  }

  function bindLightbox() {
    var overlay = document.getElementById('galleryLightbox');
    if (!overlay) return;
    var closeBtn = overlay.querySelector('.lightbox-close');
    var prevBtn = overlay.querySelector('.lightbox-prev');
    var nextBtn = overlay.querySelector('.lightbox-next');
    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    overlay.addEventListener('click', function(e) {
      if (e.target === overlay) closeLightbox();
    });
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') closeLightbox();
      if (overlay.style.display !== 'flex') return;
      if (e.key === 'ArrowLeft') showLightboxIndex(lightboxIndex - 1);
      if (e.key === 'ArrowRight') showLightboxIndex(lightboxIndex + 1);
    });
    if (prevBtn) prevBtn.addEventListener('click', function(e) { e.stopPropagation(); showLightboxIndex(lightboxIndex - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function(e) { e.stopPropagation(); showLightboxIndex(lightboxIndex + 1); });

    var touchStartX = 0;
    overlay.addEventListener('touchstart', function(e) { touchStartX = e.touches[0].clientX; }, { passive: true });
    overlay.addEventListener('touchend', function(e) {
      var dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 50) {
        if (dx > 0) showLightboxIndex(lightboxIndex - 1);
        else showLightboxIndex(lightboxIndex + 1);
      }
    }, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
      renderGallery();
      bindFilters();
      bindGalleryClicks();
      bindLightbox();
    });
  } else {
    renderGallery();
    bindFilters();
    bindGalleryClicks();
    bindLightbox();
  }
})();

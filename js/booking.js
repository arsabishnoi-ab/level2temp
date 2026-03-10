(function() {
  'use strict';

  var ROOMS_DATA = [
    {
      id: 'standard',
      name: 'Standard Room',
      type: 'Standard Room',
      maxGuests: 2,
      pricePerNight: 3500,
      images: [
        'https://images.unsplash.com/photo-1623718649591-311775a30c43?w=800&q=80',
        'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80',
        'https://images.unsplash.com/photo-1564078516393-cf04bd966897?w=800&q=80',
        'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800&q=80',
        'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80',
        'https://images.unsplash.com/photo-1695124566076-9e510f268acf?w=800&q=80',
        'https://images.unsplash.com/photo-1562438668-bcf0ca6578f0?w=800&q=80'
      ],
      amenities: ['WiFi', 'AC', 'TV', 'Hot Water', 'King Bed']
    },
    {
      id: 'deluxe',
      name: 'Deluxe Room',
      type: 'Deluxe Room',
      maxGuests: 3,
      pricePerNight: 4500,
      images: [
        'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80',
        'https://images.unsplash.com/photo-1564078516393-cf04bd966897?w=800&q=80',
        'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800&q=80',
        'https://images.unsplash.com/photo-1623718649591-311775a30c43?w=800&q=80',
        'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80',
        'https://images.unsplash.com/photo-1695124566076-9e510f268acf?w=800&q=80',
        'https://images.unsplash.com/photo-1562438668-bcf0ca6578f0?w=800&q=80'
      ],
      amenities: ['WiFi', 'AC', 'TV', 'Hot Water', 'Room Service', 'Balcony', 'King Bed', 'Mini Bar']
    },
    {
      id: 'suite',
      name: 'Suite',
      type: 'Suite',
      maxGuests: 4,
      pricePerNight: 6500,
      images: [
        'https://images.unsplash.com/photo-1564078516393-cf04bd966897?w=800&q=80',
        'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800&q=80',
        'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80',
        'https://images.unsplash.com/photo-1623718649591-311775a30c43?w=800&q=80',
        'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80',
        'https://images.unsplash.com/photo-1695124566076-9e510f268acf?w=800&q=80',
        'https://images.unsplash.com/photo-1562438668-bcf0ca6578f0?w=800&q=80'
      ],
      amenities: ['WiFi', 'AC', 'TV', 'Hot Water', 'Room Service', 'Balcony', 'Mountain View', 'King Bed', 'Mini Bar']
    }
  ];

  var AMENITY_ICONS = {
    'WiFi': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.7 2.06 7.3 2.06 1 9zm8 8l3 3 3-3c-1.65-1.66-4.34-1.66-6 0zm-4-4l2 2c2.76-2.76 7.24-2.76 10 0l2-2C15.14 9.14 8.87 9.14 5 13z"/></svg>',
    'AC': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>',
    'TV': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h5v2h8v-2h5c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 14H3V5h18v12z"/></svg>',
    'Hot Water': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>',
    'Room Service': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 18H6V4h12v16zm-6-6c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z"/></svg>',
    'Balcony': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8h5z"/></svg>',
    'Mountain View': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 6l-3.75 5 2.85 3.8-1.6 1.2C9.81 13.75 7 10 7 10l-6 8h22L14 6z"/></svg>',
    'King Bed': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21 10V5H3v5H2v9h2v-2h16v2h2v-9h-1zm-8-3h2v2h-2V7zm-4 0h2v2H9V7zM3 7h2v2H3V7zm16 0h2v2h-2V7z"/></svg>',
    'Mini Bar': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 2h14v2H5V2zm0 4h14v2H5V6zm0 4h14v2H5v-2zm0 4h14v2H5v-2zm0 4h14v2H5v-2z"/></svg>'
  };

  function formatDate(d) {
    if (!d) return '';
    var y = d.getFullYear(), m = String(d.getMonth() + 1).padStart(2, '0'), day = String(d.getDate()).padStart(2, '0');
    return day + '/' + m + '/' + y;
  }

  function dateKey(d) {
    if (!d) return '';
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function parseDate(str) {
    if (!str) return null;
    var parts = str.split('-');
    if (parts.length !== 3) return null;
    var y = parseInt(parts[0], 10), m = parseInt(parts[1], 10) - 1, day = parseInt(parts[2], 10);
    var d = new Date(y, m, day, 12, 0, 0, 0);
    return isNaN(d.getTime()) ? null : d;
  }

  function toDateOnly(d) {
    if (!d) return null;
    return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12, 0, 0, 0);
  }

  var WHATSAPP_NUMBER = '918310054529';

  var BookingEngine = {
    state: {
      checkIn: null,
      checkOut: null,
      adults: 2,
      children: 0,
      rooms: 1,
      selectedRoom: null,
      guestName: '',
      guestPhone: '',
      guestEmail: '',
      bookingId: null
    },
    elements: {},
    currentStep: 1,
    calendarMonths: [0, 1],

    init: function() {
      var self = this;
      self.elements.step1 = document.getElementById('bookingStep1');
      self.elements.step2 = document.getElementById('bookingStep2');
      self.elements.step3 = document.getElementById('bookingStep3');
      self.elements.calendarLeft = document.getElementById('calendarLeft');
      self.elements.calendarRight = document.getElementById('calendarRight');
      self.elements.nightsDisplay = document.getElementById('nightsDisplay');
      self.elements.roomCardsContainer = document.getElementById('bookingRoomCards');
      self.elements.guestAdults = document.getElementById('guestAdults');
      self.elements.guestChildren = document.getElementById('guestChildren');
      self.elements.guestRooms = document.getElementById('guestRooms');
      self.elements.summaryContent = document.getElementById('summaryContent');
      self.elements.confirmWhatsApp = document.getElementById('confirmWhatsApp');
      self.elements.summaryCard = document.getElementById('summaryCard');
      self.elements.checkoutFormWrap = document.getElementById('checkoutFormWrap');
      self.elements.bookingSuccessPanel = document.getElementById('bookingSuccessPanel');
      self.elements.displayBookingId = document.getElementById('displayBookingId');
      self.elements.openWhatsAppBtn = document.getElementById('openWhatsAppBtn');
      self.elements.guestName = document.getElementById('guestName');
      self.elements.guestPhone = document.getElementById('guestPhone');
      self.elements.guestEmail = document.getElementById('guestEmail');
      self.elements.checkoutValidationMsg = document.getElementById('checkoutValidationMsg');

      self.loadState();
      self.renderCalendar();
      self.bindCalendar();
      self.bindGuestCounters();
      self.renderRoomCards();
      self.bindStepNav();
      if (self.elements.confirmWhatsApp) {
        self.elements.confirmWhatsApp.addEventListener('click', function(e) { e.preventDefault(); self.confirmBooking(); });
      }
      self.showStep(1);
      self.bindMobileCalendar();
      if (typeof gtag === 'function') gtag('event', 'booking_started', { step: 1 });
    },

    bindMobileCalendar: function() {
      var self = this;
      var wrap = document.getElementById('calendarWrap');
      var openBtn = document.getElementById('openCalendarMobile');
      if (!wrap || !openBtn) return;
      function isMobile() { return window.matchMedia('(max-width: 768px)').matches; }
      function updateMobileUI() {
        var closeBtn = document.getElementById('closeCalendarMobile');
        if (isMobile()) {
          openBtn.style.display = 'block';
          wrap.classList.add('bottom-sheet', 'closed');
          if (closeBtn) closeBtn.style.display = 'block';
        } else {
          openBtn.style.display = 'none';
          wrap.classList.remove('bottom-sheet', 'closed');
          if (closeBtn) closeBtn.style.display = 'none';
        }
      }
      openBtn.addEventListener('click', function() {
        wrap.classList.remove('closed');
      });
      var closeBtn = document.getElementById('closeCalendarMobile');
      if (closeBtn) closeBtn.addEventListener('click', function() { wrap.classList.add('closed'); });
      wrap.addEventListener('click', function(e) {
        if (e.target === wrap) wrap.classList.add('closed');
      });
      document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') wrap.classList.add('closed');
      });
      window.addEventListener('resize', updateMobileUI);
      updateMobileUI();
    },

    loadState: function() {
      try {
        var s = sessionStorage.getItem('bookingState');
        if (s) {
          var o = JSON.parse(s);
          if (o.checkIn) this.state.checkIn = parseDate(o.checkIn);
          if (o.checkOut) this.state.checkOut = parseDate(o.checkOut);
          if (o.adults != null) this.state.adults = Math.max(1, Math.min(parseInt(o.adults, 10) || 2, 6));
          if (o.children != null) this.state.children = Math.max(0, Math.min(parseInt(o.children, 10) || 0, 4));
          if (o.rooms != null) this.state.rooms = Math.max(1, Math.min(parseInt(o.rooms, 10) || 1, 5));
          if (o.selectedRoom) this.state.selectedRoom = o.selectedRoom;
        }
      } catch (e) {}
      this.saveState();
    },

    saveState: function() {
      try {
        var o = {
          checkIn: this.state.checkIn ? dateKey(this.state.checkIn) : null,
          checkOut: this.state.checkOut ? dateKey(this.state.checkOut) : null,
          adults: this.state.adults,
          children: this.state.children,
          rooms: this.state.rooms,
          selectedRoom: this.state.selectedRoom
        };
        sessionStorage.setItem('bookingState', JSON.stringify(o));
      } catch (e) {}
    },

    showStep: function(step) {
      this.currentStep = step;
      [this.elements.step1, this.elements.step2, this.elements.step3].forEach(function(el, i) {
        if (el) el.classList.toggle('active', i + 1 === step);
      });
      if (step === 2) {
        this.syncGuestCounterDisplay();
        this.updateRoomPrices();
      }
      if (step === 3) {
        this.resetCheckoutView();
        this.renderSummary();
      }
    },

    renderCalendar: function() {
      var self = this;
      var today = new Date();
      today.setHours(12, 0, 0, 0);
      var m1, m2;
      if (self.calendarMonths[0] instanceof Date && self.calendarMonths[1] instanceof Date) {
        m1 = self.calendarMonths[0];
        m2 = self.calendarMonths[1];
      } else {
        m1 = new Date(today.getFullYear(), today.getMonth(), 1);
        m2 = new Date(today.getFullYear(), today.getMonth() + 1, 1);
        self.calendarMonths = [m1, m2];
      }

      var weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      var weekRow = '<div class="calendar-weekdays">' + weekdays.map(function(w) { return '<span>' + w + '</span>'; }).join('') + '</div>';

      var checkInOnly = toDateOnly(self.state.checkIn);
      var checkOutOnly = toDateOnly(self.state.checkOut);

      function monthGrid(startMonth) {
        var y = startMonth.getFullYear(), m = startMonth.getMonth();
        var first = new Date(y, m, 1);
        var last = new Date(y, m + 1, 0);
        var startDay = first.getDay();
        var days = [];
        var i;
        for (i = 0; i < startDay; i++) days.push('<span class="calendar-day empty"></span>');
        for (i = 1; i <= last.getDate(); i++) {
          var d = new Date(y, m, i);
          var key = dateKey(d);
          var dNoon = toDateOnly(d);
          var isPast = dNoon.getTime() < today.getTime();
          var selected = checkInOnly && dateKey(checkInOnly) === key;
          var selectedOut = checkOutOnly && dateKey(checkOutOnly) === key;
          var inRange = false;
          if (checkInOnly && checkOutOnly) {
            var t = dNoon.getTime();
            if (t > checkInOnly.getTime() && t < checkOutOnly.getTime()) inRange = true;
          }
          var cls = 'calendar-day';
          if (isPast) cls += ' disabled';
          if (selected || selectedOut) cls += ' selected';
          if (inRange) cls += ' in-range';
          days.push('<button type="button" class="' + cls + '" data-date="' + key + '"' + (isPast ? ' disabled' : '') + '>' + i + '</button>');
        }
        return weekRow + '<div class="calendar-days">' + days.join('') + '</div>';
      }

      var leftTitle = m1.toLocaleString('default', { month: 'long', year: 'numeric' });
      var rightTitle = m2.toLocaleString('default', { month: 'long', year: 'numeric' });
      if (self.elements.calendarLeft) {
        self.elements.calendarLeft.innerHTML =
          '<div class="calendar-month-header">' +
          '<button type="button" class="cal-prev" aria-label="Previous month">&larr;</button>' +
          '<h3>' + leftTitle + '</h3>' +
          '<button type="button" class="cal-next" aria-label="Next month">&rarr;</button>' +
          '</div>' + weekRow + '<div class="calendar-days" id="calendarDaysLeft">' +
          (function() {
            var days = [];
            var first = new Date(m1.getFullYear(), m1.getMonth(), 1);
            var last = new Date(m1.getFullYear(), m1.getMonth() + 1, 0);
            var startDay = first.getDay();
            var i;
            for (i = 0; i < startDay; i++) days.push('<span class="calendar-day empty"></span>');
            for (i = 1; i <= last.getDate(); i++) {
              var d = new Date(m1.getFullYear(), m1.getMonth(), i);
              var key = dateKey(d);
              var dNoon = toDateOnly(d);
              var isPast = dNoon.getTime() < today.getTime();
              var selected = checkInOnly && dateKey(checkInOnly) === key;
              var selectedOut = checkOutOnly && dateKey(checkOutOnly) === key;
              var inRange = false;
              if (checkInOnly && checkOutOnly) {
                var t = dNoon.getTime();
                if (t > checkInOnly.getTime() && t < checkOutOnly.getTime()) inRange = true;
              }
              var cls = 'calendar-day';
              if (isPast) cls += ' disabled';
              if (selected || selectedOut) cls += ' selected';
              if (inRange) cls += ' in-range';
              days.push('<button type="button" class="' + cls + '" data-date="' + key + '"' + (isPast ? ' disabled' : '') + '>' + i + '</button>');
            }
            return days.join('');
          })() + '</div>';
      }
      if (self.elements.calendarRight) {
        self.elements.calendarRight.innerHTML =
          '<div class="calendar-month-header">' +
          '<button type="button" class="cal-prev" aria-label="Previous month">&larr;</button>' +
          '<h3>' + rightTitle + '</h3>' +
          '<button type="button" class="cal-next" aria-label="Next month">&rarr;</button>' +
          '</div>' + weekRow + '<div class="calendar-days" id="calendarDaysRight">' +
          (function() {
            var days = [];
            var first = new Date(m2.getFullYear(), m2.getMonth(), 1);
            var last = new Date(m2.getFullYear(), m2.getMonth() + 1, 0);
            var startDay = first.getDay();
            var i;
            for (i = 0; i < startDay; i++) days.push('<span class="calendar-day empty"></span>');
            for (i = 1; i <= last.getDate(); i++) {
              var d = new Date(m2.getFullYear(), m2.getMonth(), i);
              var key = dateKey(d);
              var dNoon = toDateOnly(d);
              var isPast = dNoon.getTime() < today.getTime();
              var selected = checkInOnly && dateKey(checkInOnly) === key;
              var selectedOut = checkOutOnly && dateKey(checkOutOnly) === key;
              var inRange = false;
              if (checkInOnly && checkOutOnly) {
                var t = dNoon.getTime();
                if (t > checkInOnly.getTime() && t < checkOutOnly.getTime()) inRange = true;
              }
              var cls = 'calendar-day';
              if (isPast) cls += ' disabled';
              if (selected || selectedOut) cls += ' selected';
              if (inRange) cls += ' in-range';
              days.push('<button type="button" class="' + cls + '" data-date="' + key + '"' + (isPast ? ' disabled' : '') + '>' + i + '</button>');
            }
            return days.join('');
          })() + '</div>';
      }
      this.updateNightsDisplay();
    },

    bindCalendar: function() {
      var self = this;
      function bindOne(container) {
        if (!container) return;
        container.addEventListener('click', function(e) {
          var prev = e.target.closest('.cal-prev');
          var next = e.target.closest('.cal-next');
          if (prev) { e.preventDefault(); self.shiftMonths(-1); return; }
          if (next) { e.preventDefault(); self.shiftMonths(1); return; }
          var btn = e.target.closest('.calendar-day');
          if (btn && !btn.classList.contains('empty') && !btn.classList.contains('disabled')) {
            e.preventDefault();
            self.selectDate(btn.getAttribute('data-date'));
          }
        });
      }
      if (self.elements.calendarLeft && !self.elements.calendarLeft._calendarBound) {
        bindOne(self.elements.calendarLeft);
        self.elements.calendarLeft._calendarBound = true;
      }
      if (self.elements.calendarRight && !self.elements.calendarRight._calendarBound) {
        bindOne(self.elements.calendarRight);
        self.elements.calendarRight._calendarBound = true;
      }
    },

    shiftMonths: function(delta) {
      var m1 = this.calendarMonths[0];
      var m2 = this.calendarMonths[1];
      var next1 = new Date(m1.getFullYear(), m1.getMonth() + delta, 1);
      var next2 = new Date(m2.getFullYear(), m2.getMonth() + delta, 1);
      this.calendarMonths = [next1, next2];
      this.renderCalendar();
      this.bindCalendar();
    },

    selectDate: function(dateStr) {
      var d = parseDate(dateStr);
      if (!d) return;
      var checkIn = toDateOnly(this.state.checkIn);
      var checkOut = toDateOnly(this.state.checkOut);
      var dOnly = toDateOnly(d);
      if (!checkIn || (checkIn && checkOut)) {
        this.state.checkIn = d;
        this.state.checkOut = null;
      } else {
        if (dOnly.getTime() <= checkIn.getTime()) {
          this.state.checkIn = d;
          this.state.checkOut = null;
        } else {
          this.state.checkOut = d;
          if (typeof gtag === 'function') gtag('event', 'dates_selected', { nights: this.calculateNights() });
        }
      }
      this.saveState();
      this.renderCalendar();
      this.bindCalendar();
      this.updateNightsDisplay();
    },

    calculateNights: function() {
      if (!this.state.checkIn || !this.state.checkOut) return 0;
      var from = toDateOnly(this.state.checkIn);
      var to = toDateOnly(this.state.checkOut);
      if (to.getTime() <= from.getTime()) return 0;
      var diff = to.getTime() - from.getTime();
      return Math.max(0, Math.floor(diff / (24 * 60 * 60 * 1000)));
    },

    updateNightsDisplay: function() {
      var el = this.elements.nightsDisplay;
      if (!el) return;
      var n = this.calculateNights();
      el.textContent = n === 0 ? 'Select check-in and check-out' : (n === 1 ? '1 night' : n + ' nights');
      var nextBtn = document.getElementById('bookingNext1');
      if (nextBtn) nextBtn.disabled = n < 1;
    },

    bindGuestCounters: function() {
      var self = this;
      function bind(name, min, max, el) {
        if (!el) return;
        var valEl = el.querySelector('.counter-value');
        var minus = el.querySelector('.counter-minus');
        var plus = el.querySelector('.counter-plus');
        if (!valEl) return;
        function update() {
          var v = parseInt(self.state[name], 10);
          if (isNaN(v)) v = name === 'adults' ? 2 : name === 'children' ? 0 : 1;
          v = Math.max(min, Math.min(v, max));
          self.state[name] = v;
          valEl.textContent = String(v);
          if (minus) minus.disabled = v <= min;
          if (plus) plus.disabled = v >= max;
        }
        update();
        if (minus) minus.addEventListener('click', function() { if (self.state[name] > min) { self.state[name] = parseInt(self.state[name], 10) - 1; self.saveState(); update(); self.updateRoomPrices(); } });
        if (plus) plus.addEventListener('click', function() { if (self.state[name] < max) { self.state[name] = parseInt(self.state[name], 10) + 1; self.saveState(); update(); self.updateRoomPrices(); } });
      }
      bind('adults', 1, 6, this.elements.guestAdults);
      bind('children', 0, 4, this.elements.guestChildren);
      bind('rooms', 1, 5, this.elements.guestRooms);
    },

    syncGuestCounterDisplay: function() {
      var self = this;
      [['adults', this.elements.guestAdults, 1, 6], ['children', this.elements.guestChildren, 0, 4], ['rooms', this.elements.guestRooms, 1, 5]].forEach(function(arr) {
        var name = arr[0], el = arr[1], min = arr[2], max = arr[3];
        if (!el) return;
        var v = parseInt(self.state[name], 10);
        if (isNaN(v)) v = name === 'adults' ? 2 : name === 'children' ? 0 : 1;
        self.state[name] = Math.max(min, Math.min(v, max));
        var valEl = el.querySelector('.counter-value');
        if (valEl) valEl.textContent = String(self.state[name]);
        var minus = el.querySelector('.counter-minus');
        var plus = el.querySelector('.counter-plus');
        if (minus) minus.disabled = self.state[name] <= min;
        if (plus) plus.disabled = self.state[name] >= max;
      });
      this.saveState();
    },

    renderRoomCards: function() {
      var self = this;
      var container = this.elements.roomCardsContainer;
      if (!container) return;
      var nights = Math.max(1, this.calculateNights());
      container.innerHTML = ROOMS_DATA.map(function(room) {
        var total = room.pricePerNight * nights * self.state.rooms;
        var amenityHtml = room.amenities.map(function(a) {
          return '<span class="amenity-item">' + (AMENITY_ICONS[a] || '') + ' ' + a + '</span>';
        }).join('');
        var slides = room.images.map(function(src, i) {
          return '<div class="carousel-slide" data-index="' + i + '"><img src="' + src + '" alt="" loading="lazy"></div>';
        }).join('');
        var dots = room.images.map(function(_, i) {
          return '<span class="' + (i === 0 ? 'active' : '') + '" data-index="' + i + '"></span>';
        }).join('');
        return '<div class="booking-room-card" data-room-id="' + room.id + '">' +
          '<div class="carousel-wrap">' +
          '<div class="carousel-inner">' + slides + '</div>' +
          '<button type="button" class="carousel-prev" aria-label="Previous">&larr;</button>' +
          '<button type="button" class="carousel-next" aria-label="Next">&rarr;</button>' +
          '<div class="carousel-dots">' + dots + '</div>' +
          '</div>' +
          '<div class="card-body">' +
          '<h3>' + room.name + '</h3>' +
          '<p class="room-type">' + room.type + ' · Up to ' + room.maxGuests + ' guests</p>' +
          '<div class="amenities-list">' + amenityHtml + '</div>' +
          '<div class="price-block">' +
          '<p class="price-per-night">₹' + room.pricePerNight.toLocaleString('en-IN') + ' <span style="font-weight:400;color:var(--text-muted);">/ night</span></p>' +
          '<p class="price-total" data-room-id="' + room.id + '">Total: ₹' + total.toLocaleString('en-IN') + ' (' + nights + ' night' + (nights !== 1 ? 's' : '') + ')</p>' +
          '</div>' +
          '<button type="button" class="btn btn-primary btn-select-room" data-room-id="' + room.id + '">Select Room</button>' +
          '</div></div>';
      }).join('');

      container.querySelectorAll('.booking-room-card').forEach(function(card) {
        var wrap = card.querySelector('.carousel-inner');
        var slides = card.querySelectorAll('.carousel-slide');
        var dots = card.querySelectorAll('.carousel-dots span');
        var prev = card.querySelector('.carousel-prev');
        var next = card.querySelector('.carousel-next');
        var current = 0;
        function goTo(i) {
          current = (i + slides.length) % slides.length;
          wrap.style.transform = 'translateX(-' + (current * 100) + '%)';
          dots.forEach(function(d, j) { d.classList.toggle('active', j === current); });
        }
        if (prev) prev.addEventListener('click', function() { goTo(current - 1); });
        if (next) next.addEventListener('click', function() { goTo(current + 1); });
        dots.forEach(function(d, j) {
          d.addEventListener('click', function() { goTo(j); });
        });
        var touchStartX = 0;
        wrap.addEventListener('touchstart', function(e) { touchStartX = e.touches[0].clientX; }, { passive: true });
        wrap.addEventListener('touchend', function(e) {
          var dx = e.changedTouches[0].clientX - touchStartX;
          if (Math.abs(dx) > 50) { if (dx > 0) goTo(current - 1); else goTo(current + 1); }
        }, { passive: true });
      });

      container.querySelectorAll('.btn-select-room').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var id = btn.getAttribute('data-room-id');
          self.state.selectedRoom = id;
          self.saveState();
          if (typeof gtag === 'function') gtag('event', 'room_selected', { room_id: id });
          self.showStep(3);
        });
      });
    },

    updateRoomPrices: function() {
      var nights = Math.max(1, this.calculateNights());
      ROOMS_DATA.forEach(function(room) {
        var total = room.pricePerNight * nights * this.state.rooms;
        var el = document.querySelector('.price-total[data-room-id="' + room.id + '"]');
        if (el) el.textContent = 'Total: ₹' + total.toLocaleString('en-IN') + ' (' + nights + ' night' + (nights !== 1 ? 's' : '') + ')';
      }.bind(this));
    },

    calculateTotal: function() {
      if (!this.state.selectedRoom) return 0;
      var room = ROOMS_DATA.find(function(r) { return r.id === this.state.selectedRoom; }.bind(this));
      if (!room) return 0;
      var nights = Math.max(1, this.calculateNights());
      return room.pricePerNight * nights * this.state.rooms;
    },

    renderSummary: function() {
      var el = this.elements.summaryContent;
      if (!el) return;
      var room = ROOMS_DATA.find(function(r) { return r.id === this.state.selectedRoom; });
      if (!room) return;
      var nights = Math.max(1, this.calculateNights());
      var total = this.calculateTotal();
      el.innerHTML =
        '<div class="summary-row"><span class="label">Room</span><span>' + room.name + '</span></div>' +
        '<div class="summary-row"><span class="label">Check-in</span><span>' + formatDate(this.state.checkIn) + '</span></div>' +
        '<div class="summary-row"><span class="label">Check-out</span><span>' + formatDate(this.state.checkOut) + '</span></div>' +
        '<div class="summary-row"><span class="label">Guests</span><span>' + this.state.adults + ' adults, ' + this.state.children + ' children</span></div>' +
        '<div class="summary-row"><span class="label">Nights</span><span>' + nights + '</span></div>' +
        '<div class="summary-row total"><span class="label">Total</span><span>₹' + total.toLocaleString('en-IN') + '</span></div>';
    },

    generateBookingId: function() {
      var d = new Date();
      var y = d.getFullYear(), m = String(d.getMonth() + 1).padStart(2, '0'), day = String(d.getDate()).padStart(2, '0');
      var r = Math.random().toString(36).slice(2, 8).toUpperCase();
      return 'SL-' + y + m + day + '-' + r;
    },

    buildWhatsAppMessage: function(bookingId) {
      var room = ROOMS_DATA.find(function(r) { return r.id === this.state.selectedRoom; }.bind(this));
      if (!room) return '';
      var lines = [
        '🛎️ *Serenity Lodge – Booking*',
        'Booking ID: *' + (bookingId || this.state.bookingId || '') + '*',
        '',
        'Guest: ' + (this.state.guestName || '–'),
        'Phone: ' + (this.state.guestPhone || '–'),
        'Email: ' + (this.state.guestEmail || '–'),
        '',
        'Room: ' + room.name,
        'Check-in: ' + formatDate(this.state.checkIn),
        'Check-out: ' + formatDate(this.state.checkOut),
        'Guests: ' + this.state.adults + ' adults, ' + this.state.children + ' children',
        'Nights: ' + Math.max(1, this.calculateNights()),
        'Total: ₹' + this.calculateTotal().toLocaleString('en-IN')
      ];
      return lines.join('\n');
    },

    resetCheckoutView: function() {
      if (this.elements.summaryCard) this.elements.summaryCard.classList.remove('success', 'glow');
      if (this.elements.bookingSuccessPanel) {
        this.elements.bookingSuccessPanel.classList.remove('show');
        this.elements.bookingSuccessPanel.setAttribute('aria-hidden', 'true');
      }
      if (this.elements.checkoutValidationMsg) this.elements.checkoutValidationMsg.textContent = '';
    },

    confirmBooking: function() {
      var self = this;
      var nameEl = self.elements.guestName;
      var phoneEl = self.elements.guestPhone;
      var msgEl = self.elements.checkoutValidationMsg;
      if (msgEl) msgEl.textContent = '';
      var name = nameEl && nameEl.value ? nameEl.value.trim() : '';
      var phone = phoneEl && phoneEl.value ? phoneEl.value.trim().replace(/\s/g, '') : '';
      if (!name) {
        if (msgEl) msgEl.textContent = 'Please enter your name.';
        if (nameEl) { nameEl.focus(); nameEl.style.boxShadow = '0 0 0 3px rgba(201, 168, 76, 0.5)'; setTimeout(function() { nameEl.style.boxShadow = ''; }, 2000); }
        return;
      }
      if (!phone) {
        if (msgEl) msgEl.textContent = 'Please enter your WhatsApp number.';
        if (phoneEl) { phoneEl.focus(); phoneEl.style.boxShadow = '0 0 0 3px rgba(201, 168, 76, 0.5)'; setTimeout(function() { phoneEl.style.boxShadow = ''; }, 2000); }
        return;
      }
      self.state.guestName = name;
      self.state.guestPhone = phone;
      self.state.guestEmail = (self.elements.guestEmail && self.elements.guestEmail.value) ? self.elements.guestEmail.value.trim() : '';
      self.state.bookingId = self.generateBookingId();
      if (self.elements.displayBookingId) self.elements.displayBookingId.textContent = self.state.bookingId;
      if (self.elements.summaryCard) self.elements.summaryCard.classList.add('success', 'glow');
      if (self.elements.bookingSuccessPanel) {
        self.elements.bookingSuccessPanel.classList.add('show');
        self.elements.bookingSuccessPanel.setAttribute('aria-hidden', 'false');
      }
      var msg = self.buildWhatsAppMessage(self.state.bookingId);
      var url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(msg);
      if (self.elements.openWhatsAppBtn) {
        self.elements.openWhatsAppBtn.href = url;
        self.elements.openWhatsAppBtn.setAttribute('href', url);
      }
      if (self.elements.bookingSuccessPanel) {
        self.elements.bookingSuccessPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      if (typeof gtag === 'function') gtag('event', 'booking_confirmed', { room_id: self.state.selectedRoom, booking_id: self.state.bookingId });
    },

    bindStepNav: function() {
      var self = this;
      var next1 = document.getElementById('bookingNext1');
      var next2 = document.getElementById('bookingNext2');
      var back2 = document.getElementById('bookingBack2');
      var back3 = document.getElementById('bookingBack3');
      if (next1) next1.addEventListener('click', function() {
        if (self.calculateNights() < 1) return;
        if (typeof gtag === 'function') gtag('event', 'dates_selected', { nights: self.calculateNights() });
        self.showStep(2);
      });
      if (next2) next2.addEventListener('click', function() { self.showStep(3); });
      if (back2) back2.addEventListener('click', function() { self.showStep(1); });
      if (back3) back3.addEventListener('click', function() { self.showStep(2); });
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() { BookingEngine.init(); });
  } else {
    BookingEngine.init();
  }
})();

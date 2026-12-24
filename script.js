// Replace this URL after deploying your Google Apps Script as a Web App
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycby2ux-vaDulW2gSJKo9mGO47COkRfNMjsR_6F43wqZVjjT6t-_wnnV_Y1L3bJgzPWS6/exec';

document.addEventListener('DOMContentLoaded', () => {
  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Carousel setup
  const track = document.getElementById('carouselTrack');
  const slides = track ? Array.from(track.children) : [];
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const dotsContainer = document.getElementById('carouselDots');
  let currentIndex = 0;
  let autoSlideTimer;

  if (slides.length > 0 && dotsContainer) {
    slides.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.className = `carousel-dot ${idx === 0 ? 'active' : ''}`;
      dot.setAttribute('aria-label', `Go to slide ${idx + 1}`);
      dot.addEventListener('click', () => goToSlide(idx));
      dotsContainer.appendChild(dot);
    });

    const dots = Array.from(dotsContainer.children);

    function goToSlide(index) {
      currentIndex = (index + slides.length) % slides.length;
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === currentIndex));
      resetAutoSlide();
    }

    function resetAutoSlide() {
      clearInterval(autoSlideTimer);
      autoSlideTimer = setInterval(() => goToSlide(currentIndex + 1), 5000);
    }

    prevBtn?.addEventListener('click', () => goToSlide(currentIndex - 1));
    nextBtn?.addEventListener('click', () => goToSlide(currentIndex + 1));
    resetAutoSlide();
  }

  // Pre-select room type from room cards
  const roomSelect = document.getElementById('roomType');
  document.querySelectorAll('.select-room-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const room = btn.getAttribute('data-room');
      if (roomSelect && room) {
        roomSelect.value = room;
      }
    });
  });

  // Closable WhatsApp widget
  const whatsappWidget = document.getElementById('whatsappWidget');
  const closeWhatsapp = document.getElementById('closeWhatsapp');
  closeWhatsapp?.addEventListener('click', () => {
    whatsappWidget?.classList.add('hidden');
  });

  // Photo Gallery category filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const photoItems = document.querySelectorAll('.photo-item');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      const filter = btn.getAttribute('data-filter');
      photoItems.forEach((item) => {
        const category = item.getAttribute('data-category');
        item.classList.toggle('hidden', filter !== 'all' && category !== filter);
      });
    });
  });

  // Booking form submission to Google Apps Script
  const bookingForm = document.getElementById('bookingForm');
  const submitBtn = document.getElementById('submitBtn');
  const formStatus = document.getElementById('formStatus');

  bookingForm?.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (GOOGLE_SCRIPT_URL === 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL') {
      formStatus.textContent = 'Please configure GOOGLE_SCRIPT_URL in script.js with your deployed Google Apps Script Web App URL.';
      formStatus.className = 'form-status error';
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitting...';
    formStatus.textContent = '';
    formStatus.className = 'form-status';

    const payload = {
      fullName: document.getElementById('fullName').value.trim(),
      phone: document.getElementById('phone').value.trim(),
      email: document.getElementById('email').value.trim(),
      roomType: document.getElementById('roomType').value,
      moveInDate: document.getElementById('moveInDate').value,
      message: document.getElementById('message').value.trim(),
      submittedAt: new Date().toISOString()
    };

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      formStatus.textContent = 'Thank you! Your bed booking request has been received. Please check your email for confirmation.';
      formStatus.className = 'form-status success';
      bookingForm.reset();
    } catch (err) {
      formStatus.textContent = 'Something went wrong. Please try again or contact us on WhatsApp (+91 8200673143).';
      formStatus.className = 'form-status error';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Book Your Bed';
    }
  });

  // Scroll-triggered reveal animations
  const revealTargets = document.querySelectorAll(
    '.section-header, .room-card, .facility-card, .review-card, .photo-item, .booking-info, .booking-form, .map-embed-wrapper'
  );

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealTargets.forEach((el, idx) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${(idx % 3) * 80}ms`;
      observer.observe(el);
    });
  }
});

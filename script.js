const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL';

document.addEventListener('DOMContentLoaded', () => {
  const panels = Array.from(document.querySelectorAll('.scene-panel'));
  const dotsContainer = document.getElementById('sceneDots');
  const stageBg = document.getElementById('stageBg');
  const scrollProgress = document.getElementById('scrollProgress');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Build scene indicator dots
  const dots = panels.map((panel, idx) => {
    const btn = document.createElement('button');
    btn.className = `scene-dot ${idx === 0 ? 'active' : ''}`;
    btn.setAttribute('aria-label', `Go to section ${idx + 1}`);
    btn.addEventListener('click', () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const targetY = (idx / (panels.length - 1)) * maxScroll;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    });
    dotsContainer?.appendChild(btn);
    return btn;
  });

  // Smooth scroll-driven 3D stage interpolation
  let targetP = 0;
  let currentP = 0;

  function updateScrollTarget() {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    targetP = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
  }

  window.addEventListener('scroll', updateScrollTarget, { passive: true });
  updateScrollTarget();
  currentP = targetP;

  function renderStage() {
    currentP += (targetP - currentP) * (reduceMotion ? 1 : 0.12);

    if (scrollProgress) {
      scrollProgress.style.width = `${currentP * 100}%`;
    }

    if (stageBg && !reduceMotion) {
      const zoom = 1 + currentP * 0.14;
      const panY = -currentP * 24;
      stageBg.style.transform = `scale(${zoom}) translateY(${panY}px)`;
    }

    const total = panels.length - 1;
    const exactIndex = currentP * total;
    const activeIdx = Math.round(exactIndex);

    panels.forEach((panel, i) => {
      const dist = exactIndex - i;
      const absDist = Math.abs(dist);
      const op = Math.max(0, 1 - absDist * 1.45);
      const scale = 1 - absDist * 0.08;
      const translateY = dist * -45;
      const blur = absDist > 0.15 ? Math.min(10, absDist * 8) : 0;

      panel.style.opacity = op;
      panel.style.transform = `translateY(${translateY}px) scale(${scale})`;
      panel.style.filter = blur > 0.2 ? `blur(${blur}px)` : 'none';
      panel.style.visibility = op < 0.02 ? 'hidden' : 'visible';
      panel.classList.toggle('active', i === activeIdx);
    });

    dots.forEach((d, i) => d.classList.toggle('active', i === activeIdx));
    requestAnimationFrame(renderStage);
  }

  requestAnimationFrame(renderStage);

  // Navbar & CTA anchor links jump to the matching scroll scene
  document.querySelectorAll('[data-scene]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const idx = Number(link.getAttribute('data-scene'));
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      window.scrollTo({ top: (idx / (panels.length - 1)) * maxScroll, behavior: 'smooth' });
    });
  });

  // Pre-select room type from room cards
  const roomSelect = document.getElementById('roomType');
  document.querySelectorAll('.select-room-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const room = btn.getAttribute('data-room');
      if (roomSelect && room) roomSelect.value = room;
    });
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

  // Closable WhatsApp widget
  const whatsappWidget = document.getElementById('whatsappWidget');
  const closeWhatsapp = document.getElementById('closeWhatsapp');
  closeWhatsapp?.addEventListener('click', () => {
    whatsappWidget?.classList.add('hidden');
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
    } catch {
      formStatus.textContent = 'Something went wrong. Please try again or contact us on WhatsApp (+91 8200673143).';
      formStatus.className = 'form-status error';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Book Your Bed';
    }
  });
});

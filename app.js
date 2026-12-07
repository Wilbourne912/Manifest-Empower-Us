// 1. Scroll-Triggered Watermark Reveal + Parallax
const watermark = document.querySelector('.bg-watermark');

function updateWatermarkOnScroll() {
  if (!watermark) return;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));

  // Starts subtle at top (0.04) and rises smoothly to 0.22 as you scroll down
  const opacity = 0.04 + progress * 0.18;
  const scale = 0.92 + progress * 0.16;

  watermark.style.opacity = opacity.toFixed(3);
  watermark.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(3)})`;
}

window.addEventListener('scroll', updateWatermarkOnScroll, { passive: true });
window.addEventListener('resize', updateWatermarkOnScroll, { passive: true });
updateWatermarkOnScroll();

// 2. Scroll-Triggered Card Reveal
const revealTargets = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  }
);

revealTargets.forEach((el) => revealObserver.observe(el));

// 3. Trades Mode Switcher (Clients vs Students)
const tabClients = document.getElementById('tab-clients');
const tabStudents = document.getElementById('tab-students');
const panelClients = document.getElementById('panel-clients');
const panelStudents = document.getElementById('panel-students');

tabClients.addEventListener('click', () => {
  tabClients.classList.add('active');
  tabClients.setAttribute('aria-selected', 'true');
  tabStudents.classList.remove('active');
  tabStudents.setAttribute('aria-selected', 'false');
  panelClients.classList.remove('hidden');
  panelStudents.classList.add('hidden');
});

tabStudents.addEventListener('click', () => {
  tabStudents.classList.add('active');
  tabStudents.setAttribute('aria-selected', 'true');
  tabClients.classList.remove('active');
  tabClients.setAttribute('aria-selected', 'false');
  panelStudents.classList.remove('hidden');
  panelClients.classList.add('hidden');
  panelStudents.querySelectorAll('.reveal').forEach((card) => {
    card.classList.add('is-visible');
  });
});

// 4. Modal Handling
const overlay = document.getElementById('modal-overlay');
const modalHeading = document.getElementById('modal-heading');
const leadTopicInput = document.getElementById('lead-topic');
const leadFeedback = document.getElementById('lead-feedback');
const closeBtn = document.getElementById('modal-close');

document.querySelectorAll('[data-open-modal]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const topic = btn.getAttribute('data-open-modal');
    modalHeading.textContent = topic;
    leadTopicInput.value = topic;
    leadFeedback.style.display = 'none';
    overlay.classList.add('active');
    overlay.setAttribute('aria-hidden', 'false');
  });
});

function closeModal() {
  overlay.classList.remove('active');
  overlay.setAttribute('aria-hidden', 'true');
}

closeBtn.addEventListener('click', closeModal);
overlay.addEventListener('click', (e) => {
  if (e.target === overlay) closeModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && overlay.classList.contains('active')) {
    closeModal();
  }
});

// 5. Lead Form Submission (Ready to wire to Supabase / Webhook)
const leadForm = document.getElementById('lead-form');
leadForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    topic: leadTopicInput.value,
    name: document.getElementById('lead-name').value.trim(),
    contact: document.getElementById('lead-contact').value.trim(),
    notes: document.getElementById('lead-notes').value.trim(),
    submitted_at: new Date().toISOString()
  };

  console.log('Lead captured:', payload);

  leadFeedback.style.display = 'block';
  leadForm.reset();
  setTimeout(closeModal, 1600);
});

// 6. Newsletter Form Submission
const newsletterForm = document.getElementById('newsletter-form');
const newsletterFeedback = document.getElementById('newsletter-feedback');

newsletterForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('newsletter-email').value.trim();
  console.log('Subscriber captured:', email);
  newsletterFeedback.style.display = 'block';
  newsletterForm.reset();
});

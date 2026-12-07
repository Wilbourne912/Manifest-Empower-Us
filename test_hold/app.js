// 1. Trades Mode Switcher (Clients vs Students)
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
});

// 2. Modal Handling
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

// 3. Lead Form Submission (Ready to wire to Supabase / Webhook)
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

  // Placeholder: Replace with fetch() to your Supabase REST endpoint or webhook
  console.log('Lead captured:', payload);

  leadFeedback.style.display = 'block';
  leadForm.reset();
  setTimeout(closeModal, 1600);
});

// 4. Newsletter Form Submission
const newsletterForm = document.getElementById('newsletter-form');
const newsletterFeedback = document.getElementById('newsletter-feedback');

newsletterForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('newsletter-email').value.trim();
  console.log('Subscriber captured:', email);
  newsletterFeedback.style.display = 'block';
  newsletterForm.reset();
});

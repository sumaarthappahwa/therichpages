
/**
 * The Rich Pages - Main JavaScript
 * Vanilla implementation for high performance and compatibility.
 */

// --- Constants ---
const HERO_INTERVAL = 5000;

// --- DOM Elements ---
const navbar = document.getElementById('navbar');
const mobileBtn = document.getElementById('mobile-menu-btn');
const mobileClose = document.getElementById('close-mobile-menu');
const mobileOverlay = document.getElementById('mobile-overlay');
const heroSlides = document.querySelectorAll('.hero-slide');
const floatingCall = document.getElementById('floating-call');
// Added proper type casting for DOM elements to fix TS errors related to 'disabled' and 'reset'.
const enquiryForm = document.getElementById('enquiry-form') as HTMLFormElement | null;
const submitBtn = document.getElementById('submit-btn') as HTMLButtonElement | null;
const formFeedback = document.getElementById('form-feedback');

// --- Navigation Logic ---
window.addEventListener('scroll', () => {
  if (navbar) {
    if (window.scrollY > 50) {
      navbar.classList.add('bg-white/90', 'backdrop-blur-md', 'py-4', 'shadow-md');
      navbar.classList.remove('py-8');
    } else {
      navbar.classList.remove('bg-white/90', 'backdrop-blur-md', 'py-4', 'shadow-md');
      navbar.classList.add('py-8');
    }
  }

  // Floating Call Button
  if (floatingCall) {
    if (window.scrollY > 300) {
      floatingCall.classList.remove('translate-y-20', 'opacity-0');
    } else {
      floatingCall.classList.add('translate-y-20', 'opacity-0');
    }
  }
});

// --- Mobile Menu Logic ---
if (mobileBtn) {
  mobileBtn.addEventListener('click', () => {
    mobileOverlay?.classList.remove('translate-x-full');
  });
}
if (mobileClose) {
  mobileClose.addEventListener('click', () => {
    mobileOverlay?.classList.add('translate-x-full');
  });
}
if (mobileOverlay) {
  mobileOverlay.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => mobileOverlay.classList.add('translate-x-full'));
  });
}

// --- Hero Slider Logic ---
let currentHeroIdx = 0;
setInterval(() => {
  if (heroSlides.length > 0) {
    heroSlides[currentHeroIdx].classList.remove('opacity-100');
    heroSlides[currentHeroIdx].classList.add('opacity-0');
    
    currentHeroIdx = (currentHeroIdx + 1) % heroSlides.length;
    
    heroSlides[currentHeroIdx].classList.remove('opacity-0');
    heroSlides[currentHeroIdx].classList.add('opacity-100');
  }
}, HERO_INTERVAL);

// --- Form Submission (PHP Friendly) ---
// Fixed: Explicitly check for both enquiryForm and submitBtn existence and ensure correct HTML types.
if (enquiryForm && submitBtn) {
  enquiryForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // UI State
    submitBtn.disabled = true;
    submitBtn.innerText = 'Sending...';
    if (formFeedback) formFeedback.classList.add('hidden');

    const formData = new FormData(enquiryForm);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (response.ok) {
        if (formFeedback) {
          formFeedback.innerText = result.message || 'Thank you! We will reach out soon.';
          formFeedback.classList.remove('hidden', 'text-red-500');
          formFeedback.classList.add('text-green-600');
        }
        enquiryForm.reset();
      } else {
        throw new Error(result.message || 'Failed to send.');
      }
    } catch (err) {
      if (formFeedback) {
        formFeedback.innerText = 'Apologies, there was an error. Please call us directly.';
        formFeedback.classList.remove('hidden', 'text-green-600');
        formFeedback.classList.add('text-red-500');
      }
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerText = 'Send Enquiry';
    }
  });
}

console.log('The Rich Pages Loaded - Vanilla JS Edition');

// ===== FORM HANDLING =====
const form = document.getElementById('lead-form');
const formSuccess = document.getElementById('form-success');

form.addEventListener('submit', function(e) {
  e.preventDefault();

  const fullname = document.getElementById('fullname').value.trim();
  const phone = document.getElementById('phone').value.trim();

  // Validate phone (VN format)
  const phoneRegex = /^(0|\+84)[0-9]{9}$/;
  const cleanPhone = phone.replace(/[\s\-\.]/g, '');
  
  if (!fullname) {
    alert('Vui lòng nhập họ tên!');
    return;
  }

  if (!phoneRegex.test(cleanPhone)) {
    alert('Vui lòng nhập số điện thoại hợp lệ (VD: 0901234567)');
    return;
  }

  // TODO: Anh Minh sẽ kết nối API/webhook ở đây
  // Ví dụ: gửi về Google Sheets, Supabase, hoặc webhook Telegram
  console.log('Lead submitted:', { fullname, phone: cleanPhone });

  // Show success message
  form.style.display = 'none';
  formSuccess.style.display = 'block';

  // Optional: Send to Google Sheets via Apps Script
  // fetch('YOUR_GOOGLE_APPS_SCRIPT_URL', {
  //   method: 'POST',
  //   body: JSON.stringify({ fullname, phone: cleanPhone, source: 'landing-page', timestamp: new Date().toISOString() }),
  // });
});

// ===== FLOATING CTA =====
const floatingCta = document.querySelector('.floating-cta');
const formSection = document.getElementById('dang-ky');

window.addEventListener('scroll', function() {
  const scrollY = window.scrollY;
  const formTop = formSection.offsetTop;
  const formBottom = formTop + formSection.offsetHeight;
  const windowBottom = scrollY + window.innerHeight;

  // Show floating CTA after scrolling 400px, hide when form is visible
  if (scrollY > 400 && windowBottom < formTop) {
    floatingCta.classList.add('show');
  } else {
    floatingCta.classList.remove('show');
  }
});

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

// Add fade-in class to all section children
document.querySelectorAll('.pain-card, .method-card, .why-card, .testimonial-card, .doctor-card, .press-item, .press-article').forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});

// ===== SMOOTH SCROLL for anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== DOCTOR CARDS ACTIVE STATE =====
const doctorCards = document.querySelectorAll('.doctor-card');
doctorCards.forEach(card => {
  card.addEventListener('click', function() {
    doctorCards.forEach(c => c.classList.remove('active'));
    this.classList.add('active');
  });
});

// ===== PHONE INPUT FORMATTING =====
const phoneInput = document.getElementById('phone');
phoneInput.addEventListener('input', function(e) {
  // Only allow numbers and +
  this.value = this.value.replace(/[^0-9+\s]/g, '');
});

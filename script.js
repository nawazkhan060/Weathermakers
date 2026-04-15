/* ================================================================
   WEATHERMAKERS – script.js
   Full interactive functionality
   ================================================================ */

'use strict';

// ── Load Data & Initialise ──────────────────────────────────────
document.addEventListener('DOMContentLoaded', async () => {
  try {
    const res  = await fetch('data.json');
    const data = await res.json();
    init(data);
  } catch (e) {
    console.error('Failed to load data.json – using inline fallback.', e);
    init(FALLBACK_DATA);
  }
});

// ── Fallback (in case data.json fetch fails e.g. file:// protocol) ──
const FALLBACK_DATA = {
  services: [
    { id:'ac',     icon:'❄️', title:'AC Repair & Installation', description:'Expert repair, installation & maintenance for all AC brands.', color:'#0d6efd' },
    { id:'ro',     icon:'💧', title:'RO Water Purifier',         description:'Installation, service & filter replacement for all brands.',   color:'#0dcaf0' },
    { id:'cctv',   icon:'📷', title:'CCTV Installation',         description:'Full HD surveillance systems, smart cameras & DVR/NVR setup.',  color:'#6610f2' },
    { id:'piping', icon:'🔧', title:'Copper Piping',             description:'Professional copper pipe installation & repair for AC systems.',color:'#fd7e14' },
    { id:'amc',    icon:'📋', title:'AMC Plans',                 description:'Annual Maintenance Contracts for peace of mind.',              color:'#198754' },
    { id:'heat',   icon:'🌡️', title:'Heating Solutions',         description:'Room heater repair, geyser installation & servicing.',         color:'#dc3545' }
  ],
  features: [
    { icon:'⚡', title:'Same-Day Service',        desc:'Book before 2 PM, get service today' },
    { icon:'🏆', title:'Certified Technicians',   desc:'10+ years experienced professionals' },
    { icon:'🔧', title:'All Brands Supported',    desc:'Daikin, Voltas, Blue Star & more'    },
    { icon:'💰', title:'Transparent Pricing',     desc:'No hidden charges, fixed rates'       },
    { icon:'🛡️', title:'90-Day Warranty',         desc:'Service warranty on all repairs'      },
    { icon:'📞', title:'24/7 Support',            desc:'Emergency helpline always available'  }
  ],
  testimonials: [
    { name:'Rajesh Sharma', location:'Pune',   rating:5, text:'Excellent service! The technician arrived within 2 hours and fixed my AC perfectly. Very professional and affordable.', service:'AC Repair' },
    { name:'Priya Kulkarni',location:'PCMC',   rating:5, text:'I got my RO system serviced and CCTV installed. Amazing team, very clean work and the prices are genuinely fair.',       service:'RO + CCTV' },
    { name:'Amit Desai',    location:'Mumbai', rating:5, text:'Best AC installation service in Pune. They were on time, very knowledgeable and left no mess behind.',                  service:'AC Installation' },
    { name:'Sneha Patil',   location:'Nashik', rating:5, text:'Took their AMC plan and I have had zero stress since. Quick response every time I raise a service request.',            service:'AMC Plan' },
    { name:'Vikram Joshi',  location:'Pune',   rating:5, text:'The copper piping work was flawless. Very systematic team that knows their craft. Will definitely use again.',           service:'Copper Piping' }
  ],
  serviceAreas: [
    { city:'Pune',   areas:['Shivajinagar','Kothrud','Hadapsar','Baner']    },
    { city:'Mumbai', areas:['Andheri','Thane','Borivali','Dadar']           },
    { city:'PCMC',   areas:['Pimpri','Chinchwad','Akurdi','Nigdi']          },
    { city:'Nashik', areas:['Nashik Road','Gangapur','Cidco','Satpur']      }
  ],
  amcPlans: [
    { name:'Basic',    price:'₹1,499', period:'/year', highlight:false, services:['2 AC Services','1 RO Service','Free Filters','Priority Support'] },
    { name:'Standard', price:'₹2,999', period:'/year', highlight:true,  services:['4 AC Services','2 RO Services','Free Filters','CCTV Check-up','24/7 Support'] },
    { name:'Premium',  price:'₹4,999', period:'/year', highlight:false, services:['Unlimited AC Services','Quarterly RO Service','CCTV Maintenance','Free Parts (minor)','Priority 2hr Response'] }
  ]
};

// ════════════════════════════════════════════════════════════════
// INIT
// ════════════════════════════════════════════════════════════════
function init(data) {
  renderServices(data.services);
  renderFeatures(data.features);
  renderTestimonials(data.testimonials);
  renderAreas(data.serviceAreas);
  renderAMC(data.amcPlans);
  setupNavbar();
  setupHamburger();
  setupScrollReveal();
  setupTestimonialSlider(data.testimonials);
  setupContactForm();
  setupParticles();
  setupActiveNav();
}

// ════════════════════════════════════════════════════════════════
// RENDER FUNCTIONS
// ════════════════════════════════════════════════════════════════

function renderServices(services) {
  const grid = document.getElementById('servicesGrid');
  if (!grid) return;

  grid.innerHTML = services.map((s, i) => `
    <div class="service-card" data-delay="${i * 100}" onclick="location.href='#${s.id}-services'">
      <div class="card-stripe" style="background: linear-gradient(90deg, ${s.color}, ${s.color}aa);"></div>
      <span class="service-icon">${s.icon}</span>
      <h3>${s.title}</h3>
      <p>${s.description}</p>
      <span class="card-cta">Learn More →</span>
    </div>
  `).join('');

  observeCards('.service-card');
}

function renderFeatures(features) {
  const grid = document.getElementById('featuresGrid');
  if (!grid) return;

  grid.innerHTML = features.map((f, i) => `
    <div class="feature-card" data-delay="${i * 80}">
      <div class="feature-icon">${f.icon}</div>
      <div>
        <h3>${f.title}</h3>
        <p>${f.desc}</p>
      </div>
    </div>
  `).join('');

  observeCards('.feature-card');
}

function renderTestimonials(testimonials) {
  const track = document.getElementById('testimonialsTrack');
  if (!track) return;

  // Duplicate for smooth infinite feel on desktop
  const all = [...testimonials, ...testimonials];
  track.innerHTML = all.map(t => `
    <div class="testimonial-card">
      <div class="testimonial-stars">${'★'.repeat(t.rating)}</div>
      <p class="testimonial-text">${t.text}</p>
      <div class="testimonial-author">
        <div class="author-avatar">${t.name[0]}</div>
        <div>
          <div class="author-name">${t.name}</div>
          <div class="author-meta">${t.location} · ${t.service}</div>
        </div>
      </div>
    </div>
  `).join('');
}

function renderAreas(areas) {
  const grid = document.getElementById('areasGrid');
  if (!grid) return;

  grid.innerHTML = areas.map((a, i) => `
    <div class="area-card" data-delay="${i * 80}">
      <div class="area-city">${a.city}</div>
      <div class="area-tags">
        ${a.areas.map(area => `<span class="area-tag">${area}</span>`).join('')}
      </div>
    </div>
  `).join('');

  observeCards('.area-card');
}

function renderAMC(plans) {
  const grid = document.getElementById('amcGrid');
  if (!grid) return;

  grid.innerHTML = plans.map((p, i) => `
    <div class="amc-card ${p.highlight ? 'highlight' : ''}" data-delay="${i * 100}">
      ${p.highlight ? '<div class="amc-popular">⭐ Most Popular</div>' : ''}
      <div class="amc-name">${p.name}</div>
      <div class="amc-price">${p.price}</div>
      <div class="amc-period">${p.period}</div>
      <ul class="amc-features">
        ${p.services.map(s => `<li>${s}</li>`).join('')}
      </ul>
      <a href="#contact" class="btn ${p.highlight ? 'btn-primary' : 'btn-outline-danger'} btn-full">
        Get ${p.name} Plan
      </a>
    </div>
  `).join('');

  observeCards('.amc-card');
}

// ════════════════════════════════════════════════════════════════
// NAVBAR
// ════════════════════════════════════════════════════════════════

function setupNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function setupActiveNav() {
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: '-50% 0px -50% 0px' });

  sections.forEach(s => observer.observe(s));
}

// ════════════════════════════════════════════════════════════════
// HAMBURGER MENU
// ════════════════════════════════════════════════════════════════

function setupHamburger() {
  const burger  = document.getElementById('hamburger');
  const menu    = document.getElementById('navMenu');
  if (!burger || !menu) return;

  // Overlay
  const overlay = document.createElement('div');
  overlay.className = 'nav-overlay';
  document.body.appendChild(overlay);

  const open  = () => { burger.classList.add('active'); menu.classList.add('open'); overlay.classList.add('show'); document.body.style.overflow = 'hidden'; };
  const close = () => { burger.classList.remove('active'); menu.classList.remove('open'); overlay.classList.remove('show'); document.body.style.overflow = ''; };

  burger.addEventListener('click', () => menu.classList.contains('open') ? close() : open());
  overlay.addEventListener('click', close);

  // Close on nav link click
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
}

// ════════════════════════════════════════════════════════════════
// SCROLL REVEAL
// ════════════════════════════════════════════════════════════════

function setupScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  reveals.forEach(el => observer.observe(el));
}

function observeCards(selector) {
  const cards = document.querySelectorAll(selector);

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay || 0);
        setTimeout(() => entry.target.classList.add('visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  cards.forEach(card => observer.observe(card));
}

// ════════════════════════════════════════════════════════════════
// TESTIMONIAL SLIDER
// ════════════════════════════════════════════════════════════════

function setupTestimonialSlider(testimonials) {
  const track      = document.getElementById('testimonialsTrack');
  const dotsWrap   = document.getElementById('testimonialsDots');
  if (!track || !dotsWrap) return;

  const total       = testimonials.length;
  let   current     = 0;
  let   autoSlide;
  let   cardsPerView = getCardsPerView();

  // Dots
  for (let i = 0; i < total; i++) {
    const dot = document.createElement('button');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Go to review ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
  }

  function getCardsPerView() {
    if (window.innerWidth < 768) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  }

  function goTo(index) {
    current = index;
    cardsPerView = getCardsPerView();

    const cardWidth = track.children[0] ? track.children[0].offsetWidth + 24 : 0;
    track.style.transform = `translateX(-${current * cardWidth}px)`;

    dotsWrap.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === current));
  }

  function next() {
    goTo((current + 1) % total);
  }

  function startAuto() { autoSlide = setInterval(next, 4500); }
  function stopAuto()  { clearInterval(autoSlide); }

  startAuto();
  track.addEventListener('mouseenter', stopAuto);
  track.addEventListener('mouseleave', startAuto);

  // Touch swipe
  let startX = 0;
  track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; stopAuto(); }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) diff > 0 ? next() : goTo((current - 1 + total) % total);
    startAuto();
  });

  window.addEventListener('resize', () => goTo(current));
  goTo(0);
}

// ════════════════════════════════════════════════════════════════
// CONTACT FORM
// ════════════════════════════════════════════════════════════════

function setupContactForm() {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (!form) return;

  const rules = {
    name:    { required: true, minLen: 2,  label: 'Name' },
    phone:   { required: true, pattern: /^[6-9]\d{9}$|^\+91\s?\d{10}$/, label: 'Phone number' },
    service: { required: true, label: 'Service' }
  };

  function validate(field, value) {
    const rule = rules[field];
    if (!rule) return '';
    if (rule.required && !value.trim()) return `${rule.label} is required.`;
    if (rule.minLen && value.trim().length < rule.minLen) return `${rule.label} must be at least ${rule.minLen} characters.`;
    if (rule.pattern && !rule.pattern.test(value.trim().replace(/\s/g, ''))) return `Please enter a valid 10-digit phone number.`;
    return '';
  }

  function showError(fieldId, msg) {
    const input = document.getElementById(fieldId);
    const error = document.getElementById(fieldId + 'Error');
    if (input)  input.classList.toggle('error', !!msg);
    if (error)  error.textContent = msg;
  }

  // Realtime validation
  ['name', 'phone', 'service'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', () => showError(id, validate(id, el.value)));
    el.addEventListener('blur',  () => showError(id, validate(id, el.value)));
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const fields  = ['name', 'phone', 'service'];
    let   isValid = true;

    fields.forEach(id => {
      const el  = document.getElementById(id);
      const msg = validate(id, el ? el.value : '');
      showError(id, msg);
      if (msg) isValid = false;
    });

    if (!isValid) return;

    // Simulate submission
    const btn      = form.querySelector('button[type="submit"]');
    const btnText  = btn.querySelector('.btn-text');
    const btnLoad  = btn.querySelector('.btn-loader');

    btn.disabled    = true;
    btnText.style.display = 'none';
    btnLoad.style.display = 'inline';

    await wait(1800);

    form.style.display    = 'none';
    success.style.display = 'flex';
  });
}

// ════════════════════════════════════════════════════════════════
// HERO PARTICLES
// ════════════════════════════════════════════════════════════════

function setupParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;

  const count = 30;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      width: ${Math.random() * 6 + 2}px;
      height: ${Math.random() * 6 + 2}px;
      animation-duration: ${Math.random() * 15 + 10}s;
      animation-delay: ${Math.random() * 10}s;
      opacity: ${Math.random() * 0.4 + 0.1};
    `;
    container.appendChild(p);
  }
}

// ════════════════════════════════════════════════════════════════
// UTILITIES
// ════════════════════════════════════════════════════════════════

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Smooth scroll for anchor links (polyfill for older browsers)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

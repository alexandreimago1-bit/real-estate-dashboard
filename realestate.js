// ===== PROPERTY DATA =====
const properties = [
  {
    price: "$4,200,000",
    name: "Meridian Villa",
    location: "Malibu, California",
    badge: "New Listing",
    beds: 5, baths: 4, sqft: "5,200",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80"
  },
  {
    price: "$7,800,000",
    name: "Sky Penthouse",
    location: "Manhattan, New York",
    badge: "Featured",
    beds: 3, baths: 3, sqft: "3,800",
    img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80"
  },
  {
    price: "$12,500,000",
    name: "Coastal Sanctuary",
    location: "Miami Beach, Florida",
    badge: "Exclusive",
    beds: 6, baths: 5, sqft: "8,400",
    img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&q=80"
  },
  {
    price: "$3,100,000",
    name: "Alpine Retreat",
    location: "Aspen, Colorado",
    badge: "New Listing",
    beds: 4, baths: 3, sqft: "4,100",
    img: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600&q=80"
  },
  {
    price: "$9,400,000",
    name: "Harbor View Estate",
    location: "Sydney, Australia",
    badge: "Featured",
    beds: 5, baths: 4, sqft: "6,700",
    img: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&q=80"
  },
  {
    price: "$5,600,000",
    name: "The Terrace",
    location: "Barcelona, Spain",
    badge: "Exclusive",
    beds: 4, baths: 3, sqft: "4,900",
    img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=80"
  }
];


// ===== RENDER CARDS =====
function renderCards(list) {
  const grid = document.getElementById('cardsGrid');
  grid.innerHTML = list.map(p => `
    <div class="prop-card reveal">
      <div class="prop-img" style="background-image:url('${p.img}')">
        <span class="prop-badge">${p.badge}</span>
      </div>
      <div class="prop-body">
        <div class="prop-price">${p.price}</div>
        <div class="prop-name">${p.name}</div>
        <div class="prop-loc">📍 ${p.location}</div>
        <div class="prop-meta">
          <span><strong>${p.beds}</strong> Beds</span>
          <span><strong>${p.baths}</strong> Baths</span>
          <span><strong>${p.sqft}</strong> sqft</span>
        </div>
      </div>
    </div>
  `).join('');
  observeReveal();
}

renderCards(properties);


// ===== NAVBAR SCROLL =====
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  nav.classList.toggle('scrolled', window.scrollY > 60);
});


// ===== PARALLAX HERO BG =====
window.addEventListener('scroll', () => {
  const bg = document.querySelector('.hero-bg');
  if (bg) bg.style.transform = `translateY(${window.scrollY * 0.3}px)`;
});


// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});


// ===== COUNTER ANIMATION =====
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      el.textContent = target + (el.dataset.target === "98" ? "%" : "+");
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current);
    }
  }, 16);
}

const counters = document.querySelectorAll('.stat-num');
let countersStarted = false;

const heroObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !countersStarted) {
      countersStarted = true;
      counters.forEach(animateCounter);
    }
  });
}, { threshold: 0.5 });

counters.forEach(c => heroObserver.observe(c));


// ===== SCROLL REVEAL =====
function observeReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 100);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  revealEls.forEach(el => observer.observe(el));
}

// Reveal about & contact sections too
document.querySelectorAll('.about-text, .about-img-wrap, .contact').forEach(el => {
  el.classList.add('reveal');
});
observeReveal();


// ===== CONTACT FORM =====
document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const name = document.getElementById('fname').value.trim();
  const email = document.getElementById('femail').value.trim();
  const message = document.getElementById('fmessage').value.trim();
  const msg = document.getElementById('formMsg');

  if (!name || !email || !message) {
    msg.style.color = '#e05555';
    msg.textContent = 'Please fill in all fields.';
    return;
  }

  msg.style.color = 'var(--gold)';
  msg.textContent = `Thank you, ${name}! We'll be in touch soon.`;
  this.reset();
});
// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ===== MOBILE MENU TOGGLE =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close menu when a nav link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ===== ACTIVE NAV LINK ON SCROLL =====
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link');

function updateActiveLink() {
  const scrollY = window.scrollY;
  sections.forEach(section => {
    const top = section.offsetTop - 100;
    const bottom = top + section.offsetHeight;
    const id = section.getAttribute('id');
    if (scrollY >= top && scrollY < bottom) {
      navItems.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === '#' + id) {
          link.style.color = '#ffffff';
        }
      });
    }
  });
}
window.addEventListener('scroll', updateActiveLink);

// ===== SCROLL REVEAL ANIMATION =====
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      // Stagger delay for sibling cards
      const siblings = entry.target.parentElement.querySelectorAll('.reveal');
      let delay = 0;
      siblings.forEach((sib, i) => {
        if (sib === entry.target) delay = i * 80;
      });
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -40px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// ===== SPORT CARD COLOR ACCENT ON HOVER =====
const sportColors = {
  futboll: '#00c851',
  basketboll: '#ff6b00',
  not: '#0057ff',
  atletike: '#ffd600',
  volejboll: '#e91e63',
};

document.querySelectorAll('.sport-card[data-sport]').forEach(card => {
  const sport = card.getAttribute('data-sport');
  const color = sportColors[sport];
  if (color) {
    const bar = card.querySelector('.card-accent-bar');
    if (bar) {
      bar.style.background = `linear-gradient(180deg, ${color}, ${color}aa)`;
    }
    card.addEventListener('mouseenter', () => {
      card.style.borderColor = color + '55';
      card.style.boxShadow = `0 8px 40px rgba(0,0,0,0.4), 0 0 40px ${color}22`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.borderColor = '';
      card.style.boxShadow = '';
    });
  }
});

// ===== CONTACT FORM SUBMIT =====
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = contactForm.querySelector('.btn');
  const btnText = btn.querySelector('.btn-text');

  // Simulate loading
  btnText.textContent = 'Duke dërguar...';
  btn.disabled = true;

  setTimeout(() => {
    formSuccess.classList.add('show');
    contactForm.reset();
    btnText.textContent = 'Dërgo Mesazhin ⚡';
    btn.disabled = false;

    setTimeout(() => {
      formSuccess.classList.remove('show');
    }, 5000);
  }, 1200);
});

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offset = document.getElementById('navbar').offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ===== HERO STATS COUNTER ANIMATION =====
function animateCounter(el, target, suffix) {
  let current = 0;
  const increment = target / 50;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current) + suffix;
  }, 30);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const statNums = entry.target.querySelectorAll('.stat-num');
      statNums.forEach(num => {
        const text = num.textContent;
        const numMatch = text.match(/\d+/);
        const suffix = text.replace(/\d+/, '');
        if (numMatch) {
          animateCounter(num, parseInt(numMatch[0]), suffix);
        }
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

// ===== NEWS CARD CLICK RIPPLE =====
document.querySelectorAll('.news-read').forEach(btn => {
  btn.addEventListener('click', function () {
    const original = this.textContent;
    this.textContent = '✓ Lexuar';
    this.style.color = '#00c851';
    setTimeout(() => {
      this.textContent = original;
      this.style.color = '';
    }, 2000);
  });
});

// ===== PARALLAX HERO SHAPES =====
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const shapes = document.querySelectorAll('.shape');
  shapes.forEach((shape, i) => {
    const speed = 0.1 * (i + 1);
    shape.style.transform = `translateY(${scrolled * speed}px)`;
  });
});

console.log('%c⚡ SportZone Albania — Website i ngarkuar me sukses!', 
  'color: #0057ff; font-size: 14px; font-weight: bold; padding: 8px;');

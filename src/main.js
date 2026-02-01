// ============================================
// Premium Portfolio Interactions
// Custom cursor, mouse spotlight, 3D tilt, magnetic buttons
// ============================================

const isTouchDevice = () => !window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      document.querySelector('.nav')?.classList.remove('nav-open');
    }
  });
});

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');
if (navToggle && nav) {
  navToggle.addEventListener('click', () => nav.classList.toggle('nav-open'));
}

// Scroll handler for nav and progress bar
function handleScroll() {
  const navEl = document.getElementById('nav');
  if (navEl) navEl.classList.toggle('nav-scrolled', window.scrollY > 50);

  const progressEl = document.getElementById('scrollProgress');
  if (progressEl) {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    progressEl.style.width = (docHeight > 0 ? (scrollTop / docHeight) * 100 : 0) + '%';
  }
}
window.addEventListener('scroll', handleScroll);
handleScroll();

// Intersection Observer for fade-in animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.section, .project-card, .cert-card, .edu-item').forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});

// ============================================
// CUSTOM CURSOR & MOUSE EFFECTS (Desktop only)
// ============================================
if (!isTouchDevice() && !prefersReducedMotion()) {
  const cursor = document.getElementById('cursor');
  const cursorDot = cursor?.querySelector('.cursor-dot');
  const cursorRing = cursor?.querySelector('.cursor-ring');
  const spotlight = document.getElementById('mouseSpotlight');

  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;
  let spotlightX = 0, spotlightY = 0;

  // Mouse move - update positions
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (cursor) cursor.classList.remove('hidden');
    if (spotlight) {
      spotlight.classList.remove('hidden');
      spotlight.style.left = mouseX + 'px';
      spotlight.style.top = mouseY + 'px';
    }
  });

  // Mouse leave - hide cursor
  document.addEventListener('mouseleave', () => {
    cursor?.classList.add('hidden');
    spotlight?.classList.add('hidden');
  });

  // Hover state for interactive elements
  document.querySelectorAll('a, button, .magnetic-btn, .tilt-card').forEach(el => {
    el.addEventListener('mouseenter', () => cursor?.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursor?.classList.remove('hover'));
  });
}

// ============================================
// 3D TILT EFFECT (Cards react to mouse position)
// ============================================
if (!isTouchDevice() && !prefersReducedMotion()) {
  const tiltCards = document.querySelectorAll('.tilt-card');
  const tiltAmount = 12;
  const tiltSmoothness = 0.15;

  tiltCards.forEach(card => {
    let currentX = 0, currentY = 0;
    let targetX = 0, targetY = 0;

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      targetX = -y * tiltAmount;
      targetY = x * tiltAmount;
    });

    card.addEventListener('mouseleave', () => {
      targetX = 0;
      targetY = 0;
    });

    function animateTilt() {
      currentX += (targetX - currentX) * tiltSmoothness;
      currentY += (targetY - currentY) * tiltSmoothness;
      const isHover = targetX !== 0 || targetY !== 0;
      let lift = '';
      if (isHover) {
        if (card.classList.contains('project-card')) lift = ' translateY(-6px)';
        else if (card.classList.contains('skill-category')) lift = ' translateY(-4px)';
        else if (card.classList.contains('cert-card')) lift = ' translateY(-2px)';
      }
      card.style.transform = `perspective(1000px) rotateX(${currentX}deg) rotateY(${currentY}deg) translateZ(0)${lift}`;
      requestAnimationFrame(animateTilt);
    }
    animateTilt();
  });
}

// ============================================
// MAGNETIC BUTTONS (Buttons pull toward cursor)
// ============================================
if (!isTouchDevice() && !prefersReducedMotion()) {
  const magneticBtns = document.querySelectorAll('.magnetic-btn');
  const magneticStrength = 0.3;

  magneticBtns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * magneticStrength;
      const y = (e.clientY - rect.top - rect.height / 2) * magneticStrength;
      const scale = btn.classList.contains('btn-primary') ? ' scale(1.02)' : '';
      btn.style.transform = `translate(${x}px, ${y}px)${scale}`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0, 0)';
    });
  });
}

// ============================================
// HERO 3D CURSOR EFFECT (Only on text in the middle)
// Image stays stable - soul of the portfolio
// ============================================
if (!isTouchDevice() && !prefersReducedMotion()) {
  const heroContent = document.getElementById('heroContent');
  const tiltAmount = 6;
  let contentX = 0, contentY = 0;
  let contentRotateX = 0, contentRotateY = 0;
  let targetX = 0, targetY = 0;
  let targetRotateX = 0, targetRotateY = 0;

  if (heroContent) {
    document.addEventListener('mousemove', (e) => {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      const x = (e.clientX - centerX) / centerX;
      const y = (e.clientY - centerY) / centerY;
      targetX = x * 8;
      targetY = y * 8;
      targetRotateX = -y * tiltAmount;
      targetRotateY = x * tiltAmount;
    });

    document.addEventListener('mouseleave', () => {
      targetX = 0;
      targetY = 0;
      targetRotateX = 0;
      targetRotateY = 0;
    });

    function animateHeroContent() {
      contentX += (targetX - contentX) * 0.08;
      contentY += (targetY - contentY) * 0.08;
      contentRotateX += (targetRotateX - contentRotateX) * 0.08;
      contentRotateY += (targetRotateY - contentRotateY) * 0.08;
      heroContent.style.transform = `perspective(1000px) rotateX(${contentRotateX}deg) rotateY(${contentRotateY}deg) translate(${contentX}px, ${contentY}px)`;
      requestAnimationFrame(animateHeroContent);
    }
    animateHeroContent();
  }
}

// ============================================
// SMOOTH CURSOR FOLLOW (Lerp for fluid movement)
// ============================================
if (!isTouchDevice() && !prefersReducedMotion()) {
  const cursor = document.getElementById('cursor');
  if (cursor) {
    let cx = -100, cy = -100;
    let tx = -100, ty = -100;

    document.addEventListener('mousemove', (e) => {
      tx = e.clientX;
      ty = e.clientY;
    });

    function smoothCursor() {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      cursor.style.left = cx + 'px';
      cursor.style.top = cy + 'px';
      requestAnimationFrame(smoothCursor);
    }
    smoothCursor();
  }
}

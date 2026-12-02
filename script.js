(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Small, decorative stars. Keep the DOM light and avoid motion when requested.
  const starfield = document.querySelector('.starfield');
  if (starfield && !reduceMotion) {
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < 34; i++) {
      const star = document.createElement('i');
      star.className = 'floating-star';
      star.setAttribute('aria-hidden', 'true');
      star.style.left = `${(i * 37 + 11) % 100}%`;
      star.style.top = `${(i * 61 + 7) % 100}%`;
      star.style.setProperty('--delay', `${(i % 9) * -0.7}s`);
      star.style.setProperty('--duration', `${3 + (i % 5)}s`);
      fragment.appendChild(star);
    }
    starfield.appendChild(fragment);
  }

  if (finePointer && !reduceMotion) {
    window.addEventListener('pointermove', event => {
      document.body.style.setProperty('--mx', `${event.clientX}px`);
      document.body.style.setProperty('--my', `${event.clientY}px`);
    }, { passive: true });
  }

  // Mobile navigation.
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.textContent = open ? '×' : '☰';
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.textContent = '☰';
    }));
  }

  // Scroll reveals and count-up stats.
  const revealItems = document.querySelectorAll('.reveal');
  const countUp = element => {
    const target = Number(element.dataset.count);
    const suffix = element.dataset.suffix || '';
    if (reduceMotion) { element.textContent = `${target}${suffix}`; return; }
    const start = performance.now();
    const duration = 1100;
    const tick = now => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      const number = entry.target.querySelector('[data-count]');
      if (number && !number.dataset.counted) {
        number.dataset.counted = 'true';
        countUp(number);
      }
      observer.unobserve(entry.target);
    }), { threshold: 0.14 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
    document.querySelectorAll('[data-count]').forEach(countUp);
  }

  // Project category filters.
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  filterButtons.forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach(item => item.classList.toggle('active', item === button));
    projectCards.forEach(card => {
      const categories = (card.dataset.category || '').split(' ');
      card.hidden = filter !== 'all' && !categories.includes(filter);
    });
  }));

  // Gentle 3D tilt on pointer devices only.
  if (finePointer && !reduceMotion) {
    document.querySelectorAll('.project-card').forEach(card => {
      card.addEventListener('pointermove', event => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        card.style.transform = `perspective(900px) rotateY(${x * 2.5}deg) rotateX(${-y * 2.5}deg) translateY(-3px)`;
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
  }
})();

// =========================================
// SIGNAL ZERO: REVEAL COSMIC TRANSMISSION
// =========================================

const signalTrigger = document.getElementById('signalTrigger');
const signalVisual = document.getElementById('signalVisual');

if (signalTrigger && signalVisual) {
  signalTrigger.addEventListener('click', () => {
    const isActive = signalVisual.classList.toggle('signal-active');

    signalTrigger.setAttribute('aria-expanded', String(isActive));

    signalTrigger.setAttribute(
      'aria-label',
      isActive ? 'Hide the cosmic transmission' : 'Reveal the mysterious signal'
    );
  });
}
import { animate, inView, scroll, stagger } from 'motion';

export function initMotionUI() {
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motionQuery.matches) {
    return () => {};
  }

  const cleanups = [];

  // 1. Scroll progress bar in header
  const progressBar = document.querySelector('[data-scroll-progress]');
  if (progressBar instanceof HTMLElement) {
    const stopProgress = scroll(
      animate(progressBar, { scaleX: [0, 1] }, { ease: 'linear' }),
    );
    cleanups.push(stopProgress);
  }

  // 2. Hero entrance choreography
  const heroItems = document.querySelectorAll(
    '.hero .eyebrow, .hero h1, .hero__intro, .hero__actions, .hero__divider, .hero__practitioner-meta, .hero__scroll-hint',
  );
  if (heroItems.length > 0) {
    animate(
      heroItems,
      { opacity: [0, 1], y: [20, 0] },
      {
        delay: stagger(0.065, { startDelay: 0.06 }),
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    );
  }

  const floatingNote = document.querySelector('.hero__floating-note');
  if (floatingNote instanceof HTMLElement) {
    animate(
      floatingNote,
      { opacity: [0, 1], y: [24, 0] },
      { delay: 0.28, duration: 0.65, ease: [0.22, 1, 0.36, 1] },
    );
  }

  // 3. Section reveal choreography on scroll into view
  const sectionGroups = [
    {
      target: '.glance-bar',
      items: '.glance-item',
    },
    {
      target: '#care',
      items: '#care .section-kicker, #care h2, #care .care-section__lead, #care .approach-row',
    },
    {
      target: '#conditions',
      items: '#conditions .section-kicker, #conditions h2, #conditions .conditions-header__lead',
    },
    {
      target: '#doctor',
      items: '#doctor .section-kicker, #doctor .doctor-section__heading, #doctor .doctor-section__name, #doctor .doctor-section__credential, #doctor .doctor-section__bio, #doctor .pill-btn, #doctor .doctor-credentials-panel',
    },
    {
      target: '.first-visit-section',
      items: '.first-visit-section .section-kicker, .first-visit-section h2, .journey-step',
    },
    {
      target: '#visit',
      items: '#visit .section-kicker, #visit h2, #visit .visit-section__sub, #visit .visit-card',
    },
    {
      target: '.faq-section',
      items: '.faq-section .section-kicker, .faq-section h2, .faq-section__prompt, .faq-section__call, .faq-item',
    },
    {
      target: '.invite-banner',
      items: '.invite-banner .section-kicker, .invite-banner h2, .invite-banner__actions > *',
    },
  ];

  sectionGroups.forEach(({ target, items }) => {
    const section = document.querySelector(target);
    if (!section) return;

    const stopInView = inView(
      section,
      () => {
        const elements = document.querySelectorAll(items);
        if (elements.length > 0) {
          animate(
            elements,
            { opacity: [0, 1], y: [22, 0] },
            {
              delay: stagger(0.055),
              duration: 0.55,
              ease: [0.22, 1, 0.36, 1],
            },
          );
        }
      },
      { amount: 0.16 },
    );
    cleanups.push(stopInView);
  });

  // Staggered condition cards entrance
  const conditionsGrid = document.querySelector('.conditions-grid');
  if (conditionsGrid) {
    const stopGrid = inView(
      conditionsGrid,
      () => {
        const cards = conditionsGrid.querySelectorAll('.condition-card');
        if (cards.length > 0) {
          animate(
            cards,
            { opacity: [0, 1], y: [24, 0] },
            {
              delay: stagger(0.045),
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1],
            },
          );
        }
      },
      { amount: 0.12 },
    );
    cleanups.push(stopGrid);
  }

  // 4. Interactive 3D perspective tilt on cards
  const tiltCards = document.querySelectorAll('[data-tilt-card]');
  tiltCards.forEach((card) => {
    if (!(card instanceof HTMLElement)) return;

    const handleMove = (event) => {
      const rect = card.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const relX = (event.clientX - rect.left) / rect.width;
      const relY = (event.clientY - rect.top) / rect.height;
      const rotateY = (relX - 0.5) * 7;
      const rotateX = (0.5 - relY) * 7;

      card.style.setProperty('--rx', `${rotateX.toFixed(2)}deg`);
      card.style.setProperty('--ry', `${rotateY.toFixed(2)}deg`);
    };

    const handleLeave = () => {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    };

    card.addEventListener('pointermove', handleMove, { passive: true });
    card.addEventListener('pointerleave', handleLeave, { passive: true });

    cleanups.push(() => {
      card.removeEventListener('pointermove', handleMove);
      card.removeEventListener('pointerleave', handleLeave);
    });
  });

  // 5. Magnetic spring pull on pill CTA buttons
  const magneticButtons = document.querySelectorAll('.pill-btn');
  magneticButtons.forEach((btn) => {
    if (!(btn instanceof HTMLElement)) return;

    const onMove = (event) => {
      const rect = btn.getBoundingClientRect();
      const dx = (event.clientX - (rect.left + rect.width / 2)) * 0.14;
      const dy = (event.clientY - (rect.top + rect.height / 2)) * 0.18;
      animate(
        btn,
        { x: dx, y: dy },
        { type: 'spring', bounce: 0.25, visualDuration: 0.25 },
      );
    };

    const onLeave = () => {
      animate(
        btn,
        { x: 0, y: 0 },
        { type: 'spring', bounce: 0.3, visualDuration: 0.4 },
      );
    };

    btn.addEventListener('pointermove', onMove, { passive: true });
    btn.addEventListener('pointerleave', onLeave, { passive: true });

    cleanups.push(() => {
      btn.removeEventListener('pointermove', onMove);
      btn.removeEventListener('pointerleave', onLeave);
    });
  });

  return () => {
    cleanups.forEach((fn) => fn?.());
  };
}

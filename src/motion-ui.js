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
    '.hero__badges, .hero h1, .hero__intro, .hero__quick-tags, .hero__actions, .hero__hours-bar',
  );
  if (heroItems.length > 0) {
    animate(
      heroItems,
      {
        opacity: [0, 1],
        y: [22, 0],
      },
      {
        delay: stagger(0.075, { startDelay: 0.08 }),
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      },
    );
  }

  const heroOrbs = document.querySelectorAll('.hero__orb');
  if (heroOrbs.length > 0) {
    animate(
      heroOrbs,
      {
        opacity: [0, 1],
        scale: [0.86, 1],
      },
      {
        delay: stagger(0.12, { startDelay: 0.18 }),
        duration: 0.9,
        ease: [0.16, 1, 0.3, 1],
      },
    );
  }

  // 3. Section reveal choreography on scroll into view
  const sectionGroups = [
    {
      target: '#care',
      items: '#care .section-kicker, #care .eyebrow, #care h2, #care .care-section__content > p, #care .pillar-card',
    },
    {
      target: '#conditions',
      items: '#conditions .section-kicker, #conditions .eyebrow, #conditions h2, #conditions .conditions-header__lead',
    },
    {
      target: '#doctor',
      items: '#doctor .section-kicker, #doctor .eyebrow, #doctor h2, #doctor .doctor-section__credential, #doctor .doctor-section__content > p, #doctor .doctor-highlight',
    },
    {
      target: '#visit',
      items: '#visit .section-kicker, #visit .eyebrow, #visit h2, #visit .visit-card',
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
            { opacity: [0, 1], y: [24, 0] },
            {
              delay: stagger(0.06),
              duration: 0.58,
              ease: [0.22, 1, 0.36, 1],
            },
          );
        }
      },
      { amount: 0.18 },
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
            { opacity: [0, 1], y: [28, 0] },
            {
              delay: stagger(0.055),
              duration: 0.55,
              ease: [0.22, 1, 0.36, 1],
            },
          );
        }
      },
      { amount: 0.12 },
    );
    cleanups.push(stopGrid);
  }

  // 4. Interactive 3D perspective tilt & specular glare on cards
  const tiltCards = document.querySelectorAll(
    '.condition-card, .pillar-card, .visit-card, .doctor-highlight, .care-section__visual, .doctor-visual, .hero__visual',
  );

  tiltCards.forEach((card) => {
    if (!(card instanceof HTMLElement)) return;

    const handleMove = (event) => {
      const rect = card.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const relX = (event.clientX - rect.left) / rect.width;
      const relY = (event.clientY - rect.top) / rect.height;
      const rotateY = (relX - 0.5) * 10;
      const rotateX = (0.5 - relY) * 10;

      card.style.setProperty('--rx', `${rotateX.toFixed(2)}deg`);
      card.style.setProperty('--ry', `${rotateY.toFixed(2)}deg`);
      card.style.setProperty('--gx', `${(relX * 100).toFixed(1)}%`);
      card.style.setProperty('--gy', `${(relY * 100).toFixed(1)}%`);
      card.style.setProperty('--bx', `${((0.5 - relX) * 14).toFixed(1)}px`);
      card.style.setProperty('--by', `${((0.5 - relY) * 14).toFixed(1)}px`);
      card.classList.add('is-tilting');
    };

    const handleLeave = () => {
      card.classList.remove('is-tilting');
      animate(
        card,
        { rotateX: 0, rotateY: 0 },
        { type: 'spring', bounce: 0.2, visualDuration: 0.35 },
      );
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
      card.style.setProperty('--bx', '0px');
      card.style.setProperty('--by', '0px');
    };

    card.addEventListener('pointermove', handleMove, { passive: true });
    card.addEventListener('pointerleave', handleLeave, { passive: true });

    cleanups.push(() => {
      card.removeEventListener('pointermove', handleMove);
      card.removeEventListener('pointerleave', handleLeave);
    });
  });

  // 5. Magnetic spring pull on primary CTA buttons & quick tags
  const magneticButtons = document.querySelectorAll('.button, .header-call, .quick-tag');
  magneticButtons.forEach((btn) => {
    if (!(btn instanceof HTMLElement)) return;

    const onMove = (event) => {
      const rect = btn.getBoundingClientRect();
      const dx = (event.clientX - (rect.left + rect.width / 2)) * 0.18;
      const dy = (event.clientY - (rect.top + rect.height / 2)) * 0.22;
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

/* Progressive enhancement: navigation and content remain usable without effects. */
(() => {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  const technologies = {
    angular: 'Angular', react: 'React', typescript: 'TypeScript', javascript: 'JavaScript',
    csharp: 'C#', dotnet: 'ASP.NET Core', nodejs: 'Node.js', flutter: 'Flutter',
    java: 'Java', mysql: 'MySQL', sqlserver: 'SQL Server', git: 'Git', github: 'GitHub',
    vue: 'Vue.js', html: 'HTML', css: 'CSS', dart: 'Dart', python: 'Python',
    express: 'Express.js', vscode: 'VS Code', rest: 'REST APIs', ef: 'EF Core'
  };

  function technologyToken(key, className) {
    const token = document.createElement('span');
    token.className = className;
    token.dataset.icon = key;
    if (key === 'rest' || key === 'ef') {
      const symbol = document.createElement('span');
      symbol.className = 'skill-fallback';
      symbol.setAttribute('aria-hidden', 'true');
      symbol.textContent = key === 'rest' ? '{ }' : 'EF';
      token.append(symbol);
    } else {
      const image = document.createElement('img');
      image.src = `assets/icons/${key}.svg`;
      image.alt = '';
      image.width = 24;
      image.height = 24;
      image.loading = className === 'tech-token' ? 'eager' : 'lazy';
      token.append(image);
    }
    const label = document.createElement('span');
    label.textContent = technologies[key];
    token.append(label);
    return token;
  }

  const stripGroup = document.createElement('div');
  stripGroup.className = 'tech-group';
  Object.keys(technologies).slice(0, 13).forEach(key => stripGroup.append(technologyToken(key, 'tech-token')));
  const stripClone = stripGroup.cloneNode(true);
  stripClone.setAttribute('aria-hidden', 'true');
  $('#tech-track').append(stripGroup, stripClone);

  const skillGroups = [
    ['01', 'Frontend development', 'The interfaces people interact with.', ['angular', 'react', 'vue', 'typescript', 'javascript', 'html', 'css']],
    ['02', 'Backend development', 'The systems that make everything work.', ['dotnet', 'csharp', 'nodejs', 'express', 'java', 'python', 'rest']],
    ['03', 'Mobile development', 'Experiences beyond the browser.', ['flutter', 'dart']],
    ['04', 'Databases', 'A reliable home for application data.', ['sqlserver', 'mysql', 'ef']],
    ['05', 'Development tools', 'Better habits. Better workflows.', ['git', 'github', 'vscode']]
  ];
  skillGroups.forEach(([number, title, description, keys]) => {
    const card = document.createElement('article');
    card.className = 'card skill-card spotlight reveal';
    const heading = document.createElement('div');
    heading.className = 'skill-card-heading';
    const label = document.createElement('span');
    label.className = 'mono';
    label.textContent = number;
    const h3 = document.createElement('h3');
    h3.textContent = title;
    heading.append(label, h3);
    const paragraph = document.createElement('p');
    paragraph.textContent = description;
    const tokens = document.createElement('div');
    tokens.className = 'skill-tokens';
    keys.forEach(key => tokens.append(technologyToken(key, 'skill-token')));
    card.append(heading, paragraph, tokens);
    $('#skills-grid').append(card);
  });

  // Mobile navigation, including keyboard dismissal and focus restoration.
  const menu = $('.menu-toggle');
  const navigation = $('#navigation');
  function closeMenu(restoreFocus = false) {
    const wasOpen = menu.getAttribute('aria-expanded') === 'true';
    navigation.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Open navigation');
    if (wasOpen && restoreFocus) menu.focus();
  }
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    navigation.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  $$('a', navigation).forEach(link => link.addEventListener('click', () => closeMenu()));
  document.addEventListener('click', event => {
    if (!navigation.contains(event.target) && !menu.contains(event.target)) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu(true);
  });
  window.matchMedia('(min-width: 681px)').addEventListener('change', () => closeMenu());

  // Explicit animation control in addition to hover and focus pausing.
  const marqueeToggle = $('#marquee-toggle');
  marqueeToggle.addEventListener('click', () => {
    const paused = $('.tech-strip').classList.toggle('paused');
    marqueeToggle.setAttribute('aria-pressed', String(paused));
    marqueeToggle.setAttribute('aria-label', `${paused ? 'Play' : 'Pause'} technology animation`);
    $('use', marqueeToggle).setAttribute('href', `assets/ui-icons.svg#${paused ? 'play' : 'pause'}`);
  });

  // Reveal only after the observer is ready; content stays visible if JS is unavailable.
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px 20px 0px' });
    if (!reducedMotion.matches) document.documentElement.classList.add('motion-ready');
    $$('.reveal').forEach(element => {
      const siblings = [...element.parentElement.children];
      element.style.setProperty('--reveal-delay', `${Math.min(siblings.indexOf(element) % 3, 2) * 65}ms`);
      revealObserver.observe(element);
    });
    reducedMotion.addEventListener('change', event => {
      if (event.matches) document.documentElement.classList.remove('motion-ready');
    });
  }

  // One scheduled paint for progress, active navigation and back-to-top visibility.
  const sections = $$('.section-anchor');
  const navLinks = $$('a', navigation);
  let scrollFrame = 0;
  function updateScroll() {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    $('.scroll-progress').style.transform = `scaleX(${total > 0 ? window.scrollY / total : 0})`;
    $('.back-to-top').classList.toggle('visible', window.scrollY > 600);
    let current = sections[0];
    sections.forEach(section => {
      if (section.getBoundingClientRect().top <= window.innerHeight * .38) current = section;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 10) current = sections.at(-1);
    navLinks.forEach(link => {
      const active = link.getAttribute('href') === `#${current.id}`;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    scrollFrame = 0;
  }
  function scheduleScroll() {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScroll);
  }
  window.addEventListener('scroll', scheduleScroll, { passive: true });
  window.addEventListener('resize', scheduleScroll, { passive: true });
  updateScroll();

  // All pointer effects are disabled for touch devices and reduced-motion preferences.
  let pointerFrame = 0;
  let pointer = null;
  const ambient = $('.ambient-light');
  document.addEventListener('pointermove', event => {
    if (!finePointer.matches || reducedMotion.matches || event.pointerType === 'touch') return;
    pointer = { x: event.clientX, y: event.clientY, card: event.target.closest('.spotlight'), button: event.target.closest('.magnetic') };
    if (pointerFrame) return;
    pointerFrame = requestAnimationFrame(() => {
      const { x, y, card, button } = pointer;
      ambient.style.transform = `translate(${x - window.innerWidth * .4 - 325}px, ${y - 200}px)`;
      if (card) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--spot-x', `${x - rect.left}px`);
        card.style.setProperty('--spot-y', `${y - rect.top}px`);
        if (card.hasAttribute('data-tilt')) {
          card.style.setProperty('--tilt-x', `${(0.5 - (y - rect.top) / rect.height) * 2}deg`);
          card.style.setProperty('--tilt-y', `${((x - rect.left) / rect.width - 0.5) * 2}deg`);
        }
      }
      if (button) {
        const rect = button.getBoundingClientRect();
        button.style.transform = `translate(${(x - rect.left - rect.width / 2) * .1}px, ${(y - rect.top - rect.height / 2) * .1}px)`;
      }
      pointerFrame = 0;
    });
  }, { passive: true });
  $$('[data-tilt]').forEach(card => card.addEventListener('pointerleave', () => {
    card.style.setProperty('--tilt-x', '0deg');
    card.style.setProperty('--tilt-y', '0deg');
  }));
  $$('.magnetic').forEach(button => button.addEventListener('pointerleave', () => { button.style.transform = ''; }));

  // Decorative role typing is not an ARIA live region, avoiding repeated announcements.
  const roles = ['Full-stack Developer', 'Software Engineering Student', 'Curious Problem Solver'];
  const role = $('#animated-role');
  let roleIndex = 0;
  let character = roles[0].length;
  let deleting = true;
  let typingTimer;
  function typeRole() {
    if (reducedMotion.matches || document.hidden) return;
    const text = roles[roleIndex];
    character += deleting ? -1 : 1;
    role.textContent = text.slice(0, character);
    let delay = deleting ? 40 : 75;
    if (character === 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; delay = 300; }
    if (!deleting && character === roles[roleIndex].length) { deleting = true; delay = 2400; }
    typingTimer = window.setTimeout(typeRole, delay);
  }
  function restartTyping() {
    clearTimeout(typingTimer);
    if (reducedMotion.matches) { role.textContent = roles[0]; return; }
    roleIndex = 0;
    character = roles[0].length;
    deleting = true;
    role.textContent = roles[0];
    if (!document.hidden) typingTimer = window.setTimeout(typeRole, 2400);
  }
  reducedMotion.addEventListener('change', restartTyping);
  document.addEventListener('visibilitychange', restartTyping);
  restartTyping();

  // Project details use only content already supplied in the CV and portfolio.
  const projects = {
    guru: {
      title: 'UR GURU', kicker: '01 / EDUCATION TECHNOLOGY · IN PROGRESS',
      description: 'A team-built learning platform for Sri Lankan A/L students, with live classes and the XACT assessment module.',
      tags: ['Angular', 'TypeScript', 'ASP.NET Core', 'C#', 'EF Core', 'JWT', 'LiveKit', 'PayHere', 'Cloudflare R2'],
      features: ['Role-based student, teacher and admin portals for teacher discovery, demo videos, enrollment and learning resources.', 'Live classes and online payment integration are part of the platform design.', 'XACT is designed for past-paper practice, customizable mock exams, automated grading and student performance analytics.', 'Team project using a modular monolith architecture and REST APIs.'],
      note: 'This project is in progress. Features describe the intended platform scope. No public repository link has been provided.'
    },
    mindforge: {
      title: 'MindForge', kicker: '02 / EVENTS & RESERVATIONS',
      description: 'Event discovery and parking reservations, with booking conflict handling and administration tools.',
      tags: ['Angular', 'ASP.NET Core', 'SQL Server', 'Entity Framework Core'],
      features: ['Built Angular booking and administration interfaces as part of a team project.', 'Implemented ASP.NET Core APIs for event and parking reservations.', 'Handled booking conflicts in the reservation workflow.'],
      note: 'The portfolio preview is an illustrative interface concept.',
      repo: 'https://github.com/thangarasathasvini1-creator/Event-Parking-MindForge'
    },
    clinic: {
      title: 'Community Clinic', kicker: '03 / HEALTHCARE & MANAGEMENT',
      description: 'A connected clinic management system for appointments, patient records, prescriptions, billing, and medicine inventory.',
      tags: ['React', 'Vite', 'Node.js', 'Express.js', 'MySQL'],
      features: ['Role-based portals for administrators, doctors, receptionists, patients and pharmacists.', 'Appointment scheduling, patient records and prescription workflows.', 'Billing, medicine dispensing and inventory management.'],
      note: 'The portfolio preview is an illustrative interface concept.',
      repo: 'https://github.com/jochimthilaharaj2001/UK-2-_-Community-Clinic-Appointment-and-Inventory-System'
    }
  };
  const dialog = $('#project-dialog');
  let dialogTrigger;
  $$('[data-project]').forEach(trigger => trigger.addEventListener('click', () => {
    const project = projects[trigger.dataset.project];
    if (!project) return;
    dialogTrigger = trigger;
    $('#dialog-kicker').textContent = project.kicker;
    $('#dialog-title').textContent = project.title;
    $('#dialog-description').textContent = project.description;
    $('#dialog-note').textContent = project.note;
    const tags = project.tags.map(text => { const span = document.createElement('span'); span.textContent = text; return span; });
    $('#dialog-tags').replaceChildren(...tags);
    const features = project.features.map(text => { const li = document.createElement('li'); li.textContent = text; return li; });
    $('#dialog-features').replaceChildren(...features);
    const repo = $('#dialog-repo');
    repo.hidden = !project.repo;
    if (project.repo) repo.href = project.repo;
    else repo.removeAttribute('href');
    document.body.classList.add('modal-open');
    dialog.showModal();
    dialog.scrollTop = 0;
    $('.dialog-close', dialog).focus({ preventScroll: true });
  }));
  $('.dialog-close', dialog).addEventListener('click', () => dialog.close());
  $('.dialog-done', dialog).addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const focusable = $$('a[href], button:not([disabled]), [tabindex="0"]', dialog)
      .filter(element => !element.hidden && element.getClientRects().length > 0);
    const first = focusable[0];
    const last = focusable.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('modal-open');
    dialogTrigger?.focus({ preventScroll: true });
  });

  let toastTimer;
  function showToast(message) {
    const toast = $('#toast');
    toast.textContent = message;
    toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('visible'), 3000);
  }
  $('#copy-email').addEventListener('click', async () => {
    const email = 'bthilaharaj@gmail.com';
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(email);
      showToast('Email copied. Let’s talk!');
    } catch {
      // Works on HTTP and local-file previews where the modern clipboard may be unavailable.
      const field = document.createElement('textarea');
      field.value = email;
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.append(field);
      field.select();
      let copied = false;
      try { copied = document.execCommand('copy'); } catch { /* Offer manual copy below. */ }
      field.remove();
      $('#copy-email').focus({ preventScroll: true });
      showToast(copied ? 'Email copied. Let’s talk!' : `Copy this email: ${email}`);
    }
  });
  $('#year').textContent = new Date().getFullYear();
})();

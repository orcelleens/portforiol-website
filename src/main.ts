import './styles.css';
import {
  APPROACH_STEPS,
  BUSINESS_OUTCOMES,
  PROJECTS,
  SKILL_GROUPS,
  type ProjectItem,
} from './data/portfolio';

declare global {
  interface Window {
    ScrollCraft?: {
      mount: (root: Element) => { layout: () => void; read: () => void; destroy: () => void };
    };
  }
}

const TRENDBITES_SCREENS = [
  {
    id: 'home',
    label: '01 · Tendances',
    src: 'assets/trendbites-home.png',
    alt: "Écran d'accueil TrendBites montrant les recettes virales TikTok et YouTube",
  },
  {
    id: 'import',
    label: '02 · Import lien',
    src: 'assets/trendbites-import.png',
    alt: 'Modale TrendBites permettant de coller un lien YouTube ou TikTok',
  },
  {
    id: 'deals',
    label: '03 · Circulaires',
    src: 'assets/trendbites-deals.png',
    alt: 'Comparaison de prix d’ingrédients en spécial chez Super C via Flipp dans TrendBites',
  },
] as const;

function statusClass(tone: ProjectItem['statusTone']): string {
  return `status-badge status-badge--${tone}`;
}

function renderPreview(project: ProjectItem): string {
  if (project.previewType === 'trendbites') {
    const first = TRENDBITES_SCREENS[0];
    const buttons = TRENDBITES_SCREENS.map(
      (s, i) =>
        `<button type="button" class="tb-tab${i === 0 ? ' is-active' : ''}" data-tb-screen="${s.src}" data-tb-alt="${s.alt}" aria-pressed="${i === 0 ? 'true' : 'false'}">${s.label}</button>`
    ).join('');

    return `
      <div class="device-frame device-frame--interactive">
        <div class="device-frame__bar">
          <span class="device-dots" aria-hidden="true"><i></i><i></i><i></i></span>
          <span class="device-url">${project.frameTitle}</span>
        </div>
        <div class="device-frame__viewport device-frame__viewport--tb">
          <div class="tb-stage">
            <div class="tb-phone">
              <img id="tb-active-img" src="${first.src}" width="540" height="1170" alt="${first.alt}" loading="lazy">
            </div>
            <div class="tb-controls">
              <div class="tb-brand">
                <img src="assets/trendbites-icon.png" width="40" height="40" alt="Icône TrendBites" loading="lazy">
                <span>Vues mobiles</span>
              </div>
              ${buttons}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (project.previewType === 'hydra') {
    return `
      <div class="device-frame" data-sc-tilt="6">
        <div class="device-frame__bar">
          <span class="device-dots" aria-hidden="true"><i></i><i></i><i></i></span>
          <span class="device-url">${project.frameTitle}</span>
        </div>
        <div class="device-frame__viewport device-frame__viewport--hydra">
          <div class="hydra-preview" role="img" aria-label="Aperçu illustratif et anonymisé du thème Shopify Hydra en Liquid">
            <span class="hydra-preview__note">Exploration dev · Hors production</span>
            <pre class="hydra-preview__code"><code>{% <span class="hl-key">assign</span> condition = product.metafields.custom.condition %}
&lt;div class="card-grid" data-state="{{ condition }}"&gt;
  {% <span class="hl-key">render</span> 'card-media', product: product %}
  {% <span class="hl-key">render</span> 'card-price', variant: selected %}
&lt;/div&gt;</code></pre>
            <div class="hydra-preview__chips">
              <span>Sections Liquid</span>
              <span>Métachamps</span>
              <span>Sandbox dev</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  return `
    <div class="device-frame" data-sc-tilt="6">
      <div class="device-frame__bar">
        <span class="device-dots" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="device-url">${project.frameTitle}</span>
      </div>
      <div class="device-frame__viewport">
        <img src="${project.image}" width="1600" height="1000" alt="${project.imageAlt ?? project.name}" loading="lazy">
      </div>
    </div>
  `;
}

function renderBusinessSection(): void {
  const approachList = document.getElementById('approach-list');
  if (approachList) {
    approachList.innerHTML = APPROACH_STEPS.map((step) => `<li>${step}</li>`).join('');
  }

  const stage = document.getElementById('outcome-stage');
  const tabsWrap = document.querySelector<HTMLElement>('.outcome-tabs');
  const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-outcome-id]'));
  if (!stage || tabs.length === 0) return;

  const paintTab = (id: string, idx: number) => {
    const item = BUSINESS_OUTCOMES.find((o) => o.id === id) ?? BUSINESS_OUTCOMES[0];
    if (tabsWrap) tabsWrap.style.setProperty('--tab-idx', String(idx));

    tabs.forEach((t, i) => {
      const active = i === idx;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    stage.style.animation = 'none';
    void stage.offsetWidth;
    stage.style.animation = '';

    stage.innerHTML = `
      <h3>${item.headline}</h3>
      <p class="outcome-stage__summary">${item.summary}</p>
      <ul class="outcome-deliverables">
        ${item.deliverables.map((d) => `<li>${d}</li>`).join('')}
      </ul>
      <div class="outcome-tools" aria-label="Outils associés">
        ${item.tools.map((tool) => `<span>${tool}</span>`).join('')}
      </div>
    `;
  };

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => {
      const id = tab.getAttribute('data-outcome-id') ?? BUSINESS_OUTCOMES[0].id;
      paintTab(id, idx);
    });
  });

  paintTab(BUSINESS_OUTCOMES[0].id, 0);
}

function renderProjects(): void {
  const track = document.getElementById('projects-track');
  if (!track) return;

  track.innerHTML = PROJECTS.map((project, idx) => {
    const links: string[] = [];
    if (project.url && project.urlLabel) {
      links.push(
        `<a class="project-link" href="${project.url}" target="_blank" rel="noopener noreferrer">${project.urlLabel} ↗</a>`
      );
    }
    if (project.repoUrl && project.repoLabel) {
      links.push(
        `<a class="project-link" href="${project.repoUrl}" target="_blank" rel="noopener noreferrer">${project.repoLabel} ↗</a>`
      );
    }
    if (links.length === 0) {
      links.push(`<span class="project-link project-link--muted">${project.status}</span>`);
    }

    return `
      <article class="project-card surface-glow" id="project-${project.slug}" style="--card-idx: ${idx}">
        <div class="project-card__head">
          <span class="project-card__cat">${project.category}</span>
          <span class="${statusClass(project.statusTone)}">${project.status}</span>
        </div>

        ${renderPreview(project)}

        <div class="project-card__body">
          <h3 class="project-card__title">${project.name}</h3>
          <p class="project-card__desc">${project.description}</p>
          <p class="project-card__outcome"><span>Impact :</span> ${project.outcome}</p>

          <div class="project-card__stack" aria-label="Technologies">
            ${project.stack.slice(0, 6).map((tech) => `<span>${tech}</span>`).join('')}
          </div>
        </div>

        <div class="project-card__links">
          ${links.join('')}
        </div>
      </article>
    `;
  }).join('');
}

function renderSkillsAndFilters(): void {
  const grid = document.getElementById('skills-grid');
  if (!grid) return;

  grid.innerHTML = SKILL_GROUPS.map(
    (g) => `
      <article class="skill-panel surface-glow" data-skill-tag="${g.tag}">
        <h3>${g.title}</h3>
        <ul class="tag-list">
          ${g.items.map((item) => `<li>${item}</li>`).join('')}
        </ul>
        ${g.note ? `<p class="skill-panel__note">${g.note}</p>` : ''}
      </article>
    `
  ).join('');

  const filterButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-skill-filter]'));
  const panels = Array.from(grid.querySelectorAll<HTMLElement>('.skill-panel'));

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-skill-filter') ?? 'all';
      filterButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
      panels.forEach((panel) => {
        const tag = panel.getAttribute('data-skill-tag');
        panel.classList.toggle('is-dimmed', target !== 'all' && tag !== target);
      });
    });
  });
}

function initTrendBitesSwitcher(): void {
  const img = document.getElementById('tb-active-img') as HTMLImageElement | null;
  if (!img) return;
  const tabs = document.querySelectorAll<HTMLButtonElement>('[data-tb-screen]');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const src = tab.getAttribute('data-tb-screen');
      const alt = tab.getAttribute('data-tb-alt');
      if (!src) return;
      img.src = src;
      if (alt) img.alt = alt;
      tabs.forEach((other) => {
        const active = other === tab;
        other.classList.toggle('is-active', active);
        other.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    });
  });
}

function initHeroPointerDepth(): void {
  const heroVisual = document.querySelector<HTMLElement>('.hero__visual');
  if (!heroVisual) return;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!finePointer || reduced) return;

  let targetX = 0;
  let targetY = 0;
  let targetRx = 0;
  let targetRy = 0;
  let curX = 0;
  let curY = 0;
  let curRx = 0;
  let curRy = 0;
  let rafId = 0;

  const update = () => {
    curX += (targetX - curX) * 0.12;
    curY += (targetY - curY) * 0.12;
    curRx += (targetRx - curRx) * 0.12;
    curRy += (targetRy - curRy) * 0.12;

    heroVisual.style.setProperty('--px', `${curX.toFixed(2)}px`);
    heroVisual.style.setProperty('--py', `${curY.toFixed(2)}px`);
    heroVisual.style.setProperty('--rx', `${curRx.toFixed(2)}deg`);
    heroVisual.style.setProperty('--ry', `${curRy.toFixed(2)}deg`);

    if (
      Math.abs(targetX - curX) > 0.05 ||
      Math.abs(targetY - curY) > 0.05 ||
      Math.abs(targetRx - curRx) > 0.03 ||
      Math.abs(targetRy - curRy) > 0.03
    ) {
      rafId = requestAnimationFrame(update);
    } else {
      rafId = 0;
    }
  };

  heroVisual.addEventListener('pointermove', (e) => {
    const rect = heroVisual.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    targetX = nx * 18;
    targetY = ny * 18;
    targetRx = -ny * 7;
    targetRy = nx * 8;
    heroVisual.style.setProperty('--sx', `${((nx + 0.5) * 100).toFixed(1)}%`);
    heroVisual.style.setProperty('--sy', `${((ny + 0.5) * 100).toFixed(1)}%`);
    if (!rafId) rafId = requestAnimationFrame(update);
  });

  heroVisual.addEventListener('pointerleave', () => {
    targetX = 0;
    targetY = 0;
    targetRx = 0;
    targetRy = 0;
    if (!rafId) rafId = requestAnimationFrame(update);
  });
}

function initSurfaceGlows(): void {
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!finePointer || reduced) return;

  document.querySelectorAll<HTMLElement>('.surface-glow').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--glow-x', `${(e.clientX - rect.left).toFixed(1)}px`);
      card.style.setProperty('--glow-y', `${(e.clientY - rect.top).toFixed(1)}px`);
    });
  });
}

function initScrollVelocityMomentum(): void {
  const projectsAct = document.getElementById('projets');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!projectsAct || !finePointer || reduced) return;

  let lastY = window.scrollY;
  let velocity = 0;
  let rafId = 0;

  const settle = () => {
    if (window.innerWidth <= 900 || window.innerHeight <= 680) {
      projectsAct.style.setProperty('--vel-skew', '0deg');
      rafId = 0;
      return;
    }
    velocity *= 0.84;
    const skew = Math.max(Math.min(velocity * 0.04, 1.8), -1.8);
    projectsAct.style.setProperty('--vel-skew', `${skew.toFixed(3)}deg`);
    if (Math.abs(velocity) > 0.15) {
      rafId = requestAnimationFrame(settle);
    } else {
      projectsAct.style.setProperty('--vel-skew', '0deg');
      rafId = 0;
    }
  };

  window.addEventListener(
    'scroll',
    () => {
      if (window.innerWidth <= 900 || window.innerHeight <= 680) return;
      const dy = window.scrollY - lastY;
      lastY = window.scrollY;
      velocity = velocity * 0.5 + dy * 0.5;
      if (!rafId) rafId = requestAnimationFrame(settle);
    },
    { passive: true }
  );
}

function initContactModal(): void {
  const modal = document.getElementById('contact-modal');
  const contactSection = document.getElementById('contact');
  const mailtoLink = document.getElementById('contact-mailto-link') as HTMLAnchorElement | null;
  const topicChips = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-contact-topic]'));
  const closeBtn = modal?.querySelector<HTMLButtonElement>('.contact-modal__close') ?? null;
  if (!modal) return;

  let lastTrigger: HTMLElement | null = null;
  let scrollTimer = 0;

  const updateMailto = (topic: string) => {
    if (!mailtoLink) return;
    const subject = encodeURIComponent(`Contact portfolio · ${topic}`);
    const body = encodeURIComponent(`Bonjour Orcel,\n\nJe te contacte au sujet de : ${topic}.\n`);
    mailtoLink.href = `mailto:orcelleens@gmail.com?subject=${subject}&body=${body}`;
  };

  const openModal = (trigger: HTMLElement | null) => {
    lastTrigger = trigger;
    window.clearTimeout(scrollTimer);

    const rect = contactSection?.getBoundingClientRect();
    const alreadyNear = rect ? rect.top >= 0 && rect.top <= window.innerHeight * 0.55 : true;

    if (contactSection && !alreadyNear) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    const reveal = () => {
      modal.hidden = false;
      document.documentElement.classList.add('modal-open');
      requestAnimationFrame(() => {
        closeBtn?.focus({ preventScroll: true });
      });
    };

    // Wait briefly so iOS Safari completes the anchor scroll before scroll-locking
    scrollTimer = window.setTimeout(reveal, alreadyNear ? 0 : 220);
  };

  const closeModal = () => {
    window.clearTimeout(scrollTimer);
    modal.hidden = true;
    document.documentElement.classList.remove('modal-open');
    lastTrigger?.focus({ preventScroll: true });
  };

  document.querySelectorAll<HTMLElement>('[data-contact-open]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(trigger);
    });
  });

  modal.querySelectorAll('[data-contact-close]').forEach((closer) => {
    closer.addEventListener('click', closeModal);
  });

  topicChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const topic = chip.getAttribute('data-contact-topic') ?? 'Produit web';
      topicChips.forEach((c) => c.classList.toggle('is-active', c === chip));
      updateMailto(topic);
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });
}

function initCertModal(): void {
  const modal = document.getElementById('cert-modal');
  const modalImg = document.getElementById('cert-modal-img') as HTMLImageElement | null;
  if (!modal || !modalImg) return;

  const openModal = (src: string) => {
    modalImg.src = src;
    modal.hidden = false;
    document.documentElement.classList.add('modal-open');
  };

  const closeModal = () => {
    modal.hidden = true;
    document.documentElement.classList.remove('modal-open');
  };

  document.querySelectorAll<HTMLElement>('[data-cert-zoom]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const src = trigger.getAttribute('data-cert-zoom');
      if (src) openModal(src);
    });
  });

  modal.querySelectorAll('[data-cert-close]').forEach((closer) => {
    closer.addEventListener('click', closeModal);
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });
}

function initMobileMenu(): void {
  const toggle = document.querySelector<HTMLButtonElement>('.nav-toggle');
  const menu = document.getElementById('mobile-menu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', open ? 'false' : 'true');
    menu.hidden = open;
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', 'false');
      menu.hidden = true;
    });
  });
}

function initCopyButtons(): void {
  document.querySelectorAll<HTMLButtonElement>('[data-copy-text]').forEach((btn) => {
    const value = btn.getAttribute('data-copy-text') ?? '';
    const label = btn.querySelector<HTMLElement>('[data-copy-label]');
    const initial = label?.textContent ?? '';

    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(value);
        if (label) label.textContent = `${value} copié ✓`;
        setTimeout(() => {
          if (label) label.textContent = initial;
        }, 2200);
      } catch {
        if (value.includes('@')) {
          window.location.href = `mailto:${value}`;
        }
      }
    });
  });
}

function initCommandTrace(): void {
  const pathEl = document.getElementById('trace-path');
  const fillEl = document.getElementById('trace-fill');
  const nodes = Array.from(document.querySelectorAll<HTMLButtonElement>('.trace-node'));
  const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.nav-links a'));
  const projectsAct = document.getElementById('projets');
  const sections = ['profil', 'impact', 'projets', 'certifications', 'competences', 'contact']
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => el !== null);

  if (!pathEl || !fillEl || nodes.length === 0) return;

  const visited = new Set<string>(['./profil']);

  const update = () => {
    const vh = window.innerHeight;
    const maxScroll = Math.max(document.body.scrollHeight - vh, 1);
    const ratio = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    fillEl.style.transform = `scaleX(${ratio.toFixed(4)})`;

    let activeSectionId = 'profil';
    for (const sec of sections) {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= vh * 0.45) {
        activeSectionId = sec.id;
      }
    }

    let activeLabel = `./${activeSectionId}`;
    if (activeSectionId === 'certifications') activeLabel = './certifs';
    if (activeSectionId === 'competences') activeLabel = './stack';

    if (activeSectionId === 'projets' && projectsAct) {
      if (window.innerWidth <= 900 || window.innerHeight <= 680) {
        let currentSlug = PROJECTS[0].slug;
        for (const pItem of PROJECTS) {
          const cardEl = document.getElementById(`project-${pItem.slug}`);
          if (cardEl && cardEl.getBoundingClientRect().top <= vh * 0.52) {
            currentSlug = pItem.slug;
          }
        }
        activeLabel = `./projets/${currentSlug}`;
      } else {
        const pRaw = parseFloat(projectsAct.style.getPropertyValue('--sc-p') || '0');
        const p = Number.isFinite(pRaw) ? Math.min(Math.max(pRaw, 0), 0.999) : 0;
        const idx = Math.min(Math.floor(p * PROJECTS.length), PROJECTS.length - 1);
        activeLabel = `./projets/${PROJECTS[idx].slug}`;
      }
    }

    visited.add(activeLabel);
    pathEl.textContent = `cd ${activeLabel}`;

    nodes.forEach((node) => {
      const lbl = node.getAttribute('data-trace-label') ?? '';
      node.classList.toggle('is-active', lbl === activeLabel);
      node.classList.toggle('is-visited', visited.has(lbl));
    });

    navLinks.forEach((a) => {
      const href = a.getAttribute('href') ?? '';
      a.classList.toggle('is-current', href === `#${activeSectionId}`);
    });
  };

  nodes.forEach((node) => {
    node.addEventListener('click', () => {
      const targetSel = node.getAttribute('data-trace-target');
      const projIdxStr = node.getAttribute('data-trace-project');
      if (!targetSel) return;
      const target = document.querySelector<HTMLElement>(targetSel);
      if (!target) return;

      if (projIdxStr !== null && projectsAct) {
        const idx = parseInt(projIdxStr, 10);
        if (window.innerWidth <= 900 || window.innerHeight <= 680) {
          const cardEl = document.getElementById(`project-${PROJECTS[idx]?.slug ?? ''}`);
          (cardEl ?? target).scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          const actTop = projectsAct.getBoundingClientRect().top + window.scrollY;
          const travel = Math.max(projectsAct.offsetHeight - window.innerHeight, 1);
          const targetP = (idx + 0.32) / PROJECTS.length;
          window.scrollTo({ top: actTop + travel * targetP, behavior: 'smooth' });
        }
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      update();
      ticking = false;
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();
}

renderBusinessSection();
renderProjects();
renderSkillsAndFilters();
initTrendBitesSwitcher();
initHeroPointerDepth();
initSurfaceGlows();
initScrollVelocityMomentum();
initContactModal();
initCertModal();
initMobileMenu();
initCopyButtons();

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

if (window.ScrollCraft) {
  window.ScrollCraft.mount(document.body);
}

initCommandTrace();

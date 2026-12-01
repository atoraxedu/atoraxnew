// Atorax Universal Reactive Controller for Copied Pages
(function () {
  if (window.__atoraxInteractiveInit) return;
  window.__atoraxInteractiveInit = true;

  const PROGRAMS_4M = [
    { label: 'AI Engineering', desc: '4 Months • LLMs, RAG & Production Python', href: 'ai-engineering.html' },
    { label: 'AI Full Stack Development', desc: '4 Months • MERN + AI Integrations', href: 'ai-full-stack.html' },
    { label: 'Cybersecurity', desc: '4 Months • Ethical Hacking & Cloud Security', href: 'cybersecurity.html' },
    { label: 'Data Analytics', desc: '4 Months • SQL, Excel, Python & Power BI', href: 'data-analytics-4m.html' },
    { label: 'Data Science', desc: '4 Months • ML, Stats & Predictive Modeling', href: 'data-science-4m.html' },
    { label: 'Digital Marketing', desc: '4 Months • SEO, Ads & AI Growth', href: 'digital-marketing-4m.html' }
  ];

  const PROGRAMS_6M = [
    { label: 'Agentic & Generative AI', desc: '6 Months • Become a World-Class AI Engineer', href: 'agentic-gen-ai.html' },
    { label: 'Software Development', desc: '6 Months • Become the Developer Who Builds The Future', href: 'software-development.html' }
  ];

  const PROGRAMS_MENU = [...PROGRAMS_4M, ...PROGRAMS_6M];

  const RESOURCES_MENU = [
    { label: 'AI Practice Labs', desc: 'System Design, DSA, SQL & Debug Labs', href: 'ai-practice-labs.html' },
    { label: 'Alumni Reviews', desc: 'Verified career outcomes', href: 'review.html' },
    { label: 'About Atorax', desc: 'Our mission & leadership', href: 'about.html' },
    { label: 'Contact Us', desc: 'Admissions & partnerships', href: 'contact.html' }
  ];

  function injectStyles() {
    if (document.getElementById('atorax-reactive-styles')) return;
    const style = document.createElement('style');
    style.id = 'atorax-reactive-styles';
    style.textContent = `
      .atorax-dropdown {
        position: fixed;
        min-width: 340px;
        background: #ffffff;
        border: 1px solid #e2e8f0;
        border-radius: 4px;
        padding: 20px 24px;
        box-shadow: 0 20px 50px rgba(15, 23, 42, 0.14);
        z-index: 99999;
        display: none;
        color: #0f172a;
        font-family: inherit;
      }
      .atorax-dropdown.open { display: block; }
      .atorax-dd-heading {
        font-size: 12px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 1.6px;
        color: #334155;
        margin: 0 0 12px;
      }
      .atorax-dd-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(260px, 1fr));
        gap: 12px;
      }
      .atorax-dd-card {
        display: flex;
        align-items: flex-start;
        gap: 12px;
        padding: 14px 16px;
        border: 1px solid #e2e8f0;
        background: #ffffff;
        text-decoration: none;
        color: #0f172a;
        transition: border-color 0.15s, background 0.15s;
      }
      .atorax-dd-card:hover {
        border-color: #0052FF;
        background: #f8fafc;
      }
      .atorax-dd-icon {
        width: 20px;
        height: 20px;
        flex-shrink: 0;
        margin-top: 2px;
        color: #0f172a;
      }
      .atorax-dd-card strong {
        display: block;
        font-size: 14px;
        font-weight: 500;
        color: #0f172a;
        line-height: 1.35;
      }
      .atorax-dd-badge {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        margin-top: 6px;
        font-size: 12px;
        font-weight: 700;
        color: #d97706;
      }
      @media (max-width: 640px) {
        .atorax-dd-grid { grid-template-columns: 1fr; }
      }

      .atorax-drawer-backdrop {
        position: fixed; inset: 0; background: rgba(2,6,23,0.75);
        z-index: 99998; display: none; justify-content: flex-end;
      }
      .atorax-drawer-backdrop.open { display: flex; }
      .atorax-drawer {
        width: 320px; max-width: 88vw; height: 100%; background: #0b1220;
        color: #fff; padding: 24px; overflow-y: auto;
        border-left: 1px solid rgba(255,255,255,0.12);
      }
      .atorax-drawer a {
        display: block; padding: 10px 0; color: #e2e8f0; text-decoration: none;
        border-bottom: 1px solid rgba(255,255,255,0.08); font-size: 15px;
      }
      .atorax-drawer a:hover { color: #60a5fa; }

      .atorax-modal-backdrop {
        position: fixed; inset: 0; background: rgba(2,6,23,0.78);
        backdrop-filter: blur(4px); z-index: 100000;
        display: none; align-items: center; justify-content: center; padding: 16px;
      }
      .atorax-modal-backdrop.open { display: flex; }
      .atorax-modal {
        background: #0f172a; color: #fff; border: 1px solid rgba(255,255,255,0.14);
        border-radius: 16px; max-width: 440px; width: 100%; padding: 28px; position: relative;
        box-shadow: 0 24px 60px rgba(0,0,0,0.5);
      }
      .atorax-modal h3 { margin: 0 0 6px; font-size: 20px; font-weight: 700; }
      .atorax-modal p { margin: 0 0 18px; font-size: 14px; color: #94a3b8; }
      .atorax-modal label { display: block; font-size: 12px; font-weight: 600; color: #cbd5e1; margin-bottom: 5px; }
      .atorax-modal input, .atorax-modal select {
        width: 100%; padding: 10px 12px; border-radius: 8px; border: 1px solid #334155;
        background: #020617; color: #fff; font-size: 14px; margin-bottom: 14px; box-sizing: border-box;
      }
      .atorax-modal button[type="submit"] {
        width: 100%; padding: 12px; border-radius: 8px; border: none;
        background: #0052FF; color: #fff; font-weight: 600; font-size: 15px; cursor: pointer;
      }
      .atorax-modal button[type="submit"]:hover { background: #0040cc; }
      .atorax-modal-close {
        position: absolute; top: 14px; right: 14px; background: none; border: none;
        color: #94a3b8; font-size: 22px; cursor: pointer; line-height: 1;
      }
      #atorax-course-hero {
        position: relative;
        overflow: hidden;
        background: linear-gradient(135deg, #070D18 0%, #0B1529 55%, #011A53 100%) !important;
        color: #ffffff !important;
        padding: 56px 0 !important;
        display: block !important;
      }
      #atorax-course-hero h1 {
        color: #ffffff !important;
        font-size: clamp(2rem, 4vw, 3.1rem) !important;
        line-height: 1.15 !important;
        font-weight: 700 !important;
      }
      #atorax-course-hero p {
        color: #cbd5e1 !important;
      }
      #atorax-course-hero .atorax-hero-grid {
        max-width: 1280px;
        margin: 0 auto;
        padding: 0 24px;
        display: grid;
        grid-template-columns: 1.3fr 0.9fr;
        gap: 40px;
        align-items: center;
      }
      @media (max-width: 992px) {
        #atorax-course-hero .atorax-hero-grid { grid-template-columns: 1fr; }
      }
      [role="tab"] { cursor: pointer; }
      [role="tab"][aria-selected="true"] {
        border-color: #0052FF !important;
        box-shadow: 0 0 0 1px #0052FF;
      }
    `;
    document.head.appendChild(style);
  }

  const CARD_ICON = `<svg class="atorax-dd-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`;

  function buildDropdown(items, sectionGroups) {
    const el = document.createElement('div');
    el.className = 'atorax-dropdown';
    el.style.maxWidth = '92vw';
    el.style.maxHeight = '80vh';
    el.style.overflowY = 'auto';

    if (sectionGroups) {
      el.style.width = '680px';
      el.innerHTML = sectionGroups.map((g, gi) => `
        <div style="${gi > 0 ? 'margin-top:22px;' : ''}">
          <div class="atorax-dd-heading">${g.heading}</div>
          <div class="atorax-dd-grid">
            ${g.items.map(i => `
              <a href="${i.href}" class="atorax-dd-card">
                ${CARD_ICON}
                <div>
                  <strong>${i.label}</strong>
                  ${i.badge ? `<span class="atorax-dd-badge">&#9733; ${i.badge}</span>` : ''}
                </div>
              </a>
            `).join('')}
          </div>
        </div>
      `).join('');
    } else {
      el.style.width = '580px';
      el.innerHTML = `
        <div class="atorax-dd-heading">Resources</div>
        <div class="atorax-dd-grid">
          ${items.map(i => `
            <a href="${i.href}" class="atorax-dd-card">
              ${CARD_ICON}
              <div><strong>${i.label}</strong></div>
            </a>
          `).join('')}
        </div>`;
    }
    document.body.appendChild(el);
    return el;
  }

  function setupHeaderMenus() {
    const progMenu = buildDropdown(PROGRAMS_MENU, [
      {
        heading: '4-Month Programs',
        items: PROGRAMS_4M.map(p => ({ ...p, badge: '4 Months Intensive' }))
      },
      {
        heading: '6-Month Programs',
        items: PROGRAMS_6M.map(p => ({ ...p, badge: '6 Months Flagship' }))
      }
    ]);
    const resMenu = buildDropdown(RESOURCES_MENU);
    const allMenus = [progMenu, resMenu];
    let closeTimer = null;

    function closeAll() {
      allMenus.forEach(m => m.classList.remove('open'));
    }

    function openMenu(btn, targetMenu) {
      if (closeTimer) clearTimeout(closeTimer);
      closeAll();
      const rect = btn.getBoundingClientRect();
      targetMenu.style.top = `${rect.bottom + 6}px`;
      targetMenu.style.left = `${Math.max(12, Math.min(rect.left, window.innerWidth - targetMenu.offsetWidth - 16))}px`;
      targetMenu.classList.add('open');
      // Re-clamp after visible so offsetWidth is accurate
      targetMenu.style.left = `${Math.max(12, Math.min(rect.left, window.innerWidth - targetMenu.offsetWidth - 16))}px`;
    }

    function scheduleClose() {
      if (closeTimer) clearTimeout(closeTimer);
      closeTimer = setTimeout(closeAll, 160);
    }

    allMenus.forEach(menu => {
      menu.addEventListener('mouseenter', () => { if (closeTimer) clearTimeout(closeTimer); });
      menu.addEventListener('mouseleave', scheduleClose);
    });

    document.querySelectorAll('header button, nav button').forEach(btn => {
      const txt = (btn.textContent || '').trim().toUpperCase();
      let targetMenu = null;
      if (txt.includes('PROGRAM')) targetMenu = progMenu;
      else if (txt.includes('RESOURCE')) targetMenu = resMenu;
      if (!targetMenu) return;

      btn.addEventListener('mouseenter', () => openMenu(btn, targetMenu));
      btn.addEventListener('mouseleave', scheduleClose);
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (targetMenu.classList.contains('open')) closeAll();
        else openMenu(btn, targetMenu);
      });
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.atorax-dropdown')) closeAll();
    });

    // Mobile drawer
    const drawerBackdrop = document.createElement('div');
    drawerBackdrop.className = 'atorax-drawer-backdrop';
    drawerBackdrop.innerHTML = `
      <div class="atorax-drawer">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
          <img src="image.png" alt="Atorax" style="height:32px;object-fit:contain;" />
          <button type="button" id="atoraxDrawerClose" style="background:none;border:none;color:#fff;font-size:24px;cursor:pointer;">&times;</button>
        </div>
        ${[...PROGRAMS_MENU, ...RESOURCES_MENU].map(i => `<a href="${i.href}">${i.label}</a>`).join('')}
      </div>
    `;
    document.body.appendChild(drawerBackdrop);

    drawerBackdrop.addEventListener('click', (e) => {
      if (e.target === drawerBackdrop || e.target.id === 'atoraxDrawerClose') {
        drawerBackdrop.classList.remove('open');
      }
    });

    document.querySelectorAll('[data-slot="sheet-trigger"], button[aria-label*="menu" i]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        drawerBackdrop.classList.add('open');
      });
    });
  }

  function setupTabs() {
    document.querySelectorAll('[role="tab"]').forEach(tab => {
      tab.addEventListener('click', () => {
        const list = tab.closest('[role="tablist"]') || tab.parentElement;
        if (!list) return;
        const tabs = Array.from(list.querySelectorAll('[role="tab"]'));
        const idx = tabs.indexOf(tab);
        tabs.forEach(t => {
          t.setAttribute('aria-selected', t === tab ? 'true' : 'false');
          t.setAttribute('data-state', t === tab ? 'active' : 'inactive');
        });

        // Switch matching [role="tabpanel"] if present
        const container = list.parentElement;
        if (container) {
          const panels = Array.from(container.querySelectorAll(':scope > [role="tabpanel"]'));
          if (panels.length > 0) {
            panels.forEach((p, i) => {
              p.hidden = i !== idx;
              p.style.display = i === idx ? '' : 'none';
              p.setAttribute('data-state', i === idx ? 'active' : 'inactive');
            });
          }
        }
      });
    });
  }

  function setupAccordions() {
    document.querySelectorAll('button').forEach(btn => {
      if (btn.closest('header') || btn.hasAttribute('role') || btn.getAttribute('aria-label')?.includes('Go to card')) return;
      const parent = btn.parentElement;
      if (!parent) return;
      const sibling = btn.nextElementSibling;
      const isAccordion = btn.hasAttribute('data-state') ||
        btn.hasAttribute('aria-expanded') ||
        (sibling && (sibling.getAttribute('role') === 'region' || sibling.hasAttribute('data-state') || sibling.className.includes('overflow-hidden')));

      if (isAccordion && sibling) {
        btn.addEventListener('click', () => {
          const isOpen = btn.getAttribute('aria-expanded') === 'true' || btn.getAttribute('data-state') === 'open';
          const nextState = isOpen ? 'closed' : 'open';
          btn.setAttribute('aria-expanded', String(!isOpen));
          btn.setAttribute('data-state', nextState);
          sibling.setAttribute('data-state', nextState);
          if (sibling.hidden !== undefined) sibling.hidden = isOpen;
          sibling.style.display = isOpen ? 'none' : 'block';
        });
      }
    });
  }

  function setupCarousels() {
    document.querySelectorAll('button[aria-label^="Go to card"]').forEach(dot => {
      dot.addEventListener('click', () => {
        const match = dot.getAttribute('aria-label').match(/\d+/);
        const cardIndex = match ? parseInt(match[0], 10) - 1 : 0;
        const navWrap = dot.parentElement;
        if (navWrap) {
          navWrap.querySelectorAll('button[aria-label^="Go to card"]').forEach((d, i) => {
            d.style.opacity = i === cardIndex ? '1' : '0.4';
            d.style.transform = i === cardIndex ? 'scaleX(1.3)' : 'none';
          });
        }
        // Try scrolling nearest overflow-x track
        const section = dot.closest('section') || dot.parentElement?.parentElement;
        if (section) {
          const track = section.querySelector('.overflow-x-auto, .overflow-x-scroll, [class*="snap-x"]');
          if (track && track.children.length > 0) {
            const target = track.children[Math.min(cardIndex, track.children.length - 1)];
            if (target) target.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
          }
        }
      });
    });
  }

  function setupCallbackModalAndForms() {
    const modalBackdrop = document.createElement('div');
    modalBackdrop.className = 'atorax-modal-backdrop';
    modalBackdrop.innerHTML = `
      <div class="atorax-modal">
        <button type="button" class="atorax-modal-close" aria-label="Close">&times;</button>
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;">
          <img src="image.png" alt="Atorax" style="height:28px;object-fit:contain;" />
          <span style="font-weight:800;font-size:16px;">atorax</span>
        </div>
        <h3 id="atoraxModalTitle">Book a Free 1:1 Career Session</h3>
        <p id="atoraxModalSub">Speak with an Atorax advisor to get a personalized AI &amp; tech roadmap.</p>
        <form id="atoraxModalForm">
          <label>Full Name</label>
          <input name="fullName" type="text" placeholder="Enter your full name" required />
          <label>Email Address</label>
          <input name="email" type="email" placeholder="you@company.com" required />
          <label>Phone Number</label>
          <input name="phone" type="tel" placeholder="+91 98765 43210" required />
          <label>Program of Interest</label>
          <select name="domain">
            <option>Software &amp; AI Engineering</option>
            <option>Data Science &amp; ML</option>
            <option>AI &amp; ML with Agentic AI</option>
            <option>DevOps, Cloud &amp; AI Platform</option>
            <option>AI Forward Deployed Engineer</option>
          </select>
          <button type="submit">Request Free Callback &rarr;</button>
          <div id="atoraxModalSuccess" style="display:none;margin-top:12px;color:#34d399;font-size:14px;font-weight:600;">
            &#10003; Thank you! An Atorax advisor will reach out shortly.
          </div>
          <div id="atoraxModalError" style="display:none;margin-top:12px;color:#f87171;font-size:13px;font-weight:600;"></div>
        </form>
      </div>
    `;
    document.body.appendChild(modalBackdrop);

    const closeModal = () => modalBackdrop.classList.remove('open');
    modalBackdrop.querySelector('.atorax-modal-close').addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', (e) => { if (e.target === modalBackdrop) closeModal(); });

    modalBackdrop.querySelector('#atoraxModalForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const formEl = e.target;
      const btn = formEl.querySelector('button[type="submit"]');
      const successEl = modalBackdrop.querySelector('#atoraxModalSuccess');
      const errorEl = modalBackdrop.querySelector('#atoraxModalError');
      successEl.style.display = 'none';
      errorEl.style.display = 'none';
      const origText = btn.textContent;
      btn.disabled = true;
      btn.textContent = 'Submitting...';
      try {
        const apiBase = window.__atoraxApiBase !== undefined ? window.__atoraxApiBase : '';
        const res = await fetch(`${apiBase}/api/adv-leads/submit-adv-form-lead`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fullName: formEl.fullName.value.trim(),
            email: formEl.email.value.trim(),
            phone: formEl.phone.value.trim(),
            domain: formEl.domain.value,
            source: 'Website Callback Modal',
          }),
        });
        if (!res.ok) throw new Error('Request failed');
        successEl.style.display = 'block';
        formEl.reset();
      } catch (err) {
        errorEl.textContent = 'Could not submit right now. Please try again.';
        errorEl.style.display = 'block';
      } finally {
        btn.disabled = false;
        btn.textContent = origText;
      }
    });

    const CTA_KEYWORDS = ['book', 'talk', 'request', 'apply', 'download', 'register', 'callback', 'session', 'counsel', 'enquire', 'explore', 'get started', 'start free', 'brochure', 'syllabus'];
    document.querySelectorAll('button').forEach(btn => {
      if (btn.closest('header') || btn.closest('.atorax-modal') || btn.closest('.atorax-drawer') || btn.hasAttribute('role') || btn.hasAttribute('data-state') || btn.getAttribute('aria-label')?.includes('Go to card')) return;
      const txt = (btn.textContent || '').trim().toLowerCase();
      if (CTA_KEYWORDS.some(k => txt.includes(k))) {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          const titleEl = document.getElementById('atoraxModalTitle');
          if (titleEl && txt.length > 2 && txt.length < 45) {
            titleEl.textContent = btn.textContent.trim();
          }
          modalBackdrop.querySelector('#atoraxModalSuccess').style.display = 'none';
          modalBackdrop.classList.add('open');
        });
      }
    });

    // Intercept any existing inline forms on copied pages
    document.querySelectorAll('form').forEach(form => {
      if (form.id === 'atoraxModalForm') return;
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you! Your request has been submitted to Atorax.');
        form.reset();
      });
    });
  }

  function setupUspScrollSync() {
    const usp = document.getElementById('usp') || document.querySelector('[data-track-section="how_scaler_works"]')?.closest('section');
    if (!usp) return;
    const desktopWrap = usp.querySelector('.hidden.md\\:flex, [class*="md:flex"]');
    if (!desktopWrap) return;

    const leftCol = desktopWrap.children[0];
    const rightCol = desktopWrap.children[1];
    if (!leftCol || !rightCol) return;

    // Ensure no ancestor (like #usp with overflow-hidden) blocks position:sticky
    let p = leftCol.parentElement;
    while (p && p !== document.documentElement) {
      const cs = getComputedStyle(p);
      if (cs.overflow === 'hidden' || cs.overflowY === 'hidden' || cs.overflowX === 'hidden') {
        p.style.overflow = 'clip';
      }
      p = p.parentElement;
    }

    // Make left image frame sticky while right-side text scrolls
    const imageFrame = leftCol.querySelector('.relative') || leftCol;
    desktopWrap.style.alignItems = 'flex-start';
    leftCol.style.position = 'sticky';
    leftCol.style.top = '96px';
    leftCol.style.alignSelf = 'flex-start';

    const imageLayers = Array.from(imageFrame.children).filter(el => el.tagName === 'DIV');
    const items = Array.from(rightCol.children).filter(el => el.tagName === 'DIV');
    if (!imageLayers.length || !items.length) return;

    function activate(idx) {
      imageLayers.forEach((layer, i) => {
        layer.style.transition = 'opacity 0.35s ease';
        layer.style.opacity = i === idx ? '1' : '0';
        layer.style.zIndex = i === idx ? '2' : '1';
      });
      items.forEach((item, i) => {
        item.style.transition = 'opacity 0.25s ease';
        item.style.opacity = i === idx ? '1' : '0.45';
        item.style.cursor = 'pointer';
      });
    }

    activate(0);

    items.forEach((item, idx) => {
      item.addEventListener('click', () => activate(idx));
      item.addEventListener('mouseenter', () => activate(idx));
    });

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const idx = items.indexOf(entry.target);
            if (idx !== -1) activate(idx);
          }
        });
      }, { rootMargin: '-35% 0px -45% 0px', threshold: 0.1 });
      items.forEach(item => obs.observe(item));
    }
  }

  function setupExperienceSwitchers() {
    const DETAILS_MAP = {
      '1-4': {
        desc: 'You know how software teams work. Now build the AI-aware engineering skills that move you beyond execution-only roles.',
        gains: [
          'Stronger fundamentals across frontend, backend, APIs, and data flows',
          'AI-assisted development workflows for faster, validated builds',
          'Readiness for product-oriented engineering roles'
        ],
        quote: 'I can execute tasks, but I don’t yet feel like the engineer people trust for product thinking or AI-first workflows.'
      },
      '2-6': {
        desc: 'Transition from building isolated features to designing scalable, distributed backend and AI-integrated production systems.',
        gains: [
          'Architect microservices, event-driven APIs, and high-throughput data pipelines',
          'Integrate LLMs, RAG, and agentic workflows into production services',
          'Lead code reviews, system trade-offs, and reliability improvements'
        ],
        quote: 'I want to move from writing CRUD services to owning end-to-end architecture and AI-powered systems.'
      },
      '3-8': {
        desc: 'Step into Staff, Principal, or Tech Lead roles by mastering High-Level System Design, AI governance, and multi-team execution.',
        gains: [
          'Master HLD/LLD, distributed caching, sharding, and fault-tolerant architecture',
          'Design enterprise AI platforms with observability, evals, and cost controls',
          'Mentor engineering squads and drive technical strategy across products'
        ],
        quote: 'I need the architectural depth and AI systems judgment to lead senior engineering initiatives.'
      },
      '5-10': {
        desc: 'Lead AI-first product architecture, cross-functional engineering strategy, and enterprise-scale platform transformations.',
        gains: [
          'Define company-wide AI & cloud platform blueprints and SLA standards',
          'Bridge business ROI with scalable multi-agent and full-stack execution',
          'Position for Principal Architect, Head of Engineering, or AI Lead roles'
        ],
        quote: 'I’m ready to shape AI-first product architecture and mentor the next wave of builders.'
      }
    };

    const showBtns = Array.from(document.querySelectorAll('button[aria-label^="Show details for"]'));
    if (!showBtns.length) return;

    const containers = new Set(showBtns.map(b => b.parentElement).filter(Boolean));
    containers.forEach(container => {
      function getMeta(el) {
        const badgeEl = el.querySelector('span');
        const titleEl = el.querySelector('h3');
        const badge = badgeEl ? badgeEl.textContent.trim() : 'Track';
        const title = titleEl ? titleEl.textContent.trim() : (el.getAttribute('aria-label') || '').replace('Show details for ', '');
        const key = Object.keys(DETAILS_MAP).find(k => badge.includes(k)) || '2-6';
        return { badge, title, info: DETAILS_MAP[key] };
      }

      function makeCollapsedBtn(badge, title) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('aria-label', `Show details for ${title}`);
        btn.className = 'flex w-full flex-col items-start gap-3 bg-(--neutral-10) p-5 text-left transition-colors hover:bg-(--neutral-20) lg:px-10 lg:py-7 border-t border-(--neutral-40)';
        btn.innerHTML = `
          <div class="flex w-full items-center justify-between">
            <div class="inline-flex items-center bg-(--neutral-160)">
              <span class="px-2 py-1 text-caption font-bold uppercase tracking-[1.44px] text-(--neutral-0) lg:tracking-[1.68px]">${badge}</span>
            </div>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="lucide lucide-plus size-5 text-(--neutral-140) lg:hidden"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>
          </div>
          <h3 class="font-secondary text-h4 font-medium text-(--brand-90)">${title}</h3>`;
        return btn;
      }

      function makeExpandedCard(badge, title, info) {
        const div = document.createElement('div');
        div.className = 'relative flex flex-col gap-6 bg-(--neutral-0) p-5 lg:px-10 lg:py-7 lg:before:absolute lg:before:inset-y-0 lg:before:left-0 lg:before:w-[6px] lg:before:bg-gradient-to-b lg:before:from-transparent lg:before:to-(--brand-50) lg:before:content-[""] border-t border-(--neutral-40)';
        const infinitySvg = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-infinity size-6 shrink-0 text-(--brand-50)"><path d="M6 16c5 0 7-8 12-8a4 4 0 0 1 0 8c-5 0-7-8-12-8a4 4 0 1 0 0 8"></path></svg>';
        div.innerHTML = `
          <div class="flex flex-col gap-3">
            <div class="flex w-full items-center justify-between">
              <div class="inline-flex items-center bg-(--neutral-160)">
                <span class="px-2 py-1 text-caption font-bold uppercase tracking-[1.44px] text-(--neutral-0) lg:tracking-[1.68px]">${badge}</span>
              </div>
            </div>
            <div class="flex flex-col gap-2">
              <h3 class="font-secondary text-h3 font-semibold text-(--brand-90)">${title}</h3>
              <div class="text-body text-(--neutral-140)">${info.desc}</div>
            </div>
          </div>
          <hr class="border-t border-(--neutral-40)"/>
          <div class="flex flex-col gap-4">
            <p class="text-caption font-bold uppercase tracking-[1.44px] text-(--brand-50) lg:tracking-[1.92px]">What you'll gain</p>
            <ul class="flex flex-col gap-2">
              ${info.gains.map(g => `<li class="flex items-start gap-2">${infinitySvg}<span class="text-body text-(--neutral-140)">${g}</span></li>`).join('')}
            </ul>
          </div>`;
        return div;
      }

      container.addEventListener('click', (e) => {
        const clickedBtn = e.target.closest('button[aria-label^="Show details for"]');
        if (!clickedBtn || !container.contains(clickedBtn)) return;

        // Collapse currently expanded card
        const expanded = Array.from(container.children).find(ch => ch.tagName === 'DIV' && ch.querySelector('h3'));
        if (expanded) {
          const oldMeta = getMeta(expanded);
          container.replaceChild(makeCollapsedBtn(oldMeta.badge, oldMeta.title), expanded);
        }

        // Expand clicked button
        const newMeta = getMeta(clickedBtn);
        container.replaceChild(makeExpandedCard(newMeta.badge, newMeta.title, newMeta.info), clickedBtn);

        // Update sibling right-side quote if present
        const gridWrap = container.parentElement;
        if (gridWrap) {
          const quoteEl = gridWrap.querySelector('blockquote, [class*="italic"], p[class*="text-h"], div[class*="bottom-"] p');
          if (quoteEl && quoteEl.textContent.trim().length > 20) {
            quoteEl.textContent = newMeta.info.quote;
          }
        }
      });
    });
  }

  function setupShowMorePopup() {
    const popupBackdrop = document.createElement('div');
    popupBackdrop.className = 'atorax-modal-backdrop';
    popupBackdrop.innerHTML = `
      <div class="atorax-modal" style="max-width:680px;max-height:85vh;overflow-y:auto;">
        <button type="button" class="atorax-modal-close" aria-label="Close">&times;</button>
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
          <img src="image.png" alt="Atorax" style="height:26px;object-fit:contain;" />
          <span style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:1.4px;color:#60a5fa;">Full Program Syllabus</span>
        </div>
        <h3 id="atoraxShowMoreTitle" style="margin-bottom:16px;">Program Curriculum Breakdown</h3>
        <div id="atoraxShowMoreBody" style="display:flex;flex-direction:column;gap:12px;"></div>
        <div style="margin-top:20px;padding-top:16px;border-top:1px solid rgba(255,255,255,0.12);display:flex;justify-content:flex-end;gap:10px;">
          <button type="button" id="atoraxShowMoreCloseBtn" style="padding:10px 18px;border-radius:8px;border:1px solid rgba(255,255,255,0.25);background:transparent;color:#fff;cursor:pointer;font-weight:600;">Close</button>
          <button type="button" id="atoraxShowMoreApplyBtn" style="padding:10px 20px;border-radius:8px;border:none;background:#0052FF;color:#fff;cursor:pointer;font-weight:600;">Download Syllabus &rarr;</button>
        </div>
      </div>
    `;
    document.body.appendChild(popupBackdrop);

    const closePopup = () => popupBackdrop.classList.remove('open');
    popupBackdrop.querySelector('.atorax-modal-close').addEventListener('click', closePopup);
    popupBackdrop.querySelector('#atoraxShowMoreCloseBtn').addEventListener('click', closePopup);
    popupBackdrop.addEventListener('click', (e) => { if (e.target === popupBackdrop) closePopup(); });
    popupBackdrop.querySelector('#atoraxShowMoreApplyBtn').addEventListener('click', () => {
      closePopup();
      const cbModal = document.querySelectorAll('.atorax-modal-backdrop')[0];
      if (cbModal) cbModal.classList.add('open');
    });

    document.querySelectorAll('button').forEach(btn => {
      const txt = (btn.textContent || '').trim().toLowerCase();
      if (!txt.includes('show more')) return;

      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();

        const sec = btn.closest('section') || document;
        const pageH1 = document.querySelector('h1');
        document.getElementById('atoraxShowMoreTitle').textContent = pageH1
          ? `${pageH1.textContent.trim().split('\n')[0]} — Full Curriculum`
          : 'Full Program Curriculum';

        const modules = [];
        const featH3 = sec.querySelector('h3');
        if (featH3) {
          const featP = featH3.parentElement?.nextElementSibling;
          modules.push({
            title: featH3.textContent.trim(),
            desc: featP ? featP.textContent.trim() : ''
          });
        }

        sec.querySelectorAll('span.font-secondary').forEach(sp => {
          const title = sp.textContent.trim();
          const descEl = sp.nextElementSibling;
          if (title && !modules.some(m => m.title === title)) {
            modules.push({
              title,
              desc: descEl ? descEl.textContent.trim() : ''
            });
          }
        });

        const body = document.getElementById('atoraxShowMoreBody');
        body.innerHTML = modules.map((m, i) => `
          <div style="background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:10px;padding:14px 16px;">
            <div style="font-size:11px;font-weight:700;color:#60a5fa;text-transform:uppercase;letter-spacing:1px;">Module ${i + 1}</div>
            <div style="font-size:15px;font-weight:700;color:#fff;margin-top:4px;">${m.title}</div>
            ${m.desc ? `<div style="font-size:13px;color:#cbd5e1;margin-top:4px;line-height:1.5;">${m.desc}</div>` : ''}
          </div>
        `).join('');

        popupBackdrop.classList.add('open');
      }, true);
    });
  }

  function setupFaqs() {
    const pageTitle = (document.querySelector('h1')?.textContent || 'this Atorax program').trim();

    function getAnswerForQuestion(q) {
      const ql = q.toLowerCase();
      if (ql.includes('who can') || ql.includes('eligib') || ql.includes('prior') || ql.includes('coding') || ql.includes('beginner')) {
        return `Anyone looking to build or transition into ${pageTitle} can join. We start with strong foundational modules so both freshers and working professionals can follow along with live mentor guidance.`;
      }
      if (ql.includes('duration') || ql.includes('long') || ql.includes('month') || ql.includes('week') || ql.includes('hour')) {
        return `The program runs on a structured schedule designed for working professionals and students (8–12 hours/week with live weekend sessions, recorded backups, and hands-on labs).`;
      }
      if (ql.includes('fee') || ql.includes('cost') || ql.includes('price') || ql.includes('emi') || ql.includes('booking') || ql.includes('refund')) {
        return `You can reserve your seat with a ₹10,000 booking amount. Total Programme Fee is ₹45,999 for 4-month programs, ₹91,000 for Software Development (6 months), and ₹96,000 for Agentic & Generative AI (6 months).`;
      }
      if (ql.includes('job') || ql.includes('placement') || ql.includes('interview') || ql.includes('career') || ql.includes('salary') || ql.includes('package')) {
        return `Atorax provides dedicated career support including ATS resume reviews, mock technical & HR interviews, GitHub/LinkedIn optimization, and guaranteed interview opportunities with our hiring partners.`;
      }
      if (ql.includes('certif')) {
        return `Yes! Upon completing the program and capstone projects, you receive an industry-recognized Atorax Certificate of Excellence that you can share on LinkedIn and your resume.`;
      }
      if (ql.includes('project') || ql.includes('lab') || ql.includes('hands-on') || ql.includes('tool')) {
        return `Every module includes real-world assignments, cloud sandbox labs, and portfolio-ready capstone projects reviewed by industry practitioners.`;
      }
      if (ql.includes('live') || ql.includes('record') || ql.includes('miss') || ql.includes('format') || ql.includes('online')) {
        return `All core classes are live and mentor-led, with full HD recordings and notes uploaded to your Atorax dashboard so you never fall behind.`;
      }
      if (ql.includes('mentor') || ql.includes('doubt') || ql.includes('support')) {
        return `You get 1:1 mentor check-ins, real-time doubt resolution, and structured code/architecture feedback from practicing industry engineers.`;
      }
      return `This is covered in ${pageTitle} through live mentor-led sessions, hands-on cloud labs, real-world capstone projects, and dedicated career preparation at Atorax.`;
    }

    const faqBtns = Array.from(document.querySelectorAll('[data-click-type="faq_item_click"]'));
    faqBtns.forEach((btn, idx) => {
      const h3 = btn.closest('h3') || btn.parentElement;
      const itemWrap = h3?.parentElement;
      if (!itemWrap) return;

      const ctrlId = btn.getAttribute('aria-controls');
      let panel = (ctrlId && document.getElementById(ctrlId)) || h3.nextElementSibling;
      if (!panel) {
        panel = document.createElement('div');
        if (ctrlId) panel.id = ctrlId;
        panel.setAttribute('data-state', 'closed');
        panel.hidden = true;
        itemWrap.appendChild(panel);
      }

      if (!panel.textContent.trim()) {
        const answer = getAnswerForQuestion(btn.textContent.trim());
        panel.innerHTML = `<div style="padding:0 20px 20px;font-size:14px;line-height:1.65;color:#475569;">${answer}</div>`;
      }

      // Open the first FAQ by default so answers are immediately visible
      if (idx === 0) {
        itemWrap.setAttribute('data-state', 'open');
        h3.setAttribute('data-state', 'open');
        btn.setAttribute('data-state', 'open');
        btn.setAttribute('aria-expanded', 'true');
        panel.setAttribute('data-state', 'open');
        panel.hidden = false;
        panel.style.display = 'block';
      }

      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const isOpen = btn.getAttribute('aria-expanded') === 'true';
        const next = isOpen ? 'closed' : 'open';
        itemWrap.setAttribute('data-state', next);
        h3.setAttribute('data-state', next);
        btn.setAttribute('data-state', next);
        btn.setAttribute('aria-expanded', String(!isOpen));
        panel.setAttribute('data-state', next);
        panel.hidden = isOpen;
        panel.style.display = isOpen ? 'none' : 'block';
      });
    });

    // Category tabs: dynamically load course-specific Q&A for each category
    const catBtns = Array.from(document.querySelectorAll('[data-click-type="faq_category_click"]'));
    if (catBtns.length) {
      const is6m = document.title.includes('6 Months') || document.body.textContent.includes('24 Weeks');
      const feeText = document.title.includes('Agentic') ? '₹96,000' : (document.title.includes('Software Development') ? '₹91,000' : '₹45,999');
      const durText = is6m ? '24 weeks (6 months)' : '16 weeks (4 months)';
      const intText = is6m ? '30' : '20';

      function getCategoryFaqs(catName) {
        const cl = catName.toLowerCase();
        if (cl.includes('eligib')) {
          return [
            { q: `Who is eligible for ${pageTitle}?`, a: `Students, recent graduates, and working professionals looking to build or transition into ${pageTitle} are eligible.` },
            { q: `Do I need prior coding or domain experience?`, a: `No prior advanced experience is required. Foundational modules bring everyone to the same baseline before moving into production projects.` },
            { q: `Is there an entrance test or counseling call?`, a: `You can book a free 1:1 session with an Atorax advisor to confirm the right cohort and learning roadmap for your background.` }
          ];
        }
        if (cl.includes('job') || cl.includes('career')) {
          return [
            { q: `What career support is included in ${pageTitle}?`, a: `Atorax provides ATS-optimized resume building, GitHub & LinkedIn reviews, 1:1 mock technical interviews, and ${intText} guaranteed interview opportunities.` },
            { q: `What job roles can I target after completion?`, a: `Graduates target roles aligned directly with ${pageTitle} across product companies, high-growth startups, and global consulting firms.` },
            { q: `Do you offer mock interviews?`, a: `Yes, you complete structured mock technical and HR interviews with working industry engineers before appearing for partner interviews.` }
          ];
        }
        if (cl.includes('certif')) {
          return [
            { q: `Will I receive a certificate after completing ${pageTitle}?`, a: `Yes, you earn an industry-recognized Atorax Certificate of Excellence upon completing the curriculum and capstone projects.` },
            { q: `Can I verify and share the certificate on LinkedIn?`, a: `Yes, every Atorax certificate includes a unique Certificate ID and can be added directly to your LinkedIn profile and resume.` }
          ];
        }
        if (cl.includes('lecture') || cl.includes('learn') || cl.includes('concept')) {
          return [
            { q: `Are classes live or pre-recorded?`, a: `All core sessions are live and mentor-led, with HD recordings and notes uploaded to your Atorax portal for revision.` },
            { q: `How many hours per week do I need to commit?`, a: `Expect 8–12 hours per week across live weekend sessions, guided cloud labs, and hands-on capstone builds.` },
            { q: `What happens if I miss a live class?`, a: `You get instant access to the full session recording and can resolve doubts during mentor check-ins.` }
          ];
        }
        if (cl.includes('community')) {
          return [
            { q: `What is the Atorax alumni and peer community like?`, a: `You join an active network of Atorax learners, mentors, and hiring alumni for peer code reviews, hackathons, and referrals.` },
            { q: `Do I keep access to the community after graduation?`, a: `Yes, alumni network access and career check-ins continue even after your ${durText} cohort finishes.` }
          ];
        }
        if (cl.includes('compar')) {
          return [
            { q: `How is Atorax different from video-only courses?`, a: `Instead of passive videos, Atorax pairs live practitioner mentorship with evaluated cloud labs, real capstones, and ${intText} guaranteed interview calls.` },
            { q: `Why does ${pageTitle} focus on AI-integrated workflows?`, a: `Hiring managers expect engineers and analysts to build with modern AI tooling alongside strong core fundamentals.` }
          ];
        }
        if (cl.includes('start') || cl.includes('batch') || cl.includes('program')) {
          return [
            { q: `What is the duration and fee for ${pageTitle}?`, a: `The program runs for ${durText}. The Total Programme Fee is ${feeText}, and you can reserve your seat with a ₹10,000 booking amount.` },
            { q: `When does the next batch start?`, a: `New cohorts start monthly with flexible weekday/weekend support. Click "Book Free 1:1 Session" to lock your seat.` },
            { q: `How do I enroll in ${pageTitle}?`, a: `Click "Download Syllabus" or "Book Free 1:1 Session" on this page to speak with an Atorax advisor and complete your ₹10,000 booking.` }
          ];
        }
        return [
          { q: `What does ${pageTitle} cover?`, a: `${pageTitle} covers end-to-end foundations, hands-on cloud labs, production capstone projects, and ${intText} guaranteed interview opportunities over ${durText}.` },
          { q: `What is the Total Programme Fee?`, a: `Total Programme Fee is ${feeText} with a ₹10,000 booking amount.` }
        ];
      }

      const accordionContainer = document.querySelector('[data-click-type="faq_item_click"]')?.closest('[data-orientation="vertical"]');

      function renderFaqList(items) {
        if (!accordionContainer) return;
        accordionContainer.innerHTML = items.map((item, i) => `
          <div data-state="${i === 0 ? 'open' : 'closed'}" data-orientation="vertical" class="border border-border bg-card data-[state=open]:border-[var(--brand-90)] data-[state=open]:bg-[var(--neutral-0)]">
            <h3 data-orientation="vertical" data-state="${i === 0 ? 'open' : 'closed'}" class="flex">
              <button type="button" aria-expanded="${i === 0 ? 'true' : 'false'}" data-state="${i === 0 ? 'open' : 'closed'}" data-click-type="faq_item_click" class="gtm-track-element group flex w-full flex-1 items-center justify-between gap-4 p-5 text-left font-secondary text-h4 font-medium text-foreground outline-none">
                ${item.q}
                <span style="font-size:18px;font-weight:700;">${i === 0 ? '−' : '+'}</span>
              </button>
            </h3>
            <div data-state="${i === 0 ? 'open' : 'closed'}" style="display:${i === 0 ? 'block' : 'none'};">
              <div style="padding:0 20px 20px;font-size:14px;line-height:1.65;color:#475569;">${item.a}</div>
            </div>
          </div>
        `).join('');

        accordionContainer.querySelectorAll('[data-click-type="faq_item_click"]').forEach(b => {
          b.addEventListener('click', (e) => {
            e.preventDefault();
            const h3 = b.closest('h3');
            const wrap = h3.parentElement;
            const panel = h3.nextElementSibling;
            const isOpen = b.getAttribute('aria-expanded') === 'true';
            const next = isOpen ? 'closed' : 'open';
            wrap.setAttribute('data-state', next);
            h3.setAttribute('data-state', next);
            b.setAttribute('data-state', next);
            b.setAttribute('aria-expanded', String(!isOpen));
            const sign = b.querySelector('span');
            if (sign) sign.textContent = isOpen ? '+' : '−';
            panel.setAttribute('data-state', next);
            panel.style.display = isOpen ? 'none' : 'block';
          });
        });
      }

      catBtns.forEach(cbtn => {
        cbtn.addEventListener('click', (e) => {
          e.preventDefault();
          const catText = cbtn.textContent.trim();
          catBtns.forEach(b => {
            b.classList.remove('bg-[var(--brand-10)]', 'border-[var(--brand-70)]', 'font-bold', 'text-[var(--brand-90)]', 'bg-primary', 'text-primary-foreground');
            b.style.fontWeight = '400';
            if (b.textContent.trim() === catText) {
              b.style.fontWeight = '700';
              b.classList.add('bg-[var(--brand-10)]', 'border-[var(--brand-70)]', 'font-bold', 'text-[var(--brand-90)]');
            }
          });
          renderFaqList(getCategoryFaqs(catText));
        });
      });
    }
  }

  function setupProgramsShowcase() {
    const showcase = document.querySelector('[data-atorax-orig-showcase="true"]');
    if (!showcase) return;

    const DATA = {
      '4m': [
        { name: 'AI Engineering', slug: 'ai-engineering.html', eyebrow: '4 MONTHS • PRODUCTION AI & LLM SYSTEMS', months: '4', bullets: ['Production Python, async FastAPI services, and multi-model gateways.', 'Semantic retrieval, hybrid RAG pipelines, and Pinecone/Qdrant vector DBs.', 'AI agents, tool calling, guardrails, and 20 guaranteed interviews.'] },
        { name: 'AI Full Stack Development', slug: 'ai-full-stack.html', eyebrow: '4 MONTHS • AI-POWERED FULL STACK APPS', months: '4', bullets: ['Modern React 18, Next.js, TypeScript, and streaming AI interfaces.', 'Node.js, Express, JWT/RBAC auth, MongoDB, PostgreSQL, and Redis.', 'End-to-end AI SaaS deployment and 20 guaranteed interviews.'] },
        { name: 'Cybersecurity', slug: 'cybersecurity.html', eyebrow: '4 MONTHS • CLOUD & ENTERPRISE DEFENSE', months: '4', bullets: ['Linux, TCP/IP networking, Wireshark & Nmap packet inspection.', 'OWASP Top 10 web pen-testing (Burp Suite) and Splunk/ELK SIEM monitoring.', 'AWS IAM & Kubernetes security plus 20 guaranteed interviews.'] },
        { name: 'Data Analytics', slug: 'data-analytics-4m.html', eyebrow: '4 MONTHS • SQL, BI & ANALYTICS', months: '4', bullets: ['Advanced SQL querying, joins, CTEs, and window functions.', 'Executive dashboards in Power BI (DAX), Tableau, and Advanced Excel.', 'Python Pandas automation and 20 guaranteed interviews.'] },
        { name: 'Data Science', slug: 'data-science-4m.html', eyebrow: '4 MONTHS • PREDICTIVE ML & APPLIED AI', months: '4', bullets: ['Python, NumPy, Pandas, statistics, and A/B experimentation.', 'Supervised & unsupervised ML (XGBoost, SHAP) and PyTorch deep learning.', 'NLP, applied GenAI/RAG, FastAPI serving, and 20 guaranteed interviews.'] },
        { name: 'Digital Marketing', slug: 'digital-marketing-4m.html', eyebrow: '4 MONTHS • AI-POWERED GROWTH', months: '4', bullets: ['Technical SEO, keyword architecture, schema, and AI content engines.', 'Meta Ads, Google Search Ads, GA4, GTM, and landing page CRO.', '30+ martech tools mastered and 20 guaranteed interviews.'] }
      ],
      '6m': [
        { name: 'Agentic & Generative AI', slug: 'agentic-gen-ai.html', eyebrow: '6 MONTHS • BECOME A WORLD-CLASS AI ENGINEER', months: '6', bullets: ['LLM architecture, prompt evals, Hybrid RAG, GraphRAG, and vector DBs.', 'Multi-agent orchestration with LangGraph & CrewAI and memory graphs.', 'AI infrastructure, 6 capstones, and 30 guaranteed interviews.'] },
        { name: 'Software Development', slug: 'software-development.html', eyebrow: '6 MONTHS • BECOME THE DEVELOPER WHO BUILDS THE FUTURE', months: '6', bullets: ['Java/Python OOP, Top 150+ DSA problems, SQL/NoSQL, and microservices.', 'React, Next.js, TypeScript, AWS cloud, Docker, Kubernetes & CI/CD.', 'AI engineering (RAG & LangChain), HLD/LLD, 6 capstones, and 30 interviews.'] }
      ]
    };

    const tabs = Array.from(showcase.querySelectorAll('[role="tab"]')).slice(0, 2);
    const allSidebarLists = Array.from(showcase.querySelectorAll('button span.truncate'))
      .map(sp => sp.closest('button')?.parentElement)
      .filter((el, i, arr) => el && arr.indexOf(el) === i);

    // Pick visible desktop sidebar list (fallback to last list if hidden during load)
    const sidebarList = allSidebarLists.find(el => el.offsetParent !== null) || allSidebarLists[allSidebarLists.length - 1];
    if (sidebarList) {
      while (sidebarList.querySelectorAll('button').length < 6) {
        const lastBtn = sidebarList.querySelector('button:last-of-type');
        if (!lastBtn) break;
        sidebarList.appendChild(lastBtn.cloneNode(true));
      }
    }
    const sidebarBtns = sidebarList ? Array.from(sidebarList.querySelectorAll('button')) : [];

    const allCards = Array.from(showcase.querySelectorAll('h3')).map(h3 => {
      // Walk up to the dark card container (contains 'WHAT YOU\'LL BUILD' or 'Months')
      let el = h3.parentElement;
      while (el && el !== showcase) {
        if (el.textContent.includes("WHAT YOU'LL BUILD") || el.textContent.includes('Months')) {
          return el;
        }
        el = el.parentElement;
      }
      return h3.parentElement?.parentElement?.parentElement;
    }).filter(Boolean);

    function updateRightCard(course) {
      // Update the visible card(s) (desktop card has offsetParent !== null)
      const targets = allCards.filter(c => c.offsetParent !== null);
      const cardsToUpdate = targets.length ? targets : allCards;

      cardsToUpdate.forEach(card => {
        const h3 = card.querySelector('h3');
        if (h3) {
          h3.textContent = course.name;
          const eyebrow = h3.parentElement?.parentElement?.previousElementSibling;
          if (eyebrow && eyebrow.tagName === 'P') {
            eyebrow.textContent = course.eyebrow;
          }
        }

        // Update Months number
        Array.from(card.querySelectorAll('div, p, span')).forEach(el => {
          if (el.children.length === 0 && el.textContent.trim() === 'Months' && el.previousElementSibling) {
            el.previousElementSibling.textContent = course.months;
          }
        });

        // Update GO TO PROGRAM link
        const link = card.querySelector('a[href]');
        if (link) link.setAttribute('href', course.slug);

        // Update 01, 02, 03 bullet items
        const bulletBlocks = Array.from(card.querySelectorAll('span, div')).filter(el => el.children.length === 0 && /^0[1-3]$/.test(el.textContent.trim()));
        bulletBlocks.forEach((numEl, i) => {
          const textEl = numEl.nextElementSibling;
          if (textEl && course.bullets[i]) {
            textEl.textContent = course.bullets[i];
          }
        });
      });
    }

    function setActiveSidebarBtn(activeBtn) {
      sidebarBtns.forEach(b => {
        b.classList.remove('bg-(--neutral-10)', 'font-semibold', 'text-(--neutral-160)', 'border-l-2', 'border-(--brand-50)');
        b.classList.add('font-normal', 'text-(--neutral-100)');
      });
      if (activeBtn) {
        activeBtn.classList.remove('font-normal', 'text-(--neutral-100)');
        activeBtn.classList.add('bg-(--neutral-10)', 'font-semibold', 'text-(--neutral-160)', 'border-l-2', 'border-(--brand-50)');
      }
    }

    function loadTrack(key) {
      const list = DATA[key];
      sidebarBtns.forEach((btn, i) => {
        if (i < list.length) {
          btn.style.display = 'flex';
          const txtEl = btn.querySelector('span.truncate') || btn.querySelector('span') || btn;
          txtEl.textContent = list[i].name;
          btn.onclick = (e) => {
            e.preventDefault();
            setActiveSidebarBtn(btn);
            updateRightCard(list[i]);
          };
        } else {
          btn.style.display = 'none';
        }
      });
      if (list[0]) {
        setActiveSidebarBtn(sidebarBtns[0]);
        updateRightCard(list[0]);
      }
    }

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => {
        loadTrack(idx === 0 ? '4m' : '6m');
      });
    });

    loadTrack('4m');
  }

  function setupPremiumCurriculum() {
    document.querySelectorAll('[data-premium-curriculum="true"]').forEach(section => {
      const buttons = Array.from(section.querySelectorAll('[data-curriculum-target]'));
      const cards = Array.from(section.querySelectorAll('[data-curriculum-card="true"]'));
      if (!buttons.length || !cards.length) return;

      const isLight = section.getAttribute('data-theme') === 'light';
      const isOrange = section.getAttribute('data-accent') === 'orange';
      const activeBg = isLight ? (isOrange ? '#FFF7ED' : '#EEF2FF') : 'rgba(255,255,255,0.06)';
      const activeBorder = isLight ? (isOrange ? '#ea580c' : '#6366f1') : 'rgba(99,102,241,0.45)';
      const setActive = (id) => {
        buttons.forEach(btn => {
          const active = btn.getAttribute('data-curriculum-target') === id;
          btn.style.background = active ? activeBg : 'transparent';
          btn.style.padding = active ? '18px 16px' : '18px 0';
          btn.style.margin = active ? '0 -16px' : '0';
          btn.style.borderRadius = active ? '14px' : '0';
          btn.style.borderBottom = active ? '1px solid transparent' : (isLight ? '1px solid #e2e8f0' : '1px solid rgba(255,255,255,0.08)');
          const t = btn.querySelector('[data-curriculum-title="true"]');
          if (t) t.style.color = active ? (isLight ? '#0f172a' : '#ffffff') : (isLight ? '#475569' : '#94a3b8');
        });
        cards.forEach(card => {
          card.style.borderColor = card.id === id ? activeBorder : (isLight ? '#e2e8f0' : 'rgba(255,255,255,0.10)');
        });
      };

      buttons.forEach(btn => {
        btn.addEventListener('click', () => {
          const targetId = btn.getAttribute('data-curriculum-target');
          const targetEl = document.getElementById(targetId);
          if (targetEl) {
            setActive(targetId);
            const y = targetEl.getBoundingClientRect().top + window.scrollY - 110;
            window.scrollTo({ top: y, behavior: 'smooth' });
          }
        });
      });

      if ('IntersectionObserver' in window) {
        const obs = new IntersectionObserver((entries) => {
          const visible = entries.filter(e => e.isIntersecting);
          if (visible.length > 0) {
            setActive(visible[0].target.id);
          }
        }, { rootMargin: '-100px 0px -60% 0px' });
        cards.forEach(c => obs.observe(c));
      }
    });
  }

  function setupSalaryGrowth() {
    const DOMAIN_SALARY = {
      AgenticAndGenAI: {
        entry: { min: '₹14 LPA', avg: '₹20 LPA', max: '₹28 LPA', minPct: 35, avgPct: 55, maxPct: 85, companies: ['Infosys', 'TCS', 'Wipro', 'Accenture', 'Cognizant'] },
        mid: { min: '₹22 LPA', avg: '₹35 LPA', max: '₹50 LPA', minPct: 40, avgPct: 65, maxPct: 92, companies: ['Microsoft', 'Amazon', 'Google', 'Cohere', 'Mistral'] },
        senior: { min: '₹40 LPA', avg: '₹60 LPA', max: '₹80 LPA', minPct: 45, avgPct: 70, maxPct: 100, companies: ['OpenAI', 'Anthropic', 'DeepMind', 'Meta AI', 'Apple'] },
      },
      SoftwareDeveloper: {
        entry: { min: '₹8 LPA', avg: '₹12 LPA', max: '₹15 LPA', minPct: 35, avgPct: 55, maxPct: 85, companies: ['TCS', 'Infosys', 'Wipro', 'Accenture', 'Cognizant'] },
        mid: { min: '₹15 LPA', avg: '₹24 LPA', max: '₹35 LPA', minPct: 40, avgPct: 65, maxPct: 92, companies: ['IBM', 'Deloitte', 'Capgemini', 'Oracle', 'Microsoft'] },
        senior: { min: '₹30 LPA', avg: '₹45 LPA', max: '₹60 LPA', minPct: 45, avgPct: 70, maxPct: 100, companies: ['Amazon', 'Google', 'Atlassian', 'Uber', 'Intuit'] },
      },
    };

    document.querySelectorAll('[data-salary-growth="true"]').forEach(section => {
      const domain = section.getAttribute('data-salary-domain') || 'AgenticAndGenAI';
      const isOrange = section.getAttribute('data-accent') === 'orange';
      const accentHex = isOrange ? '#ea580c' : '#0F6F42';
      const accentGlow = isOrange ? '0 4px 20px rgba(234,88,12,0.14)' : '0 4px 20px rgba(15,111,66,0.12)';
      const SALARY_LEVELS = DOMAIN_SALARY[domain] || DOMAIN_SALARY.AgenticAndGenAI;
      const tabs = Array.from(section.querySelectorAll('[data-salary-tab]'));
      const minVal = section.querySelector('[data-salary-val="min"]');
      const avgVal = section.querySelector('[data-salary-val="avg"]');
      const maxVal = section.querySelector('[data-salary-val="max"]');
      const minBar = section.querySelector('[data-salary-bar="min"]');
      const avgBar = section.querySelector('[data-salary-bar="avg"]');
      const maxBar = section.querySelector('[data-salary-bar="max"]');
      const compWrap = section.querySelector('[data-salary-companies="true"]');

      const selectLevel = (key) => {
        const d = SALARY_LEVELS[key];
        if (!d) return;
        tabs.forEach(btn => {
          const active = btn.getAttribute('data-salary-tab') === key;
          btn.style.background = active ? '#ffffff' : '#f8fafc';
          btn.style.border = active ? `1.5px solid ${accentHex}` : '1px solid #e2e8f0';
          btn.style.boxShadow = active ? accentGlow : 'none';
          const lbl = btn.querySelector('[data-salary-label="true"]');
          if (lbl) lbl.style.color = active ? accentHex : '#475569';
          const arrow = btn.querySelector('[data-salary-arrow="true"]');
          if (arrow) arrow.style.display = active ? 'none' : 'inline';
        });
        if (minVal) minVal.textContent = d.min;
        if (avgVal) avgVal.textContent = d.avg;
        if (maxVal) maxVal.textContent = d.max;
        if (minBar) minBar.style.height = `${d.minPct}%`;
        if (avgBar) avgBar.style.height = `${d.avgPct}%`;
        if (maxBar) maxBar.style.height = `${d.maxPct}%`;
        if (compWrap) {
          compWrap.innerHTML = d.companies
            .map(c => `<span style="background:#ffffff;border-radius:12px;padding:12px 20px;border:1px solid #e2e8f0;font-weight:700;color:#0f172a;font-size:14px;">${c}</span>`)
            .join('');
        }
      };

      tabs.forEach(btn => {
        btn.addEventListener('click', () => selectLevel(btn.getAttribute('data-salary-tab')));
      });
    });
  }

  function init() {
    // Clean up previous portal overlays when React Router navigates
    document.querySelectorAll('.atorax-dropdown, .atorax-drawer-backdrop, .atorax-modal-backdrop').forEach(el => el.remove());
    injectStyles();
    setupHeaderMenus();
    setupTabs();
    setupProgramsShowcase();
    setupPremiumCurriculum();
    setupSalaryGrowth();
    setupAccordions();
    setupFaqs();
    setupShowMorePopup();
    setupExperienceSwitchers();
    setupCarousels();
    setupUspScrollSync();
    setupCallbackModalAndForms();
  }

  window.__atoraxReinit = init;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

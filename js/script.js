/* ==========================================
   Portfolio — 段方凝
   Full Interaction Suite
   ========================================== */

// i18n support
window.currentLang = window.currentLang || 'zh';
function _t(obj) { if (typeof obj === 'object' && obj !== null && obj.zh) return obj[window.currentLang] || obj['zh']; return obj; }

document.addEventListener('DOMContentLoaded', () => {

  /* ========================================
     LOADING SEQUENCE
     ======================================== */
  const loader = document.getElementById('loader');
  const loaderCircle = document.getElementById('loaderCircle');
  const loaderPercent = document.getElementById('loaderPercent');
  const loaderRing = document.getElementById('loaderProjectsRing');
  const mainContent = document.getElementById('mainContent');
  const body = document.body;

  const circumference = 2 * Math.PI * 88; // ~553
  let progress = 0;
  const duration = 4000; // ms total
  const startTime = performance.now();

  function animateLoader(now) {
    const elapsed = now - startTime;
    progress = Math.min(elapsed / duration, 1);
    // Ease out
    const eased = 1 - Math.pow(1 - progress, 3);

    const offset = circumference * (1 - eased);
    loaderCircle.style.strokeDashoffset = offset;
    loaderPercent.textContent = Math.round(eased * 100) + '%';

    if (progress < 1) {
      requestAnimationFrame(animateLoader);
    } else {
      // 100% reached
      loaderPercent.textContent = '100%';
      finishLoading();
    }
  }

  function finishLoading() {
    // Show project dots ring
    loaderRing.classList.add('visible');
    setTimeout(() => loaderRing.classList.add('reveal'), 400);

    // Wait longer so user can see the project ring, then dissolve
    setTimeout(() => {
      loader.classList.add('done');
      body.classList.remove('loading');
      mainContent.classList.add('visible');

      // Trigger hero sequence
      setTimeout(heroSequence, 400);
    }, 1800);
  }

  requestAnimationFrame(animateLoader);

  /* ========================================
     HERO SEQUENCE
     ======================================== */
  const heroBg = document.getElementById('heroBg');
  const heroTags = document.getElementById('heroTags');
  const typewriterEl = document.getElementById('heroTypewriter');

  // Typewriter effect for "Daphne"
  function startTypewriter() {
    const text = 'Daphne';
    let index = 0;
    typewriterEl.textContent = '';

    function typeChar() {
      if (index < text.length) {
        typewriterEl.textContent += text[index];
        index++;
        setTimeout(typeChar, 180 + Math.random() * 120);
      } else {
        const cursor = document.createElement('span');
        cursor.className = 'typewriter-cursor';
        cursor.textContent = '|';
        typewriterEl.appendChild(cursor);
      }
    }

    typeChar();
  }

  function heroSequence() {
    // Start typewriter after hero appears
    setTimeout(startTypewriter, 400);

    // Reveal background photo — slow fade in with blur-to-sharp
    setTimeout(() => {
      heroBg.classList.add('revealed');
    }, 1200);

    // Show floating tags staggered
    const tags = heroTags.querySelectorAll('.hero-tag');
    tags.forEach((tag, i) => {
      tag.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      setTimeout(() => {
        tag.style.opacity = '1';
      }, 2000 + i * 200);
    });

    // Tag mouse interaction — scatter on approach (throttled)
    let heroMouseRaf;
    heroTags.addEventListener('mousemove', (e) => {
      if (heroMouseRaf) return;
      heroMouseRaf = requestAnimationFrame(() => {
        heroMouseRaf = null;
        tags.forEach(tag => {
          const rect = tag.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const dx = e.clientX - cx;
          const dy = e.clientY - cy;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            const angle = Math.atan2(dy, dx);
            const push = (120 - dist) * 0.5;
            tag.style.transform = `translate(
              calc(var(--tx) * 1px + ${Math.cos(angle) * push}px),
              calc(var(--ty) * 1px + ${Math.sin(angle) * push}px)
            )`;
          } else {
            tag.style.transform = 'translate(calc(var(--tx) * 1px), calc(var(--ty) * 1px))';
          }
        });
      });
    });

    heroTags.addEventListener('mouseleave', () => {
      tags.forEach(tag => {
        tag.style.transform = 'translate(calc(var(--tx) * 1px), calc(var(--ty) * 1px))';
      });
    });
  }

  /* ========================================
     STICKY NOTES — click to expand
     ======================================== */
  document.querySelectorAll('.sticky-note').forEach(note => {
    note.addEventListener('click', () => {
      const wasExpanded = note.classList.contains('expanded');
      document.querySelectorAll('.sticky-note.expanded').forEach(n => n.classList.remove('expanded'));
      if (!wasExpanded) note.classList.add('expanded');
    });
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.sticky-note')) {
      document.querySelectorAll('.sticky-note.expanded').forEach(n => n.classList.remove('expanded'));
    }
  });

  /* ========================================
     AWARDS — 3D tilt on hover
     ======================================== */
  document.querySelectorAll('.award-medal').forEach(medal => {
    medal.addEventListener('mousemove', (e) => {
      const rect = medal.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
      medal.style.transform = `translateY(-10px) rotateX(${-y}deg) rotateY(${x}deg)`;
    });
    medal.addEventListener('mouseleave', () => { medal.style.transform = ''; });
  });

  /* ========================================
     NAV — always visible
     ======================================== */
  const nav = document.getElementById('nav');
  let lastScrollY = 0;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    nav.classList.toggle('scrolled', y > 60);
    lastScrollY = y;
  }, { passive: true });

  /* ========================================
     PROGRESS BAR
     ======================================== */
  const progressBar = document.getElementById('progressBar');
  window.addEventListener('scroll', () => {
    const pct = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    progressBar.style.width = pct + '%';
  }, { passive: true });

  /* ========================================
     SECTION DOTS
     ======================================== */
  const dots = document.querySelectorAll('.section-dots .dot');
  const sections = Array.from(dots).map(d => document.getElementById(d.getAttribute('href').slice(1)));

  window.addEventListener('scroll', () => {
    const mid = window.scrollY + window.innerHeight / 2;
    let active = 0;
    sections.forEach((s, i) => { if (s && s.offsetTop <= mid) active = i; });
    dots.forEach((d, i) => d.classList.toggle('active', i === active));
  }, { passive: true });

  /* ========================================
     EDUCATION — Ring cards
     ======================================== */
  document.querySelectorAll('.edu-ring-card').forEach(card => {
    card.addEventListener('click', () => {
      // Close others
      document.querySelectorAll('.edu-ring-card.active').forEach(c => {
        if (c !== card) c.classList.remove('active');
      });
      card.classList.toggle('active');
    });
  });

  /* ========================================
     EXPERIENCE — Horizontal scroll + detail panel
     ======================================== */
  const expCarousel = document.getElementById('expCarousel');
  const expDetail = document.getElementById('expDetail');
  const expDetailContent = document.getElementById('expDetailContent');
  const expDetailClose = document.getElementById('expDetailClose');

  // Wheel → horizontal scroll
  expCarousel.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      expCarousel.scrollLeft += e.deltaY;
    }
  }, { passive: false });

  // Backdrop
  const backdrop = document.createElement('div');
  backdrop.className = 'exp-backdrop';
  document.body.appendChild(backdrop);

  function closeExpDetail() {
    expDetail.classList.remove('open');
    backdrop.classList.remove('active');
  }
  backdrop.addEventListener('click', closeExpDetail);
  expDetailClose.addEventListener('click', closeExpDetail);

  // SVG illustrations for each experience
  const expSVG = {
    ruderfinn: '<svg viewBox="0 0 80 80"><circle cx="40" cy="30" r="20" fill="none" stroke="var(--accent)" stroke-width="1.5" opacity="0.6"/><circle cx="28" cy="38" r="12" fill="none" stroke="var(--accent)" stroke-width="1" opacity="0.4"/><circle cx="52" cy="38" r="12" fill="none" stroke="var(--accent)" stroke-width="1" opacity="0.4"/><rect x="22" y="52" width="36" height="6" rx="3" fill="var(--accent)" opacity="0.3"/></svg>',
    nanshao: '<svg viewBox="0 0 80 80"><circle cx="40" cy="35" r="8" fill="none" stroke="var(--accent)" stroke-width="1.5" opacity="0.5"/><circle cx="22" cy="50" r="5" fill="none" stroke="var(--accent)" stroke-width="1" opacity="0.35"/><circle cx="58" cy="50" r="5" fill="none" stroke="var(--accent)" stroke-width="1" opacity="0.35"/><circle cx="40" cy="58" r="6" fill="none" stroke="var(--accent)" stroke-width="1" opacity="0.4"/><line x1="22" y1="50" x2="40" y2="35" stroke="var(--accent)" stroke-width="0.8" opacity="0.25"/><line x1="58" y1="50" x2="40" y2="35" stroke="var(--accent)" stroke-width="0.8" opacity="0.25"/><line x1="40" y1="58" x2="40" y2="35" stroke="var(--accent)" stroke-width="0.8" opacity="0.3"/></svg>',
    qingnian: '<svg viewBox="0 0 80 80"><rect x="18" y="14" width="44" height="56" rx="2" fill="none" stroke="var(--accent)" stroke-width="1.5" opacity="0.5"/><line x1="26" y1="28" x2="54" y2="28" stroke="var(--accent)" stroke-width="1" opacity="0.35"/><line x1="26" y1="36" x2="48" y2="36" stroke="var(--accent)" stroke-width="1" opacity="0.3"/><line x1="26" y1="44" x2="52" y2="44" stroke="var(--accent)" stroke-width="1" opacity="0.3"/><line x1="26" y1="52" x2="42" y2="52" stroke="var(--accent)" stroke-width="1" opacity="0.25"/></svg>'
  };

  // Experience detail data (zh + en)
  const expData = {
    ruderfinn: {
      title: { zh: '罗德公关 <span>Ruder Finn</span>', en: 'Ruder Finn <span>Public Relations</span>' },
      role: { zh: '2026.02 – 2026.06 · 视觉设计与品牌传播 Marcom', en: '2026.02 – 2026.06 · Visual Design & Brand Communication Marcom' },
      details: { zh: [
        '负责美诺酒店集团微信、小红书、抖音全平台内容策划与视觉产出，带动公众号平均阅读量提升97.7%，月度阅读中位数增长超140倍。',
        '主导 vivo × UNESCO"Capture the Future"全球青年影像公益计划品牌视觉工作，统筹 UNESCO 联名 KV 与三地跨文化传播素材，将公益叙事转化为统一视觉系统，服务博鳌亚洲论坛2026年会品牌传播需求。',
        '发起并落地"声声有息"科技助残公益计划无障碍设计项目，针对普通嘉宾与视障用户分别设计邀请函，将包容性设计原则转化为商业传播交付物，获客户书面认可。',
        '参与Vespa（比亚乔集团）80周年纪念活动及Embraer大中华区品牌公关竞标的视觉化方案制作，支持跨国企业亚太传播策略。'
      ], en: [
        'Led content strategy and visual production across WeChat, Xiaohongshu, and Douyin for Minor Hotels Group, driving a 97.7% increase in average article reads and a 140x growth in median monthly readership.',
        'Directed brand visual work for the vivo × UNESCO "Capture the Future" global youth photography initiative, coordinating UNESCO co-branded key visuals and cross-cultural communication materials across three regions, serving Boao Forum for Asia 2026 brand communication needs.',
        'Initiated and delivered the "Sound of Silence" accessible design project for a tech-assisted disability public welfare program, designing separate invitations for general guests and visually impaired users, translating inclusive design principles into commercial deliverables with written client recognition.',
        'Contributed visual proposals for Vespa (Piaggio Group) 80th anniversary campaign and Embraer Greater China PR pitch, supporting multinational APAC communication strategies.'
      ]},
      insight: { zh: '"在乙方，设计不是表达自己，是替不同品牌找到各自该说的话。"', en: '"On the agency side, design isn\'t about expressing yourself — it\'s about finding the right voice for each brand."' },
      illust: '<img src="images/exp-illust-罗德.png" alt="" class="exp-detail-illust">'
    },
    nanshao: {
      title: { zh: '南邵镇社区 <span>社会组织联合会</span>', en: 'Nanshao Community <span>Social Organization</span>' },
      role: { zh: '2025.05 – 2025.07 · 视觉设计师助理', en: '2025.05 – 2025.07 · Visual Design Assistant' },
      details: { zh: [
        '建立 500+ 高质量素材图文库，线下摄影 + 归档整理',
        '10+ 活动物料设计，海报、宣传册全流程',
        '微信公众号排版与内容呈现优化'
      ], en: [
        'Built a 500+ high-quality visual asset library through on-site photography and archival organization.',
        'Designed 10+ event materials including posters and brochures from concept to completion.',
        'Optimized WeChat official account layout and content presentation.'
      ]},
      insight: { zh: '"基层工作的视觉语言需要的是被看懂。"', en: '"At the grassroots level, visual language doesn\'t need to be clever — it needs to be understood."' },
      illust: '<img src="images/exp-南邵.png" alt="" class="exp-detail-illust">'
    },
    qingnian: {
      title: { zh: '青年文摘 <span>中国青年出版总社</span>', en: 'Youth Digest <span>China Youth Publishing House</span>' },
      role: { zh: '2022.09 – 2023.01 · 彩版实习编辑', en: '2022.09 – 2023.01 · Color Edition Intern Editor' },
      details: { zh: [
        '【流行色】【淘乐】【版底格言】等栏目采编，累计 10+ 篇文章录用',
        '05后读书调研项目，问卷+访谈一手数据驱动选题',
        '封面语与征文撰写，杂志整体形象提升'
      ], en: [
        'Curated and edited columns including "Trending Colors", "Fun Finds", and "Footer Motto", with 10+ published articles.',
        'Conducted post-2005 generation reading habit research, using surveys and interviews to drive topic selection.',
        'Wrote cover copy and call-for-submissions, contributing to the magazine\'s overall visual and editorial identity.'
      ]},
      insight: { zh: '"编辑和设计共享同一个底层能力——在一堆素材里，认出什么值得被留下来。"', en: '"Editing and design share the same core skill — recognizing what\'s worth keeping in a pile of raw material."' },
      illust: '<img src="images/exp-青年文摘.png" alt="" class="exp-detail-illust">'
    }
  };

  // Helper: translate tab content
  function _tabs(tabs) {
    if (!tabs) return tabs;
    if (typeof tabs === 'object' && !Array.isArray(tabs) && tabs.zh) return _t(tabs);
    return tabs.map(t => ({ label: t.label, content: _t(t.content) || t.content }));
  }

  // Helper: translate project data for rendering
  function _projectData(data) {
    if (!data) return data;
    const d = Object.assign({}, data);
    if (d.tag && typeof d.tag === 'object') d.tag = _t(d.tag);
    if (d.title && typeof d.title === 'object') d.title = _t(d.title);
    if (d.desc && typeof d.desc === 'object') d.desc = _t(d.desc);
    if (d.insight && typeof d.insight === 'object') d.insight = _t(d.insight);
    if (d.keywords && !Array.isArray(d.keywords) && d.keywords.zh) d.keywords = _t(d.keywords);
    if (d.tabs && typeof d.tabs === 'object' && !Array.isArray(d.tabs)) d.tabs = _tabs(d.tabs);
    return d;
  }

  document.querySelectorAll('.exp-card').forEach(card => {
    card.addEventListener('click', () => {
      const key = card.dataset.exp;
      const data = expData[key];
      if (!data) return;

      let html = '<h3>' + _t(data.title) + '</h3>';
      html += '<p class="exp-role">' + _t(data.role) + '</p>';
      html += '<ul>';
      (_t(data.details) || []).forEach(d => { html += '<li>' + d + '</li>'; });
      html += '</ul>';
      html += '<p class="exp-detail-insight">' + _t(data.insight) + '</p>';
      if (data.illust) {
        html += data.illust;
      } else if (data.photo) {
        html += '<div class="exp-detail-photo">' + data.photo + '</div>';
        if (data.svg) html += '<div class="exp-detail-icon">' + data.svg + '</div>';
      }

      expDetailContent.innerHTML = html;
      expDetail.classList.add('open');
      backdrop.classList.add('active');

      // Trigger stat counter animation
      setTimeout(() => {
        expDetailContent.querySelectorAll('.stat-num').forEach(el => {
          if (!el.dataset.target) return;
          const target = parseFloat(el.dataset.target);
          const isFloat = el.dataset.target.includes('.');
          const duration = 1200;
          const startTime = performance.now();
          function countUp(now) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = target * eased;
            el.textContent = isFloat ? current.toFixed(1) : Math.floor(current);
            if (progress < 1) requestAnimationFrame(countUp);
            else el.textContent = el.dataset.target;
          }
          requestAnimationFrame(countUp);
        });
      }, 300);
    });
  });

  // Close with Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const lb = document.getElementById('lightbox');
      if (lb && lb.classList.contains('open')) {
        lb.classList.remove('open');
        if (!projectDetail.classList.contains('open')) body.style.overflow = '';
        return;
      }
      closeExpDetail();
      closeProjectDetail();
    }
  });

  /* ========================================
     PROJECTS — 3D Cylinder
     ======================================== */
  const cylinderContainer = document.getElementById('cylinderContainer');
  const cylinderStage = document.getElementById('cylinderStage');
  let currentAngle = 0;
  let isDragging = false;
  let startX = 0;
  let startAngle = 0;
  let autoRotate = true;
  let autoRotateRAF = null;

  // Auto-rotate slowly
  function startAutoRotate() {
    if (autoRotateRAF) cancelAnimationFrame(autoRotateRAF);
    function rotate() {
      if (!autoRotate) { autoRotateRAF = null; return; }
      currentAngle += 0.15;
      applyCylinderRotation();
      autoRotateRAF = requestAnimationFrame(rotate);
    }
    autoRotateRAF = requestAnimationFrame(rotate);
  }

  function stopAutoRotate() {
    autoRotate = false;
    if (autoRotateRAF) { cancelAnimationFrame(autoRotateRAF); autoRotateRAF = null; }
  }

  function applyCylinderRotation() {
    cylinderContainer.style.transform = `rotateY(${currentAngle}deg)`;
  }

  // Drag to rotate
  cylinderStage.addEventListener('mousedown', (e) => {
    stopAutoRotate();
    isDragging = true;
    startX = e.clientX;
    startAngle = currentAngle;
    cylinderStage.classList.add('dragging');
    cylinderContainer.classList.remove('smooth');
    e.preventDefault();
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - startX;
    currentAngle = startAngle + dx * 0.5;
    applyCylinderRotation();
  });

  window.addEventListener('mouseup', () => {
    if (!isDragging) return;
    isDragging = false;
    cylinderStage.classList.remove('dragging');
    // Snap to nearest item (5 items = 72° apart)
    const snap = Math.round(currentAngle / 72) * 72;
    currentAngle = snap;
    cylinderContainer.classList.add('smooth');
    applyCylinderRotation();
    // Resume auto-rotate after a delay
    setTimeout(() => { if (!isDragging) { autoRotate = true; startAutoRotate(); } }, 3000);
  });

  // Touch support
  cylinderStage.addEventListener('touchstart', (e) => {
    stopAutoRotate();
    isDragging = true;
    startX = e.touches[0].clientX;
    startAngle = currentAngle;
    cylinderContainer.classList.remove('smooth');
  });

  window.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    const dx = e.touches[0].clientX - startX;
    currentAngle = startAngle + dx * 0.5;
    applyCylinderRotation();
  });

  window.addEventListener('touchend', () => {
    if (!isDragging) return;
    isDragging = false;
    const snap = Math.round(currentAngle / 72) * 72;
    currentAngle = snap;
    cylinderContainer.classList.add('smooth');
    applyCylinderRotation();
    setTimeout(() => { if (!isDragging) { autoRotate = true; startAutoRotate(); } }, 3000);
  });

  // Click project item → open detail
  const projectDetail = document.getElementById('projectDetail');
  const projectDetailInner = document.getElementById('projectDetailInner');
  const projectDetailClose = document.getElementById('projectDetailClose');

  const projectData = {
    crossjoy: {
      tag: { zh: '外观设计专利', en: 'Design Patent' },
      title: { zh: 'Cross Joy — 适老适残无障碍产品设计', en: 'Cross Joy — Accessible Mobility for the Elderly' },
      img: 'images/crossjoy_02.png?v=2',
      tabs: { zh: [
        {
          label: '概述',
          content: '<p>中国失能老人已达总人口的 2.34%–2.5%，其中 49.28% 每周出行三次以上。但传统助行器只能在室内使用，公共交通缺乏无障碍衔接，打车更是巨大挑战——一位 85 岁独居透析老人说：<em>「每次从轮椅换到出租车上，都是一次冒险。」</em></p><p>Cross Joy 的核心目标不是造一台更好的轮椅，而是打通「从家门到车门」的全出行链。通过一键变形结构在助行/轮椅模式间切换，搭配双端智能联动系统（老人端一键呼叫 + 家属端实时定位与安全围栏），以及再生 ABS、生物基塑料等可持续材料的应用，让半失能老人获得自主、安全、有尊严的出行体验。</p>'
        },
        {
          label: '细节',
          content: '<ul><li><b>一键变形结构</b> — 旋转旋钮即可在助行器与轮椅之间切换。弹簧辅助起身、扶手联动抬升、脚踏板自适应调节，解决上下床、上下车的核心断点。</li><li><b>双端智能系统</b> — 老人端：超大按钮 + 语音播报，一键打车/公交/求救（SOS 级联通知家属与医院）。家属端：实时定位、安全围栏、历史轨迹查询、设备状态监控。</li><li><b>可持续材料</b> — 椅面为竹纤维混纺面料 + 蜂窝纸芯支撑，透气不积汗；扶手与外壳采用再生 PVC 与 ABS；金属结构件为再生铝合金，原色阳极氧化处理，免喷涂。整机减重 18%。</li><li><b>CMF</b> — 深灰哑光机身 + 浅黄哑光扶手 + 原木纹踏板。轮椅座面为竹纤维自然色拉毛处理，亲肤防滑。所有外露边缘圆角 ≥3mm，无尖锐结构。</li></ul>'
        }
      ], en: [
        {
          label: 'Overview',
          content: '<p>2.34%–2.5% of China\'s population are disabled elderly, and 49.28% of them go out three or more times per week. Yet traditional walking aids only work indoors, public transit lacks accessibility connections, and hailing a taxi is a monumental challenge. As an 85-year-old dialysis patient living alone put it: <em>"Every time I transfer from my wheelchair to a taxi, it\'s an adventure."</em></p><p>Cross Joy isn\'t about building a better wheelchair — it\'s about connecting the entire journey "from doorstep to car door." A one-click transformable structure switches between walker and wheelchair modes, paired with a dual-end smart system (one-tap ride hailing for the elderly + real-time GPS tracking and geo-fencing for guardians), all built with recycled ABS, bio-based plastics, and other sustainable materials, giving semi-disabled elderly people an autonomous, safe, and dignified mobility experience.</p>'
        },
        {
          label: 'Details',
          content: '<ul><li><b>One-Click Transformation</b> — Rotate a knob to switch between walker and wheelchair. Spring-assisted standing, linked armrest lifting, and adaptive foot pedals solve the critical breakpoints of getting in and out of bed and vehicles.</li><li><b>Dual-End Smart System</b> — Elderly side: oversized buttons + voice announcements, one-tap taxi/bus/SOS (cascading alerts to guardians and hospitals). Guardian side: real-time positioning, geo-fencing, route history, and device status monitoring.</li><li><b>Sustainable Materials</b> — Bamboo fiber blended fabric seat with honeycomb paper core support, breathable and sweat-free. Recycled PVC and ABS for armrests and shell. Recycled aluminum alloy for structural parts with anodized finish — no paint needed. 18% overall weight reduction.</li><li><b>CMF</b> — Dark grey matte body + light yellow matte armrests + wood-grain foot pedal. Bamboo fiber seat with natural brushed finish, skin-friendly and anti-slip. All exposed edges have ≥3mm fillet radius, with no sharp structures.</li></ul>'
        }
      ]},
      insight: { zh: '「每次从轮椅换到出租车上，都是一次冒险。」', en: '"Every time I transfer from my wheelchair to a taxi, it\'s an adventure."' },
      keywords: { zh: ['适老化','无障碍','可持续材料','外观专利','智能联动'], en: ['Elderly-Friendly','Accessibility','Sustainable Materials','Patent','Smart System'] },
      gallery: [
        { thumb: 'images/crossjoy_01.JPG?v=2', label: '封面' },
        { thumb: 'images/crossjoy_02.png?v=2', label: '背景调研' },
        { thumb: 'images/crossjoy_03.png?v=2', label: '用户访谈' },
        { thumb: 'images/crossjoy_04.png?v=2', label: '竞品分析' },
        { thumb: 'images/crossjoy_05.png?v=2', label: '草图与模型' },
        { thumb: 'images/crossjoy_06.png?v=2', label: '界面设计' },
        { thumb: 'images/crossjoy_07.png?v=2', label: '故事板' }
      ]
    },
    lumina: {
      tag: { zh: '小组项目 · UI/UX（2人）', en: 'Group Project · UI/UX (2 people)' },
      title: { zh: 'lumina Desk — 办公场景冥想空间', en: 'lumina Desk — Office Meditation Pod' },
      img: 'images/lumina_02.png',
      tabs: { zh: [
        {
          label: '概述',
          content: '<p>截至 2025 Q1，16% 的办公室人群在午休时段仍暴露于工位环境中，无法脱离压力氛围。30–45 岁职场父母是压力负荷最重的群体——日均 9–11 小时在工作，通勤 + 家务 + 育儿再占 6–8 小时，留给自己的有效休息时间不足 2 小时。</p><p>更关键的是：<em>公司会议室日均空置率高达 42%</em>，而正念冥想已被证实能在 10 分钟内将皮质醇降低 14% 以上。lumina 利用会议室闲置时段，将折叠式冥想舱嵌入办公环境，让员工用碎片化的午休时间完成一次高效的精力恢复——在效率至上的空间里，为人保留一个呼吸的间隙。</p>'
        },
        {
          label: '细节',
          content: '<ul><li><b>折叠式冥想舱</b> — 闲置时折叠收纳于会议室角落，不占用额外空间。使用时通过拉伸滑轮展开，机械辅助反馈降低操作门槛。舱体升起后自动切换环境模式，支持手势调节灯光强度。</li><li><b>预约与服务系统</b> — 扫码下载 App → 完成冥想偏好测试 → 预约空闲时段。动态调度算法避免与会议时间冲突，预约成功后门灯变蓝、推送准备提醒。NFC 触控解锁。</li><li><b>生物反馈闭环</b> — 舱内毫米波传感器实时采集心率与呼吸曲线，边缘计算节点分析心率变异性。屏幕引导呼吸指令，冥想结束后生成生理反馈报告与改善建议。</li><li><b>管理端后台</b> — 企业管理者可查看当日关键数据：各舱使用率、员工健康统计、异常生理指标预警。工单引擎自动调度清洁与维护人员。</li><li><b>设计迭代</b> — 从三个原型方案中筛选出折叠式结构：展开简单、闲置率低、维护成本可控。最终产品尺寸适配标准会议室，单次使用不占用会议排期。</li></ul>'
        }
      ], en: [
        {
          label: 'Overview',
          content: '<p>As of Q1 2025, 16% of office workers remain exposed to workplace stress during lunch breaks. Working parents aged 30–45 bear the heaviest load — 9–11 hours at work daily, plus 6–8 hours of commuting, chores, and childcare, leaving less than 2 hours of real rest.</p><p>More critically: <em>company meeting rooms have a 42% average daily vacancy rate</em>, while mindfulness meditation has been proven to reduce cortisol levels by over 14% in just 10 minutes. lumina leverages idle meeting room windows, embedding a foldable meditation pod into the office environment so employees can complete an efficient energy reset during fragmented lunch breaks — preserving a breathing space for humanity where efficiency is supreme.</p>'
        },
        {
          label: 'Details',
          content: '<ul><li><b>Foldable Meditation Pod</b> — Folds into a corner when idle, taking zero extra space. Pull-out pulley deployment with mechanical assist feedback. Auto-switches environment mode when raised, supports gesture-based light intensity control.</li><li><b>Booking & Service System</b> — Scan QR to download app → complete meditation preference test → book available slots. Dynamic scheduling avoids meeting conflicts. Door light turns blue on confirmation; NFC tap to unlock.</li><li><b>Biofeedback Loop</b> — mmWave sensors capture real-time heart rate and breathing curves; edge computing nodes analyze HRV. Screen guides breathing instructions; generates physiological feedback report and recommendations post-session.</li><li><b>Admin Dashboard</b> — Managers view daily key metrics: per-pod utilization, employee wellness stats, abnormal biometric alerts. Work-order engine auto-dispatches cleaning and maintenance.</li><li><b>Design Iteration</b> — Selected foldable structure from three prototypes: simple deployment, low idle cost, manageable maintenance. Final dimensions fit standard meeting rooms without disrupting schedules.</li></ul>'
        }
      ]},
      insight: { zh: '「在效率至上的空间里，为人保留一个呼吸的间隙。」', en: '"In a space where efficiency is paramount, preserving a breathing gap for humanity."' },
      keywords: { zh: ['办公健康','冥想空间','UI/UX','生物传感','服务设计'], en: ['Office Wellness','Meditation Space','UI/UX','Biosensing','Service Design'] },
      gallery: [
        { thumb: 'images/lumina_01.JPG', label: '封面' },
        { thumb: 'images/lumina_02.png', label: '背景调研' },
        { thumb: 'images/lumina_03.png', label: '用户研究' },
        { thumb: 'images/lumina_04.png', label: '用户旅程图' },
        { thumb: 'images/lumina_05.png', label: '服务蓝图' },
        { thumb: 'images/lumina_06.png', label: '草图与原型' },
        { thumb: 'images/lumina_07.png', label: '界面设计' },
        { thumb: 'images/lumina_08.png', label: '最终设计' }
      ]
    },
    bloom: {
      tag: { zh: '米兰设计艺术奖 铜奖 · 北京工业设计大赛 二等奖', en: 'Milan Design Award Bronze · Beijing Industrial Design 2nd Prize' },
      title: { zh: 'SleepGuard Bloom — 睡眠行为引导智能产品', en: 'SleepGuard Bloom — Sleep Behavior Guidance Device' },
      img: 'images/bloom_02.png',
      tabs: { zh: [
        {
          label: '概述',
          content: '<p>约 75% 的都市办公室人群处于亚健康状态，其中睡眠障碍是最普遍的并发症。压力使皮质醇在夜间持续高位，交感神经无法关闭——身体躺下了，大脑还醒着。而手机屏幕的短波蓝光进一步抑制褪黑素分泌，睡前刷手机的「假性放松」实际上在延长清醒时间。</p><p>Bloom 要做的是把「放下手机」这个对抗性的动作，转化为一个<em>情感化的入睡仪式</em>。产品不靠弹窗提醒或强制锁屏——它通过一朵花的开合来映射你的入睡状态，用非语言的方式引导你从兴奋切换到放松。</p><p>设计基于对三位都市职场人的深度访谈与跟访观察：他们试过降噪耳机、蒸汽眼罩、白噪音 App、GABA 软糖，但都因为物理不适、效果衰减或心理依赖而放弃。Bloom 的方案是用生物信号识别（心率+屏幕光感）+ 行为可视化（花瓣形态变化）+ 低负担硬件（陶瓷质感 bedside 设备），构建一条从「假性放松」到「真正入睡」的引导路径。</p>'
        },
        {
          label: '细节',
          content: '<ul><li><b>形态语言</b> — 花朵造型 bedside 设备，弯曲高度 340mm，灯罩直径 150mm。花瓣的舒展与收拢实时映射用户的入睡进程——放下了手机，花就开了；屏幕持续亮起，花瓣传递非语言的干预信号。</li><li><b>生物信号识别</b> — 毫米波雷达监测心率和呼吸频率，判断用户是否进入放松状态。光敏元件检测床头电子屏幕的持续亮光，区分「短暂查看」与「持续使用」。</li><li><b>角度调节杆</b> — 当识别到用户躺下后仍在长时间使用手机，调节杆缓缓直立，灯光逐渐变暗，模拟「该睡了」的空间暗示。用户放下设备后触发 3D 音效与振动反馈，营造物理关机感。</li><li><b>CMF</b> — 陶瓷质感主体 + 柔光花瓣，白天是桌面装饰品，夜间切换为低亮度睡眠模式。隐藏式充电触点设计，床头无线缆杂乱。</li><li><b>验证测试</b> — 招募 2 名目标用户在真实卧室中进行原型测试，验证了花朵状态变化与用户行为之间的匹配度（87% 匹配率），以及传感器响应速度与准确度。用户反馈：「比起手机上的睡眠提醒弹窗，花的变化更像在养一只电子宠物。」</li></ul>'
        }
      ], en: [
        {
          label: 'Overview',
          content: '<p>Around 75% of urban office workers are in sub-health, with sleep disorders being the most common complication. Stress keeps cortisol elevated at night — the body lies down but the brain stays awake. Pre-bed doom-scrolling is a "false relaxation" that prolongs wakefulness, while blue light further suppresses melatonin.</p><p>Bloom turns the adversarial act of "putting down your phone" into <em>a flower\'s bedtime ritual</em>. No pop-up reminders, no forced lock screens — the opening and closing of petals mirrors your sleep onset in real time, guiding you from arousal to relaxation non-verbally. Three interviewees tried noise-canceling headphones, steam eye masks, white noise apps, and GABA gummies — all abandoned due to physical discomfort or fading effectiveness. Bloom uses biosignal recognition + behavioral visualization + low-burden hardware to build a pathway from "false relaxation" to truly falling asleep.</p>'
        },
        {
          label: 'Details',
          content: '<ul><li><b>Form Language</b> — Flower-shaped bedside device, 340mm bent height, 150mm shade diameter. Petals unfurl and retract in real time — put the phone down, the flower opens; screen stays on, petals convey non-verbal intervention.</li><li><b>Biosignal Recognition</b> — mmWave radar monitors heart rate and breathing. Photosensitive element detects persistent screen light, distinguishing "quick check" from "doom-scrolling."</li><li><b>Angle Adjustment Rod</b> — When phone use is detected after lying down, the rod slowly stands upright and the light dims — a spatial cue for bedtime. Putting the device down triggers 3D audio and haptic feedback, simulating a "physical shutdown" sensation.</li><li><b>CMF</b> — Ceramic-texture body + soft-glow petals. Desk decoration by day, low-brightness sleep mode by night. Hidden charging contacts, no cable clutter.</li><li><b>Testing & Validation</b> — Prototype tested with 2 users in real bedrooms. 87% match rate between flower state changes and user behavior. User feedback: "Compared to sleep reminder pop-ups, the flower feels more like raising an electronic pet."</li></ul>'
        }
      ]},
      insight: { zh: '「比起手机上的睡眠提醒弹窗，花的变化更像在养一只电子宠物。」', en: '"Compared to sleep reminder pop-ups, the flower feels like raising an electronic pet."' },
      keywords: { zh: ['行为引导','情感化设计','睡眠健康','智能硬件','生物传感'], en: ['Behavior Design','Emotional Design','Sleep Health','Smart Hardware','Biosensing'] },
      gallery: [
        { thumb: 'images/bloom_01.JPG', label: '封面' },
        { thumb: 'images/bloom_02.png', label: '背景调研' },
        { thumb: 'images/bloom_03.png', label: '用户研究' },
        { thumb: 'images/bloom_04.png', label: '草图推演' },
        { thumb: 'images/bloom_05.png', label: '产品模型' },
        { thumb: 'images/bloom_06.png', label: '故事板' },
        { thumb: 'images/bloom_07.png', label: '测试结果' }
      ]
    },
    teasky: {
      tag: { zh: '产业升级 · 个人项目', en: 'Industry Upgrade · Personal Project' },
      title: { zh: 'TeaSky Drone — 赋能茶产业升级', en: 'TeaSky Drone — Empowering Tea Industry Upgrade' },
      img: 'images/teasky_02.png',
      tabs: { zh: [
        {
          label: '概述',
          content: '<p>安吉白茶的年采摘窗口仅有 20 天（3 月下旬至 4 月中旬），而 80% 的茶园位于丘陵地带，机械化完全受限。每年因采茶工短缺导致的鲜叶废弃损失超过 5 亿元，劳动力成本占终端售价的近 60%。</p><p>TeaSky 要解决的不是「让无人机飞起来」，而是<em>让鲜叶从茶树到加工点之间的最后一公里不再依赖人力奔波</em>。项目聚焦丘陵茶园场景，定制了一套鲜叶运输无人机系统——在陡坡上稳定作业、操作简单到老人也能用、宽幅适配茶行间距、20 分钟内完成从茶园到集散点的转运。</p><p>基于对茶农、茶园主、加工厂三类用户群的深度访谈与 KANO 需求优先级排序，无人机方案是唯一能同时满足「陡坡稳定 + 精准高效 + 成本可控」三个核心约束的路径。</p>'
        },
        {
          label: '细节',
          content: '<ul><li><b>飞行平台</b> — 多旋翼构型，单台电机推力 7kg，螺旋桨约 30 英寸。碳纤维机身 + 机臂，通风口辅助电子元件散热。整机可拆卸结构，茶农可自行完成组装与搬运。</li><li><b>鲜叶吊舱</b> — 轻质编织网复合材料，单次可运输 30kg 鲜叶。内置恒温保鲜环境，有效减缓茶多酚氧化速率。配合减震结构，避免运输途中鲜叶挤压受损。</li><li><b>双摄像头系统</b> — 上方长焦摄像头用于运输过程中的精准定位，下方广角摄像头负责茶园地形识别与避障，共同保障山地飞行安全。</li><li><b>分级运营模式</b> — 小规模茶园（50–100 亩）单机直运；中型（100–300 亩）四机协同 + 1–1.5km 辐射半径；大型（300–500 亩）中转站 + 卡车联运。后端管理界面可实时追踪设备状态与鲜叶库存。</li><li><b>实测指标</b> — 地形适配度 85%，质量保证率提升 50%。低空悬停精确定位技术使无人机能深入传统运输工具无法到达的陡坡作业区。</li></ul>'
        }
      ], en: [
        {
          label: 'Overview',
          content: '<p>Anji white tea has an annual picking window of just 20 days (late March to mid-April), with 80% of tea gardens on hilly terrain where mechanization is impossible. Annual losses from labor shortages exceed 500 million yuan, with labor costs accounting for nearly 60% of the final selling price.</p><p>TeaSky isn\'t about "making drones fly" — it\'s about <em>eliminating the need for manual labor on the last mile between tea trees and processing points</em>. The project focuses on hilly tea garden scenarios, creating a customized fresh leaf transport drone system — stable on steep slopes, simple enough for elderly farmers to use, with a body width matching tea row spacing, completing the trip from garden to collection point within 20 minutes.</p><p>Based on in-depth interviews with tea farmers, garden owners, and processing factories, and KANO model priority ranking, the drone solution is the only path that simultaneously satisfies the three core constraints: slope stability + precision efficiency + cost control.</p>'
        },
        {
          label: 'Details',
          content: '<ul><li><b>Flight Platform</b> — Multi-rotor configuration, 7kg thrust per motor, ~30-inch propellers. Carbon fiber body and arms with ventilation for heat dissipation. Fully detachable structure — tea farmers can assemble and transport independently.</li><li><b>Fresh Leaf Pod</b> — Lightweight woven mesh composite, 30kg capacity per trip. Built-in temperature-controlled environment slows tea polyphenol oxidation. Shock-absorbing structure prevents leaf damage during transit.</li><li><b>Dual-Camera System</b> — Top telephoto camera for precise positioning during transport; bottom wide-angle camera for terrain recognition and obstacle avoidance, ensuring safe mountain flight.</li><li><b>Tiered Operation Model</b> — Small gardens (50–100 mu): single-drone direct transport. Medium (100–300 mu): 4-drone coordination with 1–1.5km radius. Large (300–500 mu): transfer station + truck logistics. Backend dashboard tracks equipment status and fresh leaf inventory in real time.</li><li><b>Performance Metrics</b> — 85% terrain adaptability, 50% improvement in quality assurance. Low-altitude precision hovering allows drones to reach steep-slope areas inaccessible to traditional transport.</li></ul>'
        }
      ]},
      insight: { zh: '「爬坡怕摔，按键怕复杂——最好按一下、喊一嗓子就能用。」<br>—— 55 岁茶农陈大伯', en: '"I\'m afraid of falling on slopes, afraid of complicated buttons — best if I just press once or shout and it works."<br>— Uncle Chen, 55-year-old tea farmer' },
      keywords: { zh: ['无人机','茶产业','产业升级','科技助农','丘陵作业'], en: ['Drone','Tea Industry','Industry Upgrade','Agri-Tech','Hilly Terrain'] },
      gallery: [
        { thumb: 'images/teasky_01.JPG', label: '封面' },
        { thumb: 'images/teasky_02.png', label: '背景调研' },
        { thumb: 'images/teasky_03.png', label: '用户研究' },
        { thumb: 'images/teasky_04.png', label: '用户旅程图' },
        { thumb: 'images/teasky_05.png', label: '系统架构' },
        { thumb: 'images/teasky_06.jpg', label: '产品模型' },
        { thumb: 'images/teasky_07.png', label: '故事板' }
      ]
    },
    momo: {
      tag: { zh: '毕业设计 · 2026 届优秀毕业设计', en: 'Graduation Project · 2026 Outstanding' },
      title: { zh: 'Mo Mou 墨眸 — 儿童书法启蒙智能产品设计', en: 'Mo Mou — Smart Calligraphy Learning System for Children' },
      img: 'images/02_草图.png',
      tabs: { zh: [
        {
          label: '概述',
          content: '<p>全国只有 55.3% 的学校开设了书法课，大量儿童的书法学习发生在家里。但家长能看出字「好不好看」，却说不出「哪里不对、怎么改」。孩子写完一张字，得不到反馈，作品随手一放，久而久之便失了兴趣。</p><p>墨眸要做的不是用屏幕替代宣纸，而是在纸笔书写的基础上补上<em>反馈</em>和<em>记录</em>这两个缺失环节，形成「练习—反馈—归档—成长」的完整闭环。</p><p>通过问卷、访谈与行为观察，定位了三个核心断点：作品难保存、缺乏专业指导、注意力持续时间短。KANO 模型将扫描归档定为必备功能、AI 点评定为增强功能、成长记录与亲子共创定为情感延伸功能。</p>'
        },
        {
          label: '细节',
          content: '<ul><li><b>硬件</b> — 锥形主体 + 球形可转头部，造型取自印章与砚台的器物感。球头绕 D 形轴旋转 135°，内部铝制隔板分隔扫描与投影两个功能腔，旋转即切换模式，无按键。</li><li><b>CMF</b> — 主体米白类陶瓷哑光涂层，球头赤道与按钮为莫兰迪绿。底座与斜切开口内壁镶嵌实木，外表面圆角 ≥3mm，通过儿童产品安全标准。</li><li><b>微信小程序</b> — 双角色系统：儿童端界面直观、反馈即时；家长端功能清晰、管理便捷。核心功能涵盖作品扫描归档、AI 笔画点评、成长时间轴可视化与亲子共创 AIGC 绘本。</li></ul>'
        }
      ], en: [
        {
          label: 'Overview',
          content: '<p>Only 55.3% of schools in China offer calligraphy classes. Most children learn calligraphy at home — guided by parents or relying on online resources. But parents can tell whether the writing "looks good" without being able to pinpoint "what\'s wrong and how to fix it." A child finishes a page, receives no feedback, sets it aside — and gradually loses interest.</p><p>Mo Mou doesn\'t replace rice paper with a screen. It fills in the two missing links — <em>feedback</em> and <em>record-keeping</em> — on top of traditional brush-and-paper practice, forming a complete loop: Practice → Feedback → Archive → Growth.</p><p>Through surveys, interviews, and behavioral observation, three core breakpoints were identified: difficulty preserving work, lack of professional guidance, and short attention spans. The KANO model prioritized scan-archiving as a must-have, AI critique as a performance feature, and growth tracking with parent-child co-creation as delight features.</p>'
        },
        {
          label: 'Details',
          content: '<ul><li><b>Hardware</b> — Conical body + spherical rotating head, with a formal language inspired by seals and inkstones. The head rotates 135° on a D-axis; an internal aluminum divider separates the scanning and projection chambers. Mode switching is purely mechanical — no buttons.</li><li><b>CMF</b> — Matte ceramic-white coating on the body, with Morandi green accents on the equator groove and buttons. Solid wood inlays on the base and beveled opening. All external edges have ≥3mm fillet radius, meeting children\'s product safety standards.</li><li><b>WeChat Mini Program</b> — Dual-role system: child-facing UI is intuitive with instant feedback; parent-facing features are clear and easy to manage. Core functions include scan archiving, AI stroke analysis, growth timeline visualization, and AIGC parent-child picture book co-creation.</li></ul>'
        }
      ]},
      insight: { zh: '「我只能说写得好看不好看，但说不清哪里不对。」<br>—— 这是墨眸 AI 点评功能最初的设计动机。', en: '"I can only tell whether it looks good or not, but I can\'t say what\'s wrong or how to fix it."<br>— This became the design motivation behind Mo Mou\'s AI critique feature.' },
      keywords: { zh: ['AIGC','硬件+软件双端','儿童认知','书法教育','KANO模型','智能产品'], en: ['AIGC','Hardware+Software','Child Development','Calligraphy Ed','KANO Model','Smart Product'] },
      gallery: [
        { thumb: 'images/01_封面.png', label: '封面' },
        { thumb: 'images/02_草图.png', label: '设计草图' },
        { thumb: 'images/03_模式转换.png', label: '模式切换' },
        { thumb: 'images/04_爆炸图.png', label: '爆炸图' },
        { thumb: 'images/05_场景图.png', label: '使用场景' },
        { thumb: 'images/06_手机UI.png', label: '小程序 UI' },
        { thumb: 'images/07_模型图.png', label: '实物模型' },
        { thumb: 'images/08_总结图.png', label: '设计总结' },
        { thumb: 'images/momo_video.mp4', label: '演示视频', video: true }
      ]
    }
  };

  function openProjectDetail(key) {
    const data = _projectData(projectData[key]);
    if (!data) return;

    stopAutoRotate();

    // Track current gallery index for arrow navigation
    // Start at the index matching data.img (skip cover for projects with gallery)
    let currentGalleryIdx = 0;
    if (data.gallery) {
      const matchIdx = data.gallery.findIndex(g => g.thumb === data.img || g.thumb.startsWith(data.img.split('?')[0]));
      if (matchIdx >= 0) currentGalleryIdx = matchIdx;
    }

    function navigateGallery(dir) {
      if (!data.gallery) return;
      currentGalleryIdx = (currentGalleryIdx + dir + data.gallery.length) % data.gallery.length;
      const g = data.gallery[currentGalleryIdx];
      const imgCol = document.getElementById('projImageCol');
      if (!imgCol) return;
      // Remove existing media, keep arrows
      const existingImg = imgCol.querySelector('img');
      const existingVid = imgCol.querySelector('video');
      if (existingImg) existingImg.remove();
      if (existingVid) existingVid.remove();
      if (g.video) {
        const vid = document.createElement('video');
        vid.src = g.thumb;
        vid.controls = true;
        vid.playsInline = true;
        vid.style.cssText = 'width:100%;height:auto;display:block;max-height:78vh;';
        vid.addEventListener('click', (e) => { e.stopPropagation(); });
        imgCol.insertBefore(vid, imgCol.firstChild);
      } else {
        const img = document.createElement('img');
        img.src = g.thumb;
        img.alt = g.label;
        imgCol.insertBefore(img, imgCol.firstChild);
      }
      projectDetailInner.querySelectorAll('.proj-gallery-item').forEach((el, i) => {
        el.classList.toggle('active', i === currentGalleryIdx);
      });
    }

    let html = '';

    // ---- Image side ----
    if (data.img) {
      html += '<div class="proj-image-col" id="projImageCol">';
      html += `<img src="${data.img}" alt="${data.title}">`;
      // Gallery arrows
      if (data.gallery && data.gallery.length > 1) {
        html += '<button class="proj-img-arrow prev" id="projImgPrev">←</button>';
        html += '<button class="proj-img-arrow next" id="projImgNext">→</button>';
      }
      html += '</div>';
    }

    // ---- Text side ----
    html += '<div class="proj-text-col">';
    html += `<span class="proj-tag">${data.tag}</span>`;
    html += `<h2 class="proj-title">${data.title}</h2>`;

    // Tabs or flat desc
    if (data.tabs) {
      html += '<div class="proj-tabs" id="projTabs">';
      data.tabs.forEach((t, i) => {
        html += `<button class="proj-tab ${i === 0 ? 'active' : ''}" data-idx="${i}">${t.label}</button>`;
      });
      html += '</div>';
      html += '<div class="proj-tab-content" id="projTabContent">';
      html += data.tabs[0].content;
      html += '</div>';
    } else if (data.desc) {
      html += `<div class="proj-desc">${data.desc}</div>`;
    }

    // Keywords
    if (data.keywords && data.keywords.length) {
      html += '<div class="proj-keywords">';
      data.keywords.forEach((k, i) => {
        html += `<span style="--ki:${i}">${k}</span>`;
      });
      html += '</div>';
    }

    // Insight pull quote
    if (data.insight) {
      html += `<blockquote class="proj-insight">${data.insight}</blockquote>`;
    }

    // Gallery strip
    if (data.gallery && data.gallery.length) {
      html += '<div class="proj-gallery">';
      data.gallery.forEach((g, i) => {
        const isVideo = g.video ? ' proj-gallery-video' : '';
        html += `<div class="proj-gallery-item ${i === 0 ? 'active' : ''}${isVideo}" data-idx="${i}">`;
        html += `<img src="${g.video ? '' : g.thumb}" alt="${g.label}">`;
        if (g.video) html += '<span class="proj-gallery-play">▶</span>';
        html += `<span class="proj-gallery-label">${g.label}</span>`;
        html += '</div>';
      });
      html += '</div>';
    }

    html += '</div>'; // /proj-text-col

    projectDetailInner.innerHTML = html;
    projectDetail.classList.add('open');
    body.style.overflow = 'hidden';

    // ---- Stagger reveal animation ----
    const els = projectDetailInner.querySelectorAll('.proj-tag, .proj-title, .proj-tabs, .proj-tab-content, .proj-desc, .proj-keywords span, .proj-insight, .proj-gallery');
    els.forEach((el, i) => {
      el.style.setProperty('--reveal-order', i);
    });
    projectDetailInner.classList.add('reveal');

    // ---- Image tilt on mouse move ----
    requestAnimationFrame(() => {
      const imgCol = document.getElementById('projImageCol');
      if (!imgCol || imgCol._tiltBound) return;
      const tiltHandler = (e) => {
        const rect = imgCol.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 14;
        imgCol.querySelector('img').style.transform = `perspective(800px) rotateY(${x}deg) rotateX(${-y}deg) scale(1.02)`;
      };
      const leaveHandler = () => { imgCol.querySelector('img').style.transform = ''; };
      imgCol.addEventListener('mousemove', tiltHandler);
      imgCol.addEventListener('mouseleave', leaveHandler);
      imgCol._tiltBound = true;
    });

    // ---- Image click → lightbox ----
    const imgCol = document.getElementById('projImageCol');
    if (imgCol && data.gallery) {
      imgCol.addEventListener('click', (e) => {
        if (e.target.tagName === 'VIDEO') return; // don't open lightbox for video
        if (e.target.closest('.proj-img-arrow')) return; // don't open when clicking arrows
        openLightbox();
      });
    }

    // ---- Lightbox ----
    const lightbox = document.getElementById('lightbox');
    const lightboxImgWrap = document.getElementById('lightboxImgWrap');
    const lightboxCounter = document.getElementById('lightboxCounter');
    const lightboxCloseBtn = document.getElementById('lightboxClose');
    const lightboxPrevBtn = document.getElementById('lightboxPrev');
    const lightboxNextBtn = document.getElementById('lightboxNext');

    function openLightbox() {
      renderLightboxImage();
      lightbox.classList.add('open');
      body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      lightbox.classList.remove('open');
      if (!projectDetail.classList.contains('open')) body.style.overflow = '';
    }

    function lightboxNavigate(dir) {
      if (!data.gallery) return;
      currentGalleryIdx = (currentGalleryIdx + dir + data.gallery.length) % data.gallery.length;
      // Skip video items in lightbox
      if (data.gallery[currentGalleryIdx].video) {
        currentGalleryIdx = (currentGalleryIdx + dir + data.gallery.length) % data.gallery.length;
      }
      renderLightboxImage();
      // Sync back to project detail
      const g = data.gallery[currentGalleryIdx];
      const detailImgCol = document.getElementById('projImageCol');
      if (detailImgCol) {
        const existingImg = detailImgCol.querySelector('img');
        const existingVid = detailImgCol.querySelector('video');
        if (existingImg) existingImg.remove();
        if (existingVid) existingVid.remove();
        const img = document.createElement('img');
        img.src = g.thumb;
        img.alt = g.label;
        detailImgCol.insertBefore(img, detailImgCol.firstChild);
        projectDetailInner.querySelectorAll('.proj-gallery-item').forEach((el, i) => {
          el.classList.toggle('active', i === currentGalleryIdx);
        });
      }
    }

    function renderLightboxImage() {
      const g = data.gallery[currentGalleryIdx];
      lightboxImgWrap.innerHTML = `<img src="${g.thumb}" alt="${g.label}">`;
      lightboxCounter.textContent = `${currentGalleryIdx + 1} / ${data.gallery.filter(it => !it.video).length}`;
      lightboxPrevBtn.style.display = currentGalleryIdx > 0 ? 'flex' : 'none';
      lightboxNextBtn.style.display = currentGalleryIdx < data.gallery.length - 1 ? 'flex' : 'none';
    }

    lightboxCloseBtn.onclick = closeLightbox;
    lightboxPrevBtn.onclick = (e) => { e.stopPropagation(); lightboxNavigate(-1); };
    lightboxNextBtn.onclick = (e) => { e.stopPropagation(); lightboxNavigate(1); };
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target === lightboxImgWrap) closeLightbox();
    });

    // ---- Tab switching ----
    if (data.tabs) {
      const tabBtns = projectDetailInner.querySelectorAll('.proj-tab');
      const tabContent = document.getElementById('projTabContent');
      tabBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          tabBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          const idx = parseInt(btn.dataset.idx);
          tabContent.innerHTML = data.tabs[idx].content;
          // re-stagger the tab content
          tabContent.classList.remove('reveal');
          void tabContent.offsetWidth;
          tabContent.classList.add('reveal');
        });
      });
    }

    // ---- Gallery: thumbnails + arrows ----
    if (data.gallery) {
      // Thumbnail click
      projectDetailInner.querySelectorAll('.proj-gallery-item').forEach(item => {
        item.addEventListener('click', (e) => {
          e.stopPropagation();
          currentGalleryIdx = parseInt(item.dataset.idx);
          const g = data.gallery[currentGalleryIdx];
          const imgCol = document.getElementById('projImageCol');
          if (!imgCol) return;
          const existingImg = imgCol.querySelector('img');
          const existingVid = imgCol.querySelector('video');
          if (existingImg) existingImg.remove();
          if (existingVid) existingVid.remove();
          if (g.video) {
            const vid = document.createElement('video');
            vid.src = g.thumb;
            vid.controls = true;
            vid.playsInline = true;
            vid.style.cssText = 'width:100%;height:auto;display:block;max-height:78vh;';
            vid.addEventListener('click', (e) => { e.stopPropagation(); });
            imgCol.insertBefore(vid, imgCol.firstChild);
          } else {
            const img = document.createElement('img');
            img.src = g.thumb;
            img.alt = g.label;
            imgCol.insertBefore(img, imgCol.firstChild);
          }
          projectDetailInner.querySelectorAll('.proj-gallery-item').forEach((el, i) => {
            el.classList.toggle('active', i === currentGalleryIdx);
          });
        });
      });
      // Arrow buttons
      const prevBtn = document.getElementById('projImgPrev');
      const nextBtn = document.getElementById('projImgNext');
      if (prevBtn) prevBtn.addEventListener('click', (e) => { e.stopPropagation(); navigateGallery(-1); });
      if (nextBtn) nextBtn.addEventListener('click', (e) => { e.stopPropagation(); navigateGallery(1); });
      // Keyboard left/right — stored on the overlay element for cleanup
      if (projectDetail._galleryKeyHandler) {
        document.removeEventListener('keydown', projectDetail._galleryKeyHandler);
      }
      const keyHandler = (e) => {
        if (!projectDetail.classList.contains('open')) return;
        if (e.key === 'ArrowLeft') { e.preventDefault(); navigateGallery(-1); }
        if (e.key === 'ArrowRight') { e.preventDefault(); navigateGallery(1); }
      };
      document.addEventListener('keydown', keyHandler);
      projectDetail._galleryKeyHandler = keyHandler;
    }
  }

  function closeProjectDetail() {
    projectDetail.classList.remove('open');
    projectDetailInner.classList.remove('reveal');
    document.getElementById('lightbox').classList.remove('open');
    body.style.overflow = '';
    // Clean up gallery keyboard handler
    if (projectDetail._galleryKeyHandler) {
      document.removeEventListener('keydown', projectDetail._galleryKeyHandler);
      projectDetail._galleryKeyHandler = null;
    }
    autoRotate = true;
    startAutoRotate();
  }

  projectDetailClose.addEventListener('click', closeProjectDetail);
  projectDetail.addEventListener('click', (e) => {
    if (e.target === projectDetail) closeProjectDetail();
  });

  // Click handler on cylinder items (click + keyboard)
  document.querySelectorAll('.cylinder-item').forEach(item => {
    const activate = (e) => {
      if (isDragging) return;
      const key = item.dataset.project;
      openProjectDetail(key);
    };
    item.addEventListener('click', activate);
    item.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(e); } });
  });

  // Keyboard support for experience cards
  document.querySelectorAll('.exp-card').forEach(card => {
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); card.click(); }
    });
  });

  // Start auto-rotate
  startAutoRotate();

  /* ========================================
     SIDE PROJECTS — briefing screen interaction
     ======================================== */
  const briefingScreen = document.getElementById('briefingScreen');
  const briefingImg = document.getElementById('briefingImg');
  if (briefingScreen && briefingImg) {
    let showingDetail = false;
    briefingScreen.addEventListener('click', () => {
      if (showingDetail) {
        briefingImg.src = 'images/briefing-home.jpg';
        showingDetail = false;
      } else {
        briefingImg.src = 'images/briefing-detail.jpg';
        showingDetail = true;
        briefingScreen.scrollTop = 0;
      }
    });
  }

  /* ---- Phone screen: match rendered image height ---- */
  const snitchScreen = document.getElementById('snitchScreen');
  const snitchImg = document.getElementById('snitchImg');
  function fitSnitchScreen() {
    if (!snitchScreen || !snitchImg) return;
    const ratio = snitchImg.naturalHeight / snitchImg.naturalWidth;
    snitchScreen.style.height = (snitchImg.clientWidth * ratio) + 'px';
  }
  if (snitchScreen && snitchImg) {
    snitchImg.addEventListener('load', fitSnitchScreen);
    if (snitchImg.complete) setTimeout(fitSnitchScreen, 50);
  }

  /* ---- Golden Snitch phone interaction ---- */
  const snitchHotspots = document.getElementById('snitchHotspots');
  const snitchBack = document.getElementById('snitchBack');
  if (snitchScreen && snitchImg && snitchHotspots && snitchBack) {
    const snitchPages = {
      home: 'images/snitch-home.jpg',
      meditation: 'images/snitch-meditation.jpg',
      follow: 'images/snitch-follow.jpg',
      video: 'images/snitch-video.jpg',
      room: 'images/snitch-room.jpg'
    };
    let currentPage = 'home';
    const allHotspots = snitchHotspots.querySelectorAll('.sp-hotspot');

    function showPage(pageKey) {
      snitchImg.src = snitchPages[pageKey];
      snitchImg.onload = () => { setTimeout(fitSnitchScreen, 50); };
      currentPage = pageKey;
      snitchScreen.scrollTop = 0;
      // Show/hide hotspots based on current page
      allHotspots.forEach(hs => {
        hs.style.display = (hs.dataset.from === pageKey) ? '' : 'none';
      });
      // Show back button on all pages except home
      snitchBack.classList.toggle('visible', pageKey !== 'home');
    }

    allHotspots.forEach(hs => {
      hs.addEventListener('click', (e) => {
        e.stopPropagation();
        showPage(hs.dataset.to);
      });
    });

    snitchBack.addEventListener('click', (e) => {
      e.stopPropagation();
      showPage('home');
    });
  }

  /* ========================================
     FADE UP on scroll
     ======================================== */
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { root: null, rootMargin: '0px 0px -40px 0px', threshold: 0.1 });

  document.querySelectorAll('.fade-up').forEach(el => fadeObserver.observe(el));

  /* ========================================
     SMOOTH ANCHOR SCROLL
     ======================================== */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        window.scrollTo({ top: target.offsetTop - 60, behavior: 'smooth' });
      }
    });
  });

});

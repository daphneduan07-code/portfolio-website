/* i18n — simple EN/中文 toggle */
(function() {
  var btn = document.getElementById('langToggle');
  if (!btn) return;

  var lang = 'zh';
  try { lang = localStorage.getItem('lang') || 'zh'; } catch(e) {}

  function setLang(l) {
    lang = l;
    window.currentLang = l;
    try { localStorage.setItem('lang', l); } catch(e) {}
    btn.textContent = l === 'zh' ? 'EN' : '中文';
    translate(l);
    // Close any open dynamic panels so they re-render in new language
    var expDetail = document.getElementById('expDetail');
    var expBackdrop = document.querySelector('.exp-backdrop');
    var projDetail = document.getElementById('projectDetail');
    if (expDetail) expDetail.classList.remove('open');
    if (expBackdrop) expBackdrop.classList.remove('active');
    if (projDetail) { projDetail.classList.remove('open'); document.body.style.overflow = ''; }
  }

  btn.addEventListener('click', function(e) {
    e.preventDefault();
    setLang(lang === 'zh' ? 'en' : 'zh');
  });

  // Init button text
  btn.textContent = lang === 'zh' ? 'EN' : '中文';

  // Translation dictionary: data-i18n key → English text
  var D = {
    // Skills tooltips
    'skills.rhino': 'Parametric modeling & product styling',
    'skills.sw': 'Engineering structure design & drafting',
    'skills.keyshot': 'Product rendering & material visualization',
    'skills.figma': 'Interface design & interactive prototyping',
    'skills.aigc': 'AI-driven product concept generation',
    'skills.calligraphy': 'Hard-pen calligraphy Level 6',
    'skills.en': 'IELTS 6.0 · CET-4',
    'skills.writing': 'Brand narrative & content strategy',
    // Nav
    'nav.edu': 'Education', 'nav.exp': 'Experience', 'nav.proj': 'Projects',
    'nav.vibe': 'Vibe', 'nav.lead': 'Orgs', 'nav.awards': 'Honors',
    'nav.skills': 'Skills', 'nav.contact': 'Contact', 'nav.pdf': 'Portfolio PDF',
    'dot.home': 'Home', 'dot.edu': 'Education', 'dot.exp': 'Experience',
    'dot.proj': 'Works', 'dot.vibe': 'Vibe', 'dot.lead': 'Leadership',
    'dot.awards': 'Honors', 'dot.skills': 'Skills', 'dot.contact': 'Contact',
    'sec.edu': 'Where It Begins', 'sec.exp': 'Into the World',
    'sec.proj': 'Collected Works', 'sec.vibe': 'Built with Vibe',
    'sec.lead': 'People Along the Way', 'sec.awards': 'Stars Along the Path',
    'sec.skills': 'Tools of the Trade',
    'sec.edu.en': 'Education', 'sec.exp.en': 'Experience',
    'sec.proj.en': 'Selected Works', 'sec.vibe.en': 'Vibe Coding',
    'sec.lead.en': 'Leadership', 'sec.awards.en': 'Honors', 'sec.skills.en': 'Skills',
    'hero.welcome': 'Welcome to know', 'hero.name': 'Duan Fangning',
    'hero.scroll': 'Scroll',
    'hero.tag1': '🔧 Industrial Design', 'hero.tag2': '🌱 Sustainable Design',
    'hero.tag3': '🎨 Brand & Visual', 'hero.tag4': '🤖 AIGC Design',
    'hero.tag5': '📸 Photography', 'hero.tag6': '🧠 INTJ',
    'contact.title': 'Get in Touch',
    'contact.text': 'Interested in my work, or just want to say hi — feel free to reach out.',
    'contact.email': 'Email', 'contact.phone': 'Phone',
    'contact.credits': 'Looking forward to creating value together.',
    'skills.hint': 'Hover over badges for details',
    'cyl.hint': '← Drag to rotate →',
    'sp.back': '← Back to Home',
    'exp.hint': 'Click to view →',
    'exp.ruderfinn.hint': 'Click to view →',
    // Awards
    'award.patent': 'Design Patent',
    'award.milan': 'Milan Design Award — Bronze',
    'award.bjdesign': 'Beijing Industrial Design Competition — 2nd Prize',
    'award.bjstudent': 'Beijing College Student Industrial Design Competition 2026 — 3rd Prize',
    'award.culture': 'Beijing University Cultural & Creative Design — 2nd Prize',
    'award.ai': 'China Robot & AI Competition — Beijing 2nd Prize',
    'award.car1': 'National Intelligent Vehicle Competition (ROS) — 2nd Prize',
    'award.robot': 'China Educational Robot Competition — National 3rd Prize',
    'award.car2': 'National Intelligent Vehicle Competition (Creative) — 3rd Prize',
    'award.ruikang': 'Ruikang Robot Developer Competition — Hebei 3rd Prize',
    // Skills
    'skills.egg1': 'Calligraphy', 'skills.egg2': 'EN', 'skills.egg3': 'Writing',
    // Experience cards
    'exp.ruderfinn.tag': 'Core Experience',
    'exp.ruderfinn.name': 'Ruder Finn',
    'exp.ruderfinn.role': 'Visual Design & Brand Communication',
    'exp.ruderfinn.year': '2026.02 – 2026.06',
    'exp.nanshao.tag': 'Internship',
    'exp.nanshao.name': 'Nanshao Community',
    'exp.nanshao.role': 'Visual Design Assistant',
    'exp.nanshao.year': '2025.05 – 2025.07',
    'exp.qingnian.tag': 'Internship',
    'exp.qingnian.name': 'Youth Digest',
    'exp.qingnian.role': 'Color Edition Editor',
    'exp.qingnian.year': '2022.09 – 2023.01',
    // Leadership names/roles
    'lead.party.name': 'Industrial Design Party Branch',
    'lead.party.role': 'Organizing Committee',
    'lead.party.year': '2024 — 2026',
    'lead.youth.name': 'College Youth League Committee',
    'lead.youth.role': 'Organization Dept. Head',
    'lead.youth.year': '2023 — 2024',
    'lead.sports.name': 'Student Union Sports Dept.',
    'lead.sports.role': 'Staff Member',
    'lead.sports.year': '2022 — 2023',
    // Leadership details
    'lead.party.d1': '· Organized monthly political theory study sessions.',
    'lead.party.d2': '· Planned and executed themed Party Day activities.',
    'lead.party.d3': '· Managed party member recruitment and development.',
    'lead.youth.d1': '· Coordinated Youth League member development and selection.',
    'lead.youth.d2': '· Collaborated on "May Fourth" and "Dec 9th" honors evaluation.',
    'lead.youth.d3': '· Managed League organization transfers and fee collection.',
    'lead.sports.d1': '· Content operations: WeChat account management — 6,500+ avg reads, 8,000+ peak.',
    'lead.sports.d2': '· Event planning: Basketball tournaments for 500+ participants.',
    // Side projects
    'sp.briefing.title': 'Daphne Daily Briefing',
    'sp.briefing.role': 'AI-Powered Daily Digest',
    'sp.briefing.hint': 'Click anywhere on screen → View detail page',
    'sp.briefing.d1': 'Every morning, an AI-curated personal briefing is delivered to Feishu, covering five sections: <em>sustainable product design</em>, <em>design aesthetics</em>, <em>global job market</em>, <em>AI developments</em>, and <em>AI creator economy</em>.',
    'sp.briefing.d2': 'The idea is simple: too much information, too little worth reading. Instead of being fed by an algorithm, I let AI filter for me — by my expertise, career goals, and aesthetic preferences. 12 curated items, 25 minutes, turning "doom-scrolling" into "seeing the world."',
    'sp.snitch.title': 'Golden Snitch Sanctuary',
    'sp.snitch.role': 'Inspiration Collection · Personal Wiki',
    'sp.snitch.hint': 'Hover areas on homepage → Click to explore collections',
    'sp.snitch.d1': 'Named after the Harry Potter Golden Snitch — impossibly fast, impossibly hard to catch, just like fleeting ideas. This is where I stash things that almost got away: <em>great sentences</em>, <em>sudden ideas</em>, <em>useful tools</em>, <em>design exhibitions to visit</em>, <em>dreams I had</em>.',
    'sp.snitch.d2': 'It\'s not for anyone else — it\'s to keep the good stuff from slipping away. Every category is a Snitch caught.',
    // Education
    'edu.sutd.name': 'SUTD',
    'edu.sutd.degree': 'Master',
    'edu.sutd.year': '2026-2027',
    'edu.sutd.line1': 'MSc in Technology and Design',
    'edu.sutd.line2': 'Sustainable Product Design',
    'edu.sutd.d3': 'Design for Sustainability',
    'edu.sutd.d4': 'Focus on sustainable product lifecycle design',
    'edu.sutd.d5': 'Product Representation, Manufacturing and Assembly',
    'edu.sutd.d6': 'Integrated design and manufacturing',
    'edu.ncut.name': 'NCUT',
    'edu.ncut.degree': 'Bachelor',
    'edu.ncut.year': '2022-2026',
    'edu.ncut.line1': 'School of Mechanical and Materials Engineering',
    'edu.ncut.line2': 'Industrial Design',
    'edu.ncut.d3': 'GPA 3.7 / 4.0',
    'edu.ncut.d4': 'Core: Logo & Typography (94), Industrial Design Intro (94), Product Rendering (92), Layout Design (92)',
    'edu.ncut.d5': 'Graduation project "Mo Mou" won 2026 Outstanding Graduation Design',
    'edu.ncut.d6': '2023-2024: Moral Education 2nd, Academic 2nd, Innovation 1st Class Scholarships',
    'edu.ncut.d7': '2023-2024: University Outstanding League Cadre',
    'edu.ncut.d8': '2022-2023: University Outstanding Student Leader',
  };

  function translate(l) {
    var isEn = l === 'en';
    // data-i18n (plain text)
    document.querySelectorAll('[data-i18n]').forEach(function(el) {
      var key = el.getAttribute('data-i18n');
      if (!D[key]) return;
      if (key.indexOf('dot.') === 0) {
        if (!el._i18nZhTitle) el._i18nZhTitle = el.getAttribute('title');
        el.setAttribute('title', isEn ? D[key] : el._i18nZhTitle);
        return;
      }
      if (el.children.length > 0) return;
      if (!el._i18nZh) el._i18nZh = el.textContent;
      el.textContent = isEn ? D[key] : el._i18nZh;
    });
    // data-i18n-html (HTML content, e.g. with <em> tags)
    document.querySelectorAll('[data-i18n-html]').forEach(function(el) {
      var key = el.getAttribute('data-i18n-html');
      if (!D[key]) return;
      if (!el._i18nZh) el._i18nZh = el.innerHTML;
      el.innerHTML = isEn ? D[key] : el._i18nZh;
    });
    // data-tip tooltips on skills badges
    document.querySelectorAll('[data-tip-key]').forEach(function(el) {
      var key = el.getAttribute('data-tip-key');
      if (!D[key]) return;
      if (!el._i18nZhTip) el._i18nZhTip = el.getAttribute('data-tip');
      el.setAttribute('data-tip', isEn ? D[key] : el._i18nZhTip);
    });
  }

  // Apply saved language on load
  if (lang === 'en') translate('en');
})();

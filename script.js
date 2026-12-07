// ============================================================
// MOBILE NAVIGATION TOGGLE
// ============================================================
const navToggle = document.getElementById('nav-toggle');
const mobileNav = document.getElementById('mobile-nav');

if (navToggle && mobileNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  });

  document.querySelectorAll('#mobile-nav a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Open menu');
    });
  });
}

// ============================================================
// ACTIVE SECTION INDICATOR ON SCROLL
// ============================================================
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('[data-nav]');

const setActive = (id) => {
  navLinks.forEach((link) => {
    const match = link.getAttribute('href') === `#${id}`;
    link.classList.toggle('active', match);
  });
};

if ('IntersectionObserver' in window && sections.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: '-30% 0px -50% 0px', threshold: 0 }
  );
  sections.forEach((section) => observer.observe(section));
}

// ============================================================
// TERMINAL TYPING ANIMATION
// ============================================================
const typingElement = document.getElementById('typing-text');
const phrases = [
  'Google Student Ambassador 2026 (Google Gemini)',
  'Cybersecurity, AI & IT Support | BTech CSE',
  'Chief Architect @ e-Nyayalaya (SIH 2026)',
  'Digital Forensics & Endpoint Security',
  'PC Hardware & Network Troubleshooting',
  'Web Development & Generative AI Systems'
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 70;

function typeWriter() {
  if (!typingElement) return;

  const currentPhrase = phrases[phraseIndex];

  if (isDeleting) {
    typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
    charIndex--;
    typeSpeed = 35;
  } else {
    typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
    charIndex++;
    typeSpeed = 75;
  }

  if (!isDeleting && charIndex === currentPhrase.length) {
    isDeleting = true;
    typeSpeed = 2200; // Pause at end of sentence
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    typeSpeed = 500; // Pause before typing next phrase
  }

  setTimeout(typeWriter, typeSpeed);
}

document.addEventListener('DOMContentLoaded', () => {
  setTimeout(typeWriter, 500);
});

// ============================================================
// PROJECT DATA & MODAL SYSTEM
// ============================================================
const modal = document.getElementById('project-modal');
const modalClose = document.getElementById('modal-close');
let lastFocusedEl = null;

const PROJECTS_DATA = {
  enyayalaya: {
    title: 'e-Nyayalaya — Unified Digital Evidence & Case Docketing Grid',
    overview: 'A next-generation zero-trust judicial case management and electronic evidence infrastructure bridging Citizens, 1,900+ Police Stations, Trial Courts, High Courts, Supreme Court, and Central Enforcement Agencies (CBI/NIA/ED).',
    objective: "Built natively to fulfill the statutory mandates of India's New Criminal Laws (BNSS & BSA 2023), eliminating physical file transit delays, paper case diary doctoring, and inter-agency jurisdictional silos.",
    approach: 'Features a 4-tier linear judicial hierarchy with specialized agency transfer dispatch. Employs client-side SHA-256 Web Crypto API hashing, recursive block chaining (PreviousHash_{i-1}) for court admissibility under Sec 63 BSA 2023, Google Gemini Vision OCR, and PostgreSQL Row-Level Security.',
    features: [
      'Instant Zero FIR territorial handover under Sec 173(1) BNSS in < 30 seconds',
      'Automated Sec 193 BNSS Final Charge Sheet generation via Gemini Vision AI',
      'Mathematically tamper-evident chained audit ledger under Sec 63 BSA 2023',
      'Single-Use Master Transfer Tokens (TRF-CBI-XXXX) for cryptographic custody handover',
      '100% Aadhaar Act 2016 UIDAI 4-digit masking (XXXX-XXXX-1234)'
    ],
    technologies: 'React 19, Vite 8, Supabase PostgreSQL 15, Row-Level Security (RLS), SHA-256 Web Crypto API, Google Gemini Multimodal Vision, Netlify CI/CD, GIGW 3.0',
    complianceTitle: 'Compliance & Standards',
    complianceDesc: 'Fully compliant with the Bharatiya Nagarik Suraksha Sanhita (BNSS 2023), Bharatiya Sakshya Adhiniyam (BSA 2023), Aadhaar Act 2016, and Supreme Court e-Courts Phase III / ICJS architecture.',
    repoUrl: 'https://github.com/TheGhostHacker-Ai/e-Nyayalaya',
    demoUrl: 'https://e-nyayalaya.netlify.app/'
  },
  maagayatri: {
    title: 'Official School Website — Maa Gayatri Bal Vidya Mandir, Malauli',
    overview: 'A full-featured, responsive web platform engineered and deployed for a recognized educational institution (Classes 1–8) in Malauli, Barabanki, serving students, parents, and administration.',
    objective: 'Built to establish an accessible digital identity, streamline public notice distribution, improve admissions visibility, and give school administrators an intuitive content management interface without requiring technical coding skills.',
    approach: 'Developed a high-performance, mobile-responsive frontend featuring full SEO optimization and OpenGraph metadata for rich social previews. Integrated a Supabase-backed administrative panel allowing authenticated staff to publish announcements, manage event photo galleries, and update daily activities.',
    features: [
      'Deployed live at maagayatribalvidyamandir.in with custom domain DNS and SSL',
      'Supabase PostgreSQL-backed administrative panel for dynamic content updates',
      'Media upload pipeline for event photos and daily activity notices',
      'Full SEO metadata architecture with OpenGraph and social card integration',
      'High-speed, responsive layout tested across mobile, tablet, and desktop viewports'
    ],
    technologies: 'HTML5, CSS3, JavaScript, Supabase, PostgreSQL, Netlify Cloud, SEO Optimization',
    complianceTitle: 'Client & Deployment Details',
    complianceDesc: 'Live official client project serving the school community in Malauli, Barabanki, UP.',
    repoUrl: null,
    demoUrl: 'https://maagayatribalvidyamandir.in'
  },
  sehatsaathi: {
    title: 'SehatSaathi — AI-Enabled Healthcare Platform',
    overview: 'An AI-assisted healthcare platform built to improve medical accessibility, multilingual patient interactions, and symptom analysis with a user-centric design.',
    objective: 'Developed for the Smart India Hackathon to bridge the gap between patients and primary healthcare information through intelligent AI assistance.',
    approach: 'Integrates responsive frontend interfaces with AI/ML diagnostic APIs and clean medical workflow routing, enabling patients to describe symptoms and receive structured health guidance.',
    features: [
      'Interactive AI health assistant for preliminary symptom checking',
      'Doctor discovery and medical workflow navigation',
      'Mobile-responsive UI designed for accessibility',
      'Cloud deployment on Netlify CDN'
    ],
    technologies: 'React, JavaScript, AI / ML Diagnostic APIs, Tailwind CSS, Netlify Cloud',
    complianceTitle: 'Project Context',
    complianceDesc: 'Developed for Smart India Hackathon innovation challenges focused on accessible digital healthcare in India.',
    repoUrl: 'https://github.com/TheGhostHacker-Ai',
    demoUrl: 'https://sehatsaathii.netlify.app/'
  },
  scanner: {
    title: 'Website Vulnerability Scanner',
    overview: 'A Python-based tool for scanning websites the user is authorized to test, aimed at identifying common, well-understood security issues rather than performing comprehensive penetration testing.',
    objective: 'Built as a hands-on way to learn how automated security checks work in practice — moving from reading about vulnerabilities to writing code that actually looks for them.',
    approach: 'The scanner sends HTTP/HTTPS requests to a target URL and inspects the responses — headers, status codes and page content — for indicators of common misconfigurations, then reports findings in a structured, readable format.',
    features: [
      'HTTP/HTTPS request-based scanning of a target URL',
      'Basic security header and configuration checks (HSTS, CSP, X-Frame-Options)',
      'Structured output of findings and vulnerability scoring'
    ],
    technologies: 'Python, HTTP/HTTPS, Socket Programming, Security Assessment Tools',
    complianceTitle: 'Responsible Use',
    complianceDesc: 'This tool is intended for authorized security testing and educational purposes only. Only scan systems you own or have explicit permission to test.',
    repoUrl: 'https://github.com/TheGhostHacker-Ai/Website-vulnerability-scanner',
    demoUrl: null
  },
  rudrax: {
    title: 'RudraX — AI Home Assistant',
    overview: 'A smart voice-driven AI home assistant designed for contextual information retrieval, voice command execution, IoT automation, and desktop productivity.',
    objective: 'Built to explore on-device speech recognition, natural language intent mapping, and automated device interaction without reliance on opaque cloud lock-in.',
    approach: 'Combines Python speech recognition engines, text-to-speech synthesis, and custom NLP intent parsers to execute system tasks, answer contextual queries, and manage automation workflows.',
    features: [
      'Real-time voice command processing and audio feedback',
      'Contextual intent recognition and question answering',
      'Automated desktop workflow triggers and system utilities',
      'Modular architecture allowing extension to IoT and smart appliances'
    ],
    technologies: 'Python, Speech Recognition, NLP, PyAudio, OS Automation APIs',
    complianceTitle: 'Project Status',
    complianceDesc: 'Active ongoing development exploring localized edge AI processing and low-latency voice interactions.',
    repoUrl: 'https://github.com/TheGhostHacker-Ai',
    demoUrl: null
  }
};

const openModal = (triggerEl, projectKey = 'enyayalaya') => {
  lastFocusedEl = triggerEl;
  const data = PROJECTS_DATA[projectKey] || PROJECTS_DATA.enyayalaya;

  const titleEl = document.getElementById('modal-title');
  const overviewEl = document.getElementById('modal-overview');
  const objectiveEl = document.getElementById('modal-objective');
  const approachEl = document.getElementById('modal-approach');
  const featuresEl = document.getElementById('modal-features');
  const techEl = document.getElementById('modal-tech');
  const compTitleEl = document.getElementById('modal-compliance-title');
  const compDescEl = document.getElementById('modal-compliance-desc');
  const repoLinkEl = document.getElementById('modal-repo-link');
  const demoLinkEl = document.getElementById('modal-demo-link');

  if (titleEl) titleEl.textContent = data.title;
  if (overviewEl) overviewEl.textContent = data.overview;
  if (objectiveEl) objectiveEl.textContent = data.objective;
  if (approachEl) approachEl.textContent = data.approach;
  if (techEl) techEl.textContent = data.technologies;
  if (compTitleEl) compTitleEl.textContent = data.complianceTitle;
  if (compDescEl) compDescEl.textContent = data.complianceDesc;

  if (repoLinkEl) {
    if (data.repoUrl) {
      repoLinkEl.href = data.repoUrl;
      repoLinkEl.style.display = 'inline-flex';
    } else {
      repoLinkEl.style.display = 'none';
    }
  }

  if (demoLinkEl) {
    if (data.demoUrl) {
      demoLinkEl.href = data.demoUrl;
      demoLinkEl.style.display = 'inline-flex';
    } else {
      demoLinkEl.style.display = 'none';
    }
  }

  if (featuresEl) {
    featuresEl.innerHTML = '';
    data.features.forEach((feat) => {
      const li = document.createElement('li');
      li.textContent = feat;
      featuresEl.appendChild(li);
    });
  }

  if (modal) {
    modal.hidden = false;
    if (modalClose) modalClose.focus();
    document.body.style.overflow = 'hidden';
  }
};

const closeModal = () => {
  if (modal) {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedEl) lastFocusedEl.focus();
  }
};

document.querySelectorAll('[data-open-project], [data-project]').forEach((el) => {
  el.addEventListener('click', (e) => {
    if (e.target.closest('a')) return; // let links work normally
    const projectKey = el.getAttribute('data-open-project') || el.getAttribute('data-project');
    openModal(el, projectKey);
  });
  el.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && el.hasAttribute('data-project')) {
      e.preventDefault();
      const projectKey = el.getAttribute('data-project');
      openModal(el, projectKey);
    }
  });
});

if (modalClose) modalClose.addEventListener('click', closeModal);
if (modal) {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal && !modal.hidden) closeModal();
});

// ============================================================
// INTERACTIVE CYBER TERMINAL SIMULATOR
// ============================================================
const terminalOutput = document.getElementById('terminal-output');
const terminalInput = document.getElementById('terminal-input');
const terminalForm = document.getElementById('terminal-form');
const termChips = document.querySelectorAll('.term-chip');

const COMMANDS = {
  whoami: '<p class="term-res"><strong>Narendra Kumar</strong> &bull; B.Tech CSE (CGPA: 8.04/10) at SVNIET, AKTU &bull; <strong>Google Student Ambassador 2026 (Google Gemini)</strong> &bull; SIH 2026 Team Lead &amp; Chief Architect &bull; Barabanki, UP</p>',
  gsa: '<p class="term-res"><strong>Google Student Ambassador Program (GSA 2026)</strong> &bull; Selected by Google &amp; The Gemini Program Team to represent Google Gemini on campus. Driving AI initiatives, student developer workshops, and campus hackathons.</p>',
  flagship: '<p class="term-res"><strong>e-Nyayalaya (SIH 2026 Flagship)</strong> &bull; Role: Team Lead &amp; Chief Architect &bull; Tech: React 19, Supabase RLS, SHA-256 Recursive Chaining, Google Gemini Vision &bull; Status: Live at e-nyayalaya.netlify.app</p>',
  skills: '<p class="term-res"><strong>Cybersecurity:</strong> Kali Linux, NetHunter, Forensics, Wireshark, Nmap, Cryptography<br><strong>IT Support:</strong> PC Hardware Assembly, Dual-Boot, Network Troubleshooting<br><strong>Development:</strong> Python, C, React 19, JavaScript, PostgreSQL / RLS, GenAI &amp; Gemini API</p>',
  certs: '<p class="term-res"><strong>1.</strong> Google Student Ambassador (GSA 2026 &bull; Google Gemini)<br><strong>2.</strong> Innovation Ambassador (MoE &amp; AICTE, 2025-26)<br><strong>3.</strong> Network Security Engineer &amp; Endpoint Analyst (Skill India / NASSCOM)<br><strong>4.</strong> Digital Forensics &amp; Ethical Hacking (ICC / EC-Council)</p>',
  projects: '<p class="term-res">1. e-Nyayalaya (SIH 2026 Flagship)<br>2. Maa Gayatri Bal Vidya Mandir (Live Client Portal)<br>3. Website Vulnerability Scanner (Python)<br>4. SehatSaathi (SIH AI Healthcare)<br>5. RudraX (AI Voice Assistant)</p>',
  contact: '<p class="term-res">Email: narendrakumarvk2017@gmail.com<br>LinkedIn: linkedin.com/in/narendra-kumar-083ba8314<br>GitHub: github.com/TheGhostHacker-Ai</p>',
  help: '<p class="term-res">Available commands: <span class="term-accent">gsa</span>, <span class="term-accent">whoami</span>, <span class="term-accent">flagship</span>, <span class="term-accent">skills</span>, <span class="term-accent">certs</span>, <span class="term-accent">projects</span>, <span class="term-accent">contact</span>, <span class="term-accent">clear</span></p>'
};

function executeCommand(rawCmd) {
  if (!terminalOutput) return;
  const cmd = rawCmd.trim().toLowerCase();
  if (!cmd) return;

  if (cmd === 'clear') {
    terminalOutput.innerHTML = '';
    return;
  }

  const outputItem = document.createElement('div');
  outputItem.style.marginBottom = '8px';
  outputItem.innerHTML = `<p><span class="prompt-sym">&gt;</span> <strong class="term-accent">${cmd}</strong></p>` + 
    (COMMANDS[cmd] || `<p class="term-res" style="color:#ef4444;">Command not recognized: '${cmd}'. Type <span class="term-accent">'help'</span> for list.</p>`);
  
  terminalOutput.appendChild(outputItem);
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

termChips.forEach((chip) => {
  chip.addEventListener('click', () => {
    const cmd = chip.getAttribute('data-cmd');
    if (cmd) executeCommand(cmd);
  });
});

if (terminalForm && terminalInput) {
  terminalForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = terminalInput.value;
    terminalInput.value = '';
    executeCommand(val);
  });
}

// ============================================================
// SCROLL READING PROGRESS & BACK TO TOP
// ============================================================
const progressBar = document.getElementById('scroll-progress-bar');
const backToTopBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  if (progressBar) progressBar.style.width = `${progress}%`;

  if (backToTopBtn) {
    backToTopBtn.classList.toggle('visible', scrollTop > 350);
  }
}, { passive: true });

// ============================================================
// PROJECT CATEGORY FILTER
// ============================================================
const filterTabs = document.querySelectorAll('.filter-tab');
const projectCards = document.querySelectorAll('.project-card');

filterTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    filterTabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');

    const filter = tab.getAttribute('data-filter') || 'all';

    projectCards.forEach((card) => {
      const categories = (card.getAttribute('data-category') || '').split(' ');
      if (filter === 'all' || categories.includes(filter)) {
        card.classList.remove('is-hidden');
      } else {
        card.classList.add('is-hidden');
      }
    });
  });
});

// ============================================================
// 1-CLICK COPY EMAIL WITH TOAST
// ============================================================
const toast = document.getElementById('toast-notification');
let toastTimeout = null;

function showToast(msg) {
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 2400);
}

document.querySelectorAll('.copy-email-btn').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    const email = btn.getAttribute('data-copy') || 'narendrakumarvk2017@gmail.com';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(() => {
        showToast(`✓ Copied ${email} to clipboard!`);
      }).catch(() => {
        showToast(`Email: ${email}`);
      });
    } else {
      showToast(`Email: ${email}`);
    }
  });
});

// ============================================================
// TRANSPARENT BACKGROUND VIDEO CLIP SEQUENCER
// ============================================================
(function initBgVideoClips() {
  const videoA = document.getElementById('bg-video-a');
  const videoB = document.getElementById('bg-video-b');
  if (!videoA || !videoB) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const CLIPS = [
    { src: 'video/cybersecurity_in_the_digital_age__protecting_ourse.mp4', start: 2, duration: 7500 },
    { src: 'video/WhatsApp Video 2026-12-07 at 7.56.01 PM.mp4', start: 1, duration: 7500 },
    { src: 'video/WhatsApp Video 2026-12-07 at 7.56.02 PM.mp4', start: 2, duration: 7500 },
    { src: 'video/cybersecurity_in_the_digital_age__protecting_ourse.mp4', start: 28, duration: 7500 }
  ];

  let clipIdx = 0;
  let activeEl = videoA;
  let standbyEl = videoB;
  let timer = null;

  function loadAndPlay(el, clip, onReady) {
    el.muted = true;
    el.playsInline = true;
    const targetSrc = encodeURI(clip.src);
    const needsLoad = !el.currentSrc || !el.currentSrc.endsWith(targetSrc);

    const startPlayback = () => {
      try { el.currentTime = clip.start; } catch (_) {}
      const p = el.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
      if (onReady) onReady();
    };

    if (needsLoad) {
      el.src = targetSrc;
      el.addEventListener('loadedmetadata', startPlayback, { once: true });
      el.load();
    } else {
      startPlayback();
    }
  }

  function advanceClip() {
    clipIdx = (clipIdx + 1) % CLIPS.length;
    const nextClip = CLIPS[clipIdx];

    loadAndPlay(standbyEl, nextClip, () => {
      standbyEl.classList.add('is-active');
      activeEl.classList.remove('is-active');
      const prev = activeEl;
      activeEl = standbyEl;
      standbyEl = prev;
      setTimeout(() => { if (!prev.classList.contains('is-active')) prev.pause(); }, 1500);
    });

    timer = setTimeout(advanceClip, nextClip.duration);
  }

  loadAndPlay(activeEl, CLIPS[0]);
  timer = setTimeout(advanceClip, CLIPS[0].duration);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      clearTimeout(timer);
      activeEl.pause();
    } else {
      activeEl.play().catch(() => {});
      timer = setTimeout(advanceClip, CLIPS[clipIdx].duration);
    }
  });
})();

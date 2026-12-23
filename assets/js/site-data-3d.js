/**
 * Factual, verified site data for 3D Observatory mode.
 * Mirrors index.html, cv/index.html, assets/js/main.js, assets/urls/site.json,
 * and loads live manifests for Research, Projects, and Blog.
 */

/**
 * Optional path to a full 360° rigged GLB avatar (e.g. '/assets/models/avatar.glb').
 * Leave null to use the animated Depth Anything V2 bust relief without 404 fetches.
 */
export const ABOUT_AVATAR_GLB = null;

export const PROFILE = {
  name: 'Markus Köfler',
  eyebrow: 'DIPL.-ING. (M.SC.) DATA SCIENCE · VIENNA',
  lede: 'AI & Causality fanatic. Diplom-Ingenieur (M.Sc.) in Data Science & Marketing Data Scientist. I enjoy ML research oriented towards making truly intelligent learning algorithms to match human-level performance in various tasks.',
  email: 'markus.koefler11@gmail.com',
  phone: '+436503834639',
  phoneDisplay: '+43 650 3834639',
  cvPdf: '/cv/CV.pdf',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/markus-k%C3%B6fler/' },
    { label: 'GitHub', href: 'https://github.com/MarkusStefan' },
    { label: 'Medium', href: 'https://medium.com/@markus.koefler11' },
    { label: 'Kaggle', href: 'https://www.kaggle.com/markuskfler' },
  ],
};

export const LANE_META = {
  education: { key: 'education', label: 'education', short: 'EDU', colorDark: '#34d399', colorLight: '#0f8a5f' },
  work: { key: 'work', label: 'work', short: 'WORK', colorDark: '#60a5fa', colorLight: '#2e5aac' },
  branch: { key: 'branch', label: 'checkouts', short: 'SUB', colorDark: '#f5b942', colorLight: '#b7791f' },
  quest: { key: 'quest', label: 'side-quest', short: 'QUEST', colorDark: '#b08cff', colorLight: '#6d48c4' },
};

export const INSTITUTIONS = {
  brg: { name: 'BRG Spittal an der Drau', logo: '/assets/images/logos/brg.png', darkBg: false },
  aau: { name: 'University of Klagenfurt', logo: '/assets/images/logos/aau.svg', darkBg: false },
  bmlv: { name: 'Austrian Armed Forces', logo: '/assets/images/logos/bmlv.svg', darkBg: false },
  uiuc: { name: 'University of Illinois Urbana-Champaign', logo: '/assets/images/logos/uiuc.svg', darkBg: false },
  uniforce: { name: 'Uniforce Consulting', logo: '/assets/images/logos/uniforce.png', darkBg: true },
  tuwien: { name: 'TU Wien', logo: '/assets/images/logos/tuwien.svg', darkBg: false },
  bawag: { name: 'BAWAG Group', logo: '/assets/images/logos/bawag.svg', darkBg: false },
  meduni: { name: 'Medical University of Vienna', logo: '/assets/images/logos/meduni.svg', darkBg: false },
  techip: { name: 'Tech+IP', logo: '/assets/images/logos/techip.svg', darkBg: false },
};

/**
 * 15 career & education commits matching index.html #about-timeline.
 * Ordered chronologically for the 3D tunnel: order 0 (oldest, n14) -> order 14 (newest/upcoming, n0).
 */
export const TRAJECTORY_NODES = [
  {
    id: 'n14',
    order: 0,
    lane: 0,
    group: 'education',
    year: '2012',
    institution: 'BRG Spittal an der Drau',
    roleTitle: 'High-School Student',
    logo: INSTITUTIONS.brg.logo,
    logoDarkBg: INSTITUTIONS.brg.darkBg,
    shortTitle: 'BRG Spittal',
    title: 'BRG Spittal an der Drau — High-School Student',
    date: '2012 – Jun 2020',
    description: 'Matura with distinction. Focus on Natural Sciences.',
  },
  {
    id: 'n13',
    order: 1,
    lane: 0,
    group: 'education',
    year: '2020',
    institution: 'AAU Klagenfurt',
    roleTitle: 'B.Sc. Enrolled',
    logo: INSTITUTIONS.aau.logo,
    logoDarkBg: INSTITUTIONS.aau.darkBg,
    shortTitle: 'AAU Enrolled',
    title: 'AAU Klagenfurt — Enrolled',
    date: 'Oct 2020',
    description: 'Started B.Sc. in International Business & Economics.',
  },
  {
    id: 'n12',
    order: 2,
    lane: 2,
    group: 'branch',
    year: '2020',
    institution: 'Austrian Armed Forces',
    roleTitle: 'Mandatory Military Service',
    logo: INSTITUTIONS.bmlv.logo,
    logoDarkBg: INSTITUTIONS.bmlv.darkBg,
    shortTitle: 'Military Service',
    title: 'Mandatory Military Service',
    date: 'Oct 2020 – Apr 2021',
    description: 'Served in the military parallel to studies. Watched lectures instead of YouTube videos during lockdown.',
  },
  {
    id: 'n11',
    order: 3,
    lane: 2,
    group: 'branch',
    year: '2022',
    institution: 'UIUC (Illinois)',
    roleTitle: 'Exchange Semester',
    logo: INSTITUTIONS.uiuc.logo,
    logoDarkBg: INSTITUTIONS.uiuc.darkBg,
    shortTitle: 'UIUC Exchange',
    title: 'UIUC (Illinois) — Exchange Semester',
    date: 'Jan 2022 – Jun 2022',
    description: 'Undergraduate coursework in computer science and data science at Urbana-Champaign.',
  },
  {
    id: 'n10',
    order: 4,
    lane: 1,
    group: 'work',
    year: '2022',
    institution: 'AAU Klagenfurt',
    roleTitle: 'Tutor in Econometrics',
    logo: INSTITUTIONS.aau.logo,
    logoDarkBg: INSTITUTIONS.aau.darkBg,
    shortTitle: 'AAU Tutor',
    title: 'AAU Klagenfurt — Tutor in Econometrics',
    date: 'Oct 2022 – Feb 2023',
    description: 'Taught R and regression analysis in tutorials.',
  },
  {
    id: 'n9',
    order: 5,
    lane: 0,
    group: 'education',
    year: '2023',
    institution: 'AAU Klagenfurt',
    roleTitle: 'B.Sc. International Business & Economics',
    logo: INSTITUTIONS.aau.logo,
    logoDarkBg: INSTITUTIONS.aau.darkBg,
    shortTitle: 'B.Sc. Klagenfurt',
    title: 'AAU Klagenfurt — B.Sc. International Business & Economics',
    date: 'Oct 2020 – Jul 2023',
    description: 'Graduated with distinction; specialized in quantitative methods with a minor in computer science and machine learning.',
  },
  {
    id: 'n8',
    order: 6,
    lane: 3,
    group: 'quest',
    year: '2023',
    institution: 'Uniforce Consulting',
    roleTitle: 'Member',
    logo: INSTITUTIONS.uniforce.logo,
    logoDarkBg: INSTITUTIONS.uniforce.darkBg,
    shortTitle: 'Uniforce',
    title: 'Uniforce Consulting — Member',
    date: 'Aug 2023 – Nov 2024',
    description: 'Member at student consulting club, leading recruiting phases and internal automation projects.',
  },
  {
    id: 'n7',
    order: 7,
    lane: 0,
    group: 'education',
    year: '2023',
    institution: 'TU Wien',
    roleTitle: 'Enrolled in M.Sc. Data Science',
    logo: INSTITUTIONS.tuwien.logo,
    logoDarkBg: INSTITUTIONS.tuwien.darkBg,
    shortTitle: 'TU Wien Start',
    title: 'TU Wien — Enrolled in M.Sc. Data Science',
    date: 'Oct 2023',
    description: 'Moved to Vienna to begin graduate studies after graduating in Klagenfurt.',
  },
  {
    id: 'n6',
    order: 8,
    lane: 1,
    group: 'work',
    year: '2023',
    institution: 'BAWAG Group',
    roleTitle: 'Intern',
    logo: INSTITUTIONS.bawag.logo,
    logoDarkBg: INSTITUTIONS.bawag.darkBg,
    shortTitle: 'BAWAG Intern',
    title: 'BAWAG Group — Intern',
    date: 'Nov 2023 – Aug 2024',
    description: 'Supported banking analytics, reporting pipelines, and process automation.',
  },
  {
    id: 'n4',
    order: 9,
    lane: 1,
    group: 'work',
    year: '2024',
    institution: 'BAWAG Group',
    roleTitle: 'Data Analytics & Automation (Part-Time)',
    logo: INSTITUTIONS.bawag.logo,
    logoDarkBg: INSTITUTIONS.bawag.darkBg,
    shortTitle: 'BAWAG Analytics',
    title: 'BAWAG Group — Data Analytics & Automation (Part-Time)',
    date: 'Sep 2024 – Sep 2025',
    description: 'Built Airflow reporting and ETL pipelines. Used unsupervised topic modeling with traditional NLP and pretrained transformers to categorize over 100k internal email requests and identify automation opportunities.',
  },
  {
    id: 'n5',
    order: 10,
    lane: 4,
    group: 'quest',
    year: '2024',
    institution: 'Medical University of Vienna',
    roleTitle: 'Research Intern',
    logo: INSTITUTIONS.meduni.logo,
    logoDarkBg: INSTITUTIONS.meduni.darkBg,
    shortTitle: 'MedUni Vienna',
    title: 'Medical University of Vienna — Research Intern',
    date: 'May 2024 – Nov 2025',
    description: 'Medical imaging, ML-based feature extraction and disease prediction; built deep learning pipelines and an open-source PyPI package for SPECT/CT marker extraction, deployed a web tool for batch predictions, and co-authored two peer-reviewed journal papers.',
  },
  {
    id: 'n3',
    order: 11,
    lane: 1,
    group: 'work',
    year: '2025',
    institution: 'BAWAG Group',
    roleTitle: 'Marketing Data Scientist (Part-Time)',
    logo: INSTITUTIONS.bawag.logo,
    logoDarkBg: INSTITUTIONS.bawag.darkBg,
    shortTitle: 'BAWAG Mktg (PT)',
    title: 'BAWAG Group — Marketing Data Scientist (Part-Time)',
    date: 'Oct 2025 – Oct 2026',
    description: 'Specialized (because of re-org) in marketing analytics, involving causal inference, Marketing Mix Modeling, web-tracking and automation.',
  },
  {
    id: 'n2',
    order: 12,
    lane: 1,
    group: 'work',
    year: '2026',
    institution: 'BAWAG Group',
    roleTitle: 'Marketing Data Scientist (Full-Time)',
    logo: INSTITUTIONS.bawag.logo,
    logoDarkBg: INSTITUTIONS.bawag.darkBg,
    shortTitle: 'BAWAG Mktg (FT)',
    title: 'BAWAG Group — Marketing Data Scientist (Full-Time)',
    date: 'Nov 2026 – Present',
    description: 'Marketing measurement, causal inference, custom Bayesian modeling for data mining, and Marketing Mix Modeling. Led internal workshops on agentic workflows for non-technical stakeholders.',
  },
  {
    id: 'n1',
    order: 13,
    lane: 0,
    group: 'education',
    year: '2026',
    institution: 'TU Wien',
    roleTitle: 'Dipl.-Ing. / M.Sc. Data Science',
    logo: INSTITUTIONS.tuwien.logo,
    logoDarkBg: INSTITUTIONS.tuwien.darkBg,
    shortTitle: 'TU Wien Dipl.-Ing.',
    title: 'TU Wien — Dipl.-Ing. / M.Sc. Data Science',
    date: 'Oct 2023 – Dec 2026',
    description: 'Graduated with a focus on machine learning, medical AI, and causal representation learning.',
  },
  {
    id: 'n0',
    order: 14,
    lane: 1,
    group: 'work',
    year: '2027',
    institution: 'Tech+IP',
    roleTitle: 'AI Researcher',
    logo: INSTITUTIONS.techip.logo,
    logoDarkBg: INSTITUTIONS.techip.darkBg,
    shortTitle: 'Tech+IP',
    title: 'Tech+IP — AI Researcher',
    date: 'Mar 2027 – Onward',
    description: 'Joining Tech+IP as an AI Researcher focusing on patent intelligence.',
    href: 'https://techip.ai/',
  },
];

/**
 * Gitflow rails & fork/merge edges matching assets/js/main.js lines 885-930.
 */
export const TRAJECTORY_EDGES = [
  // Education main trunk (lane 0)
  { from: 'n14', to: 'n13', group: 'education', kind: 'trunk' },
  { from: 'n13', to: 'n9', group: 'education', kind: 'trunk' },
  { from: 'n9', to: 'n7', group: 'education', kind: 'trunk' },
  { from: 'n7', to: 'n1', group: 'education', kind: 'trunk' },

  // Mandatory Military Service checkout (lane 2)
  { from: 'n13', to: 'n12', group: 'branch', kind: 'fork' },
  { from: 'n12', to: 'n11', group: 'branch', kind: 'merge', mergeIntoLane: 0, mergeOrder: 2.5 },

  // UIUC Exchange checkout (lane 2)
  { from: 'n11', to: 'n11', group: 'branch', kind: 'loop', startOrder: 2.68, mergeOrder: 3.55, mergeIntoLane: 0 },

  // AAU Tutor in Econometrics (lane 1)
  { from: 'n10', to: 'n10', group: 'work', kind: 'loop', startOrder: 3.68, mergeOrder: 4.55, mergeIntoLane: 0 },

  // BAWAG continuous work trunk (lane 1)
  { from: 'n7', to: 'n6', group: 'work', kind: 'fork' },
  { from: 'n6', to: 'n4', group: 'work', kind: 'trunk' },
  { from: 'n4', to: 'n3', group: 'work', kind: 'trunk' },
  { from: 'n3', to: 'n2', group: 'work', kind: 'trunk' },
  { from: 'n2', to: 'n0', group: 'work', kind: 'trunk' },

  // Uniforce Consulting side-quest (lane 3)
  { from: 'n8', to: 'n8', group: 'quest', kind: 'longloop', startOrder: 5.55, mergeOrder: 9.48, mergeIntoLane: 0 },

  // MedUni Vienna Research Internship side-quest (lane 4)
  { from: 'n5', to: 'n5', group: 'quest', kind: 'longloop', startOrder: 8.32, mergeOrder: 11.48, mergeIntoLane: 0 },
];

export const CV_DATA = {
  experience: [
    {
      period: 'Nov 2026 — present',
      role: 'Marketing Data Scientist (Full-Time), BAWAG Group',
      detail: 'Marketing measurement, causal inference, custom Bayesian modeling for data mining, and Marketing Mix Modeling. Led internal workshops on agentic workflows for non-technical stakeholders.',
      skills: ['Python', 'PyMC', 'SQL'],
    },
    {
      period: 'Oct 2025 — Oct 2026',
      role: 'Marketing Data Scientist (Part-Time), BAWAG Group',
      detail: 'Specialized (because of re-org) in marketing analytics, involving causal inference, Marketing Mix Modeling, web-tracking and automation.',
      skills: ['Python', 'PyMC', 'SQL'],
    },
    {
      period: 'Sep 2024 — Sep 2025',
      role: 'Data Analytics & Automation (Part-Time), BAWAG Group',
      detail: 'Built Airflow reporting and ETL pipelines. Used unsupervised topic modeling with traditional NLP and pretrained transformers to categorize over 100k internal email requests and identify automation opportunities.',
      skills: ['Python', 'Airflow', 'SQL', 'PyTorch', 'Docker', 'Git'],
    },
    {
      period: 'May 2024 — Nov 2025',
      role: 'Research Intern, Medical University of Vienna',
      detail: 'Medical imaging, ML-based feature extraction and disease prediction; built deep learning pipelines and an open-source PyPI package for SPECT/CT marker extraction, deployed a web tool for batch predictions, and co-authored two peer-reviewed journal papers.',
      skills: ['Python', 'PyTorch', 'Docker', 'Git'],
    },
    {
      period: 'Nov 2023 — Aug 2024',
      role: 'Intern, BAWAG Group',
      detail: 'Supported banking analytics, reporting pipelines, and process automation.',
      skills: ['Python', 'SQL', 'Power BI'],
    },
    {
      period: 'Aug 2023 — Nov 2024',
      role: 'Member, Uniforce Consulting',
      detail: 'Member at student consulting club, leading recruiting phases and internal automation projects.',
      skills: ['Python'],
    },
    {
      period: 'Oct 2022 — Feb 2023',
      role: 'Tutor in Econometrics, University of Klagenfurt',
      detail: 'Taught R and regression analysis in tutorials.',
      skills: ['R'],
    },
  ],
  publications: [
    {
      year: '2026',
      title: 'Screening for patients at risk for cardiac amyloidosis via electronic health records',
      venue: 'PLOS Digital Health',
      detail: 'Multicenter machine learning study for risk screening.',
      href: 'https://doi.org/10.1371/journal.pdig.0001637',
      skills: ['Python'],
    },
    {
      year: '2025',
      title: 'Impact of disease-modifying therapy on SPECT/CT markers in cardiac amyloidosis enabled by AI',
      venue: 'EJNMMI',
      detail: 'Deep learning marker extraction from 99mTc-DPD scans.',
      href: 'https://doi.org/10.1007/s00259-025-07673-6',
      skills: ['Python', 'PyTorch'],
    },
  ],
  education: [
    {
      title: 'M.Sc. / Diplom-Ingenieur in Data Science',
      meta: 'TU Wien (Oct 2023 — Dec 2026)',
      detail: 'Focus on machine learning, medical AI, and causal representation learning.',
      skills: ['Python', 'JAX', 'PyTorch', 'Git'],
    },
    {
      title: 'Exchange Semester',
      meta: 'University of Illinois at Urbana-Champaign (Jan 2022 — Jun 2022)',
      detail: 'Undergraduate coursework in computer science and data science.',
      skills: ['Python', 'SQL'],
    },
    {
      title: 'B.Sc. International Business & Economics',
      meta: 'University of Klagenfurt (Oct 2020 — Jul 2023)',
      detail: 'Graduated with distinction. Focus on quantitative economics and machine learning.',
      skills: ['R', 'Python', 'SQL'],
    },
    {
      title: 'Mandatory Military Service',
      meta: 'Austrian Armed Forces (Oct 2020 — Apr 2021)',
      detail: 'Served in the military parallel to studies. Watched lectures instead of YouTube videos during lockdown.',
      skills: [],
    },
    {
      title: 'Matura with distinction',
      meta: 'BRG Spittal an der Drau (2012 — Jun 2020)',
      detail: 'Focus on Natural Sciences.',
      skills: [],
    },
  ],
  skills: [
    { name: 'Python', category: 'Core', logo: '/assets/images/logos/tech/python.svg', logoDarkBg: false, note: 'Primary language across ML research, medical imaging, ETL, and marketing analytics.' },
    { name: 'SQL', category: 'Data', logo: '/assets/images/logos/tech/sql.png', logoDarkBg: false, note: 'Data extraction, analytics reporting, and US DOT / banking datasets.' },
    { name: 'PyTorch', category: 'ML', logo: '/assets/images/logos/tech/pytorch.svg', logoDarkBg: false, note: 'Deep learning pipelines, medical imaging, and pretrained transformers.' },
    { name: 'JAX', category: 'ML', logo: '/assets/images/logos/tech/jax.svg', logoDarkBg: false, note: 'Causal representation learning research at TU Wien.' },
    { name: 'PyMC', category: 'Inference', logo: '/assets/images/logos/tech/pymc.svg', logoDarkBg: false, note: 'Custom Bayesian modeling and Marketing Mix Modeling at BAWAG Group.' },
    { name: 'Airflow', category: 'Infra', logo: '/assets/images/logos/tech/airflow.svg', logoDarkBg: false, note: 'Reporting and ETL pipeline orchestration at BAWAG Group.' },
    { name: 'Docker', category: 'Infra', logo: '/assets/images/logos/tech/docker.svg', logoDarkBg: false, note: 'Reproducible environments and deployed ML workflows.' },
    { name: 'Git', category: 'Core', logo: '/assets/images/logos/tech/git.svg', logoDarkBg: false, note: 'Version control across research, automation, and open-source work.' },
    { name: 'Power BI', category: 'Data', logo: '/assets/images/logos/tech/powerbi.svg', logoDarkBg: false, note: 'Analytics reporting and stakeholder dashboards.' },
    { name: 'R', category: 'Inference', logo: '/assets/images/logos/tech/r.svg', logoDarkBg: false, note: 'Econometrics tutoring, regression tutorials, and Monte Carlo simulations.' },
  ],
};

export const ZONES = [
  { id: 'about', label: 'About', route: '/', pageTitle: "About Me — Markus' Website", key: '1' },
  { id: 'trajectory', label: 'Trajectory', route: '/#about-timeline', pageTitle: "Trajectory — Markus' Website", key: '2' },
  { id: 'research', label: 'Research', route: '/research/', pageTitle: "Research — Markus' Website", key: '3' },
  { id: 'projects', label: 'Projects', route: '/projects/', pageTitle: "Projects — Markus' Website", key: '4' },
  { id: 'blog', label: 'Blog', route: '/blog/', pageTitle: "Blog — Markus' Website", key: '5' },
  { id: 'cv', label: 'CV', route: '/cv/', pageTitle: "CV — Markus' Website", key: '6' },
];

export async function loadManifestData() {
  async function fetchJson(url) {
    try {
      const res = await fetch(url);
      if (!res.ok) return [];
      const data = await res.json();
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  }

  const [research, projects, blog] = await Promise.all([
    fetchJson('/research/manifest.json?v=20261223o'),
    fetchJson('/projects/manifest.json'),
    fetchJson('/blog/manifest.json'),
  ]);

  return { research, projects, blog };
}

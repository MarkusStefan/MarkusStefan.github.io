/**
 * The Causal Observatory — Real-time Three.js 3D Mode for Markus Köfler's Website.
 * Vendored Three.js r170 ES module (no CDN dependency).
 */
import * as THREE from '/assets/vendor/three/three.module.min.js';
import { GLTFLoader } from '/assets/vendor/three/GLTFLoader.js';
import {
  ABOUT_AVATAR_GLB,
  PROFILE,
  LANE_META,
  TRAJECTORY_NODES,
  CV_DATA,
  ZONES,
  loadManifestData,
} from '/assets/js/site-data-3d.js?v=20261223q';

const FONT_SANS = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, sans-serif';
const FONT_MONO = 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';

// Compact, architectural spacing so exhibits feel cohesive & fill the viewport cleanly
const TUNNEL_START_Z = -18.5;
const TUNNEL_STEP_Z = 5.4;
const TUNNEL_CAM_LEAD = 6.2;

const ZONE_MAP = {
  about: {
    title: 'About',
    sub: 'AI, causality, and statistical modeling.',
    pos: new THREE.Vector3(-2.1, 2.7, 9.8),
    target: new THREE.Vector3(-2.1, 2.4, 0),
    route: '/',
  },
  trajectory: {
    title: 'Career Tunnel',
    sub: 'Scroll ↓ to advance · Click any card to flip for details.',
    pos: new THREE.Vector3(0, 2.75, TUNNEL_START_Z + TUNNEL_CAM_LEAD),
    target: new THREE.Vector3(0, 1.6, TUNNEL_START_Z - 9.5),
    route: '/#about-timeline',
  },
  research: {
    title: 'Research Pavilion',
    sub: 'Scroll ← / → or click a card · Hover for color.',
    pos: new THREE.Vector3(0, 3.7, 13.1),
    target: new THREE.Vector3(0, 2.38, 0),
    route: '/research/',
  },
  projects: {
    title: 'Project Gallery',
    sub: 'Scroll ← / → or click a card · Hover for color.',
    pos: new THREE.Vector3(0, 3.7, 13.1),
    target: new THREE.Vector3(0, 2.38, 0),
    route: '/projects/',
  },
  blog: {
    title: 'Writing Hall',
    sub: 'Scroll ← / → or click a card · Hover for color.',
    pos: new THREE.Vector3(0, 3.7, 13.1),
    target: new THREE.Vector3(0, 2.38, 0),
    route: '/blog/',
  },
  cv: {
    title: 'Curriculum Vitae',
    sub: 'Click any 3D logo to filter the dossier.',
    pos: new THREE.Vector3(2.8, 3.85, 13.6),
    target: new THREE.Vector3(2.8, 2.85, 0),
    route: '/cv/',
  },
};

const PALETTES = {
  dark: {
    isLight: false,
    bg: 0x111214,
    fog: 0x111214,
    floor: 0x141619,
    walkway: 0x1b1e22,
    gridLine: 'rgba(200, 206, 214, 0.055)',
    gridMajor: 'rgba(200, 206, 214, 0.12)',
    ringColor: 0x3b414c,
    ribColor: 0x2f343e,
    metal: 0xa2a9b4,
    plinth: 0x1c1f24,
    frame: 0x9aaec6,
    frameTrim: 0xdce3ee,
    coreColor: 0xd8dde3,
    coreEmissive: 0x1a1d21,
    wireColor: 0x8c95a3,
    particleColor: 0x9ca3af,
    ambientColor: 0xe6e8eb,
    ambientInt: 0.78,
    keyColor: 0xfff8ee,
    keyInt: 2.1,
    rimColor: 0xd7dee8,
    rimInt: 0.85,
    fillColor: 0xc8ced6,
    fillInt: 0.42,
    lanes: {
      education: 0x4e9e82,
      work: 0x5b84b8,
      branch: 0xb9934c,
      quest: 0x8b78b3,
    },
    laneHex: {
      education: '#4e9e82',
      work: '#5b84b8',
      branch: '#b9934c',
      quest: '#8b78b3',
    },
    cardBgTop: 'rgba(26, 30, 38, 0.88)',
    cardBgBot: 'rgba(17, 20, 26, 0.82)',
    cardBackTop: 'rgba(34, 39, 49, 0.54)',
    cardBackBot: 'rgba(16, 19, 25, 0.40)',
    cardGlassSheen: 'rgba(255, 255, 255, 0.10)',
    cardBorder: 'rgba(255, 255, 255, 0.24)',
    cardInkLine: 'rgba(255, 255, 255, 0.18)',
    cardFg: '#f0f1f3',
    cardMuted: '#a6abb4',
    cardAccent: '#c8ced6',
  },
  light: {
    isLight: true,
    bg: 0xf0ede6,
    fog: 0xf0ede6,
    floor: 0xe5e0d6,
    walkway: 0xf8f6f1,
    gridLine: 'rgba(24, 22, 18, 0.05)',
    gridMajor: 'rgba(24, 22, 18, 0.10)',
    ringColor: 0xb2b7c0,
    ribColor: 0x9aa2ae,
    metal: 0x8f97a3,
    plinth: 0xdad4c9,
    frame: 0xffffff,
    frameTrim: 0x8d96a4,
    coreColor: 0x5d6572,
    coreEmissive: 0x000000,
    wireColor: 0x8b929d,
    particleColor: 0x8b929d,
    ambientColor: 0xfaf7f2,
    ambientInt: 0.78,
    keyColor: 0xfff9ee,
    keyInt: 1.85,
    rimColor: 0xe4ecf5,
    rimInt: 0.74,
    fillColor: 0xedeae3,
    fillInt: 0.42,
    lanes: {
      education: 0x0b5d3f,
      work: 0x13448a,
      branch: 0x874f00,
      quest: 0x4c2685,
    },
    laneHex: {
      education: '#0b5d3f',
      work: '#13448a',
      branch: '#874f00',
      quest: '#4c2685',
    },
    cardBgTop: 'rgba(255, 254, 251, 0.96)',
    cardBgBot: 'rgba(248, 246, 241, 0.93)',
    cardBackTop: 'rgba(252, 250, 246, 0.78)',
    cardBackBot: 'rgba(238, 234, 227, 0.68)',
    cardGlassSheen: 'rgba(255, 255, 255, 0.30)',
    cardBorder: 'rgba(255, 255, 255, 0.92)',
    cardInkLine: 'rgba(15, 23, 42, 0.15)',
    cardFg: '#05070a',
    cardMuted: '#11161f',
    cardAccent: '#092b5c',
  },
};

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getPalette(isAlt) {
  return isAlt ? PALETTES.light : PALETTES.dark;
}

function shortLabel(str, maxLen = 22) {
  const s = String(str || '').trim();
  if (s.length <= maxLen) return s;
  return s.slice(0, maxLen - 1).trimEnd() + '…';
}

function formatDisplayDate(str) {
  const s = String(str || '').trim();
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (!m) return s;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const idx = Number(m[2]) - 1;
  return months[idx] ? `${months[idx]} ${m[1]}` : m[1];
}

function wrapText(ctx, text, maxWidth, maxLines) {
  const words = String(text || '').split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';
  for (let i = 0; i < words.length; i++) {
    const test = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = words[i];
      if (lines.length === maxLines - 1) {
        let rest = words.slice(i).join(' ');
        while (ctx.measureText(rest + '…').width > maxWidth && rest.length > 0) {
          rest = rest.slice(0, -1);
        }
        lines.push(rest + (rest.length < words.slice(i).join(' ').length ? '…' : ''));
        return lines;
      }
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines.slice(0, maxLines);
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawContainImage(c2d, img, x, y, w, h) {
  const natW = img.naturalWidth || img.width || 300;
  const natH = img.naturalHeight || img.height || 100;
  const ir = natW / Math.max(1, natH);
  const cr = w / Math.max(1, h);
  let dw = w, dh = h, dx = x, dy = y;
  if (ir > cr) {
    dh = w / ir;
    dy = y + (h - dh) / 2;
  } else {
    dw = h * ir;
    dx = x + (w - dw) / 2;
  }
  c2d.drawImage(img, dx, dy, dw, dh);
}

function drawCoverImage(c2d, img, x, y, w, h, alignTop = false) {
  const natW = img.naturalWidth || img.width || 300;
  const natH = img.naturalHeight || img.height || 200;
  const ir = natW / Math.max(1, natH);
  const cr = w / Math.max(1, h);
  let sx = 0, sy = 0, sw = natW, sh = natH;
  if (ir > cr) {
    sw = sh * cr;
    sx = (natW - sw) / 2;
  } else {
    sh = sw / cr;
    sy = alignTop ? 0 : (natH - sh) / 2;
  }
  c2d.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}

function createStudioEnvironment(renderer, isAlt) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(isAlt ? 0xe5e0d7 : 0x0a0f18);

  const panelGeo = new THREE.PlaneGeometry(1, 1);
  const panels = [
    { pos: [0, 9, 2], rot: [Math.PI / 2, 0, 0], scale: [18, 12, 1], color: isAlt ? 0xfffaf2 : 0xf2f0eb, int: isAlt ? 1.42 : 1.55 },
    { pos: [-10, 4, 4], rot: [0, Math.PI / 2.2, 0], scale: [10, 8, 1], color: isAlt ? 0xe8eef6 : 0xcbd5e1, int: isAlt ? 1.02 : 1.05 },
    { pos: [10, 4, -2], rot: [0, -Math.PI / 2.2, 0], scale: [10, 8, 1], color: isAlt ? 0xf3eee6 : 0xd6d3cd, int: isAlt ? 0.94 : 0.88 },
    { pos: [0, 2, -10], rot: [0, 0, 0], scale: [16, 6, 1], color: isAlt ? 0xd9dde4 : 0x64748b, int: isAlt ? 0.70 : 0.65 },
  ];
  const mats = [];
  for (const p of panels) {
    const m = new THREE.MeshBasicMaterial({
      color: new THREE.Color(p.color).multiplyScalar(p.int),
      side: THREE.DoubleSide,
    });
    mats.push(m);
    const mesh = new THREE.Mesh(panelGeo, m);
    mesh.position.set(...p.pos);
    mesh.rotation.set(...p.rot);
    mesh.scale.set(...p.scale);
    envScene.add(mesh);
  }

  const rt = pmrem.fromScene(envScene, 0.04);
  panelGeo.dispose();
  mats.forEach(m => m.dispose());
  pmrem.dispose();
  return rt;
}

function createSoftParticleTexture() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.35, 'rgba(255,255,255,0.65)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const imageQueue = [];
let activeImageLoads = 0;
const MAX_CONCURRENT_IMAGES = 3;

function queueImageLoad(src, onLoad, isCancelled) {
  imageQueue.push({ src, onLoad, isCancelled, attempts: 0 });
  pumpImageQueue();
}

function pumpImageQueue() {
  while (activeImageLoads < MAX_CONCURRENT_IMAGES && imageQueue.length > 0) {
    const job = imageQueue.shift();
    if (job.isCancelled && job.isCancelled()) continue;
    activeImageLoads++;
    const im = new Image();
    im.crossOrigin = 'anonymous';
    im.decoding = 'async';
    const done = () => {
      activeImageLoads = Math.max(0, activeImageLoads - 1);
      pumpImageQueue();
    };
    im.onload = () => {
      if (!job.isCancelled || !job.isCancelled()) job.onLoad(im);
      done();
    };
    im.onerror = () => {
      if (job.attempts < 2 && (!job.isCancelled || !job.isCancelled())) {
        job.attempts++;
        setTimeout(() => {
          imageQueue.push(job);
          pumpImageQueue();
        }, 250 * job.attempts);
      }
      done();
    };
    im.src = job.attempts > 0 ? `${job.src}${job.src.includes('?') ? '&' : '?'}retry=${job.attempts}` : job.src;
  }
}

let cardTexAnisotropy = 8;
let steleTexScale = 1.75;
let galleryTexScale = 1.5;

/**
 * Generates an iconic, scannable 3D milestone plaque featuring the official institution logo,
 * year, institution name, and role title (detailed body text lives cleanly in the HUD card).
 */
function createTunnelMilestoneTexture({ node, index, total, getPal }) {
  const w = 768;
  const h = 540;
  const scale = steleTexScale;
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = cardTexAnisotropy;
  tex.colorSpace = THREE.SRGBColorSpace;

  let logoImg = null;
  let disposed = false;

  function draw() {
    const pal = getPal();
    const laneCol = pal.laneHex[node.group] || pal.cardAccent;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    if ('textRendering' in ctx) ctx.textRendering = 'geometricPrecision';
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    drawRoundedRect(ctx, 2, 2, w - 4, h - 4, 24);
    ctx.clip();

    // Translucent frosted glass wash (text & logo stay opaque/crisp over the glass surface)
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, pal.cardBgTop);
    bg.addColorStop(1, pal.cardBgBot);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Diagonal architectural glass specular reflection
    const sheen = ctx.createLinearGradient(0, 0, w * 0.85, h * 0.72);
    sheen.addColorStop(0.0, pal.cardGlassSheen);
    sheen.addColorStop(0.38, 'rgba(255,255,255,0)');
    sheen.addColorStop(1.0, 'rgba(255,255,255,0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, w, h);

    // Subtle colored top-left studio tint
    const glow = ctx.createRadialGradient(120, 40, 10, 120, 40, w * 0.7);
    glow.addColorStop(0, `${laneCol}22`);
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // Subtle branch accent hairline along top edge
    ctx.fillStyle = laneCol;
    ctx.globalAlpha = 0.82;
    ctx.fillRect(0, 0, w, 5);
    ctx.globalAlpha = 1;

    ctx.strokeStyle = pal.cardBorder;
    ctx.lineWidth = 2;
    drawRoundedRect(ctx, 3, 3, w - 6, h - 6, 23);
    ctx.stroke();

    const pad = 42;

    // Header row: Branch tag & Gate number
    const branchLabel = (LANE_META[node.group]?.label || node.group).toUpperCase();
    ctx.fillStyle = laneCol;
    ctx.font = `700 26px ${FONT_MONO}`;
    ctx.fillText(branchLabel, pad, 56);

    const stepStr = `${String(index + 1).padStart(2, '0')} / ${total}`;
    ctx.fillStyle = pal.cardMuted;
    const sw = ctx.measureText(stepStr).width;
    ctx.fillText(stepStr, w - pad - sw, 56);

    // Official Institution Logo Medallion Plate
    const plateX = pad;
    const plateY = 82;
    const plateW = w - pad * 2;
    const plateH = 192;

    ctx.save();
    drawRoundedRect(ctx, plateX, plateY, plateW, plateH, 16);
    ctx.fillStyle = node.logoDarkBg ? '#0d1526' : '#ffffff';
    ctx.fill();
    ctx.strokeStyle = node.logoDarkBg ? 'rgba(255,255,255,0.22)' : 'rgba(15,23,42,0.16)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.clip();

    if (logoImg) {
      if ('filter' in ctx) ctx.filter = 'saturate(1.16) contrast(1.07)';
      drawContainImage(ctx, logoImg, plateX + 24, plateY + 16, plateW - 48, plateH - 32);
      if ('filter' in ctx) ctx.filter = 'none';
    } else {
      ctx.fillStyle = node.logoDarkBg ? '#ffffff' : '#0f172a';
      ctx.font = `700 36px ${FONT_SANS}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(node.institution || node.shortTitle, plateX + plateW / 2, plateY + plateH / 2);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
    }
    ctx.restore();

    // Date & Year
    ctx.fillStyle = pal.cardAccent;
    ctx.font = `700 27px ${FONT_MONO}`;
    ctx.fillText(node.date || '', pad, plateY + plateH + 50);

    // Institution name
    ctx.fillStyle = pal.cardFg;
    ctx.font = `700 44px ${FONT_SANS}`;
    const instLines = wrapText(ctx, node.institution || node.shortTitle, w - pad * 2, 1);
    ctx.fillText(instLines[0] || '', pad, plateY + plateH + 108);

    // Role title
    ctx.fillStyle = pal.cardMuted;
    ctx.font = `600 34px ${FONT_SANS}`;
    const roleLines = wrapText(ctx, node.roleTitle || node.title, w - pad * 2, 2);
    let ry = plateY + plateH + 156;
    for (const ln of roleLines) {
      ctx.fillText(ln, pad, ry);
      ry += 40;
    }

    // Crisp flip-card interaction cue
    ctx.fillStyle = pal.cardMuted;
    ctx.globalAlpha = 1;
    ctx.font = `700 24px ${FONT_MONO}`;
    const hintStr = 'Click to flip ↻';
    const hw = ctx.measureText(hintStr).width;
    ctx.fillText(hintStr, w - pad - hw, h - 22);
    ctx.restore();

    tex.needsUpdate = true;
  }

  if (node.logo) {
    queueImageLoad(
      node.logo,
      (im) => {
        logoImg = im;
        draw();
      },
      () => disposed
    );
  }

  draw();
  return {
    texture: tex,
    redraw: draw,
    dispose: () => {
      disposed = true;
      tex.dispose();
    },
  };
}

/**
 * Generates the high-resolution backside of a flippable 3D Trajectory stele card,
 * replacing the old top-right HUD explainer panel.
 */
function createTunnelBackTexture({ node, index, total, getPal }) {
  const w = 1024;
  const h = 720;
  const scale = steleTexScale;
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = cardTexAnisotropy;
  tex.colorSpace = THREE.SRGBColorSpace;

  let logoImg = null;
  let disposed = false;

  function draw() {
    const pal = getPal();
    const laneCol = pal.laneHex[node.group] || pal.cardAccent;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    if ('textRendering' in ctx) ctx.textRendering = 'geometricPrecision';
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    drawRoundedRect(ctx, 2, 2, w - 4, h - 4, 28);
    ctx.clip();

    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, pal.cardBgTop);
    bg.addColorStop(1, pal.cardBgBot);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    const sheen = ctx.createLinearGradient(0, 0, w * 0.85, h * 0.75);
    sheen.addColorStop(0.0, pal.cardGlassSheen);
    sheen.addColorStop(0.4, 'rgba(255,255,255,0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, w, h);

    const glow = ctx.createRadialGradient(w - 140, 80, 10, w - 140, 80, w * 0.72);
    glow.addColorStop(0, `${laneCol}24`);
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = laneCol;
    ctx.globalAlpha = 0.85;
    ctx.fillRect(0, 0, w, 6);
    ctx.globalAlpha = 1;

    ctx.strokeStyle = laneCol;
    ctx.globalAlpha = 0.34;
    ctx.lineWidth = 2;
    drawRoundedRect(ctx, 3, 3, w - 6, h - 6, 27);
    ctx.stroke();
    ctx.globalAlpha = 1;

    const pad = 56;

    // Header row: branch badge + milestone counter
    const branchLabel = (LANE_META[node.group]?.label || node.group).toUpperCase();
    ctx.fillStyle = laneCol;
    ctx.beginPath();
    ctx.arc(pad + 9, 64, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = `700 27px ${FONT_MONO}`;
    ctx.fillText(branchLabel, pad + 30, 72);

    const stepStr = `${String(index + 1).padStart(2, '0')} / ${total}`;
    ctx.fillStyle = pal.cardMuted;
    const sw = ctx.measureText(stepStr).width;
    ctx.fillText(stepStr, w - pad - sw, 72);

    // Compact official logo medallion + institution & date header
    const badgeW = 166;
    const badgeH = 92;
    const badgeY = 110;
    ctx.save();
    drawRoundedRect(ctx, pad, badgeY, badgeW, badgeH, 12);
    ctx.fillStyle = node.logoDarkBg ? '#0d1526' : '#ffffff';
    ctx.fill();
    ctx.strokeStyle = node.logoDarkBg ? 'rgba(255,255,255,0.24)' : 'rgba(15,23,42,0.18)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.clip();
    if (logoImg) {
      if ('filter' in ctx) ctx.filter = 'saturate(1.16) contrast(1.07)';
      drawContainImage(ctx, logoImg, pad + 10, badgeY + 8, badgeW - 20, badgeH - 16);
      if ('filter' in ctx) ctx.filter = 'none';
    } else {
      ctx.fillStyle = node.logoDarkBg ? '#ffffff' : '#0f172a';
      ctx.font = `700 24px ${FONT_SANS}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(node.shortTitle || node.institution, pad + badgeW / 2, badgeY + badgeH / 2);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
    }
    ctx.restore();

    const metaX = pad + badgeW + 26;
    const metaW = w - pad - metaX;
    ctx.fillStyle = pal.cardFg;
    ctx.font = `700 36px ${FONT_SANS}`;
    const instLn = wrapText(ctx, node.institution || node.shortTitle, metaW, 1)[0] || '';
    ctx.fillText(instLn, metaX, badgeY + 38);

    ctx.fillStyle = pal.cardAccent;
    ctx.font = `700 29px ${FONT_MONO}`;
    ctx.fillText(node.date || '', metaX, badgeY + 76);

    // Subtle divider under header
    ctx.strokeStyle = pal.cardInkLine || pal.cardBorder;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pad, 236);
    ctx.lineTo(w - pad, 236);
    ctx.stroke();

    // Full milestone title
    ctx.fillStyle = pal.cardFg;
    ctx.font = `700 42px ${FONT_SANS}`;
    const titleLines = wrapText(ctx, node.roleTitle || node.title, w - pad * 2, 2);
    let ty = 300;
    for (const ln of titleLines) {
      ctx.fillText(ln, pad, ty);
      ty += 52;
    }

    // Description prose (generous readable size & line-height)
    ctx.fillStyle = pal.cardMuted;
    ctx.font = `600 35px ${FONT_SANS}`;
    const descLines = wrapText(ctx, node.description || '', w - pad * 2, titleLines.length > 1 ? 5 : 6);
    let dy = ty + 24;
    for (const ln of descLines) {
      ctx.fillText(ln, pad, dy);
      dy += 48;
    }

    // Footer bar
    ctx.strokeStyle = pal.cardInkLine || pal.cardBorder;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pad, h - 78);
    ctx.lineTo(w - pad, h - 78);
    ctx.stroke();

    ctx.fillStyle = pal.cardMuted;
    ctx.font = `700 27px ${FONT_MONO}`;
    ctx.fillText(node.year || '', pad, h - 34);

    ctx.fillStyle = laneCol;
    const backHint = 'Click card to flip back ↺';
    const bw = ctx.measureText(backHint).width;
    ctx.fillText(backHint, w - pad - bw, h - 34);
    ctx.restore();

    tex.needsUpdate = true;
  }

  if (node.logo) {
    queueImageLoad(
      node.logo,
      (im) => {
        logoImg = im;
        draw();
      },
      () => disposed
    );
  }

  draw();
  return {
    texture: tex,
    redraw: draw,
    dispose: () => {
      disposed = true;
      tex.dispose();
    },
  };
}

/**
 * Generates a crisp circular porcelain medallion texture displaying the official
 * technology logo on a balanced high-contrast backing with subtle category ring.
 */
function createSkillMedallionTexture({ skill, accentHex, getPal }) {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = cardTexAnisotropy;
  tex.colorSpace = THREE.SRGBColorSpace;

  let logoImg = null;
  let disposed = false;

  function draw() {
    const pal = getPal();
    const cx = size / 2;
    const cy = size / 2;
    const r = size / 2;
    if ('textRendering' in ctx) ctx.textRendering = 'geometricPrecision';
    ctx.clearRect(0, 0, size, size);

    // Satin porcelain face (dark backing only if logo requires it)
    const grad = ctx.createRadialGradient(cx, cy - r * 0.25, r * 0.1, cx, cy, r);
    if (skill.logoDarkBg) {
      grad.addColorStop(0, '#1e293b');
      grad.addColorStop(1, '#0d1526');
    } else {
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.78, '#f8f9fb');
      grad.addColorStop(1, '#e8eaef');
    }
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r - 4, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.clip();

    if (logoImg) {
      // Generous circular safe inset so square/wide marks never touch the bezel
      const box = size * 0.62;
      if ('filter' in ctx) ctx.filter = 'saturate(1.16) contrast(1.07)';
      drawContainImage(ctx, logoImg, (size - box) / 2, (size - box) / 2, box, box);
      if ('filter' in ctx) ctx.filter = 'none';
    } else {
      ctx.fillStyle = skill.logoDarkBg ? '#f8fafc' : '#11161f';
      ctx.font = `700 144px ${FONT_SANS}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(skill.name, cx, cy);
    }
    ctx.restore();

    // Crisp inner category accent ring
    ctx.beginPath();
    ctx.arc(cx, cy, r - 22, 0, Math.PI * 2);
    ctx.strokeStyle = accentHex;
    ctx.globalAlpha = 0.62;
    ctx.lineWidth = 8;
    ctx.stroke();

    // Subtle outer rim bevel hairline
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, r - 4, 0, Math.PI * 2);
    ctx.strokeStyle = skill.logoDarkBg ? 'rgba(255,255,255,0.22)' : 'rgba(15,23,42,0.14)';
    ctx.lineWidth = 4;
    ctx.stroke();

    void pal;
    tex.needsUpdate = true;
  }

  if (skill.logo) {
    queueImageLoad(
      skill.logo,
      (im) => {
        logoImg = im;
        draw();
      },
      () => disposed
    );
  }

  draw();
  return {
    texture: tex,
    redraw: draw,
    dispose: () => {
      disposed = true;
      tex.dispose();
    },
  };
}

function isGifUrl(src) {
  return /\.gif(\?|$)/i.test(String(src || ''));
}

let hiddenGifBin = null;
function getHiddenGifBin() {
  if (hiddenGifBin && hiddenGifBin.isConnected) return hiddenGifBin;
  const el = document.createElement('div');
  el.setAttribute('aria-hidden', 'true');
  el.style.cssText = 'position:fixed;left:-9999px;top:-9999px;width:4px;height:4px;overflow:hidden;opacity:0.001;pointer-events:none;';
  document.body.appendChild(el);
  hiddenGifBin = el;
  return el;
}

function createCardBackTexture(getPal) {
  const w = 512;
  const h = 640;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  tex.colorSpace = THREE.SRGBColorSpace;

  function draw() {
    const pal = getPal();
    const isLight = Boolean(pal.isLight);
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    drawRoundedRect(ctx, 2, 2, w - 4, h - 4, 24);
    ctx.clip();

    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, pal.cardBackTop);
    bg.addColorStop(1, pal.cardBackBot);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle frosted glass sheen across the translucent back pane
    const sheen = ctx.createLinearGradient(0, 0, w, h * 0.85);
    sheen.addColorStop(0.0, pal.cardGlassSheen);
    sheen.addColorStop(0.45, 'rgba(255,255,255,0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, w, h);

    const ink = isLight ? 'rgba(18, 22, 30, 0.30)' : 'rgba(240, 242, 246, 0.22)';
    const inkStrong = isLight ? 'rgba(18, 22, 30, 0.58)' : 'rgba(240, 242, 246, 0.46)';

    ctx.strokeStyle = pal.cardBorder;
    ctx.lineWidth = 2;
    drawRoundedRect(ctx, 3, 3, w - 6, h - 6, 23);
    ctx.stroke();

    // Architectural inset border frame
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2;
    ctx.strokeRect(28, 28, w - 56, h - 56);

    // Subtle corner registration ticks
    ctx.strokeStyle = inkStrong;
    ctx.lineWidth = 2;
    const t = 18;
    const corners = [
      [28, 28, 1, 1],
      [w - 28, 28, -1, 1],
      [28, h - 28, 1, -1],
      [w - 28, h - 28, -1, -1],
    ];
    corners.forEach(([cx, cy, dx, dy]) => {
      ctx.beginPath();
      ctx.moveTo(cx, cy + dy * t);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx + dx * t, cy);
      ctx.stroke();
    });

    // Centered circular monogram seal
    const mx = w / 2;
    const my = h / 2;
    ctx.strokeStyle = inkStrong;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(mx, my, 46, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = inkStrong;
    ctx.font = `700 40px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('M', mx, my + 2);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.restore();

    tex.needsUpdate = true;
  }

  draw();
  return {
    texture: tex,
    redraw: draw,
    dispose: () => tex.dispose(),
  };
}

function createCardPlateTexture({ kicker, title, meta, imageSrc, imageGrid, animatedGrid, animatedSrc, containImage, coverTop, getPal, maxWidth = 768, maxHeight = 960 }) {
  const scale = galleryTexScale;
  const canvasGray = document.createElement('canvas');
  canvasGray.width = Math.round(maxWidth * scale);
  canvasGray.height = Math.round(maxHeight * scale);
  const ctxGray = canvasGray.getContext('2d');
  ctxGray.imageSmoothingEnabled = true;
  ctxGray.imageSmoothingQuality = 'high';

  const canvasColor = document.createElement('canvas');
  canvasColor.width = Math.round(maxWidth * scale);
  canvasColor.height = Math.round(maxHeight * scale);
  const ctxColor = canvasColor.getContext('2d');
  ctxColor.imageSmoothingEnabled = true;
  ctxColor.imageSmoothingQuality = 'high';

  const texGray = new THREE.CanvasTexture(canvasGray);
  texGray.anisotropy = cardTexAnisotropy;
  texGray.colorSpace = THREE.SRGBColorSpace;

  const texColor = new THREE.CanvasTexture(canvasColor);
  texColor.anisotropy = cardTexAnisotropy;
  texColor.colorSpace = THREE.SRGBColorSpace;

  const loadedImages = new Map();
  const gifPlayers = [];
  const hasAnimatedSource = Boolean(
    isGifUrl(imageSrc) ||
    isGifUrl(animatedSrc) ||
    (Array.isArray(imageGrid) && imageGrid.some(isGifUrl)) ||
    (Array.isArray(animatedGrid) && animatedGrid.some(isGifUrl))
  );
  let animatedLoaded = false;
  let grayDirty = false;
  let colorDirty = false;
  let disposed = false;

  const pad = 44;
  const imgX = pad;
  const imgY = 44;
  const imgW = maxWidth - pad * 2;
  const imgH = Math.round(maxHeight * 0.48);

  function drawImageAreaInto(ctx, targetTex, isGrayscale) {
    const pal = getPal();
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.save();
    drawRoundedRect(ctx, imgX, imgY, imgW, imgH, 12);
    ctx.clip();

    const applyFilter = 'filter' in ctx;
    if (applyFilter) {
      ctx.filter = isGrayscale
        ? 'grayscale(100%) contrast(1.16) brightness(1.02)'
        : 'saturate(1.16) contrast(1.07)';
    }

    if (Array.isArray(imageGrid) && imageGrid.length >= 4) {
      ctx.fillStyle = '#0d1117';
      ctx.fillRect(imgX, imgY, imgW, imgH);
      const cw = (imgW - 4) / 2;
      const ch = (imgH - 4) / 2;
      for (let idx = 0; idx < 4; idx++) {
        const animKey = Array.isArray(animatedGrid) ? animatedGrid[idx] : null;
        const src = imageGrid[idx];
        const im = (animKey && loadedImages.get(animKey)) || loadedImages.get(src);
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const dx = imgX + col * (cw + 4);
        const dy = imgY + row * (ch + 4);
        if (im) drawCoverImage(ctx, im, dx, dy, cw, ch);
        else {
          ctx.fillStyle = pal.cardBgTop;
          ctx.fillRect(dx, dy, cw, ch);
        }
      }
    } else if (loadedImages.get(animatedSrc) || (imageSrc && loadedImages.get(imageSrc))) {
      const im = loadedImages.get(animatedSrc) || loadedImages.get(imageSrc);
      if (containImage) {
        ctx.fillStyle = pal.isLight ? '#faf9f5' : '#f1f3f5';
        ctx.fillRect(imgX, imgY, imgW, imgH);
        drawContainImage(ctx, im, imgX + 14, imgY + 14, imgW - 28, imgH - 28);
      } else {
        ctx.fillStyle = '#0d1117';
        ctx.fillRect(imgX, imgY, imgW, imgH);
        drawCoverImage(ctx, im, imgX, imgY, imgW, imgH, Boolean(coverTop));
      }
    } else {
      ctx.fillStyle = pal.isLight ? '#eae6de' : '#181b21';
      ctx.fillRect(imgX, imgY, imgW, imgH);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
      ctx.lineWidth = 1.5;
      for (let gx = imgX; gx < imgX + imgW; gx += 48) {
        ctx.beginPath();
        ctx.moveTo(gx, imgY);
        ctx.lineTo(gx, imgY + imgH);
        ctx.stroke();
      }
    }

    if (applyFilter) ctx.filter = 'none';
    if (isGrayscale && !('filter' in ctx)) {
      try {
        const sx = Math.round(imgX * scale);
        const sy = Math.round(imgY * scale);
        const sw = Math.round(imgW * scale);
        const sh = Math.round(imgH * scale);
        const imgData = ctx.getImageData(sx, sy, sw, sh);
        const d = imgData.data;
        for (let i = 0; i < d.length; i += 4) {
          const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
          d[i] = d[i + 1] = d[i + 2] = lum;
        }
        ctx.putImageData(imgData, sx, sy);
      } catch {}
    }
    ctx.restore();

    ctx.strokeStyle = pal.cardInkLine || pal.cardBorder;
    ctx.lineWidth = 1.5;
    drawRoundedRect(ctx, imgX, imgY, imgW, imgH, 12);
    ctx.stroke();

    targetTex.needsUpdate = true;
  }

  function drawPlateInto(ctx, targetTex, isGrayscale) {
    const pal = getPal();
    const w = maxWidth;
    const h = maxHeight;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    if ('textRendering' in ctx) ctx.textRendering = 'geometricPrecision';
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    drawRoundedRect(ctx, 2, 2, w - 4, h - 4, 24);
    ctx.clip();

    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, pal.cardBgTop);
    bg.addColorStop(1, pal.cardBgBot);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle frosted diagonal glass specular sheen
    const sheen = ctx.createLinearGradient(0, 0, w * 0.9, h * 0.65);
    sheen.addColorStop(0.0, pal.cardGlassSheen);
    sheen.addColorStop(0.38, 'rgba(255, 255, 255, 0)');
    sheen.addColorStop(1.0, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = pal.cardBorder;
    ctx.lineWidth = 2;
    drawRoundedRect(ctx, 3, 3, w - 6, h - 6, 23);
    ctx.stroke();

    drawImageAreaInto(ctx, targetTex, isGrayscale);

    const textTop = imgY + imgH + 46;
    ctx.fillStyle = pal.cardAccent;
    ctx.font = `700 25px ${FONT_MONO}`;
    ctx.fillText(String(kicker || '').toUpperCase(), pad, textTop);

    ctx.strokeStyle = pal.cardInkLine || pal.cardBorder;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pad, textTop + 14);
    ctx.lineTo(pad + 60, textTop + 14);
    ctx.stroke();

    ctx.fillStyle = pal.cardFg;
    ctx.font = `700 39px ${FONT_SANS}`;
    const titleLines = wrapText(ctx, title, w - pad * 2, 4);
    let ty = textTop + 62;
    for (const ln of titleLines) {
      ctx.fillText(ln, pad, ty);
      ty += 48;
    }

    ctx.strokeStyle = pal.cardInkLine || pal.cardBorder;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(pad, h - 94);
    ctx.lineTo(w - pad, h - 94);
    ctx.stroke();

    ctx.fillStyle = pal.cardMuted;
    ctx.font = `700 26px ${FONT_MONO}`;
    const metaLines = wrapText(ctx, meta || '', w - pad * 2 - 165, 1);
    const metaText = (metaLines[0] || '').replace(/[\s·,;–—-]+(…)?$/, '$1');
    ctx.fillText(metaText, pad, h - 44);

    ctx.fillStyle = pal.cardAccent;
    ctx.font = `700 26px ${FONT_MONO}`;
    const openLabel = 'OPEN →';
    const ow = ctx.measureText(openLabel).width;
    ctx.fillText(openLabel, w - pad - ow, h - 44);
    ctx.restore();

    targetTex.needsUpdate = true;
  }

  function draw() {
    drawPlateInto(ctxGray, texGray, true);
    drawPlateInto(ctxColor, texColor, false);
    grayDirty = false;
    colorDirty = false;
  }

  function markImagesDirty() {
    grayDirty = true;
    colorDirty = true;
  }

  // Animated GIF loader: lazy-started only when zone is visible (saves MBs on initial mount)
  async function attachAnimatedGif(src) {
    if (typeof window.ImageDecoder === 'function') {
      try {
        const supported = await window.ImageDecoder.isTypeSupported('image/gif');
        if (supported && !disposed) {
          const res = await fetch(src);
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const buf = await res.arrayBuffer();
          if (disposed) return;
          const decoder = new window.ImageDecoder({ data: buf, type: 'image/gif' });
          await decoder.tracks.ready;
          if (disposed) {
            try { decoder.close(); } catch {}
            return;
          }
          const track = decoder.tracks.selectedTrack;
          const frameCount = track ? (track.frameCount || 1) : 1;
          const first = await decoder.decode({ frameIndex: 0 });
          const fCanvas = document.createElement('canvas');
          fCanvas.width = first.image.displayWidth || first.image.codedWidth || 320;
          fCanvas.height = first.image.displayHeight || first.image.codedHeight || 240;
          const fCtx = fCanvas.getContext('2d');
          fCtx.drawImage(first.image, 0, 0);
          const initDur = Math.max(40, (first.image.duration || 80000) / 1000);
          first.image.close();

          loadedImages.set(src, fCanvas);
          markImagesDirty();

          if (frameCount > 1) {
            gifPlayers.push({
              mode: 'decoder',
              decoder,
              frameCount,
              frameIndex: 1 % frameCount,
              fCtx,
              fCanvas,
              nextAt: performance.now() + initDur,
              decoding: false,
            });
          } else {
            try { decoder.close(); } catch {}
          }
          return;
        }
      } catch {
        // Fall through to native hidden DOM <img> live animation
      }
    }

    if (disposed) return;
    const im = document.createElement('img');
    im.crossOrigin = 'anonymous';
    im.decoding = 'async';
    im.alt = '';
    im.style.cssText = 'width:2px;height:2px;display:block;';
    im.onload = () => {
      if (disposed) return;
      loadedImages.set(src, im);
      markImagesDirty();
      gifPlayers.push({
        mode: 'dom',
        el: im,
        nextAt: performance.now() + 90,
      });
    };
    im.src = src;
    getHiddenGifBin().appendChild(im);
  }

  function ensureAnimatedLoaded() {
    if (animatedLoaded || disposed || !hasAnimatedSource) return;
    animatedLoaded = true;
    const animSources = Array.isArray(animatedGrid) && animatedGrid.length >= 4
      ? animatedGrid.slice(0, 4)
      : (animatedSrc ? [animatedSrc] : (Array.isArray(imageGrid) ? imageGrid.slice(0, 4) : (imageSrc ? [imageSrc] : [])));
    animSources.forEach(src => {
      if (isGifUrl(src)) attachAnimatedGif(src);
    });
  }

  function tick(nowMs, { grayVisible = true, colorVisible = false } = {}) {
    if (disposed) return;
    for (const gp of gifPlayers) {
      if (nowMs < gp.nextAt) continue;
      if (gp.mode === 'dom') {
        gp.nextAt = nowMs + 90;
        markImagesDirty();
      } else if (gp.mode === 'decoder' && !gp.decoding) {
        gp.decoding = true;
        const idx = gp.frameIndex;
        gp.decoder.decode({ frameIndex: idx }).then((res) => {
          if (disposed) {
            res.image.close();
            return;
          }
          gp.fCtx.clearRect(0, 0, gp.fCanvas.width, gp.fCanvas.height);
          gp.fCtx.drawImage(res.image, 0, 0);
          const durMs = Math.max(40, (res.image.duration || 80000) / 1000);
          res.image.close();
          gp.frameIndex = (idx + 1) % gp.frameCount;
          gp.nextAt = performance.now() + durMs;
          gp.decoding = false;
          markImagesDirty();
        }).catch(() => {
          gp.decoding = false;
          gp.nextAt = performance.now() + 180;
        });
      }
    }
    if (grayDirty && grayVisible) {
      drawImageAreaInto(ctxGray, texGray, true);
      grayDirty = false;
    }
    if (colorDirty && colorVisible) {
      drawImageAreaInto(ctxColor, texColor, false);
      colorDirty = false;
    }
  }

  const staticSources = Array.isArray(imageGrid) && imageGrid.length >= 4
    ? imageGrid.slice(0, 4)
    : (imageSrc ? [imageSrc] : []);

  staticSources.forEach(src => {
    if (!isGifUrl(src)) {
      queueImageLoad(
        src,
        (im) => {
          loadedImages.set(src, im);
          draw();
        },
        () => disposed
      );
    }
  });

  draw();

  return {
    texture: texGray,
    texGray,
    texColor,
    hasAnimatedGif: () => hasAnimatedSource,
    ensureAnimatedLoaded,
    tick,
    redraw: draw,
    dispose: () => {
      disposed = true;
      gifPlayers.forEach(gp => {
        if (gp.mode === 'decoder' && gp.decoder) {
          try { gp.decoder.close(); } catch {}
        }
        if (gp.mode === 'dom' && gp.el && gp.el.parentNode) {
          gp.el.parentNode.removeChild(gp.el);
        }
      });
      gifPlayers.length = 0;
      texGray.dispose();
      texColor.dispose();
    },
  };
}

let activeInstance = null;

export async function mount3DMode({
  isHubPage = true,
  initialZone = 'about',
  onNavigateRoute,
  onToggleTheme,
} = {}) {
  unmount3DMode();

  const isReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isAltInit = () => document.documentElement.classList.contains('theme-alt');

  if (!isHubPage) {
    activeInstance = mountAmbientReading3D({ isAltInit, isReduced });
    return activeInstance;
  }

  document.documentElement.classList.add('theme-3d-hub');
  document.documentElement.classList.remove('theme-3d-reading');

  const root = document.createElement('div');
  root.id = 'world3d-root';
  root.innerHTML = `
    <canvas id="world3d-canvas" aria-label="Interactive 3D Observatory"></canvas>
    <div class="w3d-vignette" aria-hidden="true"></div>
    <div class="w3d-transition-veil" id="w3dTransitionVeil" aria-hidden="true"></div>
    <div class="w3d-constellation-labels" id="w3dConstellationLabels" aria-label="Skills"></div>
    <div class="w3d-hud" id="w3dHud">
      <section class="w3d-hero-card" id="w3dHeroCard" aria-label="Introduction">
        <div class="w3d-eyebrow">${esc(PROFILE.eyebrow)}</div>
        <h1 class="w3d-hero-title">${esc(PROFILE.name)}</h1>
        <p class="w3d-hero-lede">${esc(PROFILE.lede)}</p>
        <div class="w3d-hero-actions">
          <button type="button" class="w3d-btn w3d-btn-primary" data-fly="trajectory">Explore Trajectory →</button>
          <a class="w3d-btn" href="${esc(PROFILE.cvPdf)}" download>Download CV</a>
        </div>
        <div class="w3d-hero-index" role="navigation" aria-label="Exhibitions">
          <button type="button" class="w3d-hero-row" data-fly="trajectory">
            <span class="w3d-tile-idx">01</span>
            <strong>Trajectory</strong>
            <span class="w3d-tile-meta" data-count-for="trajectory">${TRAJECTORY_NODES.length} milestones</span>
            <span class="w3d-row-arrow" aria-hidden="true">→</span>
          </button>
          <button type="button" class="w3d-hero-row" data-fly="research">
            <span class="w3d-tile-idx">02</span>
            <strong>Research</strong>
            <span class="w3d-tile-meta" data-count-for="research">…</span>
            <span class="w3d-row-arrow" aria-hidden="true">→</span>
          </button>
          <button type="button" class="w3d-hero-row" data-fly="projects">
            <span class="w3d-tile-idx">03</span>
            <strong>Projects</strong>
            <span class="w3d-tile-meta" data-count-for="projects">…</span>
            <span class="w3d-row-arrow" aria-hidden="true">→</span>
          </button>
          <button type="button" class="w3d-hero-row" data-fly="blog">
            <span class="w3d-tile-idx">04</span>
            <strong>Blog</strong>
            <span class="w3d-tile-meta" data-count-for="blog">…</span>
            <span class="w3d-row-arrow" aria-hidden="true">→</span>
          </button>
          <button type="button" class="w3d-hero-row" data-fly="cv">
            <span class="w3d-tile-idx">05</span>
            <strong>CV</strong>
            <span class="w3d-tile-meta">Experience &amp; skills</span>
            <span class="w3d-row-arrow" aria-hidden="true">→</span>
          </button>
        </div>
        <div class="w3d-hero-hint">Move cursor to look · Drag to orbit · Click to explore · Keys 1–6</div>
      </section>

      <div class="w3d-zone-header" id="w3dZoneHeader">
        <div class="w3d-filter-bar" id="w3dTrajectoryFilters" hidden role="group" aria-label="Filter trajectory branches">
          <button type="button" class="w3d-filter-pill is-active" data-traj-filter="all">all</button>
          <button type="button" class="w3d-filter-pill" data-traj-filter="education"><span class="w3d-lane-dot edu"></span>education</button>
          <button type="button" class="w3d-filter-pill" data-traj-filter="work"><span class="w3d-lane-dot work"></span>work</button>
          <button type="button" class="w3d-filter-pill" data-traj-filter="branch"><span class="w3d-lane-dot branch"></span>checkouts</button>
          <button type="button" class="w3d-filter-pill" data-traj-filter="quest"><span class="w3d-lane-dot quest"></span>side-quest</button>
        </div>
      </div>

      <aside class="w3d-inspector" id="w3dInspector" aria-live="polite" aria-hidden="true"></aside>
      <aside class="w3d-cv-panel" id="w3dCvPanel" aria-label="Curriculum Vitae" data-interactive="true"></aside>

      <div class="w3d-subrail-wrap" id="w3dSubrailWrap">
        <button type="button" class="w3d-subrail-step" id="w3dSubrailPrev" aria-label="Previous item" title="Previous">‹</button>
        <div class="w3d-subrail" id="w3dSubrail" data-interactive="true" aria-label="Quick navigation"></div>
        <button type="button" class="w3d-subrail-step" id="w3dSubrailNext" aria-label="Next item" title="Next">›</button>
      </div>

      <div class="w3d-avatar-bubble" id="w3dAvatarBubble" role="status" aria-live="polite" aria-hidden="true">Stop clicking me!</div>
      <div class="w3d-tooltip" id="w3dTooltip" aria-hidden="true"></div>

      <div class="w3d-dock-wrap">
        <nav class="w3d-dock" aria-label="3D Observatory zones">
          ${ZONES.map(z => {
            const shortMap = { about: 'About', trajectory: 'Traj.', research: 'Res.', projects: 'Proj.', blog: 'Blog', cv: 'CV' };
            return `<button type="button" class="w3d-dock-btn" data-zone="${z.id}" title="Jump to ${esc(z.label)} (${z.key})"><span class="w3d-lbl-full">${esc(z.label)}</span><span class="w3d-lbl-short">${esc(shortMap[z.id] || z.label)}</span></button>`;
          }).join('')}
          <span class="w3d-dock-sep" aria-hidden="true"></span>
          <button type="button" class="w3d-dock-btn w3d-dock-util" id="w3dThemeBtn" aria-label="Switch studio palette" title="Switch studio palette (Obsidian / Alabaster)">Light</button>
          <button type="button" class="w3d-dock-btn w3d-dock-util" id="w3dResetBtn" aria-label="Reset camera" title="Reset camera (r)"><span class="w3d-lbl-full">Reset</span><span class="w3d-lbl-short" aria-hidden="true">↺</span></button>
        </nav>
      </div>
    </div>
  `;
  document.body.appendChild(root);

  const canvas = root.querySelector('#world3d-canvas');
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false,
    });
  } catch (err) {
    console.error('[3D mode] WebGL initialization failed:', err);
    root.innerHTML = `
      <div class="w3d-fallback">
        <div class="w3d-fallback-box">
          <h2>WebGL Unavailable</h2>
          <p>Your browser or device could not start a 3D WebGL context. You can continue exploring in Modern or Retro mode.</p>
          <button type="button" class="w3d-btn w3d-btn-primary" id="w3dFallbackExit">Switch to Modern Mode</button>
        </div>
      </div>
    `;
    root.querySelector('#w3dFallbackExit')?.addEventListener('click', () => {
      document.querySelector('.style-mode-btn[data-style-mode="modern"]')?.click();
    });
    activeInstance = {
      unmount: () => {
        root.remove();
        document.documentElement.classList.remove('theme-3d-hub');
      },
      setTheme: () => {},
      navigateZone: () => {},
    };
    return activeInstance;
  }

  const isMobileViewport = () => window.innerWidth <= 768;
  const maxDpr = () => (isMobileViewport() ? 1.5 : 2);
  cardTexAnisotropy = Math.min(16, renderer.capabilities.getMaxAnisotropy() || 8);
  steleTexScale = isMobileViewport() ? 1.25 : 1.75;
  galleryTexScale = isMobileViewport() ? 1.0 : 1.5;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr()));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.2, 260);

  let isAlt = isAltInit();
  renderer.toneMappingExposure = isAlt ? 1.02 : 1.06;
  let envRT = createStudioEnvironment(renderer, isAlt);
  scene.environment = envRT.texture;
  scene.background = new THREE.Color(getPalette(isAlt).bg);
  scene.fog = new THREE.FogExp2(getPalette(isAlt).fog, isAlt ? 0.0065 : 0.022);

  const ambientLight = new THREE.AmbientLight(getPalette(isAlt).ambientColor, getPalette(isAlt).ambientInt);
  const keyLight = new THREE.DirectionalLight(getPalette(isAlt).keyColor, getPalette(isAlt).keyInt);
  keyLight.position.set(11, 20, 14);
  keyLight.castShadow = true;
  const shadowSize = isMobileViewport() ? 1024 : 2048;
  keyLight.shadow.mapSize.set(shadowSize, shadowSize);
  keyLight.shadow.camera.near = 2;
  keyLight.shadow.camera.far = 65;
  keyLight.shadow.camera.left = -16;
  keyLight.shadow.camera.right = 16;
  keyLight.shadow.camera.top = 16;
  keyLight.shadow.camera.bottom = -16;
  keyLight.shadow.bias = -0.0004;
  scene.add(keyLight.target);

  const rimLight = new THREE.DirectionalLight(getPalette(isAlt).rimColor, getPalette(isAlt).rimInt);
  rimLight.position.set(-20, 12, -16);
  const fillLight = new THREE.DirectionalLight(getPalette(isAlt).fillColor, getPalette(isAlt).fillInt);
  fillLight.position.set(10, 8, -22);
  const tunnelHeadlight = new THREE.PointLight(0xf3f4f6, isAlt ? 0.4 : 1.35, 22, 1.5);
  tunnelHeadlight.position.set(0, 3.1, TUNNEL_START_Z + 2);
  scene.add(ambientLight, keyLight, rimLight, fillLight, tunnelHeadlight);

  const plateTextures = [];
  const clickable = [];
  const themeUpdaters = [];
  const disposableTex = [];

  // Clean, calm seamless matte studio floor (no sprawling floor map, grid, or campus rings)
  const floorMat = new THREE.MeshStandardMaterial({
    color: getPalette(isAlt).floor,
    roughness: 0.82,
    metalness: 0.08,
  });
  const floorMesh = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), floorMat);
  floorMesh.rotation.x = -Math.PI / 2;
  floorMesh.position.set(0, 0, -40);
  floorMesh.receiveShadow = true;
  scene.add(floorMesh);

  const ringMat = new THREE.MeshStandardMaterial({
    color: getPalette(isAlt).ringColor,
    roughness: 0.45,
    metalness: 0.55,
  });

  const plinthMat = new THREE.MeshStandardMaterial({
    color: getPalette(isAlt).plinth,
    roughness: 0.72,
    metalness: 0.22,
  });
  const walkwayMat = new THREE.MeshStandardMaterial({
    color: getPalette(isAlt).walkway,
    roughness: 0.65,
    metalness: 0.25,
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: getPalette(isAlt).frameTrim,
    emissive: getPalette(isAlt).frameTrim,
    emissiveIntensity: 0.55,
    roughness: 0.32,
    metalness: 0.55,
  });
  const metalMat = new THREE.MeshStandardMaterial({
    color: getPalette(isAlt).metal,
    roughness: 0.26,
    metalness: 0.84,
  });

  themeUpdaters.push((pal, alt) => {
    floorMat.color.setHex(pal.floor);
    walkwayMat.color.setHex(pal.walkway);
    ringMat.color.setHex(pal.ringColor);
    plinthMat.color.setHex(pal.plinth);
    trimMat.color.setHex(pal.frameTrim);
    trimMat.emissive.setHex(pal.frameTrim);
    trimMat.emissiveIntensity = alt ? 0.0 : 0.14;
    metalMat.color.setHex(pal.metal);
    tunnelHeadlight.intensity = alt ? 0.4 : 1.35;
  });

  // Minimalist matte gallery light pool grounding the central exhibition table
  const floorPoolCanvas = document.createElement('canvas');
  floorPoolCanvas.width = 256;
  floorPoolCanvas.height = 256;
  const fpCtx = floorPoolCanvas.getContext('2d');
  const fpGrad = fpCtx.createRadialGradient(128, 128, 16, 128, 128, 126);
  fpGrad.addColorStop(0.0, 'rgba(255, 255, 255, 0.14)');
  fpGrad.addColorStop(0.48, 'rgba(255, 255, 255, 0.05)');
  fpGrad.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
  fpCtx.fillStyle = fpGrad;
  fpCtx.fillRect(0, 0, 256, 256);
  const floorPoolTex = new THREE.CanvasTexture(floorPoolCanvas);
  floorPoolTex.colorSpace = THREE.SRGBColorSpace;
  disposableTex.push(floorPoolTex);
  const floorPoolMat = new THREE.MeshBasicMaterial({
    map: floorPoolTex,
    transparent: true,
    opacity: isAlt ? 0.0 : 0.72,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const floorPool = new THREE.Mesh(new THREE.PlaneGeometry(24, 24), floorPoolMat);
  floorPool.rotation.x = -Math.PI / 2;
  floorPool.position.set(0, 0.008, 0);
  scene.add(floorPool);

  themeUpdaters.push((pal, alt) => {
    floorPoolMat.opacity = alt ? 0.0 : 0.72;
    floorPool.visible = !alt;
    void pal;
  });
  floorPool.visible = !isAlt;

  // Barely perceptible atmospheric depth motes (restrained museum air)
  const particleCount = 120;
  const pPos = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    if (i < 70) {
      pPos[i * 3] = (Math.random() - 0.5) * 7;
      pPos[i * 3 + 1] = 0.7 + Math.random() * 4.0;
      pPos[i * 3 + 2] = TUNNEL_START_Z + 4 - Math.random() * 82;
    } else {
      pPos[i * 3] = (Math.random() - 0.5) * 65;
      pPos[i * 3 + 1] = 1.0 + Math.random() * 9;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 60;
    }
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const softTex = createSoftParticleTexture();
  disposableTex.push(softTex);
  const pMat = new THREE.PointsMaterial({
    color: getPalette(isAlt).particleColor,
    map: softTex,
    size: 0.11,
    transparent: true,
    opacity: isAlt ? 0.08 : 0.12,
    depthWrite: false,
    blending: THREE.NormalBlending,
  });
  const particles = new THREE.Points(pGeo, pMat);
  scene.add(particles);
  themeUpdaters.push((pal, alt) => {
    pMat.color.setHex(pal.particleColor);
    pMat.opacity = alt ? 0.08 : 0.12;
    pMat.needsUpdate = true;
  });

  function createPavilionPad(radius) {
    const g = new THREE.Group();
    const outer = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius + 0.35, 0.18, 64), plinthMat);
    outer.position.y = 0.09;
    outer.receiveShadow = true;
    const inner = new THREE.Mesh(new THREE.CylinderGeometry(radius - 0.45, radius - 0.35, 0.08, 64), walkwayMat);
    inner.position.y = 0.22;
    inner.receiveShadow = true;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(radius - 0.38, 0.024, 10, 96), ringMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.26;
    g.add(outer, inner, rim);
    return g;
  }

  // =========================================================================
  // STAGE: TRAJECTORY — Deep-Space Black-Hole Dive + Floor Gitflow Causeway
  // (No outer skeleton tunnel walls; surroundings progressively shift to space
  // with a luminous black hole horizon at the end of the path.)
  // =========================================================================
  const tunnelGroup = new THREE.Group();
  scene.add(tunnelGroup);

  const TUNNEL_END_Z = TUNNEL_START_Z - (TRAJECTORY_NODES.length - 1) * TUNNEL_STEP_Z;
  const TUNNEL_LEN = (TUNNEL_START_Z + 4) - (TUNNEL_END_Z - 8);
  const TUNNEL_MID_Z = ((TUNNEL_START_Z + 4) + (TUNNEL_END_Z - 8)) / 2;

  // Linear alpha-fade gradient so the causeway & rails dissolve seamlessly into the horizon
  function createLinearFadeAlphaMap(solidUntil = 0.25) {
    const c = document.createElement('canvas');
    c.width = 16;
    c.height = 512;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 0, c.height);
    g.addColorStop(0.0, '#000000');
    g.addColorStop(0.45, '#555555');
    g.addColorStop(Math.min(0.95, 1 - solidUntil), '#e0e0e0');
    g.addColorStop(1.0, '#ffffff');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, c.width, c.height);
    const t = new THREE.CanvasTexture(c);
    t.needsUpdate = true;
    return t;
  }
  const apronAlphaMap = createLinearFadeAlphaMap(0.08);
  disposableTex.push(apronAlphaMap);

  // Sleek floating causeway deck (no enclosing walls or box curbs)
  const deck = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.09, TUNNEL_LEN), walkwayMat);
  deck.position.set(0, 0.075, TUNNEL_MID_Z);
  deck.receiveShadow = true;
  tunnelGroup.add(deck);

  // Seamless dissolving extension apron beyond TU Wien so the floor never cuts off abruptly
  const APRON_LEN = 42;
  const deckApronMat = new THREE.MeshStandardMaterial({
    color: getPalette(isAlt).walkway,
    roughness: 0.65,
    metalness: 0.22,
    alphaMap: apronAlphaMap,
    transparent: true,
    opacity: 1,
    depthWrite: false,
  });
  const deckApron = new THREE.Mesh(new THREE.PlaneGeometry(5.6, APRON_LEN), deckApronMat);
  deckApron.rotation.x = -Math.PI / 2;
  deckApron.position.set(0, 0.121, (TUNNEL_END_Z - 8) - APRON_LEN / 2);
  tunnelGroup.add(deckApron);

  // Infinite rear highway entry apron + continuous dissolving side rails & lane guides
  const ENTRY_APRON_LEN = 110;
  function createEntryFadeAlphaMap() {
    const c = document.createElement('canvas');
    c.width = 16;
    c.height = 512;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 0, c.height);
    g.addColorStop(0.0, '#000000');
    g.addColorStop(0.22, '#555555');
    g.addColorStop(0.45, '#dedede');
    g.addColorStop(0.58, '#ffffff');
    g.addColorStop(1.0, '#ffffff');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, c.width, c.height);
    const t = new THREE.CanvasTexture(c);
    t.flipY = false;
    t.needsUpdate = true;
    return t;
  }
  const entryAlphaMap = createEntryFadeAlphaMap();
  disposableTex.push(entryAlphaMap);
  const entryApronMat = deckApronMat.clone();
  entryApronMat.alphaMap = entryAlphaMap;
  const entryApron = new THREE.Mesh(new THREE.PlaneGeometry(5.6, ENTRY_APRON_LEN), entryApronMat);
  entryApron.rotation.x = -Math.PI / 2;
  entryApron.position.set(0, 0.121, (TUNNEL_START_Z + 4) + ENTRY_APRON_LEN / 2);
  tunnelGroup.add(entryApron);
  themeUpdaters.push((pal) => entryApronMat.color.setHex(pal.walkway));

  [-2.8, 2.8].forEach(cx => {
    const edgeStrip = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.02, TUNNEL_LEN), metalMat);
    edgeStrip.position.set(cx, 0.125, TUNNEL_MID_Z);
    tunnelGroup.add(edgeStrip);
    const edgeFadeMat = new THREE.MeshBasicMaterial({
      color: getPalette(isAlt).metal,
      alphaMap: apronAlphaMap,
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
    });
    const edgeFade = new THREE.Mesh(new THREE.PlaneGeometry(0.04, APRON_LEN), edgeFadeMat);
    edgeFade.rotation.x = -Math.PI / 2;
    edgeFade.position.set(cx, 0.123, (TUNNEL_END_Z - 8) - APRON_LEN / 2);
    tunnelGroup.add(edgeFade);

    const entryEdgeMat = new THREE.MeshBasicMaterial({
      color: getPalette(isAlt).metal,
      alphaMap: entryAlphaMap,
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
    });
    const entryEdge = new THREE.Mesh(new THREE.PlaneGeometry(0.04, ENTRY_APRON_LEN), entryEdgeMat);
    entryEdge.rotation.x = -Math.PI / 2;
    entryEdge.position.set(cx, 0.123, (TUNNEL_START_Z + 4) + ENTRY_APRON_LEN / 2);
    tunnelGroup.add(entryEdge);
    themeUpdaters.push((pal) => {
      edgeFadeMat.color.setHex(pal.metal);
      entryEdgeMat.color.setHex(pal.metal);
    });
  });

  // Clean flat floor surface (no center strip cutting down lane 2)
  // Parallel inlaid Gitflow lane header decal right at the tunnel entrance
  const FLOOR_DECK_TOP = 0.12;
  const LANE_X = {
    0: -1.48,  // education (leftmost, matching 2D Git timeline)
    1: -0.74,  // work
    2: 0.0,    // checkouts
    3: 0.74,   // side-quest (Uniforce)
    4: 1.48,   // side-quest (MedUni Vienna)
  };
  const LANE_XY = {
    0: [LANE_X[0], FLOOR_DECK_TOP],
    1: [LANE_X[1], FLOOR_DECK_TOP],
    2: [LANE_X[2], FLOOR_DECK_TOP],
    3: [LANE_X[3], FLOOR_DECK_TOP],
    4: [LANE_X[4], FLOOR_DECK_TOP],
  };

  function createFloorLegendTexture(pal) {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 128;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, c.width, c.height);
    const cols = [
      { label: 'EDU', x: LANE_X[0], col: pal.laneHex.education },
      { label: 'WORK', x: LANE_X[1], col: pal.laneHex.work },
      { label: 'SUB', x: LANE_X[2], col: pal.laneHex.branch },
      { label: 'QUEST', x: (LANE_X[3] + LANE_X[4]) / 2, col: pal.laneHex.quest },
    ];
    ctx.font = `700 32px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    cols.forEach(item => {
      const px = ((item.x + 2.4) / 4.8) * c.width;
      ctx.fillStyle = item.col;
      ctx.fillText(item.label, px, 64);
    });
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = cardTexAnisotropy;
    return t;
  }

  let floorLegendTex = createFloorLegendTexture(getPalette(isAlt));
  const floorLegendMat = new THREE.MeshBasicMaterial({
    map: floorLegendTex,
    transparent: true,
    opacity: 0.9,
    depthWrite: false,
  });
  const floorLegend = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 0.6), floorLegendMat);
  floorLegend.rotation.x = -Math.PI / 2;
  floorLegend.position.set(0, FLOOR_DECK_TOP + 0.018, TUNNEL_START_Z + 1.85);
  tunnelGroup.add(floorLegend);

  // Subtle floor rail guide lines along all 5 Gitflow tracks (continuing seamlessly back down the entry highway)
  const guideMat = new THREE.MeshBasicMaterial({
    color: getPalette(isAlt).ringColor,
    transparent: true,
    opacity: 0.35,
  });
  const entryGuideMat = new THREE.MeshBasicMaterial({
    color: getPalette(isAlt).ringColor,
    alphaMap: entryAlphaMap,
    transparent: true,
    opacity: 0.35,
    depthWrite: false,
  });
  const guideGeo = new THREE.BoxGeometry(0.022, 0.006, TUNNEL_LEN - 2.6);
  const entryGuideGeo = new THREE.PlaneGeometry(0.024, ENTRY_APRON_LEN + 2.6);
  [0, 1, 2, 3, 4].forEach(laneIdx => {
    const gMesh = new THREE.Mesh(guideGeo, guideMat);
    gMesh.position.set(LANE_X[laneIdx], FLOOR_DECK_TOP + 0.004, TUNNEL_MID_Z - 0.6);
    tunnelGroup.add(gMesh);

    const egMesh = new THREE.Mesh(entryGuideGeo, entryGuideMat);
    egMesh.rotation.x = -Math.PI / 2;
    egMesh.position.set(LANE_X[laneIdx], FLOOR_DECK_TOP + 0.005, (TUNNEL_START_Z + 2.7) + (ENTRY_APRON_LEN + 2.6) / 2);
    tunnelGroup.add(egMesh);
  });

  // ---- Deep-Space Surroundings: Starfield, Infall Streaks & Faint Gravitational Waves ----
  const starCount = 1200;
  const sPos = new Float32Array(starCount * 3);
  const sCol = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const ang = Math.random() * Math.PI * 2;
    const rad = 8.5 + Math.pow(Math.random(), 0.72) * 52;
    const z = TUNNEL_START_Z + 82 - Math.random() * 200;
    sPos[i * 3] = Math.cos(ang) * rad;
    sPos[i * 3 + 1] = 2.4 + Math.sin(ang) * rad * 0.78;
    sPos[i * 3 + 2] = z;
    const tint = 0.72 + Math.random() * 0.28;
    const warm = Math.random() < 0.28 ? 1.0 : 0.92;
    sCol[i * 3] = tint * warm;
    sCol[i * 3 + 1] = tint * (warm > 0.95 ? 0.95 : 0.96);
    sCol[i * 3 + 2] = tint * (warm > 0.95 ? 0.86 : 1.0);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(sCol, 3));
  const starMat = new THREE.PointsMaterial({
    size: 0.28,
    map: softTex,
    color: isAlt ? 0x4b5563 : 0xffffff,
    vertexColors: true,
    transparent: true,
    opacity: isAlt ? 0.14 : 0.72,
    depthWrite: false,
    blending: isAlt ? THREE.NormalBlending : THREE.AdditiveBlending,
  });
  const starField = new THREE.Points(starGeo, starMat);
  tunnelGroup.add(starField);

  // Subtle elongated infall streaks emphasizing forward depth into the singularity
  const streakCount = 100;
  const stPos = new Float32Array(streakCount * 6);
  const stBase = [];
  for (let i = 0; i < streakCount; i++) {
    const ang = Math.random() * Math.PI * 2;
    const rad = 5.4 + Math.random() * 18;
    const z0 = TUNNEL_START_Z + 72 - Math.random() * 176;
    const len = 1.6 + Math.random() * 3.8;
    const x = Math.cos(ang) * rad;
    const y = 2.2 + Math.sin(ang) * rad * 0.65;
    stPos[i * 6] = x; stPos[i * 6 + 1] = y; stPos[i * 6 + 2] = z0;
    stPos[i * 6 + 3] = x; stPos[i * 6 + 4] = y; stPos[i * 6 + 5] = z0 - len;
    stBase.push({ x, y, z0, len, speed: 5 + Math.random() * 9 });
  }
  const streakGeo = new THREE.BufferGeometry();
  streakGeo.setAttribute('position', new THREE.BufferAttribute(stPos, 3));
  const streakMat = new THREE.LineBasicMaterial({
    color: isAlt ? 0x64748b : 0xe6edf8,
    transparent: true,
    opacity: isAlt ? 0.05 : 0.14,
    depthWrite: false,
    blending: isAlt ? THREE.NormalBlending : THREE.AdditiveBlending,
  });
  const streakField = new THREE.LineSegments(streakGeo, streakMat);
  tunnelGroup.add(streakField);

  // Ethereal wide gravitational curvature rings (distant space ripples, NOT skeleton ribs)
  const gravRipples = [];
  for (let i = 0; i < 4; i++) {
    const rMat = new THREE.MeshBasicMaterial({
      color: isAlt ? 0x64748b : 0xf4e8d2,
      transparent: true,
      opacity: isAlt ? 0.035 : 0.045,
      depthWrite: false,
      blending: isAlt ? THREE.NormalBlending : THREE.AdditiveBlending,
    });
    const rMesh = new THREE.Mesh(new THREE.TorusGeometry(11 + i * 3.2, 0.04, 8, 96), rMat);
    rMesh.position.set(0, 2.8, TUNNEL_START_Z - 14 - i * 19);
    tunnelGroup.add(rMesh);
    gravRipples.push({ mesh: rMesh, mat: rMat, baseScale: 1, phase: i * 1.4 });
  }

  // Soft feathered approach cloud bank for airplane-like fly-in descent onto Trajectory
  const approachClouds = [];
  function createCloudWispTexture() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    const g1 = ctx.createRadialGradient(128, 128, 10, 128, 128, 120);
    g1.addColorStop(0.0, 'rgba(255,255,255,0.68)');
    g1.addColorStop(0.42, 'rgba(232,238,248,0.28)');
    g1.addColorStop(0.78, 'rgba(232,238,248,0.06)');
    g1.addColorStop(1.0, 'rgba(255,255,255,0.0)');
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, 256, 256);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }
  const cloudTex = createCloudWispTexture();
  disposableTex.push(cloudTex);
  for (let i = 0; i < 26; i++) {
    const cMat = new THREE.SpriteMaterial({
      map: cloudTex,
      color: isAlt ? 0xf7f6f2 : 0xcad4e4,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    const sp = new THREE.Sprite(cMat);
    const side = i % 2 === 0 ? -1 : 1;
    const nearBand = i < 12;
    const spreadX = side * (nearBand ? (1.0 + Math.random() * 8.5) : (2.2 + Math.random() * 11.0));
    const y = nearBand ? (3.2 + Math.random() * 7.8) : (1.8 + Math.random() * 5.6);
    const z = TUNNEL_START_Z + 38 - i * 2.8 - Math.random() * 2.4;
    sp.position.set(spreadX, y, z);
    const sw = nearBand ? (16 + Math.random() * 18) : (12 + Math.random() * 14);
    sp.scale.set(sw, sw * 0.46, 1);
    sp.visible = false;
    tunnelGroup.add(sp);
    approachClouds.push({ sprite: sp, mat: cMat, baseX: spreadX, baseY: y });
  }

  // ---- Seamless Architectural Horizon Meridian (replaces Saturn-like black-hole planet) ----
  const horizonZ = TUNNEL_END_Z - 42;
  const eventHorizonGroup = new THREE.Group();
  eventHorizonGroup.position.set(0, 2.4, horizonZ);
  tunnelGroup.add(eventHorizonGroup);

  function createHorizonGlowTexture(lightMode) {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(256, 256, 12, 256, 256, 252);
    if (lightMode) {
      g.addColorStop(0.0, 'rgba(244, 242, 236, 0.72)');
      g.addColorStop(0.38, 'rgba(202, 206, 214, 0.36)');
      g.addColorStop(0.72, 'rgba(164, 170, 180, 0.1)');
      g.addColorStop(1.0, 'rgba(164, 170, 180, 0.0)');
    } else {
      g.addColorStop(0.0, 'rgba(248, 246, 240, 0.62)');
      g.addColorStop(0.2, 'rgba(218, 224, 236, 0.30)');
      g.addColorStop(0.48, 'rgba(130, 146, 174, 0.10)');
      g.addColorStop(0.78, 'rgba(56, 68, 92, 0.025)');
      g.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
    }
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 512);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }
  const horizonGlowTexDark = createHorizonGlowTexture(false);
  const horizonGlowTexLight = createHorizonGlowTexture(true);
  disposableTex.push(horizonGlowTexDark, horizonGlowTexLight);

  const horizonGlowMat = new THREE.SpriteMaterial({
    map: isAlt ? horizonGlowTexLight : horizonGlowTexDark,
    transparent: true,
    opacity: isAlt ? 0.9 : 0.72,
    depthWrite: false,
    blending: isAlt ? THREE.NormalBlending : THREE.AdditiveBlending,
  });
  const horizonGlow = new THREE.Sprite(horizonGlowMat);
  horizonGlow.scale.set(42, 26, 1);
  horizonGlow.position.set(0, 0.6, -2.0);
  eventHorizonGroup.add(horizonGlow);

  // Subtle architectural meridian arcs framing the vanishing point (open horizon, not a planet)
  const meridianRings = [];
  const meridianRadii = [5.2, 8.8, 13.4];
  meridianRadii.forEach((rad, i) => {
    const mMat = new THREE.MeshBasicMaterial({
      color: isAlt ? 0x64748b : 0xdce4f2,
      transparent: true,
      opacity: isAlt ? (0.14 - i * 0.03) : (0.13 - i * 0.028),
      depthWrite: false,
      blending: isAlt ? THREE.NormalBlending : THREE.AdditiveBlending,
    });
    const arc = new THREE.Mesh(new THREE.TorusGeometry(rad, 0.022 + (i === 0 ? 0.012 : 0), 8, 128), mMat);
    arc.position.set(0, 0.4, i * -2.6);
    eventHorizonGroup.add(arc);
    meridianRings.push({ mesh: arc, mat: mMat, baseOpacity: isAlt ? (0.14 - i * 0.03) : (0.13 - i * 0.028) });
  });

  // Delicate horizontal horizon line stretching across the distance
  const horizonLineMat = new THREE.MeshBasicMaterial({
    color: isAlt ? 0x64748b : 0xe4e9f2,
    transparent: true,
    opacity: isAlt ? 0.16 : 0.14,
    depthWrite: false,
  });
  const horizonLine = new THREE.Mesh(new THREE.PlaneGeometry(58, 0.045), horizonLineMat);
  horizonLine.position.set(0, -2.26, -0.5);
  eventHorizonGroup.add(horizonLine);

  // Subtle cool-ivory light receding along the causeway floor
  const horizonLight = new THREE.PointLight(0xeef2f8, isAlt ? 0.35 : 1.15, 65, 1.3);
  horizonLight.position.set(0, 3.2, TUNNEL_END_Z - 6);
  tunnelGroup.add(horizonLight);

  themeUpdaters.push((pal, alt) => {
    deckApronMat.color.setHex(pal.walkway);
    guideMat.color.setHex(pal.ringColor);
    entryGuideMat.color.setHex(pal.ringColor);
    const nextLegend = createFloorLegendTexture(pal);
    floorLegendMat.map = nextLegend;
    floorLegendMat.needsUpdate = true;
    floorLegendTex.dispose();
    floorLegendTex = nextLegend;

    horizonGlowMat.map = alt ? horizonGlowTexLight : horizonGlowTexDark;
    horizonGlowMat.blending = alt ? THREE.NormalBlending : THREE.AdditiveBlending;
    horizonGlowMat.needsUpdate = true;
    meridianRings.forEach((mr, i) => {
      mr.baseOpacity = alt ? (0.14 - i * 0.03) : (0.13 - i * 0.028);
      mr.mat.color.setHex(alt ? 0x64748b : 0xdce4f2);
      mr.mat.opacity = mr.baseOpacity;
      mr.mat.blending = alt ? THREE.NormalBlending : THREE.AdditiveBlending;
      mr.mat.needsUpdate = true;
    });
    horizonLineMat.color.setHex(alt ? 0x64748b : 0xe4e9f2);
    horizonLineMat.opacity = alt ? 0.16 : 0.14;

    starMat.blending = alt ? THREE.NormalBlending : THREE.AdditiveBlending;
    starMat.color.setHex(alt ? 0x4b5563 : 0xffffff);
    starMat.needsUpdate = true;
    streakMat.blending = alt ? THREE.NormalBlending : THREE.AdditiveBlending;
    streakMat.color.setHex(alt ? 0x64748b : 0xe6edf8);
    streakMat.needsUpdate = true;
    gravRipples.forEach(gr => {
      gr.mat.color.setHex(alt ? 0x64748b : 0xdce4f2);
      gr.mat.blending = alt ? THREE.NormalBlending : THREE.AdditiveBlending;
      gr.mat.needsUpdate = true;
    });
  });

  const milestoneZ = (order) => TUNNEL_START_Z - order * TUNNEL_STEP_Z;
  const floorPt = (order, lane) => new THREE.Vector3(LANE_X[lane] ?? LANE_X[0], 0, milestoneZ(order));

  // Smooth flat inlaid Gitflow tracks on the gallery floor (exact 1:1 topology with index.html)
  const tunnelRailMeshes = [];
  function addFloorRail(curve, group, radius = 0.052) {
    const c = getPalette(isAlt).lanes[group] || 0x4e9e82;
    const mat = new THREE.MeshStandardMaterial({
      color: c,
      emissive: c,
      emissiveIntensity: 0.14,
      roughness: 0.36,
      metalness: 0.34,
      transparent: true,
      opacity: 0.94,
    });
    const segs = Math.max(24, Math.ceil(curve.getLength() * 5));
    const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, segs, radius, 12, false), mat);
    mesh.scale.y = 0.28;
    mesh.position.y = FLOOR_DECK_TOP + 0.014;
    tunnelGroup.add(mesh);
    tunnelRailMeshes.push({ mesh, mat, group });
  }

  function addFloorBranch(o1, l1, o2, l2, group, radius = 0.044) {
    const p1 = floorPt(o1, l1);
    const p2 = floorPt(o2, l2);
    const dz = p2.z - p1.z;
    const curve = new THREE.CubicBezierCurve3(
      p1,
      new THREE.Vector3(p1.x, 0, p1.z + dz * 0.56),
      new THREE.Vector3(p2.x, 0, p2.z - dz * 0.56),
      p2,
    );
    addFloorRail(curve, group, radius);
  }

  function addFloorStraight(o1, l1, o2, l2, group, radius = 0.056) {
    addFloorRail(new THREE.LineCurve3(floorPt(o1, l1), floorPt(o2, l2)), group, radius);
  }

  function addFloorArrow(order, lane, group) {
    const c = getPalette(isAlt).lanes[group] || 0x4e9e82;
    const mat = new THREE.MeshStandardMaterial({
      color: c,
      emissive: c,
      emissiveIntensity: 0.18,
      roughness: 0.35,
      metalness: 0.35,
      transparent: true,
      opacity: 0.95,
    });
    const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.145, 0.36, 3), mat);
    arrow.rotation.x = -Math.PI / 2;
    arrow.scale.z = 0.28;
    arrow.position.set(LANE_X[lane], FLOOR_DECK_TOP + 0.02, milestoneZ(order));
    tunnelGroup.add(arrow);
    tunnelRailMeshes.push({ mesh: arrow, mat, group });
  }

  const mergeDotSepGeo = new THREE.CylinderGeometry(0.135, 0.135, 0.016, 24);
  const mergeDotGeo = new THREE.CylinderGeometry(0.095, 0.105, 0.036, 24);
  const sepRingMats = [];
  function addFloorMergeDot(order, lane, group) {
    const c = getPalette(isAlt).lanes[group] || 0x4e9e82;
    const sepMat = new THREE.MeshStandardMaterial({ color: getPalette(isAlt).walkway, roughness: 0.7 });
    const sep = new THREE.Mesh(mergeDotSepGeo, sepMat);
    sep.position.set(LANE_X[lane], FLOOR_DECK_TOP + 0.009, milestoneZ(order));
    tunnelGroup.add(sep);
    sepRingMats.push(sepMat);

    const mat = new THREE.MeshStandardMaterial({
      color: c,
      emissive: c,
      emissiveIntensity: 0.18,
      roughness: 0.34,
      metalness: 0.3,
      transparent: true,
      opacity: 0.96,
    });
    const dot = new THREE.Mesh(mergeDotGeo, mat);
    dot.position.set(LANE_X[lane], FLOOR_DECK_TOP + 0.02, milestoneZ(order));
    tunnelGroup.add(dot);
    tunnelRailMeshes.push({ mesh: dot, mat, group });
  }

  // 1. Education main trunk (lane 0): continuous entry highway -> n14 (0) -> n13 (1) -> n9 (5) -> n7 (7) -> n1 (13)
  const eduEntryMat = new THREE.MeshBasicMaterial({
    color: getPalette(isAlt).lanes.education,
    alphaMap: entryAlphaMap,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
  });
  const eduEntryLen = ENTRY_APRON_LEN + 3;
  const eduEntryMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.095, eduEntryLen), eduEntryMat);
  eduEntryMesh.rotation.x = -Math.PI / 2;
  eduEntryMesh.position.set(LANE_X[0], FLOOR_DECK_TOP + 0.011, milestoneZ(-0.2) + eduEntryLen / 2);
  tunnelGroup.add(eduEntryMesh);
  themeUpdaters.push((pal) => eduEntryMat.color.setHex(pal.lanes.education));
  addFloorStraight(-0.2, 0, 13.7, 0, 'education', 0.058);
  addFloorArrow(13.86, 0, 'education');

  // 2. Mandatory Military Service (lane 2): fork n13 (1) -> n12 (2) -> merge into lane 0 at 2.48
  addFloorBranch(1, 0, 2, 2, 'branch', 0.044);
  addFloorBranch(2, 2, 2.48, 0, 'branch', 0.044);
  addFloorMergeDot(2.48, 0, 'branch');

  // 3. UIUC Exchange Semester (lane 2): fork lane 0 (2.66) -> n11 (3) -> merge into lane 0 at 3.52
  addFloorBranch(2.66, 0, 3, 2, 'branch', 0.044);
  addFloorBranch(3, 2, 3.52, 0, 'branch', 0.044);
  addFloorMergeDot(3.52, 0, 'branch');

  // 4. AAU Tutor in Econometrics (lane 1): fork lane 0 (3.68) -> n10 (4) -> merge into lane 0 at 4.52
  addFloorBranch(3.68, 0, 4, 1, 'work', 0.044);
  addFloorBranch(4, 1, 4.52, 0, 'work', 0.044);
  addFloorMergeDot(4.52, 0, 'work');

  // 5. Continuous work trunk (lane 1): fork n7 (7) -> n6 (8) -> n4 (9) -> n3 (11) -> n2 (12) -> n0 (14) -> arrow
  addFloorBranch(7, 0, 8, 1, 'work', 0.052);
  addFloorStraight(8, 1, 14.7, 1, 'work', 0.056);
  addFloorArrow(14.86, 1, 'work');

  // Continuation tracks beyond TU Wien / Tech+IP dissolving into the open horizon ahead
  [
    { lane: 0, group: 'education', fromOrder: 13.88 },
    { lane: 1, group: 'work', fromOrder: 14.88 },
  ].forEach(({ lane, group, fromOrder }) => {
    const extMat = new THREE.MeshBasicMaterial({
      color: getPalette(isAlt).lanes[group],
      alphaMap: apronAlphaMap,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    });
    const extLen = APRON_LEN + 6;
    const extMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.048, extLen), extMat);
    extMesh.rotation.x = -Math.PI / 2;
    extMesh.position.set(LANE_X[lane], FLOOR_DECK_TOP + 0.008, milestoneZ(fromOrder) - extLen / 2);
    tunnelGroup.add(extMesh);
    themeUpdaters.push((pal) => extMat.color.setHex(pal.lanes[group]));
  });

  // 6. Uniforce Consulting side-quest (lane 3): fork lane 0 (5.55) -> n8 (6) -> straight -> merge into lane 0 at 9.48
  addFloorBranch(5.55, 0, 6, 3, 'quest', 0.042);
  addFloorStraight(6, 3, 9, 3, 'quest', 0.042);
  addFloorBranch(9, 3, 9.48, 0, 'quest', 0.042);
  addFloorMergeDot(9.48, 0, 'quest');

  // 7. MedUni Vienna Research Internship side-quest (lane 4): fork lane 0 (8.22) -> land (8.78) -> n5 (10) -> merge into lane 0 at 11.48
  addFloorBranch(8.22, 0, 8.78, 4, 'quest', 0.042);
  addFloorStraight(8.78, 4, 11, 4, 'quest', 0.042);
  addFloorBranch(11, 4, 11.48, 0, 'quest', 0.042);
  addFloorMergeDot(11.48, 0, 'quest');

  // Build 14 Floor Commit Nodes + Flanking Museum Steles with Horizontal Floor Bridges
  const tunnelGates = [];
  const puckSepGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.018, 32);
  const puckGeo = new THREE.CylinderGeometry(0.175, 0.19, 0.05, 32);
  const baseDiscGeo = new THREE.CylinderGeometry(0.11, 0.135, 0.024, 24);
  const stelePostGeo = new THREE.CylinderGeometry(0.019, 0.026, 1.38, 16);
  const steleGlassGeo = new THREE.BoxGeometry(1.76, 1.24, 0.034);
  const steleEdgeGeo = new THREE.EdgesGeometry(steleGlassGeo);
  const steleFaceGeo = new THREE.PlaneGeometry(1.68, 1.16);
  const steleGlassBaseMat = new THREE.MeshPhysicalMaterial({
    color: isAlt ? 0xffffff : 0x9ab0ca,
    transparent: true,
    opacity: isAlt ? 0.28 : 0.20,
    roughness: 0.14,
    metalness: 0.08,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    reflectivity: 0.9,
    depthWrite: false,
  });

  TRAJECTORY_NODES.forEach((node, idx) => {
    const z = milestoneZ(node.order);
    const lx = LANE_X[node.lane] ?? LANE_X[0];
    const colorHex = getPalette(isAlt).lanes[node.group] || 0x4e9e82;
    // Left flank = education + military checkout (6 nodes); right flank = work + UIUC + side-quests (8 nodes)
    const isRight = node.lane === 1 || node.lane === 3 || node.lane === 4 || node.id === 'n11';
    const steleX = isRight ? 2.04 : -2.04;

    const gateGroup = new THREE.Group();
    gateGroup.position.set(0, 0, z);
    tunnelGroup.add(gateGroup);

    // Horizontal inlaid floor bridge linking the exact commit node puck straight to its stele stanchion
    const bridgeLen = Math.abs(steleX - lx);
    const bridgeMat = new THREE.MeshStandardMaterial({
      color: colorHex,
      emissive: colorHex,
      emissiveIntensity: 0.1,
      roughness: 0.45,
      metalness: 0.3,
      transparent: true,
      opacity: 0.65,
    });
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(bridgeLen, 0.014, 0.044), bridgeMat);
    bridge.position.set((lx + steleX) / 2, FLOOR_DECK_TOP + 0.008, 0);
    gateGroup.add(bridge);

    // Negative-space ring around floor commit puck
    const sepMat = new THREE.MeshStandardMaterial({ color: getPalette(isAlt).walkway, roughness: 0.7, transparent: true, opacity: 1 });
    const sepRing = new THREE.Mesh(puckSepGeo, sepMat);
    sepRing.position.set(lx, FLOOR_DECK_TOP + 0.01, 0);
    gateGroup.add(sepRing);
    sepRingMats.push(sepMat);

    // Clickable commit node puck right on the floor Gitflow rail
    const markerMat = new THREE.MeshStandardMaterial({
      color: colorHex,
      emissive: colorHex,
      emissiveIntensity: 0.18,
      roughness: 0.32,
      metalness: 0.3,
      transparent: true,
      opacity: 1,
    });
    const marker = new THREE.Mesh(puckGeo, markerMat);
    marker.position.set(lx, FLOOR_DECK_TOP + 0.026, 0);
    marker.castShadow = true;
    marker.userData = {
      interactive: true,
      kind: 'trajectory',
      index: idx,
      node,
      group: node.group,
      title: node.title,
      kicker: `${node.institution} · ${node.date}`,
    };
    gateGroup.add(marker);
    clickable.push(marker);

    // Grounded Architectural Flippable Stele Pylon flanking the central floor map
    const plate = createTunnelMilestoneTexture({
      node,
      index: idx,
      total: TRAJECTORY_NODES.length,
      getPal: () => getPalette(isAlt),
    });
    const backPlate = createTunnelBackTexture({
      node,
      index: idx,
      total: TRAJECTORY_NODES.length,
      getPal: () => getPalette(isAlt),
    });
    plateTextures.push(plate, backPlate);

    const steleGroup = new THREE.Group();
    const steleY = 2.02;
    const baseYaw = isRight ? -0.32 : 0.32;
    steleGroup.position.set(steleX, steleY, 0);
    steleGroup.rotation.y = baseYaw;

    const steleMetalMat = metalMat.clone();
    steleMetalMat.transparent = true;
    steleMetalMat.opacity = 1;

    const baseDisc = new THREE.Mesh(baseDiscGeo, steleMetalMat);
    baseDisc.position.set(steleX, FLOOR_DECK_TOP + 0.012, 0);
    baseDisc.receiveShadow = true;
    gateGroup.add(baseDisc);

    const post = new THREE.Mesh(stelePostGeo, steleMetalMat);
    post.position.set(steleX, FLOOR_DECK_TOP + 0.71, 0);
    post.castShadow = true;
    gateGroup.add(post);

    // Translucent frosted architectural glass slab + delicate specular hairline rim
    const steleHousingMat = steleGlassBaseMat.clone();
    const steleBaseGlassOp = isAlt ? 0.28 : 0.20;
    steleHousingMat.opacity = steleBaseGlassOp;

    const steleHousing = new THREE.Mesh(steleGlassGeo, steleHousingMat);
    steleHousing.castShadow = false;
    steleHousing.renderOrder = 1;
    steleGroup.add(steleHousing);

    const steleEdgeMat = new THREE.LineBasicMaterial({
      color: isAlt ? 0x8f98a6 : 0xdce4f0,
      transparent: true,
      opacity: isAlt ? 0.42 : 0.38,
      depthWrite: false,
    });
    const steleEdgeLines = new THREE.LineSegments(steleEdgeGeo, steleEdgeMat);
    steleEdgeLines.renderOrder = 2;
    steleGroup.add(steleEdgeLines);

    const steleFaceMat = new THREE.MeshBasicMaterial({
      map: plate.texture,
      color: isAlt ? 0xffffff : 0xeef1f6,
      transparent: true,
      opacity: 1,
      depthWrite: true,
      toneMapped: false,
    });
    const steleFace = new THREE.Mesh(steleFaceGeo, steleFaceMat);
    steleFace.position.z = 0.026;
    steleFace.renderOrder = 3;
    steleFace.receiveShadow = false;
    steleFace.userData = {
      interactive: true,
      kind: 'trajectory',
      part: 'stele',
      index: idx,
      node,
      group: node.group,
      title: node.title,
      kicker: `${node.institution} · ${node.date}`,
    };
    steleGroup.add(steleFace);
    clickable.push(steleFace);

    const steleBackMat = new THREE.MeshBasicMaterial({
      map: backPlate.texture,
      color: isAlt ? 0xffffff : 0xeef1f6,
      transparent: true,
      opacity: 1,
      depthWrite: true,
      toneMapped: false,
    });
    const steleBack = new THREE.Mesh(steleFaceGeo, steleBackMat);
    steleBack.position.z = -0.026;
    steleBack.rotation.y = Math.PI;
    steleBack.renderOrder = 3;
    steleBack.receiveShadow = false;
    steleBack.userData = {
      interactive: true,
      kind: 'trajectory',
      part: 'stele',
      index: idx,
      node,
      group: node.group,
      title: node.title,
      kicker: `${node.institution} · ${node.date}`,
    };
    steleGroup.add(steleBack);
    clickable.push(steleBack);

    gateGroup.add(steleGroup);
    tunnelGates.push({
      idx,
      node,
      gateGroup,
      bridgeMat,
      sepMat,
      marker,
      markerMat,
      steleGroup,
      steleMetalMat,
      steleHousingMat,
      steleEdgeMat,
      steleFaceMat,
      steleBackMat,
      baseYaw,
      flipDir: isRight ? -1 : 1,
      flipped: false,
      flipProgress: 0,
      baseY: FLOOR_DECK_TOP + 0.026,
      baseSteleY: steleY,
    });
  });

  themeUpdaters.push((pal, alt) => {
    steleGlassBaseMat.color.setHex(alt ? 0xffffff : 0x9ab0ca);
    sepRingMats.forEach(m => m.color.setHex(pal.walkway));
    tunnelRailMeshes.forEach(item => {
      const c = pal.lanes[item.group] || 0x4e9e82;
      item.mat.color.setHex(c);
      item.mat.emissive.setHex(c);
    });
    tunnelGates.forEach(g => {
      const c = pal.lanes[g.node.group] || 0x4e9e82;
      g.bridgeMat.color.setHex(c);
      g.bridgeMat.emissive.setHex(c);
      g.markerMat.color.setHex(c);
      g.markerMat.emissive.setHex(c);
      g.steleMetalMat.color.setHex(pal.metal);
      g.steleHousingMat.color.setHex(alt ? 0xffffff : 0x9ab0ca);
      g.steleEdgeMat.color.setHex(alt ? 0x8f98a6 : 0xdce4f0);
      g.steleFaceMat.color.setHex(alt ? 0xffffff : 0xeef1f6);
      g.steleBackMat.color.setHex(alt ? 0xffffff : 0xeef1f6);
    });
  });

  // =========================================================================
  // STAGE: ABOUT — Framed Stylized Cartoon Portrait Medallion + GLB Auto-Loader
  // Shares the exact same sculpted round table as Research/Projects/Blog/CV.
  // =========================================================================
  const TABLE_TOP_Y = 1.15;
  const ABOUT_REST_Y = 3.38;
  const ABOUT_LOW_Y = 1.92;
  const aboutGroup = new THREE.Group();
  aboutGroup.position.set(0, 0, 0);
  scene.add(aboutGroup);

  const aboutSculpture = new THREE.Group();
  aboutSculpture.position.set(0, ABOUT_REST_Y, 0);
  aboutGroup.add(aboutSculpture);

  // Subtle architectural stanchion anchoring the portrait medallion down to the exhibition table
  const aboutStemMat = metalMat.clone();
  aboutStemMat.transparent = true;
  aboutStemMat.opacity = 1;
  const aboutStem = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.032, 0.88, 16), aboutStemMat);
  aboutStem.position.set(0, TABLE_TOP_Y + 0.44, -0.12);
  aboutGroup.add(aboutStem);

  // Architectural brushed-metal armillary rings orbiting cleanly behind the portrait medallion
  const aboutRingMat = new THREE.MeshStandardMaterial({
    color: getPalette(isAlt).ringColor,
    roughness: 0.34,
    metalness: 0.72,
    transparent: true,
    opacity: isAlt ? 0.42 : 0.40,
  });
  const aboutRingOuter = new THREE.Mesh(new THREE.TorusGeometry(2.08, 0.014, 12, 128), aboutRingMat);
  aboutRingOuter.position.set(0, 0.16, -0.58);
  aboutRingOuter.rotation.set(0.06, -0.05, 0);
  aboutSculpture.add(aboutRingOuter);

  const aboutRingMid = new THREE.Mesh(new THREE.TorusGeometry(1.78, 0.011, 12, 96), aboutRingMat);
  aboutRingMid.position.set(0, 0.16, -0.78);
  aboutRingMid.rotation.set(0.10, 0.08, 0.25);
  aboutSculpture.add(aboutRingMid);

  // Minimalist matte causal-DAG satellite nodes behind the armillary halo
  const aboutDagGroup = new THREE.Group();
  aboutDagGroup.position.set(0, 0.16, -0.18);
  aboutSculpture.add(aboutDagGroup);
  const aboutNodeSpecs = [
    { pos: new THREE.Vector3(-1.84, 0.90, -0.48), r: 0.078, color: 0x4e9e82 },
    { pos: new THREE.Vector3( 1.72, 1.16, -0.62), r: 0.068, color: 0x5b84b8 },
    { pos: new THREE.Vector3( 1.96, -0.36, -0.42), r: 0.082, color: 0x8b78b3 },
    { pos: new THREE.Vector3(-1.66, -0.94, -0.56), r: 0.066, color: 0xb9934c },
    { pos: new THREE.Vector3( 0.54, 1.86, -0.72), r: 0.064, color: 0x8c95a3 },
    { pos: new THREE.Vector3(-0.68, -1.68, -0.52), r: 0.064, color: 0x4e9e82 },
  ];
  const aboutNodeMats = [];
  aboutNodeSpecs.forEach(ns => {
    const nm = new THREE.MeshStandardMaterial({
      color: ns.color,
      roughness: 0.38,
      metalness: 0.42,
      transparent: true,
      opacity: 1,
    });
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(ns.r, 24, 24), nm);
    sphere.position.copy(ns.pos);
    aboutDagGroup.add(sphere);
    aboutNodeMats.push(nm);
  });
  const aboutDagPairs = [[0, 4], [4, 1], [1, 2], [2, 5], [5, 3], [3, 0], [0, 1], [3, 2]];
  const aboutDagLineMat = new THREE.LineBasicMaterial({
    color: getPalette(isAlt).wireColor,
    transparent: true,
    opacity: isAlt ? 0.22 : 0.26,
  });
  aboutDagPairs.forEach(([ia, ib]) => {
    const lg = new THREE.BufferGeometry().setFromPoints([aboutNodeSpecs[ia].pos, aboutNodeSpecs[ib].pos]);
    aboutDagGroup.add(new THREE.Line(lg, aboutDagLineMat));
  });

  // Subtle grounded contact shadow / aura on the shared round tabletop right beneath the bust
  const plinthAuraCanvas = document.createElement('canvas');
  plinthAuraCanvas.width = 256;
  plinthAuraCanvas.height = 256;
  const plinthAuraCtx = plinthAuraCanvas.getContext('2d');
  const plinthAuraGrad = plinthAuraCtx.createRadialGradient(128, 128, 10, 128, 128, 120);
  plinthAuraGrad.addColorStop(0.0, 'rgba(17, 19, 24, 0.34)');
  plinthAuraGrad.addColorStop(0.55, 'rgba(17, 19, 24, 0.12)');
  plinthAuraGrad.addColorStop(1.0, 'rgba(17, 19, 24, 0.0)');
  plinthAuraCtx.fillStyle = plinthAuraGrad;
  plinthAuraCtx.fillRect(0, 0, 256, 256);
  const plinthAuraTex = new THREE.CanvasTexture(plinthAuraCanvas);
  disposableTex.push(plinthAuraTex);
  const plinthAuraMat = new THREE.MeshBasicMaterial({
    map: plinthAuraTex,
    transparent: true,
    opacity: isAlt ? 0.72 : 0.55,
    depthWrite: false,
  });
  const plinthAura = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 2.3), plinthAuraMat);
  plinthAura.rotation.x = -Math.PI / 2;
  plinthAura.position.set(0, TABLE_TOP_Y + 0.009, 0.0);
  aboutGroup.add(plinthAura);

  // Dynamic cheek/brow rim point light accentuating the 3D relief depth
  const avatarRimPoint = new THREE.PointLight(isAlt ? 0xffffff : 0xdde8ff, isAlt ? 0.42 : 0.85, 8.5, 1.4);
  avatarRimPoint.position.set(1.6, 3.1, 2.3);
  aboutGroup.add(avatarRimPoint);

  const avatarPivot = new THREE.Group();
  aboutSculpture.add(avatarPivot);

  const avatarMeta = {
    interactive: true,
    kind: 'about-portrait',
    title: PROFILE.name,
    kicker: 'Interactive Portrait',
  };

  // Lightweight invisible hitbox matching the circular medallion
  const avatarHitGeo = new THREE.CylinderGeometry(1.62, 1.62, 0.12, 32);
  avatarHitGeo.rotateX(Math.PI / 2);
  const avatarHitMesh = new THREE.Mesh(
    avatarHitGeo,
    new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      depthWrite: false,
      colorWrite: false,
    })
  );
  avatarHitMesh.position.set(0, 0.14, -0.12);
  avatarHitMesh.userData = avatarMeta;
  avatarPivot.add(avatarHitMesh);
  clickable.push(avatarHitMesh);

  // Framed circular editorial cartoon portrait medallion (crisp, fast, zero depth-mesh distortion)
  const avatarReliefGroup = new THREE.Group();
  avatarReliefGroup.position.set(0, 0.14, -0.12);
  avatarPivot.add(avatarReliefGroup);

  const PORTRAIT_R = 1.56;
  const portraitBackingMat = new THREE.MeshStandardMaterial({
    color: isAlt ? 0xe5e7eb : 0x16191f,
    roughness: 0.78,
    metalness: 0.12,
    transparent: true,
    opacity: 1,
  });
  const portraitRimGeo = new THREE.CylinderGeometry(PORTRAIT_R + 0.045, PORTRAIT_R + 0.045, 0.08, 72);
  portraitRimGeo.rotateX(Math.PI / 2);
  const portraitBezelMat = metalMat.clone();
  portraitBezelMat.transparent = true;
  portraitBezelMat.opacity = 1;
  const portraitDrum = new THREE.Mesh(portraitRimGeo, portraitBezelMat);
  portraitDrum.castShadow = true;
  portraitDrum.receiveShadow = true;
  avatarReliefGroup.add(portraitDrum);

  const portraitFrontBezel = new THREE.Mesh(new THREE.TorusGeometry(PORTRAIT_R + 0.028, 0.028, 16, 96), portraitBezelMat);
  portraitFrontBezel.position.z = 0.036;
  avatarReliefGroup.add(portraitFrontBezel);

  const portraitBackBezel = new THREE.Mesh(new THREE.TorusGeometry(PORTRAIT_R + 0.028, 0.024, 14, 96), portraitBezelMat);
  portraitBackBezel.position.z = -0.036;
  avatarReliefGroup.add(portraitBackBezel);

  const portraitBackDisc = new THREE.Mesh(new THREE.CircleGeometry(PORTRAIT_R, 72), portraitBackingMat);
  portraitBackDisc.rotation.y = Math.PI;
  portraitBackDisc.position.z = -0.043;
  avatarReliefGroup.add(portraitBackDisc);

  const texLoader = new THREE.TextureLoader();
  const avatarCartoonTex = texLoader.load('/assets/images/avatar/avatar-cartoon.webp?v=20261223b');
  avatarCartoonTex.colorSpace = THREE.SRGBColorSpace;
  avatarCartoonTex.anisotropy = 8;
  disposableTex.push(avatarCartoonTex);

  const avatarMat = new THREE.MeshStandardMaterial({
    map: avatarCartoonTex,
    emissive: 0xffffff,
    emissiveMap: avatarCartoonTex,
    emissiveIntensity: isAlt ? 0.14 : 0.24,
    roughness: 0.72,
    metalness: 0.0,
    transparent: true,
    opacity: 1,
  });
  const avatarGeo = new THREE.CircleGeometry(PORTRAIT_R, 72);
  const avatarReliefMesh = new THREE.Mesh(avatarGeo, avatarMat);
  avatarReliefMesh.position.z = 0.044;
  avatarReliefGroup.add(avatarReliefMesh);

  // Optional full 360° rigged GLB avatar auto-loader (only runs when ABOUT_AVATAR_GLB is set)
  let glbAvatarLoaded = false;
  let avatarMixer = null;
  let avatarHeadBone = null;
  let avatarNeckBone = null;
  let avatarHeadRestRot = null;
  let avatarNeckRestRot = null;
  const avatarBlinkTargets = [];
  let nextBlinkAt = 3.2;
  let blinkPhase = 0;

  if (typeof ABOUT_AVATAR_GLB === 'string' && ABOUT_AVATAR_GLB.trim()) {
    const gltfLoader = new GLTFLoader();
    gltfLoader.load(
      ABOUT_AVATAR_GLB.trim(),
      (gltf) => {
        if (isUnmounted) return;
        const model = gltf.scene;
        const box = new THREE.Box3().setFromObject(model);
        const size = new THREE.Vector3();
        box.getSize(size);
        const scaleFit = 3.15 / Math.max(0.01, size.y);
        model.scale.setScalar(scaleFit);
        box.setFromObject(model);
        const center = new THREE.Vector3();
        box.getCenter(center);
        model.position.x -= center.x;
        model.position.z -= center.z;
        model.position.y += (TABLE_TOP_Y - aboutSculpture.position.y) - box.min.y;
        model.traverse((node) => {
          if (node.isMesh) {
            node.castShadow = true;
            node.receiveShadow = true;
            if (node.morphTargetDictionary && node.morphTargetInfluences) {
              const lIdx = node.morphTargetDictionary.eyeBlinkLeft;
              const rIdx = node.morphTargetDictionary.eyeBlinkRight;
              if (typeof lIdx === 'number' || typeof rIdx === 'number') {
                avatarBlinkTargets.push({ mesh: node, lIdx, rIdx });
              }
            }
          }
          if (node.isBone) {
            if (/^Head$/i.test(node.name) || /mixamorigHead/i.test(node.name)) {
              avatarHeadBone = node;
              avatarHeadRestRot = node.rotation.clone();
            } else if (/^Neck$/i.test(node.name) || /mixamorigNeck/i.test(node.name)) {
              avatarNeckBone = node;
              avatarNeckRestRot = node.rotation.clone();
            }
          }
        });
        if (Array.isArray(gltf.animations) && gltf.animations.length > 0) {
          avatarMixer = new THREE.AnimationMixer(model);
          avatarMixer.clipAction(gltf.animations[0]).play();
        }
        avatarPivot.add(model);
        avatarReliefGroup.visible = false;
        glbAvatarLoaded = true;
      },
      undefined,
      (err) => {
        console.warn('[3D mode] Optional ABOUT_AVATAR_GLB could not load; keeping depth relief avatar.', err);
      }
    );
  }

  let avatarHoverBlend = 0;

  themeUpdaters.push((pal, alt) => {
    aboutRingMat.color.setHex(pal.ringColor);
    aboutRingMat.opacity = alt ? 0.46 : 0.40;
    aboutDagLineMat.color.setHex(pal.wireColor);
    aboutDagLineMat.opacity = alt ? 0.24 : 0.26;
    portraitBackingMat.color.setHex(alt ? 0xefece6 : 0x16191f);
    portraitBackingMat.opacity = 1;
    aboutStemMat.color.setHex(pal.metal);
    portraitBezelMat.color.setHex(pal.metal);
    plinthAuraMat.opacity = alt ? 0.36 : 0.55;
    avatarRimPoint.color.setHex(alt ? 0xfffaf2 : 0xf0eee8);
    avatarRimPoint.intensity = alt ? 0.32 : 0.72;
    avatarMat.emissiveIntensity = (alt ? 0.10 : 0.24) + avatarHoverBlend * 0.06;
  });

  // =========================================================================
  // ZONES 3, 4, 5: UNIFIED ROUND GALLERY TABLE (Research · Projects · Blog)
  // Floating cards arranged around one sculptural round table with high-accel
  // spin-morph transforms between tabs & B&W-to-color hover reveal.
  // =========================================================================
  const TABLE_ZONE_SET = new Set(['research', 'projects', 'blog']);
  const galleryGroup = new THREE.Group();
  galleryGroup.position.set(0, 0, 0);
  galleryGroup.add(createPavilionPad(6.4));
  scene.add(galleryGroup);

  // Sculptural Round Exhibition Table
  const tableBaseFoot = new THREE.Mesh(new THREE.CylinderGeometry(1.78, 2.24, 0.2, 64), plinthMat);
  tableBaseFoot.position.y = 0.34;
  tableBaseFoot.castShadow = true;
  tableBaseFoot.receiveShadow = true;

  const tableColumn = new THREE.Mesh(new THREE.CylinderGeometry(1.08, 1.38, 0.68, 48), plinthMat);
  tableColumn.position.y = 0.72;
  tableColumn.castShadow = true;
  tableColumn.receiveShadow = true;

  const tableTop = new THREE.Mesh(new THREE.CylinderGeometry(4.95, 4.7, 0.22, 84), walkwayMat);
  tableTop.position.y = TABLE_TOP_Y - 0.11;
  tableTop.castShadow = true;
  tableTop.receiveShadow = true;

  const tableRim = new THREE.Mesh(new THREE.TorusGeometry(4.96, 0.032, 14, 96), metalMat);
  tableRim.rotation.x = Math.PI / 2;
  tableRim.position.y = TABLE_TOP_Y - 0.02;

  const tableInlay = new THREE.Mesh(new THREE.TorusGeometry(3.45, 0.015, 10, 96), ringMat);
  tableInlay.rotation.x = Math.PI / 2;
  tableInlay.position.y = TABLE_TOP_Y + 0.008;

  const tableCenterBoss = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.56, 0.08, 32), metalMat);
  tableCenterBoss.position.y = TABLE_TOP_Y + 0.04;
  tableCenterBoss.receiveShadow = true;

  // Luminous concentric portal aperture on the tabletop (mirrors Trajectory meridian rings during overhead dive)
  const portalGroup = new THREE.Group();
  portalGroup.position.y = TABLE_TOP_Y + 0.014;
  portalGroup.visible = false;

  const portalGlowCanvas = document.createElement('canvas');
  portalGlowCanvas.width = 512;
  portalGlowCanvas.height = 512;
  const pgCtx = portalGlowCanvas.getContext('2d');
  const pgGrad = pgCtx.createRadialGradient(256, 256, 10, 256, 256, 248);
  pgGrad.addColorStop(0.0, 'rgba(255, 255, 255, 0.85)');
  pgGrad.addColorStop(0.24, 'rgba(232, 236, 244, 0.52)');
  pgGrad.addColorStop(0.56, 'rgba(182, 192, 210, 0.16)');
  pgGrad.addColorStop(0.88, 'rgba(238, 242, 248, 0.18)');
  pgGrad.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
  pgCtx.fillStyle = pgGrad;
  pgCtx.fillRect(0, 0, 512, 512);
  const portalGlowTex = new THREE.CanvasTexture(portalGlowCanvas);
  portalGlowTex.colorSpace = THREE.SRGBColorSpace;
  disposableTex.push(portalGlowTex);
  const portalGlowMat = new THREE.MeshBasicMaterial({
    map: portalGlowTex,
    color: isAlt ? 0xfbf9f5 : 0xf4f2ec,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: isAlt ? THREE.NormalBlending : THREE.AdditiveBlending,
  });
  const portalGlowDisc = new THREE.Mesh(new THREE.CircleGeometry(4.92, 96), portalGlowMat);
  portalGlowDisc.rotation.x = -Math.PI / 2;
  portalGroup.add(portalGlowDisc);

  // Subtle concentric depth rings that rise & expand past the lens as the camera flies through the circle
  const portalRings = [];
  [0.72, 1.55, 2.65, 3.85].forEach((rad, i) => {
    const baseOp = isAlt ? (0.48 - i * 0.06) : (0.52 - i * 0.07);
    const prMat = new THREE.MeshBasicMaterial({
      color: isAlt ? 0x7c8694 : 0xdce4f2,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: isAlt ? THREE.NormalBlending : THREE.AdditiveBlending,
    });
    const prMesh = new THREE.Mesh(new THREE.TorusGeometry(rad, i === 0 ? 0.028 : 0.018, 10, 96), prMat);
    prMesh.rotation.x = Math.PI / 2;
    prMesh.position.y = 0.01 + i * 0.008;
    portalGroup.add(prMesh);
    portalRings.push({ mesh: prMesh, mat: prMat, baseRad: rad, baseOp, idx: i });
  });

  galleryGroup.add(tableBaseFoot, tableColumn, tableTop, tableRim, tableInlay, tableCenterBoss, portalGroup);
  themeUpdaters.push((pal, alt) => {
    portalGlowMat.color.setHex(alt ? 0xfbf9f5 : 0xf4f2ec);
    portalGlowMat.blending = alt ? THREE.NormalBlending : THREE.AdditiveBlending;
    portalGlowMat.needsUpdate = true;
    portalRings.forEach((pr, i) => {
      pr.mat.color.setHex(alt ? 0x7c8694 : 0xdce4f2);
      pr.mat.blending = alt ? THREE.NormalBlending : THREE.AdditiveBlending;
      pr.mat.needsUpdate = true;
      pr.baseOp = alt ? (0.48 - i * 0.06) : (0.52 - i * 0.07);
    });
    void pal;
  });

  // Shared rotating turntable holding the 3 floating collections
  const turntable = new THREE.Group();
  galleryGroup.add(turntable);

  const researchRing = new THREE.Group();
  const projectsRing = new THREE.Group();
  const blogRing = new THREE.Group();
  projectsRing.visible = false;
  blogRing.visible = false;
  turntable.add(researchRing, projectsRing, blogRing);

  const ringByKind = {
    research: researchRing,
    projects: projectsRing,
    blog: blogRing,
  };
  const researchMeshes = [];
  const projectMeshes = [];
  const blogMeshes = [];
  const meshesByKind = {
    research: researchMeshes,
    projects: projectMeshes,
    blog: blogMeshes,
  };

  const glassCardBaseMat = new THREE.MeshPhysicalMaterial({
    color: getPalette(isAlt).frame,
    transparent: true,
    opacity: isAlt ? 0.30 : 0.22,
    roughness: 0.13,
    metalness: 0.08,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    reflectivity: 0.9,
    depthWrite: false,
  });
  themeUpdaters.push((pal, alt) => {
    glassCardBaseMat.color.setHex(pal.frame);
    glassCardBaseMat.opacity = alt ? 0.30 : 0.22;
  });

  const sharedCardBack = createCardBackTexture(() => getPalette(isAlt));
  plateTextures.push(sharedCardBack);

  function buildFloatingCard({ width, height, depth = 0.048, plate, userData }) {
    const group = new THREE.Group();
    const housingMat = glassCardBaseMat.clone();
    const edgeMat = new THREE.LineBasicMaterial({
      color: isAlt ? 0x8f98a6 : 0xdce4f0,
      transparent: true,
      opacity: isAlt ? 0.44 : 0.40,
      depthWrite: false,
    });
    const accentMat = new THREE.MeshBasicMaterial({
      color: getPalette(isAlt).frameTrim,
      transparent: true,
      opacity: isAlt ? 0.48 : 0.42,
      depthWrite: false,
    });
    const backMat = new THREE.MeshStandardMaterial({
      map: sharedCardBack.texture,
      roughness: 0.26,
      metalness: 0.04,
      transparent: true,
      opacity: 0.96,
      depthWrite: false,
    });

    // Thin translucent frosted glass slab + delicate specular hairline bevel
    const housingGeo = new THREE.BoxGeometry(width, height, depth);
    const housing = new THREE.Mesh(housingGeo, housingMat);
    housing.castShadow = false;
    housing.renderOrder = 1;
    housing.userData = { ...userData, parentGroup: group };
    group.add(housing);

    const edgeLines = new THREE.LineSegments(new THREE.EdgesGeometry(housingGeo), edgeMat);
    edgeLines.renderOrder = 2;
    group.add(edgeLines);

    const accentBar = new THREE.Mesh(new THREE.BoxGeometry(width * 0.88, 0.012, depth + 0.006), accentMat);
    accentBar.position.y = -height / 2 + 0.012;
    accentBar.renderOrder = 2;
    accentBar.userData = { ...userData, parentGroup: group };
    group.add(accentBar);

    const faceGeo = new THREE.PlaneGeometry(width - 0.14, height - 0.16);

    // Default resting face: true grayscale B&W artwork rendered without Fresnel envMap washout
    const grayMat = new THREE.MeshBasicMaterial({
      map: plate.texGray,
      color: isAlt ? 0xffffff : 0xeef1f6,
      transparent: true,
      opacity: 1,
      depthWrite: true,
      toneMapped: false,
    });
    const faceGray = new THREE.Mesh(faceGeo, grayMat);
    faceGray.position.z = depth / 2 + 0.008;
    faceGray.renderOrder = 4;
    faceGray.userData = { ...userData, parentGroup: group };
    group.add(faceGray);
    clickable.push(faceGray, housing, accentBar);

    // Hover overlay face: full native vibrant color (crossfades smoothly 0 -> 1 on hover)
    const colorMat = new THREE.MeshBasicMaterial({
      map: plate.texColor,
      color: isAlt ? 0xffffff : 0xf2f4f8,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      toneMapped: false,
    });
    const faceColor = new THREE.Mesh(faceGeo, colorMat);
    faceColor.position.z = depth / 2 + 0.011;
    faceColor.renderOrder = 5;
    faceColor.userData = { ...userData, parentGroup: group };
    group.add(faceColor);

    const backPlate = new THREE.Mesh(new THREE.PlaneGeometry(width - 0.14, height - 0.16), backMat);
    backPlate.rotation.y = Math.PI;
    backPlate.position.z = -depth / 2 - 0.008;
    backPlate.renderOrder = 3;
    group.add(backPlate);

    const fadeEntries = [
      { mat: housingMat, baseOp: isAlt ? 0.30 : 0.22 },
      { mat: edgeMat, baseOp: isAlt ? 0.44 : 0.40, hoverBoost: 0.34 },
      { mat: accentMat, baseOp: isAlt ? 0.48 : 0.42, hoverBoost: 0.32 },
      { mat: backMat, baseOp: 0.96 },
      { mat: grayMat, baseOp: 1.0 },
    ];

    group.userData = {
      ...userData,
      plate,
      fadeEntries,
      grayMat,
      colorMat,
      hoverBlend: 0,
      baseRadius: 3.2,
      angle: 0,
    };
    themeUpdaters.push((pal, alt) => {
      housingMat.color.setHex(pal.frame);
      fadeEntries[0].baseOp = alt ? 0.30 : 0.22;
      edgeMat.color.setHex(alt ? 0x8f98a6 : 0xdce4f0);
      fadeEntries[1].baseOp = alt ? 0.44 : 0.40;
      accentMat.color.setHex(pal.frameTrim);
      fadeEntries[2].baseOp = alt ? 0.48 : 0.42;
      grayMat.color.setHex(alt ? 0xffffff : 0xeef1f6);
      colorMat.color.setHex(alt ? 0xffffff : 0xf2f4f8);
    });
    return { group, face: faceGray };
  }

  let researchItems = [];
  let projectItems = [];
  let blogItems = [];
  const itemsByKind = {
    research: () => researchItems,
    projects: () => projectItems,
    blog: () => blogItems,
  };

  let activeTableKind = TABLE_ZONE_SET.has(initialZone) ? initialZone : 'research';
  const indexByKind = { research: 0, projects: 0, blog: 0 };
  let carouselIndex = 0;
  let tableAngle = 0;
  let targetTableAngle = 0;
  let spinMorph = null; // { from, to, elapsed, duration, swapped }

  function shortestAngleTarget(current, desired) {
    let diff = (desired - current) % (Math.PI * 2);
    if (diff > Math.PI) diff -= Math.PI * 2;
    if (diff < -Math.PI) diff += Math.PI * 2;
    return current + diff;
  }

  function applyTableRingVisibility(kind) {
    Object.keys(ringByKind).forEach(k => {
      ringByKind[k].visible = k === kind;
    });
  }
  applyTableRingVisibility(TABLE_ZONE_SET.has(initialZone) ? initialZone : null);

  function layoutRingCards(kind, items, { radius, width, height, baseY, buildPlate }) {
    const ring = ringByKind[kind];
    const bucket = meshesByKind[kind];
    const count = Math.max(1, items.length);
    items.forEach((item, idx) => {
      const a = (idx / count) * Math.PI * 2;
      const plate = buildPlate(item, idx, count);
      plateTextures.push(plate);
      const { group } = buildFloatingCard({
        width,
        height,
        depth: 0.048,
        plate,
        userData: {
          interactive: true,
          kind,
          index: idx,
          item,
          title: item.title,
          kicker: kind === 'projects'
            ? (item.stack || 'Project')
            : `${kind === 'research' ? 'Research' : 'Blog'} · ${item.date || ''}`,
        },
      });
      group.position.set(Math.sin(a) * radius, baseY, Math.cos(a) * radius);
      group.rotation.y = a;
      group.userData.baseY = baseY;
      group.userData.baseRadius = radius;
      group.userData.angle = a;
      group.userData.phase = idx * 0.9;
      ring.add(group);
      bucket.push(group);
    });
  }

  async function populateManifestZones() {
    const data = await loadManifestData();
    if (isUnmounted) return;
    researchItems = data.research;
    projectItems = data.projects;
    blogItems = data.blog;

    layoutRingCards('research', researchItems, {
      radius: 2.95,
      width: 2.65,
      height: 3.45,
      baseY: 3.22,
      buildPlate: (item) => createCardPlateTexture({
        kicker: `Research · ${(item.date || '').slice(0, 4)}`,
        title: item.title,
        meta: item.link?.startsWith('/') ? 'Interactive Report' : 'Peer-Reviewed Paper',
        imageSrc: item.thumbnail,
        imageGrid: Array.isArray(item.thumbnails) ? item.thumbnails.map(t => t.poster || t.src) : null,
        animatedGrid: Array.isArray(item.thumbnails) ? item.thumbnails.map(t => t.src || t.poster) : null,
        coverTop: String(item.thumbnail || '').includes('amylo-detect'),
        getPal: () => getPalette(isAlt),
      }),
    });

    layoutRingCards('projects', projectItems, {
      radius: 4.18,
      width: 2.18,
      height: 2.9,
      baseY: 2.98,
      buildPlate: (item, idx, count) => createCardPlateTexture({
        kicker: `Project ${String(idx + 1).padStart(2, '0')} / ${count}`,
        title: item.title,
        meta: item.stack || 'Project',
        imageSrc: item.thumbnail,
        containImage: String(item.thumbnail || '').includes('distmult.png'),
        getPal: () => getPalette(isAlt),
        maxWidth: 640,
        maxHeight: 800,
      }),
    });

    layoutRingCards('blog', blogItems, {
      radius: 3.12,
      width: 2.48,
      height: 3.22,
      baseY: 3.12,
      buildPlate: (item) => createCardPlateTexture({
        kicker: item.slug === 'mmm' ? '4-Part Series' : 'Article',
        title: item.title,
        meta: formatDisplayDate(item.date) || 'Blog Post',
        imageSrc: isGifUrl(item.thumbnail) ? null : item.thumbnail,
        animatedSrc: isGifUrl(item.thumbnail) ? item.thumbnail : null,
        containImage: item.slug === 'mmm',
        getPal: () => getPalette(isAlt),
      }),
    });

    const countSet = [
      ['trajectory', `${TRAJECTORY_NODES.length} milestones`],
      ['research', `${researchItems.length} ${researchItems.length === 1 ? 'paper' : 'papers & reports'}`],
      ['projects', `${projectItems.length} builds`],
      ['blog', `${blogItems.length} essays & series`],
    ];
    countSet.forEach(([key, text]) => {
      const el = root.querySelector(`[data-count-for="${key}"]`);
      if (el) el.textContent = text;
    });

    updateCarouselCounter();
    if (TABLE_ZONE_SET.has(currentZone)) {
      renderSubrail();
    }
  }

  // =========================================================================
  // STAGE: CV — 3D Technology Logo Network perched above the shared round table
  // Official logos mounted on beveled circular porcelain medallions linked by
  // real co-occurrence cylindrical filaments from experience, papers, & degrees.
  // =========================================================================
  const SKILL_REST_Y = 3.72;
  const SKILL_LOW_Y = 2.02;
  const cvGroup = new THREE.Group();
  cvGroup.position.set(0, 0, 0);
  scene.add(cvGroup);

  const skillCluster = new THREE.Group();
  skillCluster.position.set(0, SKILL_REST_Y, 0);
  cvGroup.add(skillCluster);

  // Subtle architectural orbital reference rings (armillary frame behind medallions)
  const orbitRingMat = new THREE.MeshStandardMaterial({
    color: getPalette(isAlt).ringColor,
    roughness: 0.35,
    metalness: 0.72,
    transparent: true,
    opacity: isAlt ? 0.42 : 0.36,
  });
  const orbitOuter = new THREE.Mesh(new THREE.TorusGeometry(2.08, 0.011, 10, 128), orbitRingMat);
  orbitOuter.position.z = -0.72;
  orbitOuter.rotation.x = 0.08;
  orbitOuter.rotation.y = -0.06;
  skillCluster.add(orbitOuter);

  const orbitInner = new THREE.Mesh(new THREE.TorusGeometry(1.36, 0.009, 10, 96), orbitRingMat);
  orbitInner.position.z = -0.62;
  skillCluster.add(orbitInner);

  // Subtle vertical stanchion anchoring the central core octahedron down to the exhibition table
  const cvStemMat = metalMat.clone();
  cvStemMat.transparent = true;
  cvStemMat.opacity = 1;
  const cvStem = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.028, 2.65, 16), cvStemMat);
  cvStem.position.set(0, TABLE_TOP_Y + 1.325, -0.35);
  cvGroup.add(cvStem);

  // Restrained central brushed-metal core anchor (no bare skewer mast)
  const cvCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), metalMat);
  cvCore.position.set(0, 0.08, -0.35);
  skillCluster.add(cvCore);

  const labelContainer = root.querySelector('#w3dConstellationLabels');
  const skillNodes = [];
  const skillCatColors = {
    Core: 0x4e9e82,
    Data: 0x5b84b8,
    ML: 0x8b78b3,
    Inference: 0xb9934c,
    Infra: 0x8c95a3,
  };
  const skillCatHex = {
    Core: '#4e9e82',
    Data: '#5b84b8',
    ML: '#8b78b3',
    Inference: '#b9934c',
    Infra: '#6b7280',
  };

  // Curated balanced 3D positions (pairwise dist >= 1.04, medallion radius 0.36)
  // Python sits forward-center as the primary hub; neighbors grouped organically.
  const skillLayout = {
    Python:     new THREE.Vector3( 0.00,  0.08,  0.34),
    PyTorch:    new THREE.Vector3(-1.04,  1.28,  0.14),
    JAX:        new THREE.Vector3( 0.04,  1.82, -0.30),
    R:          new THREE.Vector3( 1.08,  1.56, -0.18),
    SQL:        new THREE.Vector3( 1.40,  0.52,  0.10),
    PyMC:       new THREE.Vector3( 1.40, -0.58,  0.22),
    'Power BI': new THREE.Vector3( 0.68, -1.44, -0.22),
    Airflow:    new THREE.Vector3(-0.34, -1.56, -0.18),
    Docker:     new THREE.Vector3(-1.18, -1.08,  0.18),
    Git:        new THREE.Vector3(-1.48, -0.06, -0.20),
  };

  const MEDALLION_R = 0.36;
  const MEDALLION_FACE_R = 0.349;
  const MEDALLION_THICK = 0.052;
  const rimGeo = new THREE.CylinderGeometry(MEDALLION_R, MEDALLION_R, MEDALLION_THICK, 48);
  rimGeo.rotateX(Math.PI / 2);
  const faceGeo = new THREE.CircleGeometry(MEDALLION_FACE_R, 48);
  const haloGeo = new THREE.TorusGeometry(MEDALLION_R + 0.036, 0.011, 12, 56);
  const skillPosByName = {};

  CV_DATA.skills.forEach((sk, i) => {
    const pos = (skillLayout[sk.name] || new THREE.Vector3(Math.cos(i) * 1.5, Math.sin(i) * 1.2, 0)).clone();
    skillPosByName[sk.name] = pos;
    const colHex = skillCatColors[sk.category] || 0x8c95a3;
    const accentCss = skillCatHex[sk.category] || '#8c95a3';

    const nodeGroup = new THREE.Group();
    nodeGroup.position.copy(pos);
    skillCluster.add(nodeGroup);

    const medTex = createSkillMedallionTexture({
      skill: sk,
      accentHex: accentCss,
      getPal: () => getPalette(isAlt),
    });
    plateTextures.push(medTex);

    const rimMat = new THREE.MeshStandardMaterial({
      color: isAlt ? 0xa3acb8 : getPalette(isAlt).metal,
      roughness: isAlt ? 0.34 : 0.28,
      metalness: isAlt ? 0.58 : 0.82,
      transparent: true,
      opacity: 1,
    });
    const rimMesh = new THREE.Mesh(rimGeo, rimMat);
    rimMesh.castShadow = true;
    nodeGroup.add(rimMesh);

    const faceMat = new THREE.MeshBasicMaterial({
      map: medTex.texture,
      color: isAlt ? 0xffffff : 0xf2f4f8,
      transparent: true,
      opacity: 1,
      toneMapped: false,
    });

    const frontFace = new THREE.Mesh(faceGeo, faceMat);
    frontFace.position.z = MEDALLION_THICK / 2 + 0.003;
    nodeGroup.add(frontFace);

    const backFace = new THREE.Mesh(faceGeo, faceMat);
    backFace.position.z = -(MEDALLION_THICK / 2 + 0.003);
    backFace.rotation.y = Math.PI;
    nodeGroup.add(backFace);

    const haloMat = new THREE.MeshStandardMaterial({
      color: colHex,
      emissive: colHex,
      emissiveIntensity: 0.4,
      roughness: 0.3,
      metalness: 0.35,
      transparent: true,
      opacity: 0.0,
    });
    const halo = new THREE.Mesh(haloGeo, haloMat);
    nodeGroup.add(halo);

    const hitData = {
      interactive: true,
      kind: 'skill',
      skill: sk.name,
      title: sk.name,
      kicker: `${sk.category} · Click to filter CV`,
    };
    rimMesh.userData = hitData;
    frontFace.userData = hitData;
    backFace.userData = hitData;
    clickable.push(frontFace, backFace, rimMesh);

    const lbl = document.createElement('button');
    lbl.type = 'button';
    lbl.className = 'w3d-constellation-label';
    lbl.textContent = sk.name;
    lbl.addEventListener('click', () => toggleSkillFilter(sk.name));
    labelContainer.appendChild(lbl);

    skillNodes.push({
      group: nodeGroup,
      mesh: frontFace,
      rimMat,
      faceMat,
      haloMat,
      label: lbl,
      skill: sk,
      pos,
      phase: i * 0.77,
      scaleNow: 1,
      colHex,
    });
  });

  // Build real co-occurrence connecting tubes from CV entries (experience, papers, education)
  const coCounts = new Map();
  const cvAllEntries = [...CV_DATA.experience, ...CV_DATA.publications, ...CV_DATA.education];
  cvAllEntries.forEach(entry => {
    const arr = Array.isArray(entry.skills) ? entry.skills : [];
    for (let i = 0; i < arr.length; i++) {
      for (let j = i + 1; j < arr.length; j++) {
        if (!skillPosByName[arr[i]] || !skillPosByName[arr[j]]) continue;
        const [a, b] = [arr[i], arr[j]].sort();
        const key = `${a}\0${b}`;
        coCounts.set(key, (coCounts.get(key) || 0) + 1);
      }
    }
  });

  const skillEdges = [];
  coCounts.forEach((weight, key) => {
    const [a, b] = key.split('\0');
    const pa = skillPosByName[a];
    const pb = skillPosByName[b];
    if (pa.distanceTo(pb) < 0.01) return;
    // Anchor behind the medallion faces and bow backward so zero tubes slice across any logo
    const paBack = new THREE.Vector3(pa.x, pa.y, pa.z - 0.14);
    const pbBack = new THREE.Vector3(pb.x, pb.y, pb.z - 0.14);
    const mid = new THREE.Vector3(
      (pa.x + pb.x) * 0.5,
      (pa.y + pb.y) * 0.5,
      Math.min(pa.z, pb.z) - 0.46
    );
    const curve = new THREE.QuadraticBezierCurve3(paBack, mid, pbBack);
    const rad = 0.0065 + Math.min(weight, 5) * 0.0026;
    const tGeo = new THREE.TubeGeometry(curve, 18, rad, 8, false);
    const baseOpacity = weight >= 3 ? (isAlt ? 0.38 : 0.46) : weight === 2 ? (isAlt ? 0.25 : 0.32) : (isAlt ? 0.12 : 0.16);
    const tMat = new THREE.MeshStandardMaterial({
      color: getPalette(isAlt).wireColor,
      emissive: getPalette(isAlt).wireColor,
      emissiveIntensity: 0.05,
      roughness: 0.4,
      metalness: 0.55,
      transparent: true,
      opacity: baseOpacity,
    });
    const tube = new THREE.Mesh(tGeo, tMat);
    skillCluster.add(tube);
    skillEdges.push({ mesh: tube, mat: tMat, a, b, weight, baseOpacity });
  });

  themeUpdaters.push((pal, alt) => {
    orbitRingMat.color.setHex(pal.ringColor);
    orbitRingMat.opacity = alt ? 0.42 : 0.36;
    cvStemMat.color.setHex(pal.metal);
    skillNodes.forEach(sn => {
      sn.rimMat.color.setHex(alt ? 0xa3acb8 : pal.metal);
      sn.rimMat.roughness = alt ? 0.34 : 0.28;
      sn.rimMat.metalness = alt ? 0.58 : 0.82;
      sn.faceMat.color.setHex(alt ? 0xffffff : 0xf2f4f8);
    });
    skillEdges.forEach(e => {
      e.baseOpacity = e.weight >= 3 ? (alt ? 0.36 : 0.44) : e.weight === 2 ? (alt ? 0.24 : 0.30) : (alt ? 0.11 : 0.14);
      e.mat.color.setHex(pal.wireColor);
      e.mat.emissive.setHex(pal.wireColor);
    });
    updateSkillVisuals();
  });

  // =========================================================================
  // UI State, Tunnel Flight, CV Dossier, Subrail & Camera Framing
  // =========================================================================
  const heroCard = root.querySelector('#w3dHeroCard');
  const transitionVeil = root.querySelector('#w3dTransitionVeil');
  const zoneHeader = root.querySelector('#w3dZoneHeader');
  const trajFiltersEl = root.querySelector('#w3dTrajectoryFilters');
  const inspectorEl = root.querySelector('#w3dInspector');
  const cvPanel = root.querySelector('#w3dCvPanel');
  const subrailWrapEl = root.querySelector('#w3dSubrailWrap');
  const subrailEl = root.querySelector('#w3dSubrail');
  const subrailPrevBtn = root.querySelector('#w3dSubrailPrev');
  const subrailNextBtn = root.querySelector('#w3dSubrailNext');
  const avatarBubbleEl = root.querySelector('#w3dAvatarBubble');
  const tooltipEl = root.querySelector('#w3dTooltip');
  let avatarBubbleTimer = 0;
  let avatarBubbleActive = false;
  let avatarShake = 0;
  let avatarShakePhase = 0;
  const avatarBubbleVec = new THREE.Vector3();

  function positionAvatarBubble() {
    if (!avatarBubbleEl || !avatarBubbleActive) return;
    avatarBubbleVec.set(0, PORTRAIT_R + 0.34, 0.05);
    avatarReliefGroup.localToWorld(avatarBubbleVec);
    avatarBubbleVec.project(camera);
    const sx = (avatarBubbleVec.x * 0.5 + 0.5) * window.innerWidth;
    const sy = (-avatarBubbleVec.y * 0.5 + 0.5) * window.innerHeight;
    const clampedX = Math.max(115, Math.min(window.innerWidth - 115, sx));
    const clampedY = Math.max(96, Math.min(window.innerHeight - 130, sy));
    avatarBubbleEl.style.left = `${clampedX.toFixed(1)}px`;
    avatarBubbleEl.style.top = `${clampedY.toFixed(1)}px`;
  }

  function hideAvatarBubble() {
    clearTimeout(avatarBubbleTimer);
    avatarBubbleTimer = 0;
    avatarBubbleActive = false;
    if (avatarBubbleEl) {
      avatarBubbleEl.classList.remove('is-visible');
      avatarBubbleEl.setAttribute('aria-hidden', 'true');
    }
  }

  function showAvatarBubble() {
    if (!avatarBubbleEl) return;
    avatarBubbleActive = true;
    avatarShake = isReduced ? 0 : 1;
    avatarShakePhase = 0;
    positionAvatarBubble();
    avatarBubbleEl.textContent = 'Stop clicking me!';
    avatarBubbleEl.classList.remove('is-pop');
    void avatarBubbleEl.offsetWidth;
    avatarBubbleEl.classList.add('is-visible', 'is-pop');
    avatarBubbleEl.setAttribute('aria-hidden', 'false');
    tooltipEl.classList.remove('is-visible');
    clearTimeout(avatarBubbleTimer);
    avatarBubbleTimer = window.setTimeout(hideAvatarBubble, 2400);
  }
  const themeBtn = root.querySelector('#w3dThemeBtn');
  const resetBtn = root.querySelector('#w3dResetBtn');
  let trajExit = null; // { to, updateHistory, elapsed, duration, startProgress, endProgress, swapped }
  let toTrajPortal = null; // C2 overlapping overhead crane -> aperture dive -> momentum-matched Trajectory glide
  let trajEnter = null; // { elapsed, duration, startProgress, endProgress, portalArrival }
  let portalFovBoost = 0; // smooth non-Trajectory FOV relaxation when exiting Trajectory or aborting dive
  let cvEnter = null; // { elapsed, duration, startPos, endPos, startTarget, endTarget }
  let cvExit = null; // { to, updateHistory, elapsed, duration, startPos, endPos }
  let cvMorphIn = null; // legacy unused flag kept null for compatibility
  let cvMorphOut = null;
  let stageMorph = null; // unified shared-table morph across {about, research, projects, blog, cv}
  let cachedCvLeft = window.innerWidth;

  function refreshCvRectCache() {
    if (currentZone !== 'cv' || window.innerWidth <= 820) {
      cachedCvLeft = window.innerWidth;
      return;
    }
    const r = cvPanel.getBoundingClientRect();
    cachedCvLeft = r.width > 0 ? r.left : window.innerWidth;
  }

  function updateSubrailOverflow() {
    const hasOverflow = subrailEl.scrollWidth > subrailEl.clientWidth + 4;
    const atStart = subrailEl.scrollLeft <= 4;
    const atEnd = subrailEl.scrollLeft >= subrailEl.scrollWidth - subrailEl.clientWidth - 4;
    subrailEl.classList.toggle('is-overflow-left', hasOverflow && !atStart);
    subrailEl.classList.toggle('is-overflow-right', hasOverflow && !atEnd);
  }
  subrailEl.addEventListener('scroll', updateSubrailOverflow, { passive: true });

  let currentZone = ZONE_MAP[initialZone] ? initialZone : 'about';
  let activeTrajFilter = 'all';
  const LATEST_TRAJ_IDX = TRAJECTORY_NODES.length - 1;
  const TRAJ_ENTER_START = -6.8;
  const TRAJ_ENTER_DURATION = 4.2;
  const TRAJ_PORTAL_DURATION = 4.6;
  let tunnelProgress = initialZone === 'trajectory' && !isReduced ? TRAJ_ENTER_START : LATEST_TRAJ_IDX;
  let targetTunnelProgress = LATEST_TRAJ_IDX;
  if (initialZone === 'trajectory' && !isReduced) {
    trajEnter = { elapsed: 0, duration: TRAJ_ENTER_DURATION, startProgress: TRAJ_ENTER_START, endProgress: LATEST_TRAJ_IDX, portalArrival: false };
  }
  if (initialZone === 'cv' && !isReduced) {
    const cvPose = computeZonePose('cv');
    cvEnter = {
      elapsed: 0,
      duration: 1.28,
      startPos: new THREE.Vector3(cvPose.pos.x + 2.2, cvPose.pos.y + 0.9, cvPose.pos.z * 1.34),
      endPos: cvPose.pos.clone(),
      startTarget: new THREE.Vector3(cvPose.target.x - 0.5, cvPose.target.y + 0.14, cvPose.target.z),
      endTarget: cvPose.target.clone(),
    };
  }
  let activeTunnelIndex = -1;
  let activeCvTab = 'experience';
  let activeSkill = null;
  let isUnmounted = false;
  let rafId = 0;
  let lastTs = performance.now();
  let hoveredObj = null;
  let inspectorState = null;

  let zoomFactor = 1;
  let targetZoomFactor = 1;
  let orbitYaw = 0;
  let orbitPitch = 0;
  let targetYaw = 0;
  let targetPitch = 0;
  let ptrX = 0;
  let ptrY = 0;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragMoved = 0;

  function getAspectScale() {
    const aspect = window.innerWidth / Math.max(1, window.innerHeight);
    if (aspect >= 1.48) return 1.0;
    return THREE.MathUtils.clamp(1.48 / Math.max(0.78, aspect), 1.0, 1.52);
  }

  function computeZonePose(zone) {
    const z = ZONE_MAP[zone] || ZONE_MAP.about;
    const scale = zone === 'trajectory' ? 1.0 : getAspectScale();
    if (zone === 'about') {
      if (window.innerWidth <= 820) {
        const dist = 20.6;
        return {
          pos: new THREE.Vector3(0, 3.35, dist),
          target: new THREE.Vector3(0, -0.05, 0),
        };
      }
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const dist = 14.8 * scale;
      const halfW = dist * Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)) * (vw / Math.max(1, vh));
      // Frame the shared round table + framed cartoon medallion cleanly right of #w3dHeroCard
      const desiredNdcX = vw <= 1280 ? 0.58 : 0.52;
      const shiftX = -desiredNdcX * halfW;
      return {
        pos: new THREE.Vector3(shiftX - 0.55, 3.85, dist),
        target: new THREE.Vector3(shiftX, 2.85, 0),
      };
    }
    if (zone === 'cv' && window.innerWidth > 820) {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const panelW = vw <= 1100 ? Math.min(490, vw * 0.56) : Math.min(600, vw * 0.54);
      const panelRight = Math.max(18, vw * 0.5 - 620);
      const openLeft = Math.max(300, vw - panelW - panelRight);
      const desiredNdcX = (openLeft * 0.5) / vw * 2 - 1;
      const baseDist = z.pos.z - z.target.z;
      const dist = baseDist * scale;
      const halfW = dist * Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)) * (vw / Math.max(1, vh));
      const shiftX = -desiredNdcX * halfW;
      const target = new THREE.Vector3(shiftX, z.target.y, 0);
      const pos = new THREE.Vector3(shiftX, z.pos.y, dist);
      return { pos, target };
    }
    const offset = z.pos.clone().sub(z.target).multiplyScalar(scale);
    return {
      pos: z.target.clone().add(offset),
      target: z.target.clone(),
    };
  }

  const initPose = computeZonePose(currentZone);
  const camDesiredPos = initPose.pos.clone();
  const camDesiredTarget = initPose.target.clone();
  const camCurrentTarget = initPose.target.clone();
  camera.position.copy(initPose.pos);
  camera.lookAt(camCurrentTarget);

  function syncThemeButtonLabel() {
    themeBtn.textContent = isAlt ? 'Dark' : 'Light';
  }
  syncThemeButtonLabel();

  // ---- Tunnel Active Step Sync (subrail highlights; details live on card backs) ----
  function syncTunnelActiveStep(idx) {
    const clamped = THREE.MathUtils.clamp(idx, 0, TRAJECTORY_NODES.length - 1);
    if (clamped === activeTunnelIndex && currentZone === 'trajectory') return;
    activeTunnelIndex = clamped;
    if (currentZone === 'trajectory') {
      subrailEl.querySelectorAll('[data-rail-traj]').forEach((btn, i) => {
        btn.classList.toggle('is-active', i === clamped);
      });
      const activeBtn = subrailEl.querySelector('.w3d-subrail-btn.is-active');
      if (activeBtn) activeBtn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }

  function stepTunnelMilestone(dir) {
    trajEnter = null;
    const cur = Math.round(targetTunnelProgress);
    const matching = TRAJECTORY_NODES
      .map((n, i) => ({ n, i }))
      .filter(({ n }) => activeTrajFilter === 'all' || n.group === activeTrajFilter);
    if (!matching.length) return;
    let nextIdx;
    if (dir > 0) {
      const found = matching.find(m => m.i > cur);
      nextIdx = found ? found.i : matching[0].i;
    } else {
      const rev = [...matching].reverse().find(m => m.i < cur);
      nextIdx = rev ? rev.i : matching[matching.length - 1].i;
    }
    targetTunnelProgress = nextIdx;
  }

  function jumpTunnelTo(idx) {
    trajEnter = null;
    targetTunnelProgress = THREE.MathUtils.clamp(idx, 0, TRAJECTORY_NODES.length - 1);
  }

  // ---- CV Tabbed Dossier ----
  function hasSkillMatch(skillsArr) {
    if (!activeSkill) return null;
    return Array.isArray(skillsArr) && skillsArr.includes(activeSkill);
  }

  function renderSkillTags(skillsArr) {
    if (!Array.isArray(skillsArr) || !skillsArr.length) return '';
    return `<div class="w3d-cv-tags">${skillsArr.map(s => `<button type="button" data-pick-skill="${esc(s)}" class="w3d-cv-tag${activeSkill === s ? ' is-active' : ''}">${esc(s)}</button>`).join('')}</div>`;
  }

  function renderCvPanel() {
    const skInfo = activeSkill ? CV_DATA.skills.find(s => s.name === activeSkill) : null;
    const tabs = [
      { id: 'experience', label: `Experience (${CV_DATA.experience.length})` },
      { id: 'publications', label: `Publications (${CV_DATA.publications.length})` },
      { id: 'education', label: `Education (${CV_DATA.education.length})` },
      { id: 'skills', label: `Skills (${CV_DATA.skills.length})` },
      { id: 'all', label: 'All' },
    ];
    const showSection = (id) => activeCvTab === 'all' || activeCvTab === id;

    const expHtml = showSection('experience') ? `
      <div class="w3d-cv-section">
        <h3>Experience</h3>
        <ul class="w3d-cv-list">
          ${CV_DATA.experience.map(ex => {
            const match = hasSkillMatch(ex.skills);
            const cls = match === null ? '' : (match ? 'is-skill-match' : 'is-skill-dim');
            return `<li class="${cls}">
              <span class="w3d-cv-period">${esc(ex.period)}</span>
              <strong>${esc(ex.role)}</strong>
              <div class="w3d-cv-detail">${esc(ex.detail)}</div>
              ${renderSkillTags(ex.skills)}
            </li>`;
          }).join('')}
        </ul>
      </div>` : '';

    const pubHtml = showSection('publications') ? `
      <div class="w3d-cv-section">
        <h3>Publications</h3>
        <ul class="w3d-cv-list">
          ${CV_DATA.publications.map(pub => {
            const match = hasSkillMatch(pub.skills);
            const cls = match === null ? '' : (match ? 'is-skill-match' : 'is-skill-dim');
            return `<li class="${cls}">
              <span class="w3d-cv-period">${esc(pub.year)} · ${esc(pub.venue)}</span>
              <strong><a class="w3d-cv-pub-link" href="${esc(pub.href)}" target="_blank" rel="noopener">${esc(pub.title)}</a></strong>
              <div class="w3d-cv-detail">${esc(pub.detail)}</div>
              ${renderSkillTags(pub.skills)}
            </li>`;
          }).join('')}
        </ul>
      </div>` : '';

    const eduHtml = showSection('education') ? `
      <div class="w3d-cv-section">
        <h3>Education</h3>
        <ul class="w3d-cv-list">
          ${CV_DATA.education.map(ed => {
            const match = hasSkillMatch(ed.skills);
            const cls = match === null ? '' : (match ? 'is-skill-match' : 'is-skill-dim');
            return `<li class="${cls}">
              <span class="w3d-cv-period">${esc(ed.meta)}</span>
              <strong>${esc(ed.title)}</strong>
              <div class="w3d-cv-detail">${esc(ed.detail)}</div>
              ${renderSkillTags(ed.skills)}
            </li>`;
          }).join('')}
        </ul>
      </div>` : '';

    const skillHtml = showSection('skills') ? `
      <div class="w3d-cv-section">
        <h3>Skills — click to highlight in 3D</h3>
        <div class="w3d-skill-chips">
          ${CV_DATA.skills.map(sk => `
            <button type="button" class="w3d-skill-chip${activeSkill === sk.name ? ' is-active' : ''}" data-pick-skill="${esc(sk.name)}">
              ${sk.logo ? `<img class="w3d-skill-icon" src="${esc(sk.logo)}" alt="${esc(sk.name)}" loading="lazy" decoding="async" />` : ''}
              <span class="w3d-skill-chip-text">
                <span>${esc(sk.name)}</span>
                <span class="w3d-skill-chip-cat">${esc(sk.category)}</span>
              </span>
            </button>
          `).join('')}
        </div>
      </div>` : '';

    const bannerHtml = activeSkill ? `
      <div class="w3d-skill-banner">
        <div class="w3d-skill-banner-main">
          ${skInfo?.logo ? `<img class="w3d-skill-icon" src="${esc(skInfo.logo)}" alt="${esc(activeSkill)}" decoding="async" />` : ''}
          <div>
            <strong>${esc(activeSkill)}</strong>${skInfo ? ` · ${esc(skInfo.category)}` : ''}
            ${skInfo?.note ? `<div class="w3d-skill-banner-note">${esc(skInfo.note)}</div>` : ''}
          </div>
        </div>
        <button type="button" class="w3d-btn w3d-btn-sm" id="w3dSkillClear">Clear</button>
      </div>` : '';

    cvPanel.innerHTML = `
      <div class="w3d-cv-top">
        <div class="w3d-cv-header">
          <div>
            <h2>${esc(PROFILE.name)}</h2>
            <div class="w3d-zone-sub">${esc(PROFILE.eyebrow)}</div>
            <div class="w3d-cv-contact">
              <button type="button" class="w3d-btn w3d-btn-sm" data-copy-val="${esc(PROFILE.email)}">Copy Email</button>
              <button type="button" class="w3d-btn w3d-btn-sm" data-copy-val="${esc(PROFILE.phone)}">Copy Phone</button>
            </div>
          </div>
          <a class="w3d-btn w3d-btn-primary w3d-btn-sm" href="${esc(PROFILE.cvPdf)}" download>Download CV</a>
        </div>
        <div class="w3d-cv-tabs" role="tablist" aria-label="CV sections">
          ${tabs.map(t => `<button type="button" role="tab" aria-selected="${activeCvTab === t.id}" class="w3d-cv-tab${activeCvTab === t.id ? ' is-active' : ''}" data-cv-tab="${t.id}">${esc(t.label)}</button>`).join('')}
        </div>
      </div>
      <div class="w3d-cv-body">
        ${bannerHtml}
        ${expHtml}${pubHtml}${eduHtml}${skillHtml}
      </div>
    `;

    cvPanel.querySelectorAll('[data-cv-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeCvTab = btn.dataset.cvTab;
        renderCvPanel();
      });
    });
    cvPanel.querySelectorAll('[data-pick-skill]').forEach(btn => {
      btn.addEventListener('click', () => toggleSkillFilter(btn.dataset.pickSkill));
    });
    cvPanel.querySelector('#w3dSkillClear')?.addEventListener('click', () => toggleSkillFilter(null));
    cvPanel.querySelectorAll('[data-copy-val]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const orig = btn.textContent;
        try {
          await navigator.clipboard.writeText(btn.dataset.copyVal || '');
          btn.textContent = 'Copied!';
          setTimeout(() => { btn.textContent = orig; }, 1100);
        } catch {}
      });
    });
  }

  function updateSkillVisuals() {
    const pal = getPalette(isAlt);
    const connectedSet = new Set();
    if (activeSkill) {
      skillEdges.forEach(e => {
        if (e.a === activeSkill) connectedSet.add(e.b);
        if (e.b === activeSkill) connectedSet.add(e.a);
      });
    }
    skillNodes.forEach(sn => {
      const isSelected = activeSkill === sn.skill.name;
      const isNeighbor = activeSkill && connectedSet.has(sn.skill.name);
      const dim = activeSkill && !isSelected && !isNeighbor;
      const dimAlpha = isAlt ? 0.44 : 0.30;
      sn.faceMat.opacity = dim ? dimAlpha : 1;
      sn.rimMat.opacity = dim ? (isAlt ? 0.42 : 0.28) : 1;
      sn.faceMat.depthWrite = !dim;
      sn.rimMat.depthWrite = !dim;
      sn.haloMat.opacity = isSelected ? 0.95 : isNeighbor ? 0.42 : 0.0;
      sn.haloMat.emissiveIntensity = isSelected ? 0.85 : 0.35;
      sn.label.classList.toggle('is-active', isSelected);
    });
    skillEdges.forEach(e => {
      const connected = activeSkill && (e.a === activeSkill || e.b === activeSkill);
      if (!activeSkill) {
        e.mat.opacity = e.baseOpacity;
        e.mat.color.setHex(pal.wireColor);
        e.mat.emissive.setHex(pal.wireColor);
        e.mat.emissiveIntensity = 0.05;
      } else if (connected) {
        const other = e.a === activeSkill ? e.b : e.a;
        const activeMeta = skillNodes.find(sn => sn.skill.name === activeSkill);
        const col = activeMeta?.colHex ?? pal.wireColor;
        e.mat.opacity = Math.min(0.95, 0.55 + e.weight * 0.12);
        e.mat.color.setHex(col);
        e.mat.emissive.setHex(col);
        e.mat.emissiveIntensity = 0.42;
        void other;
      } else {
        e.mat.opacity = 0.04;
        e.mat.color.setHex(pal.wireColor);
        e.mat.emissive.setHex(pal.wireColor);
        e.mat.emissiveIntensity = 0.0;
      }
    });
  }

  function toggleSkillFilter(skillName) {
    activeSkill = (!skillName || activeSkill === skillName) ? null : skillName;
    if (activeSkill && activeCvTab === 'skills') activeCvTab = 'all';
    updateSkillVisuals();
    renderCvPanel();
  }

  renderCvPanel();

  // ---- Subrail Quick-Jump Strip ----
  function renderSubrail() {
    let html = '';
    if (currentZone === 'trajectory') {
      const curIdx = THREE.MathUtils.clamp(Math.round(targetTunnelProgress), 0, TRAJECTORY_NODES.length - 1);
      html = TRAJECTORY_NODES.map((n, i) => {
        const dotClass = n.group === 'education' ? 'edu' : n.group;
        const dim = activeTrajFilter !== 'all' && n.group !== activeTrajFilter;
        return `<button type="button" class="w3d-subrail-btn${curIdx === i ? ' is-active' : ''}${dim ? ' is-dimmed' : ''}" data-rail-traj="${i}">
          <span class="w3d-lane-dot ${dotClass}"></span>
          <span class="w3d-subrail-idx">${esc(n.year)}</span>
          <span>${esc(n.shortTitle)}</span>
        </button>`;
      }).join('');
    } else if (currentZone === 'projects' && projectItems.length) {
      html = projectItems.map((it, i) => `
        <button type="button" class="w3d-subrail-btn${indexByKind.projects === i ? ' is-active' : ''}" data-rail-proj="${i}">
          <span class="w3d-subrail-idx">${String(i + 1).padStart(2, '0')}</span>
          <span>${esc(shortLabel(it.title, 20))}</span>
        </button>
      `).join('');
    } else if (currentZone === 'research' && researchItems.length) {
      html = researchItems.map((it, i) => `
        <button type="button" class="w3d-subrail-btn${indexByKind.research === i ? ' is-active' : ''}" data-rail-res="${i}">
          <span class="w3d-subrail-idx">${esc((it.date || '').slice(0, 4))}</span>
          <span>${esc(shortLabel(it.title, 28))}</span>
        </button>
      `).join('');
    } else if (currentZone === 'blog' && blogItems.length) {
      html = blogItems.map((it, i) => `
        <button type="button" class="w3d-subrail-btn${indexByKind.blog === i ? ' is-active' : ''}" data-rail-blog="${i}">
          <span class="w3d-subrail-idx">${esc((it.date || '').slice(0, 4))}</span>
          <span>${esc(shortLabel(it.title, 18))}</span>
        </button>
      `).join('');
    }

    subrailEl.innerHTML = html;
    const showRail = Boolean(html);
    subrailEl.classList.toggle('is-visible', showRail);
    subrailWrapEl.classList.toggle('is-visible', showRail);

    subrailEl.querySelectorAll('[data-rail-traj]').forEach(btn => {
      btn.addEventListener('click', () => jumpTunnelTo(Number(btn.dataset.railTraj)));
    });
    subrailEl.querySelectorAll('[data-rail-proj]').forEach(btn => {
      btn.addEventListener('click', () => openProjectInspector(Number(btn.dataset.railProj)));
    });
    subrailEl.querySelectorAll('[data-rail-res]').forEach(btn => {
      btn.addEventListener('click', () => openResearchInspector(Number(btn.dataset.railRes)));
    });
    subrailEl.querySelectorAll('[data-rail-blog]').forEach(btn => {
      btn.addEventListener('click', () => openBlogInspector(Number(btn.dataset.railBlog)));
    });

    const activeBtn = subrailEl.querySelector('.w3d-subrail-btn.is-active');
    if (activeBtn) {
      activeBtn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
    requestAnimationFrame(updateSubrailOverflow);
  }

  function updateCarouselCounter() {
    // Subrail + Inspector actions own stepping; keep aria-labels fresh on flanking steppers
    if (subrailPrevBtn && subrailNextBtn) {
      const isTraj = currentZone === 'trajectory';
      subrailPrevBtn.setAttribute('aria-label', isTraj ? 'Previous milestone' : 'Previous item');
      subrailNextBtn.setAttribute('aria-label', isTraj ? 'Next milestone' : 'Next item');
    }
  }

  function stepCarouselTo(kind, targetIdx, { openInspector = false } = {}) {
    const list = itemsByKind[kind]?.() || [];
    if (!list.length) return;
    const clamped = ((targetIdx % list.length) + list.length) % list.length;
    indexByKind[kind] = clamped;
    carouselIndex = clamped;
    const desired = -(clamped / list.length) * Math.PI * 2;
    targetTableAngle = shortestAngleTarget(targetTableAngle, desired);
    updateCarouselCounter();
    if (openInspector) {
      if (kind === 'research') openResearchInspector(clamped);
      else if (kind === 'projects') openProjectInspector(clamped);
      else if (kind === 'blog') openBlogInspector(clamped);
    } else if (inspectorState && inspectorState.kind === kind) {
      if (kind === 'research') openResearchInspector(clamped);
      else if (kind === 'projects') openProjectInspector(clamped);
      else if (kind === 'blog') openBlogInspector(clamped);
    } else if (TABLE_ZONE_SET.has(currentZone)) {
      renderSubrail();
    }
  }

  function stepCarousel(delta) {
    const kind = TABLE_ZONE_SET.has(currentZone) ? currentZone : activeTableKind;
    const list = itemsByKind[kind]?.() || [];
    if (!list.length) return;
    stepCarouselTo(kind, (indexByKind[kind] || 0) + delta);
  }

  function applyTrajectoryFilter(filter) {
    activeTrajFilter = filter;
    trajFiltersEl.querySelectorAll('[data-traj-filter]').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.trajFilter === filter);
    });
    tunnelRailMeshes.forEach(item => {
      const match = filter === 'all' || item.group === filter;
      item.mat.opacity = match ? 0.92 : 0.08;
    });
    if (filter !== 'all') {
      const curNode = TRAJECTORY_NODES[THREE.MathUtils.clamp(Math.round(targetTunnelProgress), 0, TRAJECTORY_NODES.length - 1)];
      if (curNode && curNode.group !== filter) {
        const firstIdx = TRAJECTORY_NODES.findIndex(n => n.group === filter);
        if (firstIdx !== -1) jumpTunnelTo(firstIdx);
      }
    }
    if (currentZone === 'trajectory') renderSubrail();
  }

  function closeInspector({ returnCamera = true } = {}) {
    const wasOpen = Boolean(inspectorState);
    inspectorState = null;
    inspectorEl.classList.remove('is-open');
    inspectorEl.setAttribute('aria-hidden', 'true');
    if (wasOpen && returnCamera && currentZone !== 'about' && currentZone !== 'cv' && currentZone !== 'trajectory') {
      const pose = computeZonePose(currentZone);
      camDesiredPos.copy(pose.pos);
      camDesiredTarget.copy(pose.target);
    }
    if (currentZone === 'research' || currentZone === 'blog') renderSubrail();
  }

  function renderInspector({ badge, title, meta, description, thumb, thumbGrid, containThumb, coverTop, ctaHref, ctaLabel, onPrev, onNext }) {
    const imgClasses = `w3d-inspector-thumb${containThumb ? ' is-contain' : ''}${coverTop ? ' is-top' : ''}`;
    const mediaHtml = Array.isArray(thumbGrid) && thumbGrid.length >= 4
      ? `<div class="w3d-inspector-thumb-grid">${thumbGrid.slice(0, 4).map(t => `<img src="${esc(t)}" alt="${esc(title)}" loading="lazy" />`).join('')}</div>`
      : (thumb ? `<img class="${imgClasses}" src="${esc(thumb)}" alt="${esc(title)}" loading="lazy" />` : '');
    const isExt = ctaHref && !ctaHref.startsWith('/');
    const ctaHtml = ctaHref
      ? `<a class="w3d-btn w3d-btn-primary w3d-btn-sm" href="${esc(ctaHref)}"${isExt ? ' target="_blank" rel="noopener"' : ''}>${esc(ctaLabel || 'Open')} ↗</a>`
      : '<span></span>';
    const stepHtml = (onPrev || onNext)
      ? `<div class="w3d-step-group">
           <button type="button" class="w3d-btn w3d-btn-sm" id="w3dInspPrev" aria-label="Previous">‹</button>
           <button type="button" class="w3d-btn w3d-btn-sm" id="w3dInspNext" aria-label="Next">›</button>
         </div>`
      : '';

    inspectorEl.innerHTML = `
      <div class="w3d-inspector-head">
        <span class="w3d-badge">${esc(badge)}</span>
        <button type="button" class="w3d-close-btn" id="w3dInspClose" aria-label="Close inspector">×</button>
      </div>
      <div class="w3d-inspector-body">
        ${mediaHtml}
        <h3>${esc(title)}</h3>
        ${meta ? `<div class="w3d-inspector-meta">${esc(meta)}</div>` : ''}
        <p>${esc(description)}</p>
      </div>
      <div class="w3d-inspector-actions">
        ${ctaHtml}
        ${stepHtml}
      </div>
    `;
    inspectorEl.classList.add('is-open');
    inspectorEl.setAttribute('aria-hidden', 'false');
    tooltipEl.classList.remove('is-visible');

    inspectorEl.querySelector('#w3dInspClose')?.addEventListener('click', () => closeInspector());
    inspectorEl.querySelector('#w3dInspPrev')?.addEventListener('click', () => onPrev && onPrev());
    inspectorEl.querySelector('#w3dInspNext')?.addEventListener('click', () => onNext && onNext());
  }

  function focusTableForInspector(kind, idx) {
    const list = itemsByKind[kind]?.() || [];
    if (!list.length) return;
    indexByKind[kind] = idx;
    carouselIndex = idx;
    const desired = -(idx / list.length) * Math.PI * 2;
    targetTableAngle = shortestAngleTarget(targetTableAngle, desired);
    updateCarouselCounter();
    const pose = computeZonePose(kind);
    camDesiredTarget.set(pose.target.x + 1.15, pose.target.y, pose.target.z);
    camDesiredPos.set(pose.pos.x + 0.85, pose.pos.y + 0.1, pose.pos.z - 0.9);
  }

  function openResearchInspector(idx) {
    const item = researchItems[idx];
    if (!item) return;
    inspectorState = { kind: 'research', idx };
    focusTableForInspector('research', idx);
    renderInspector({
      badge: `Research · ${(item.date || '').slice(0, 4)}`,
      title: item.title,
      meta: formatDisplayDate(item.date),
      description: item.description || '',
      thumb: item.thumbnail,
      thumbGrid: Array.isArray(item.thumbnails) ? item.thumbnails.map(t => (isReduced && t.poster) ? t.poster : (t.src || t.poster)) : null,
      coverTop: String(item.thumbnail || '').includes('amylo-detect'),
      ctaHref: item.link,
      ctaLabel: item.link?.startsWith('/') ? 'Read Report' : 'Open Paper',
      onPrev: () => stepCarousel(-1),
      onNext: () => stepCarousel(1),
    });
    renderSubrail();
  }

  function openProjectInspector(idx) {
    const item = projectItems[idx];
    if (!item) return;
    inspectorState = { kind: 'projects', idx };
    focusTableForInspector('projects', idx);
    const dest = item.link || item.github;
    const isGitHub = /github\.com/i.test(String(dest || ''));
    const isDrive = /drive\.google\.com/i.test(String(dest || ''));
    renderInspector({
      badge: `Project ${idx + 1} / ${projectItems.length}`,
      title: item.title,
      meta: item.stack || '',
      description: item.description || '',
      thumb: item.thumbnail,
      containThumb: String(item.thumbnail || '').includes('distmult.png'),
      ctaHref: dest,
      ctaLabel: item.link?.startsWith('/') ? 'Open Report' : (isGitHub ? 'View on GitHub' : (isDrive ? 'Open Document' : 'Open Link')),
      onPrev: () => stepCarousel(-1),
      onNext: () => stepCarousel(1),
    });
    renderSubrail();
  }

  function openBlogInspector(idx) {
    const item = blogItems[idx];
    if (!item) return;
    inspectorState = { kind: 'blog', idx };
    focusTableForInspector('blog', idx);
    renderInspector({
      badge: item.slug === 'mmm' ? '4-Part Series' : 'Blog Post',
      title: item.title,
      meta: formatDisplayDate(item.date),
      description: item.description || '',
      thumb: item.thumbnail,
      containThumb: item.slug === 'mmm',
      ctaHref: item.link,
      ctaLabel: item.link?.startsWith('/') ? 'Read Series' : 'Read on Medium',
      onPrev: () => stepCarousel(-1),
      onNext: () => stepCarousel(1),
    });
    renderSubrail();
  }

  function updateZoneUI() {
    heroCard.classList.toggle('is-visible', currentZone === 'about');
    zoneHeader.classList.toggle('is-visible', currentZone === 'trajectory');
    trajFiltersEl.hidden = currentZone !== 'trajectory';
    if (TABLE_ZONE_SET.has(currentZone)) updateCarouselCounter();
    cvPanel.classList.toggle('is-visible', currentZone === 'cv');
    labelContainer.classList.toggle('is-visible', currentZone === 'cv' && window.innerWidth > 820);
    if (currentZone === 'trajectory') syncTunnelActiveStep(Math.round(targetTunnelProgress));
    renderSubrail();
    requestAnimationFrame(refreshCvRectCache);

    root.querySelectorAll('.w3d-dock-btn[data-zone]').forEach(btn => {
      const active = btn.dataset.zone === currentZone;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  const spaceStartDark = new THREE.Color(0x0c0e14);
  const spaceEndDark = new THREE.Color(0x020306);
  const spaceStartLight = new THREE.Color(0xf0ede6);
  const spaceEndLight = new THREE.Color(0xd8dce3);
  const tmpSpaceCol = new THREE.Color();

  function syncStageVisibility(zone) {
    if (zone !== 'about' && avatarBubbleActive) hideAvatarBubble();
    const isTraj = zone === 'trajectory';
    tunnelGroup.visible = isTraj;
    floorMesh.visible = !isTraj;
    aboutGroup.visible = zone === 'about';
    cvGroup.visible = zone === 'cv' && window.innerWidth > 820;
    galleryGroup.visible = !isTraj;
    floorPool.visible = !isTraj && !isAlt;
    if (!isTraj) {
      keyLight.position.set(11, 20, 14);
      keyLight.target.position.set(0, 1.5, 0);
      const pal = getPalette(isAlt);
      scene.background.setHex(pal.bg);
      scene.fog.color.setHex(pal.fog);
      scene.fog.density = isAlt ? 0.0065 : 0.022;
      const goalFov = 40 + portalFovBoost;
      if (Math.abs(camera.fov - goalFov) > 0.05) {
        camera.fov = goalFov;
        camera.updateProjectionMatrix();
      }
    }
  }
  syncStageVisibility(currentZone);

  const tmpQuat = new THREE.Quaternion();
  const slabWorldPos = new THREE.Vector3();
  const slabNormal = new THREE.Vector3();
  const toCam = new THREE.Vector3();

  function updateRingCardVisuals(meshes, fadeMul, allowBob, hoverActive, dt = 0.016, t = 0, now = 0) {
    const gentlerBackFade = meshes.length <= 4;
    meshes.forEach(g => {
      if (!isReduced && galleryGroup.visible && fadeMul > 0.05 && g.userData.plate && g.userData.plate.hasAnimatedGif()) {
        g.userData.plate.ensureAnimatedLoaded();
      }
      const isHov = hoverActive && Boolean(hoveredObj && hoveredObj.userData?.parentGroup === g);
      g.userData.hoverBlend += ((isHov ? 1 : 0) - g.userData.hoverBlend) * (1 - Math.exp(-10 * dt));

      g.getWorldPosition(slabWorldPos);
      g.getWorldQuaternion(tmpQuat);
      slabNormal.set(0, 0, 1).applyQuaternion(tmpQuat);
      toCam.copy(camera.position).sub(slabWorldPos).normalize();
      const facing = slabNormal.dot(toCam);
      const dirAlpha = gentlerBackFade
        ? THREE.MathUtils.clamp(0.68 + Math.max(0, facing + 0.45) * 0.36, 0.66, 1)
        : THREE.MathUtils.clamp(0.38 + Math.max(0, facing + 0.18) * 0.72, 0.38, 1);
      const finalAlpha = dirAlpha * fadeMul;
      if (g.userData.fadeEntries) {
        g.userData.fadeEntries.forEach(entry => {
          const boost = entry.hoverBoost ? entry.hoverBoost * g.userData.hoverBlend : 0;
          entry.mat.opacity = Math.min(1, entry.baseOp + boost) * finalAlpha;
        });
      }
      if (g.userData.colorMat) {
        g.userData.colorMat.opacity = 1.0 * finalAlpha * g.userData.hoverBlend;
      }
      if (!isReduced && galleryGroup.visible && fadeMul > 0.05 && g.userData.plate && g.userData.plate.hasAnimatedGif()) {
        const colOp = g.userData.colorMat ? g.userData.colorMat.opacity : 0;
        g.userData.plate.tick(now, { grayVisible: colOp < 0.99, colorVisible: colOp > 0.01 });
      }
      if (allowBob) {
        const bob = isReduced ? 0 : Math.sin(t * 1.15 + (g.userData.phase || 0)) * 0.045;
        const targetY = (g.userData.baseY || 3.1) + bob + (isHov ? 0.2 : 0);
        g.position.y += (targetY - g.position.y) * (1 - Math.exp(-9 * dt));
      }
    });
  }

  function setAboutVisualAlpha(alpha, scaleMul = 1, rotY = 0, yPos = ABOUT_REST_Y) {
    const a = THREE.MathUtils.clamp(alpha, 0, 1);
    const dw = a > 0.48;
    avatarMat.opacity = a;
    avatarMat.depthWrite = dw;
    avatarMat.emissiveIntensity = ((isAlt ? 0.14 : 0.24) + avatarHoverBlend * 0.06) * a;
    aboutRingMat.opacity = (isAlt ? 0.42 : 0.40) * a;
    aboutDagLineMat.opacity = (isAlt ? 0.22 : 0.26) * a;
    portraitBackingMat.opacity = a;
    portraitBackingMat.depthWrite = dw;
    aboutStemMat.opacity = a;
    aboutStemMat.depthWrite = dw;
    portraitBezelMat.opacity = a;
    portraitBezelMat.depthWrite = dw;
    aboutNodeMats.forEach(nm => {
      nm.opacity = a;
      nm.depthWrite = dw;
    });
    plinthAuraMat.opacity = (isAlt ? 0.72 : 0.55) * a;
    avatarRimPoint.intensity = (isAlt ? 0.38 : 0.72) * a;
    aboutSculpture.scale.setScalar(scaleMul);
    aboutSculpture.position.y = yPos;
    aboutSculpture.rotation.y = rotY;
  }

  function resetTableRingTransforms(kind) {
    (meshesByKind[kind] || []).forEach(g => {
      g.scale.setScalar(1);
      g.position.set(
        Math.sin(g.userData.angle) * g.userData.baseRadius,
        g.userData.baseY,
        Math.cos(g.userData.angle) * g.userData.baseRadius
      );
    });
  }

  function setDockActive(zone) {
    root.querySelectorAll('.w3d-dock-btn[data-zone]').forEach(btn => {
      const active = btn.dataset.zone === zone;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function finalizeZoneSwap(zone, prevZone, { updateHistory = false, instantCamera = true, portalArrival = false } = {}) {
    const switchingTable = TABLE_ZONE_SET.has(prevZone) && TABLE_ZONE_SET.has(zone) && prevZone !== zone;
    stageMorph = null;
    cvMorphIn = null;
    cvMorphOut = null;
    currentZone = zone;
    syncStageVisibility(zone);
    targetYaw = 0;
    targetPitch = 0;
    targetZoomFactor = 1;
    closeInspector({ returnCamera: false });

    if (zone === 'about') {
      setAboutVisualAlpha(1, 1, 0, ABOUT_REST_Y);
    }
    if (TABLE_ZONE_SET.has(zone)) {
      cvEnter = null;
      cvExit = null;
      if (switchingTable && !isReduced) {
        const destList = itemsByKind[zone]?.() || [];
        const destIdx = indexByKind[zone] || 0;
        const desiredEnd = destList.length ? -(destIdx / destList.length) * Math.PI * 2 : 0;
        const startAngle = tableAngle;
        const endAngle = shortestAngleTarget(startAngle, desiredEnd) - Math.PI * 6;
        spinMorph = {
          from: prevZone,
          to: zone,
          elapsed: 0,
          duration: 2.85,
          startAngle,
          endAngle,
          swapped: false,
        };
        ringByKind[prevZone].visible = true;
        ringByKind[zone].visible = true;
      } else {
        spinMorph = null;
        activeTableKind = zone;
        applyTableRingVisibility(zone);
        const list = itemsByKind[zone]?.() || [];
        carouselIndex = indexByKind[zone] || 0;
        targetTableAngle = list.length ? -(carouselIndex / list.length) * Math.PI * 2 : 0;
        tableAngle = targetTableAngle;
        Object.keys(meshesByKind).forEach(k => resetTableRingTransforms(k));
      }
      updateCarouselCounter();
    } else {
      spinMorph = null;
      Object.keys(ringByKind).forEach(k => { ringByKind[k].visible = false; });
    }

    if (zone === 'trajectory') {
      cvEnter = null;
      portalFovBoost = 0;
      activeTunnelIndex = -1;
      // Always start landing glide far behind BRG along the infinite highway; portalArrival preserves dive speed & FOV
      tunnelProgress = isReduced ? LATEST_TRAJ_IDX : TRAJ_ENTER_START;
      targetTunnelProgress = LATEST_TRAJ_IDX;
      trajEnter = isReduced
        ? null
        : {
            elapsed: 0,
            duration: portalArrival ? TRAJ_PORTAL_DURATION : TRAJ_ENTER_DURATION,
            startProgress: TRAJ_ENTER_START,
            endProgress: LATEST_TRAJ_IDX,
            portalArrival,
          };
      const aspect = window.innerWidth / Math.max(1, window.innerHeight);
      const leadScale = THREE.MathUtils.clamp(1.52 / Math.max(0.75, aspect), 1.0, 1.72);
      const zNow = milestoneZ(tunnelProgress) + TUNNEL_CAM_LEAD * leadScale;
      const startAlt = isReduced ? 2.75 : (portalArrival ? 7.55 : 4.2);
      const startTargetY = isReduced ? 1.65 : (portalArrival ? 0.88 : 1.88);
      camDesiredPos.set(0, startAlt, zNow);
      camDesiredTarget.set(0, startTargetY, zNow - 11.2);
      if (!isReduced) {
        const entryBaseFov = aspect < 0.78 ? 52 : 40;
        camera.fov = portalArrival ? 54.0 : (entryBaseFov + 3.0);
        camera.updateProjectionMatrix();
      }
    } else if (zone === 'cv') {
      trajEnter = null;
      cvExit = null;
      skillCluster.position.y = SKILL_REST_Y;
      cvStemMat.opacity = 1;
      skillCluster.rotation.y = 0;
      const pose = computeZonePose('cv');
      camDesiredPos.copy(pose.pos);
      camDesiredTarget.copy(pose.target);
      if (!isReduced) {
        const startPos = new THREE.Vector3(pose.pos.x + 2.2, pose.pos.y + 0.9, pose.pos.z * 1.24);
        const startTarget = new THREE.Vector3(pose.target.x - 0.5, pose.target.y + 0.14, pose.target.z);
        cvEnter = {
          elapsed: 0,
          duration: 1.28,
          startPos,
          endPos: pose.pos.clone(),
          startTarget,
          endTarget: pose.target.clone(),
        };
        camera.position.copy(startPos);
        camCurrentTarget.copy(startTarget);
        camera.lookAt(camCurrentTarget);
        instantCamera = false;
      }
    } else {
      trajEnter = null;
      cvEnter = null;
      cvExit = null;
      const pose = computeZonePose(zone);
      camDesiredPos.copy(pose.pos);
      camDesiredTarget.copy(pose.target);
    }
    if (instantCamera) {
      camera.position.copy(camDesiredPos);
      camCurrentTarget.copy(camDesiredTarget);
      camera.lookAt(camCurrentTarget);
    }
    updateZoneUI();
    if (updateHistory && onNavigateRoute) {
      const zMeta = ZONES.find(item => item.id === zone);
      onNavigateRoute(ZONE_MAP[zone].route, zone, zMeta?.pageTitle);
    }
  }

  function startStageMorph(fromZone, toZone, updateHistory) {
    spinMorph = null;
    cvEnter = null;
    cvExit = null;
    closeInspector({ returnCamera: false });
    heroCard.classList.remove('is-visible');
    cvPanel.classList.remove('is-visible');
    labelContainer.classList.remove('is-visible');
    subrailWrapEl.classList.remove('is-visible');
    tooltipEl.classList.remove('is-visible');
    targetYaw = 0;
    targetPitch = 0;
    targetZoomFactor = 1;

    galleryGroup.visible = true;
    aboutGroup.visible = fromZone === 'about' || toZone === 'about';
    cvGroup.visible = (fromZone === 'cv' || toZone === 'cv') && window.innerWidth > 820;
    Object.keys(ringByKind).forEach(k => {
      ringByKind[k].visible = k === fromZone || k === toZone;
    });

    if (toZone === 'about') {
      setAboutVisualAlpha(0, 0.45, -Math.PI * 0.85, ABOUT_LOW_Y);
    }
    if (toZone === 'cv') {
      skillCluster.position.y = SKILL_LOW_Y;
      skillCluster.rotation.y = -Math.PI * 2;
      orbitRingMat.opacity = 0;
      cvStemMat.opacity = 0;
      skillEdges.forEach(e => { e.mat.opacity = 0; });
      skillNodes.forEach(sn => {
        sn.faceMat.opacity = 0;
        sn.rimMat.opacity = 0;
        sn.label.style.opacity = '0';
      });
    }
    let startAngle = tableAngle;
    let endAngle = tableAngle - Math.PI * 3.0;
    if (TABLE_ZONE_SET.has(toZone)) {
      const list = itemsByKind[toZone]?.() || [];
      const destIdx = indexByKind[toZone] || 0;
      endAngle = list.length ? -(destIdx / list.length) * Math.PI * 2 : 0;
      startAngle = endAngle + Math.PI * 4.5;
      updateRingCardVisuals(meshesByKind[toZone] || [], 0, false, false);
    }

    const endPose = computeZonePose(toZone);
    camDesiredPos.copy(endPose.pos);
    camDesiredTarget.copy(endPose.target);

    const dur = toZone === 'cv' ? 1.72 : (TABLE_ZONE_SET.has(toZone) ? 2.48 : 1.80);
    stageMorph = {
      from: fromZone,
      to: toZone,
      elapsed: 0,
      duration: dur,
      startPos: camera.position.clone(),
      endPos: endPose.pos.clone(),
      startTarget: camCurrentTarget.clone(),
      endTarget: endPose.target.clone(),
      startAngle,
      endAngle,
      fromHidden: false,
      toUiShown: false,
      updateHistory,
    };
    setDockActive(toZone);
    if (updateHistory && onNavigateRoute) {
      const zMeta = ZONES.find(item => item.id === toZone);
      onNavigateRoute(ZONE_MAP[toZone].route, toZone, zMeta?.pageTitle);
    }
  }

  function settleStageMorph(morph) {
    if (!morph) return;
    if (morph.from !== morph.to) {
      if (morph.from === 'about') { aboutGroup.visible = false; setAboutVisualAlpha(1, 1, 0, ABOUT_REST_Y); }
      if (morph.from === 'cv') { cvGroup.visible = false; skillCluster.position.y = SKILL_REST_Y; skillCluster.rotation.y = 0; cvStemMat.opacity = 1; }
      if (TABLE_ZONE_SET.has(morph.from)) { ringByKind[morph.from].visible = false; resetTableRingTransforms(morph.from); }
    }
    currentZone = morph.to;
    if (morph.to === 'about') setAboutVisualAlpha(1, 1, 0, ABOUT_REST_Y);
    if (morph.to === 'cv') { skillCluster.position.y = SKILL_REST_Y; skillCluster.rotation.y = 0; cvStemMat.opacity = 1; updateSkillVisuals(); }
    if (TABLE_ZONE_SET.has(morph.to)) {
      activeTableKind = morph.to;
      applyTableRingVisibility(morph.to);
      resetTableRingTransforms(morph.to);
      tableAngle = morph.endAngle;
      targetTableAngle = morph.endAngle;
      turntable.rotation.y = morph.endAngle;
    }
    stageMorph = null;
  }

  function resetPortalVisuals() {
    portalGlowMat.opacity = 0;
    portalRings.forEach(pr => {
      pr.mat.opacity = 0;
      pr.mesh.scale.setScalar(1);
      pr.mesh.position.y = 0.01 + pr.idx * 0.008;
    });
    portalGroup.visible = false;
  }

  function startToTrajPortal(fromZone, updateHistory) {
    spinMorph = null;
    stageMorph = null;
    cvEnter = null;
    cvExit = null;
    trajExit = null;
    portalFovBoost = 0;
    closeInspector({ returnCamera: false });
    heroCard.classList.remove('is-visible');
    cvPanel.classList.remove('is-visible');
    labelContainer.classList.remove('is-visible');
    subrailWrapEl.classList.remove('is-visible');
    zoneHeader.classList.remove('is-visible');
    tooltipEl.classList.remove('is-visible');
    targetYaw = 0;
    targetPitch = 0;
    targetZoomFactor = 1;

    galleryGroup.visible = true;
    aboutGroup.visible = fromZone === 'about';
    cvGroup.visible = fromZone === 'cv' && window.innerWidth > 820;
    Object.keys(ringByKind).forEach(k => {
      ringByKind[k].visible = k === fromZone;
    });
    portalGroup.visible = true;
    portalGlowMat.opacity = 0;
    portalRings.forEach(pr => {
      pr.mat.opacity = 0;
      pr.mesh.scale.setScalar(1);
      pr.mesh.position.y = 0.01 + pr.idx * 0.008;
    });

    const topY = 16.4 * getAspectScale();
    toTrajPortal = {
      from: fromZone,
      updateHistory,
      elapsed: 0,
      riseDuration: 1.18,
      diveStart: 0.94,
      diveDuration: 1.04, // overlaps rise slightly for a zero-stop C2 crane-over plunge
      fadeOutDuration: 0.82,
      startPos: camera.position.clone(),
      startTarget: camCurrentTarget.clone(),
      startFov: camera.fov,
      topPos: new THREE.Vector3(0, topY, 0.55),
      topTarget: new THREE.Vector3(0, TABLE_TOP_Y, 0),
      diveEndPos: new THREE.Vector3(0, TABLE_TOP_Y + 0.16, 0.12),
      startTableAngle: tableAngle,
      swapped: false,
    };
    setDockActive('trajectory');
  }

  function navigateZone(zone, { updateHistory = false } = {}) {
    if (!ZONE_MAP[zone]) return;
    if (zone === currentZone && !trajExit && !cvExit && !stageMorph && !toTrajPortal) return;
    if (toTrajPortal) {
      if (!toTrajPortal.swapped && zone === 'trajectory') {
        toTrajPortal.updateHistory = updateHistory;
        return;
      }
      if (!toTrajPortal.swapped) {
        const fromZ = toTrajPortal.from;
        const curFov = camera.fov;
        toTrajPortal = null;
        resetPortalVisuals();
        transitionVeil.style.opacity = '0';
        portalFovBoost = THREE.MathUtils.clamp(curFov - 40, 0, 14);
        if (fromZ === 'about') setAboutVisualAlpha(1, 1, 0, ABOUT_REST_Y);
        if (fromZ === 'cv') {
          skillCluster.position.y = SKILL_REST_Y;
          skillCluster.rotation.y = 0;
          cvStemMat.opacity = 1;
          updateSkillVisuals();
        }
        if (TABLE_ZONE_SET.has(fromZ)) resetTableRingTransforms(fromZ);
        finalizeZoneSwap(zone, fromZ, { updateHistory, instantCamera: true });
        return;
      }
      // Already emerged on Trajectory while veil fades out: clear portal state cleanly
      toTrajPortal = null;
      resetPortalVisuals();
      transitionVeil.style.opacity = '0';
    }
    if (trajExit) {
      trajExit.to = zone;
      trajExit.updateHistory = updateHistory;
      return;
    }
    if (cvExit) {
      cvExit.to = zone;
      cvExit.updateHistory = updateHistory;
      return;
    }
    if (stageMorph) {
      if (zone === stageMorph.to) return;
      const curTarget = stageMorph.to;
      settleStageMorph(stageMorph);
      if (zone === 'trajectory' && curTarget !== 'trajectory' && !isReduced) {
        startToTrajPortal(curTarget, updateHistory);
        return;
      }
      if (zone !== 'trajectory' && curTarget !== 'trajectory' && !isReduced && !(TABLE_ZONE_SET.has(curTarget) && TABLE_ZONE_SET.has(zone))) {
        const involvesCvMobile = (curTarget === 'cv' || zone === 'cv') && window.innerWidth <= 820;
        if (!involvesCvMobile) {
          startStageMorph(curTarget, zone, updateHistory);
          return;
        }
      }
      finalizeZoneSwap(zone, curTarget, { updateHistory, instantCamera: true });
      return;
    }
    const prevZone = currentZone;
    // Accelerating rush past the horizon when leaving Trajectory
    if (prevZone === 'trajectory' && zone !== 'trajectory' && !isReduced) {
      trajExit = {
        to: zone,
        updateHistory,
        elapsed: 0,
        duration: 2.30,
        startProgress: tunnelProgress,
        endProgress: TRAJECTORY_NODES.length + 14.5,
        swapped: false,
      };
      trajEnter = null;
      zoneHeader.classList.remove('is-visible');
      subrailWrapEl.classList.remove('is-visible');
      tooltipEl.classList.remove('is-visible');
      setDockActive(zone);
      return;
    }
    // Every non-Trajectory tab rises above the round orbit table, then dives into the flat circle portal onto Trajectory
    if (prevZone !== 'trajectory' && zone === 'trajectory' && !isReduced) {
      startToTrajPortal(prevZone, updateHistory);
      return;
    }
    // Unified shared round-table choreography across {About, Research, Projects, Blog, CV}
    const bothSharedTable = prevZone !== 'trajectory' && zone !== 'trajectory';
    const switchingTable = TABLE_ZONE_SET.has(prevZone) && TABLE_ZONE_SET.has(zone) && prevZone !== zone;
    const involvesCvMobile = (prevZone === 'cv' || zone === 'cv') && window.innerWidth <= 820;
    if (bothSharedTable && !switchingTable && !isReduced && !involvesCvMobile) {
      startStageMorph(prevZone, zone, updateHistory);
      return;
    }
    const stageChanged =
      (prevZone === 'trajectory') !== (zone === 'trajectory') ||
      (prevZone === 'cv') !== (zone === 'cv') ||
      (prevZone === 'about') !== (zone === 'about');
    finalizeZoneSwap(zone, prevZone, { updateHistory, instantCamera: stageChanged && !switchingTable });
  }

  function setTheme(nextAlt) {
    isAlt = Boolean(nextAlt);
    const pal = getPalette(isAlt);
    renderer.toneMappingExposure = isAlt ? 1.02 : 1.08;
    scene.background.setHex(pal.bg);
    scene.fog.color.setHex(pal.fog);
    if (currentZone !== 'trajectory') scene.fog.density = isAlt ? 0.0065 : 0.022;
    approachClouds.forEach(c => c.mat.color.setHex(isAlt ? 0xf2f1ec : 0xc6d0e0));

    const nextEnv = createStudioEnvironment(renderer, isAlt);
    scene.environment = nextEnv.texture;
    envRT.dispose();
    envRT = nextEnv;

    ambientLight.color.setHex(pal.ambientColor);
    ambientLight.intensity = pal.ambientInt;
    keyLight.color.setHex(pal.keyColor);
    keyLight.intensity = pal.keyInt;
    rimLight.color.setHex(pal.rimColor);
    rimLight.intensity = pal.rimInt;
    fillLight.color.setHex(pal.fillColor);
    fillLight.intensity = pal.fillInt;

    themeUpdaters.forEach(fn => fn(pal, isAlt));
    plateTextures.forEach(p => p.redraw());
    syncThemeButtonLabel();
  }

  root.querySelectorAll('[data-fly]').forEach(btn => {
    btn.addEventListener('click', () => navigateZone(btn.dataset.fly, { updateHistory: true }));
  });
  root.querySelectorAll('.w3d-dock-btn[data-zone]').forEach(btn => {
    btn.addEventListener('click', () => navigateZone(btn.dataset.zone, { updateHistory: true }));
  });
  trajFiltersEl.querySelectorAll('[data-traj-filter]').forEach(btn => {
    btn.addEventListener('click', () => applyTrajectoryFilter(btn.dataset.trajFilter || 'all'));
  });
  subrailPrevBtn?.addEventListener('click', () => {
    if (currentZone === 'trajectory') stepTunnelMilestone(-1);
    else if (TABLE_ZONE_SET.has(currentZone)) stepCarousel(-1);
  });
  subrailNextBtn?.addEventListener('click', () => {
    if (currentZone === 'trajectory') stepTunnelMilestone(1);
    else if (TABLE_ZONE_SET.has(currentZone)) stepCarousel(1);
  });

  themeBtn.addEventListener('click', () => {
    if (onToggleTheme) {
      onToggleTheme();
    } else {
      const alt = document.documentElement.classList.toggle('theme-alt');
      localStorage.setItem('theme', alt ? 'light' : 'dark');
      setTheme(alt);
    }
  });
  resetBtn.addEventListener('click', () => {
    targetYaw = 0;
    targetPitch = 0;
    targetZoomFactor = 1;
    if (currentZone === 'trajectory') {
      targetTunnelProgress = LATEST_TRAJ_IDX;
      tunnelGates.forEach(g => { g.flipped = false; });
      return;
    }
    closeInspector({ returnCamera: false });
    const pose = computeZonePose(currentZone);
    camDesiredPos.copy(pose.pos);
    camDesiredTarget.copy(pose.target);
  });

  // Raycaster & pointer interaction
  const raycaster = new THREE.Raycaster();
  const pointerNDC = new THREE.Vector2(-10, -10);

  function isObjectVisibleInTree(obj) {
    let cur = obj;
    while (cur) {
      if (!cur.visible) return false;
      cur = cur.parent;
    }
    return true;
  }

  function updateRaycast(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNDC, camera);
    const hits = raycaster.intersectObjects(clickable, false).filter(h => isObjectVisibleInTree(h.object));
    if (hits.length > 0 && hits[0].distance < 48) {
      const obj = hits[0].object;
      hoveredObj = obj;
      canvas.classList.add('is-hovering');
      const d = obj.userData || {};
      const isInspectedCard = Boolean(inspectorState && inspectorState.kind === d.kind && inspectorState.idx === d.index);
      const isFlippedStele = d.kind === 'trajectory' && d.part === 'stele' && Boolean(tunnelGates[d.index]?.flipped);
      const isActiveFrontCard = TABLE_ZONE_SET.has(d.kind) && currentZone === d.kind && d.index === (indexByKind[d.kind] || 0);
      const isAboutPortrait = d.kind === 'about-portrait';
      if (isInspectedCard || isFlippedStele || isActiveFrontCard || isAboutPortrait) {
        tooltipEl.classList.remove('is-visible');
      } else {
        let kickerText = d.kicker || 'Inspect';
        if (d.kind === 'trajectory' && d.part === 'stele') {
          kickerText = `${d.node.institution} · ${d.node.date} · Click to flip ↻`;
        }
        tooltipEl.innerHTML = `<span class="w3d-tooltip-kicker">${esc(kickerText)}</span>${esc(d.title || '')}`;
        tooltipEl.style.left = `${Math.max(16, Math.min(window.innerWidth - 296, clientX + 14))}px`;
        tooltipEl.style.top = `${Math.max(84, Math.min(window.innerHeight - 175, clientY - 14))}px`;
        tooltipEl.classList.add('is-visible');
      }
    } else {
      hoveredObj = null;
      canvas.classList.remove('is-hovering');
      tooltipEl.classList.remove('is-visible');
    }
  }

  function handleCanvasClick() {
    if (!hoveredObj) {
      if (inspectorState) closeInspector();
      return;
    }
    const d = hoveredObj.userData || {};
    if (d.kind === 'about-portrait') {
      showAvatarBubble();
    } else if (d.kind === 'skill') {
      toggleSkillFilter(d.skill);
    } else if (d.kind === 'trajectory') {
      if (currentZone !== 'trajectory') navigateZone('trajectory', { updateHistory: true });
      const g = tunnelGates[d.index];
      if (d.part === 'stele' && g) {
        g.flipped = !g.flipped;
        tooltipEl.classList.remove('is-visible');
        if (g.flipped && Math.abs(targetTunnelProgress - d.index) > 0.65) {
          jumpTunnelTo(d.index);
        }
      } else {
        const alreadyNear = Math.abs(targetTunnelProgress - d.index) < 0.65;
        jumpTunnelTo(d.index);
        if (g) g.flipped = alreadyNear ? !g.flipped : true;
        tooltipEl.classList.remove('is-visible');
      }
    } else if (TABLE_ZONE_SET.has(d.kind)) {
      if (currentZone !== d.kind) {
        navigateZone(d.kind, { updateHistory: true });
        return;
      }
      if (d.index !== (indexByKind[d.kind] || 0)) {
        stepCarouselTo(d.kind, d.index, { openInspector: true });
      } else if (d.kind === 'research') {
        openResearchInspector(d.index);
      } else if (d.kind === 'projects') {
        openProjectInspector(d.index);
      } else if (d.kind === 'blog') {
        openBlogInspector(d.index);
      }
    }
  }

  let downOriginX = 0;
  let downOriginY = 0;
  const onPointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    isDragging = true;
    downOriginX = e.clientX;
    downOriginY = e.clientY;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    dragMoved = 0;
    canvas.classList.add('is-dragging');
  };
  const onPointerMove = (e) => {
    ptrX = (e.clientX / window.innerWidth) * 2 - 1;
    ptrY = (e.clientY / window.innerHeight) * 2 - 1;
    if (isDragging) {
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragMoved = Math.hypot(e.clientX - downOriginX, e.clientY - downOriginY);
      if (currentZone === 'trajectory' && e.pointerType !== 'mouse' && Math.abs(dy) > Math.abs(dx)) {
        targetTunnelProgress = THREE.MathUtils.clamp(
          targetTunnelProgress + dy * 0.032,
          -0.45,
          TRAJECTORY_NODES.length - 0.65
        );
      } else if (TABLE_ZONE_SET.has(currentZone) && Math.abs(dx) > Math.abs(dy) * 1.25 && !e.shiftKey) {
        targetTableAngle += dx * 0.0055;
      } else if (currentZone === 'trajectory') {
        targetYaw = THREE.MathUtils.clamp(targetYaw - dx * 0.0028, -0.3, 0.3);
        targetPitch = THREE.MathUtils.clamp(targetPitch + dy * 0.0022, -0.18, 0.24);
      } else if (currentZone === 'about' && !glbAvatarLoaded) {
        targetYaw = THREE.MathUtils.clamp(targetYaw - dx * 0.0032, -0.32, 0.32);
        targetPitch = THREE.MathUtils.clamp(targetPitch + dy * 0.0024, -0.12, 0.18);
      } else {
        targetYaw = THREE.MathUtils.clamp(targetYaw - dx * 0.0045, -1.15, 1.15);
        targetPitch = THREE.MathUtils.clamp(targetPitch + dy * 0.0035, -0.28, 0.58);
      }
      tooltipEl.classList.remove('is-visible');
    } else {
      updateRaycast(e.clientX, e.clientY);
    }
  };
  const onPointerUp = (e) => {
    if (!isDragging) return;
    isDragging = false;
    canvas.classList.remove('is-dragging');
    const netDist = e && typeof e.clientX === 'number'
      ? Math.hypot(e.clientX - downOriginX, e.clientY - downOriginY)
      : dragMoved;
    if (netDist >= 10 && TABLE_ZONE_SET.has(currentZone)) {
      const list = itemsByKind[currentZone]?.() || [];
      if (list.length) {
        const stepAngle = (Math.PI * 2) / list.length;
        const nearest = Math.round(-targetTableAngle / stepAngle);
        stepCarouselTo(currentZone, nearest);
      }
      return;
    }
    if (netDist < 10) {
      // Always raycast fresh at the pointer-up position (never rely on stale hover after scroll/tab switch)
      if (e && typeof e.clientX === 'number') {
        updateRaycast(e.clientX, e.clientY);
      }
      handleCanvasClick();
    }
  };

  // Strict 1-card-per-gesture trackpad controller (peak-decay + reversal + quiet-gap latch)
  // Prevents macOS trackpad inertia tails from skipping multiple cards or locking fast reversals.
  let tableScrollAcc = 0;
  let tableScrollLocked = false;
  let tableScrollDir = 0;
  let tableScrollLastAbs = 0;
  let tableScrollLastAt = 0;
  let tableScrollTimer = 0;
  let lastWheelEvent = null;
  const onWheel = (e) => {
    if (e === lastWheelEvent) return;
    lastWheelEvent = e;

    const tgt = e.target && e.target.nodeType === 1 ? e.target : null;
    // Allow internal vertical scrolling inside CV body or Inspector drawer only when they actually overflow
    const scrollBox = tgt?.closest?.('.w3d-cv-body, .w3d-inspector');
    if (scrollBox && scrollBox.scrollHeight > scrollBox.clientHeight + 2) {
      if (Math.abs(e.deltaY) >= Math.abs(e.deltaX)) return;
    }

    const dx = e.deltaMode === 1 ? e.deltaX * 32 : (e.deltaMode === 2 ? e.deltaX * 400 : e.deltaX);
    const dy = e.deltaMode === 1 ? e.deltaY * 32 : (e.deltaMode === 2 ? e.deltaY * 400 : e.deltaY);

    // Allow horizontal scroll on the bottom pill strip only when it actually overflows horizontally
    const rail = TABLE_ZONE_SET.has(currentZone) ? tgt?.closest?.('.w3d-subrail') : null;
    if (rail && rail.scrollWidth > rail.clientWidth + 2 && Math.abs(dx) > Math.abs(dy)) {
      return;
    }

    if (e.cancelable) e.preventDefault();

    if (currentZone === 'trajectory') {
      trajEnter = null;
      // Scroll UP (dy < 0) moves deeper/forward (0 -> 13); scroll DOWN (dy > 0) moves back (13 -> 0)
      targetTunnelProgress = THREE.MathUtils.clamp(
        targetTunnelProgress - dy * 0.011,
        -0.55,
        TRAJECTORY_NODES.length - 0.55
      );
      return;
    }

    if (TABLE_ZONE_SET.has(currentZone)) {
      const absX = Math.abs(dx);
      const absY = Math.abs(dy);
      const wantsZoom = e.ctrlKey || e.metaKey;
      if (!wantsZoom && (absX > 1.5 || absY > 1.5)) {
        if (spinMorph || stageMorph) return;
        const delta = absX >= absY * 0.85 ? dx : dy;
        const absD = Math.abs(delta);
        if (absD < 0.8) return;
        const dir = delta > 0 ? 1 : -1;
        const now = performance.now();

        // Unlock immediately on quiet gap, decisive direction reversal, or fresh impulse spike
        if (tableScrollLocked) {
          const quietElapsed = now - tableScrollLastAt > 140;
          const reversed = dir !== tableScrollDir && absD >= 6;
          const freshImpulse = absD > Math.max(18, tableScrollLastAbs * 1.9);
          if (quietElapsed || reversed || freshImpulse) {
            tableScrollLocked = false;
            tableScrollAcc = 0;
          }
        }

        // Only meaningful wheel deltas extend the quiet-gap timer (ignore 0.5-1.4px trackpad noise)
        if (absD >= 1.5) {
          tableScrollLastAt = now;
          clearTimeout(tableScrollTimer);
          tableScrollTimer = setTimeout(() => {
            tableScrollLocked = false;
            tableScrollAcc = 0;
            tableScrollLastAbs = 0;
          }, 150);
        }
        tableScrollLastAbs = absD;

        if (tableScrollLocked) return;
        tableScrollAcc += delta;
        const threshold = e.deltaMode === 1 ? 12 : 18;
        if (Math.abs(tableScrollAcc) >= threshold) {
          const stepDir = tableScrollAcc > 0 ? 1 : -1;
          stepCarousel(stepDir);
          tableScrollDir = stepDir;
          tableScrollLocked = true;
          tableScrollAcc = 0;
        }
        return;
      }
    }
    targetZoomFactor = THREE.MathUtils.clamp(targetZoomFactor + dy * 0.0011, 0.66, 1.44);
  };

  const onKeyDown = (e) => {
    const tag = e.target?.tagName;
    if (tag && /^(INPUT|TEXTAREA|SELECT)$/.test(tag)) return;
    if (e.key === 'Escape') {
      if (inspectorState) closeInspector();
      else if (activeSkill && currentZone === 'cv') toggleSkillFilter(null);
      return;
    }
    if (e.key === 'r' || e.key === 'R') {
      targetYaw = 0;
      targetPitch = 0;
      targetZoomFactor = 1;
      if (currentZone === 'trajectory') targetTunnelProgress = LATEST_TRAJ_IDX;
      return;
    }
    if (e.key >= '1' && e.key <= '6') {
      const z = ZONES[Number(e.key) - 1];
      if (z) navigateZone(z.id, { updateHistory: true });
      return;
    }
    if (currentZone === 'trajectory') {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        stepTunnelMilestone(1);
        return;
      }
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        stepTunnelMilestone(-1);
        return;
      }
      if (e.key === 'Home') { jumpTunnelTo(0); return; }
      if (e.key === 'End') { jumpTunnelTo(TRAJECTORY_NODES.length - 1); return; }
    }
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      const dir = e.key === 'ArrowRight' ? 1 : -1;
      if (TABLE_ZONE_SET.has(currentZone)) {
        stepCarousel(dir);
      } else {
        const order = ZONES.map(z => z.id);
        const cur = order.indexOf(currentZone);
        const next = (cur + dir + order.length) % order.length;
        navigateZone(order[next], { updateHistory: true });
      }
    }
  };

  const onResize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr()));
    cvGroup.visible = currentZone === 'cv' && w > 820;
    labelContainer.classList.toggle('is-visible', currentZone === 'cv' && w > 820);
    refreshCvRectCache();
    updateSubrailOverflow();
    if (!inspectorState && currentZone !== 'trajectory') {
      const pose = computeZonePose(currentZone);
      camDesiredPos.copy(pose.pos);
      camDesiredTarget.copy(pose.target);
    }
  };

  let isHidden = document.hidden;
  const onVisibility = () => {
    isHidden = document.hidden;
    if (!isHidden) lastTs = performance.now();
  };

  let contextLost = false;
  const onContextLost = (e) => {
    e.preventDefault();
    contextLost = true;
    cancelAnimationFrame(rafId);
  };
  const onContextRestored = () => {
    contextLost = false;
    lastTs = performance.now();
    rafId = requestAnimationFrame(animate);
  };
  canvas.addEventListener('webglcontextlost', onContextLost, false);
  canvas.addEventListener('webglcontextrestored', onContextRestored, false);

  canvas.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerup', onPointerUp, { passive: true });
  window.addEventListener('wheel', onWheel, { passive: false, capture: true });
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('resize', onResize, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);

  const tmpVec = new THREE.Vector3();
  const camUp = new THREE.Vector3();
  const offsetVec = new THREE.Vector3();
  const projVec = new THREE.Vector3();

  function animate(now) {
    if (isUnmounted || contextLost) return;
    rafId = requestAnimationFrame(animate);
    if (isHidden) return;

    const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
    lastTs = now;
    const t = now * 0.001;
    const damp = 1 - Math.exp(-(isReduced ? 14 : 5.2) * dt);

    const smoothStep01 = (e0, e1, x) => {
      const u = THREE.MathUtils.clamp((x - e0) / Math.max(1e-5, e1 - e0), 0, 1);
      return u * u * (3 - 2 * u);
    };
    const smootherStep01 = (e0, e1, x) => {
      const u = THREE.MathUtils.clamp((x - e0) / Math.max(1e-5, e1 - e0), 0, 1);
      return u * u * u * (u * (u * 6 - 15) + 10);
    };

    // Non-Trajectory -> Trajectory: continuous C2 crane overhead until the orbit is a flat circle, dive through expanding meridian rings, emerge momentum-matched onto the highway
    if (toTrajPortal) {
      toTrajPortal.elapsed += dt;
      const e = toTrajPortal.elapsed;
      const tRise = toTrajPortal.riseDuration;
      const tDiveStart = toTrajPortal.diveStart;
      const tSwap = tDiveStart + toTrajPortal.diveDuration;
      const tTotal = tSwap + toTrajPortal.fadeOutDuration;

      if (!toTrajPortal.swapped) {
        const riseEaseXZ = smootherStep01(0.0, tRise * 0.92, e);
        const riseEaseY = smootherStep01(0.0, tRise, e);
        const diveU = THREE.MathUtils.clamp((e - tDiveStart) / toTrajPortal.diveDuration, 0, 1);
        const diveDrop = Math.pow(diveU, 2.35);

        // Smooth curved horizontal sweep directly over the circular tabletop, then dead-center vertical drop
        const horizX = THREE.MathUtils.lerp(toTrajPortal.startPos.x, toTrajPortal.topPos.x, riseEaseXZ) * (1 - diveDrop);
        const horizZ = THREE.MathUtils.lerp(toTrajPortal.startPos.z, toTrajPortal.topPos.z, riseEaseXZ) * (1 - diveDrop) + toTrajPortal.diveEndPos.z * diveDrop;
        const arcOut = Math.sin(Math.PI * riseEaseXZ) * 0.9 * (1 - diveDrop);
        const craneY = THREE.MathUtils.lerp(toTrajPortal.startPos.y, toTrajPortal.topPos.y, riseEaseY) + arcOut;
        const posY = craneY * (1 - diveDrop) + toTrajPortal.diveEndPos.y * diveDrop;
        camera.position.set(horizX, posY, horizZ);

        camCurrentTarget.lerpVectors(toTrajPortal.startTarget, toTrajPortal.topTarget, riseEaseXZ);
        camera.lookAt(camCurrentTarget);

        const baseFovNow = THREE.MathUtils.lerp(toTrajPortal.startFov, 40, riseEaseXZ);
        const diveFov = baseFovNow + diveDrop * 14.0;
        if (Math.abs(camera.fov - diveFov) > 0.04) {
          camera.fov = diveFov;
          camera.updateProjectionMatrix();
        }

        // Keep the circular orbit clearly visible overhead before gracefully dissolving into the glowing aperture
        const orbitSpread = smootherStep01(0.0, tRise * 1.05, e);
        const isAbout = toTrajPortal.from === 'about';
        const outFade = isAbout
          ? (1 - smootherStep01(0.42, 1.06, e))
          : (1 - smootherStep01(0.72, 1.38, e));

        if (isAbout) {
          if (outFade > 0.005) {
            setAboutVisualAlpha(
              outFade,
              1 - 0.36 * orbitSpread,
              Math.PI * 0.45 * orbitSpread,
              THREE.MathUtils.lerp(ABOUT_REST_Y, ABOUT_LOW_Y, smootherStep01(0.35, 1.15, e))
            );
          } else {
            aboutGroup.visible = false;
          }
        } else if (toTrajPortal.from === 'cv') {
          if (outFade > 0.005) {
            skillCluster.rotation.y = Math.PI * 1.05 * orbitSpread;
            skillCluster.position.y = THREE.MathUtils.lerp(SKILL_REST_Y, SKILL_LOW_Y, diveDrop);
            orbitRingMat.opacity = (isAlt ? 0.42 : 0.36) * outFade;
            cvStemMat.opacity = outFade;
            skillEdges.forEach(edge => { edge.mat.opacity = edge.baseOpacity * outFade; });
            const radMul = 1 + 0.08 * orbitSpread;
            const scaleMul = 1 - 0.22 * smoothStep01(0.72, 1.38, e);
            skillNodes.forEach(sn => {
              sn.faceMat.opacity = outFade;
              sn.rimMat.opacity = outFade;
              sn.faceMat.depthWrite = outFade > 0.5;
              sn.rimMat.depthWrite = outFade > 0.5;
              sn.group.position.set(sn.pos.x * radMul, sn.pos.y * radMul, sn.pos.z * radMul);
              sn.group.scale.setScalar(scaleMul);
              sn.group.lookAt(camera.position);
            });
          } else {
            cvGroup.visible = false;
          }
        } else if (TABLE_ZONE_SET.has(toTrajPortal.from)) {
          if (outFade > 0.005) {
            tableAngle = toTrajPortal.startTableAngle - Math.PI * 1.15 * smootherStep01(0.0, 1.36, e);
            turntable.rotation.y = tableAngle;
            const outMeshes = meshesByKind[toTrajPortal.from] || [];
            const cardFadeScale = 1 - 0.16 * smoothStep01(0.72, 1.38, e);
            const cardRad = 1 + 0.07 * orbitSpread;
            outMeshes.forEach(g => {
              g.scale.setScalar(cardFadeScale);
              g.position.x = Math.sin(g.userData.angle) * g.userData.baseRadius * cardRad;
              g.position.z = Math.cos(g.userData.angle) * g.userData.baseRadius * cardRad;
              g.position.y = g.userData.baseY - 0.28 * diveDrop;
            });
            updateRingCardVisuals(outMeshes, outFade, false, false, dt, t, now);
          } else {
            ringByKind[toTrajPortal.from].visible = false;
          }
        }

        // Luminous aperture core + expanding concentric meridian rings rushing past the lens
        const glowWake = smootherStep01(0.42, 1.16, e);
        portalGlowMat.opacity = glowWake * (isAlt ? 0.56 : 0.62) + Math.pow(diveU, 1.45) * (isAlt ? 0.34 : 0.36);
        portalRings.forEach((pr, idx) => {
          const ringWake = smootherStep01(0.36 + idx * 0.06, 1.10 + idx * 0.05, e);
          const expand = 1 + Math.pow(diveU, 1.7) * (0.48 + (3 - idx) * 0.52);
          const liftY = 0.01 + idx * 0.008 + Math.pow(diveU, 1.85) * (1.2 + idx * 0.72);
          pr.mesh.scale.setScalar(expand);
          pr.mesh.position.y = liftY;
          pr.mat.opacity = pr.baseOp * ringWake * (1 - smoothStep01(0.72, 1.0, diveU) * 0.45);
        });

        const veilIn = smootherStep01(0.56, 1.0, diveU);
        transitionVeil.style.opacity = veilIn.toFixed(3);

        if (diveU >= 1) {
          toTrajPortal.swapped = true;
          const fromZ = toTrajPortal.from;
          const updHist = toTrajPortal.updateHistory;
          resetPortalVisuals();
          if (fromZ === 'about') setAboutVisualAlpha(1, 1, 0, ABOUT_REST_Y);
          if (fromZ === 'cv') {
            skillCluster.position.y = SKILL_REST_Y;
            skillCluster.rotation.y = 0;
            cvStemMat.opacity = 1;
            updateSkillVisuals();
          }
          if (TABLE_ZONE_SET.has(fromZ)) resetTableRingTransforms(fromZ);
          finalizeZoneSwap('trajectory', fromZ, { updateHistory: updHist, instantCamera: true, portalArrival: true });
          transitionVeil.style.opacity = '1';
        }
      } else {
        const w = Math.min(1, (e - tSwap) / toTrajPortal.fadeOutDuration);
        const veilOut = Math.pow(1 - w, 2.5);
        transitionVeil.style.opacity = veilOut.toFixed(3);
        if (e >= tTotal) {
          transitionVeil.style.opacity = '0';
          toTrajPortal = null;
        }
      }
    }

    // Trajectory -> another tab: exaggerated accelerating rush past the horizon, then smooth veil fade
    let exitBoost = 0;
    if (trajExit) {
      trajExit.elapsed += dt;
      const p = Math.min(1, trajExit.elapsed / trajExit.duration);
      const swapPoint = 0.70;
      if (!trajExit.swapped) {
        const u = Math.min(1, p / swapPoint);
        const accel = Math.pow(u, 2.15);
        tunnelProgress = THREE.MathUtils.lerp(trajExit.startProgress, trajExit.endProgress, accel);
        targetTunnelProgress = tunnelProgress;
        exitBoost = accel;
        const veilIn = smootherStep01(0.52, swapPoint, p);
        transitionVeil.style.opacity = veilIn.toFixed(3);
        if (p >= swapPoint) {
          trajExit.swapped = true;
          const dest = trajExit.to;
          const updHist = trajExit.updateHistory;
          portalFovBoost = 6.5;
          finalizeZoneSwap(dest, 'trajectory', { updateHistory: updHist, instantCamera: dest !== 'cv' });
          zoomFactor = dest === 'about' ? 1.12 : 1.15;
          targetZoomFactor = 1.0;
        }
      } else {
        const v = Math.min(1, (p - swapPoint) / (1 - swapPoint));
        const veilOut = Math.pow(1 - v, 2.5);
        transitionVeil.style.opacity = veilOut.toFixed(3);
        if (p >= 1) {
          transitionVeil.style.opacity = '0';
          trajExit = null;
        }
      }
    }

    // Smooth infinite-highway glide onto latest milestone (portalArrival inherits peak dive momentum & FOV)
    let enterAltOffset = 0;
    let enterFovBoost = 0;
    let enterCloudAmt = 0;
    let enterLookDrop = 0;
    if (currentZone === 'trajectory' && trajEnter && !trajExit) {
      trajEnter.elapsed += dt;
      const u = Math.min(1, trajEnter.elapsed / trajEnter.duration);
      if (trajEnter.portalArrival) {
        // Pure momentum-preserving exponential deceleration straight from the circle dive onto 14/14
        const glide = 1 - Math.pow(1 - u, 3.85);
        tunnelProgress = THREE.MathUtils.lerp(trajEnter.startProgress, trajEnter.endProgress, glide);
        targetTunnelProgress = trajEnter.endProgress;
        const aspect = window.innerWidth / Math.max(1, window.innerHeight);
        const baseFovHere = aspect < 0.78 ? 52 : 40;
        enterAltOffset = Math.pow(1 - u, 2.35) * 4.8;
        enterFovBoost = Math.pow(1 - u, 2.35) * Math.max(0, 54.0 - baseFovHere);
        enterLookDrop = Math.pow(1 - u, 1.9) * 1.15;
        enterCloudAmt = Math.pow(1 - smoothStep01(0.0, 0.76, u), 1.55);
      } else {
        // Fresh load directly on /3d/?zone=trajectory: C¹ gentle launch, cruise, long settle
        const k = 0.12;
        const h = 0.2226;
        const glide = u < k
          ? h * Math.pow(u / k, 2.0)
          : h + (1 - h) * (1 - Math.pow(1 - (u - k) / (1 - k), 4.2));
        tunnelProgress = THREE.MathUtils.lerp(trajEnter.startProgress, trajEnter.endProgress, glide);
        targetTunnelProgress = trajEnter.endProgress;
        enterAltOffset = Math.pow(1 - u, 1.8) * 1.45;
        enterFovBoost = Math.pow(1 - u, 1.8) * 3.0;
        enterLookDrop = Math.sin(u * Math.PI) * 0.10;
        enterCloudAmt = smoothStep01(0.0, 0.18, u) * (1 - smoothStep01(0.35, 0.72, u));
      }
      if (u >= 1) {
        tunnelProgress = trajEnter.endProgress;
        targetTunnelProgress = trajEnter.endProgress;
        trajEnter = null;
      }
    }

    orbitYaw += (targetYaw - orbitYaw) * damp;
    orbitPitch += (targetPitch - orbitPitch) * damp;
    zoomFactor += (targetZoomFactor - zoomFactor) * damp;

    if (currentZone === 'trajectory') {
      if (!trajExit && !trajEnter) {
        tunnelProgress += (targetTunnelProgress - tunnelProgress) * (1 - Math.exp(-(isReduced ? 16 : 7.5) * dt));
      }
      const nearestIdx = THREE.MathUtils.clamp(Math.round(tunnelProgress), 0, TRAJECTORY_NODES.length - 1);
      if (!trajExit && !trajEnter && nearestIdx !== activeTunnelIndex) {
        syncTunnelActiveStep(nearestIdx);
      }

      const activeNode = TRAJECTORY_NODES[nearestIdx];
      const aspect = window.innerWidth / Math.max(1, window.innerHeight);
      const isPortrait = aspect < 0.78;
      const leadScale = THREE.MathUtils.clamp(1.52 / Math.max(0.75, aspect), 1.0, 1.72);
      const camZ = milestoneZ(tunnelProgress) + TUNNEL_CAM_LEAD * leadScale;
      const activeIsRight = activeNode.lane === 1 || activeNode.lane === 3 || activeNode.lane === 4 || activeNode.id === 'n11';
      const activeSteleX = activeIsRight ? 2.04 : -2.04;
      const [activeLX] = LANE_XY[activeNode.lane] || LANE_XY[0];
      const bankX = (trajExit || trajEnter) ? 0 : (isPortrait ? activeSteleX * 0.48 : activeLX * 0.08);

      camDesiredPos.set(bankX, 2.75 + enterAltOffset - exitBoost * 1.05, camZ);
      camDesiredTarget.set(
        (trajExit || trajEnter) ? 0 : (isPortrait ? activeSteleX * 0.36 : bankX * 0.45),
        1.65 + enterAltOffset * 0.08 - enterLookDrop + exitBoost * 0.42,
        camZ - 11.2
      );
      tunnelHeadlight.position.set(bankX, 3.0, camZ - 3.2);
      keyLight.position.set(11, 20, camZ + 8);
      keyLight.target.position.set(0, 0.8, camZ - 10);

      // Soft peripheral mist wisps during highway entry (keeps the rails unobstructed)
      approachClouds.forEach((cl, idx) => {
        const op = enterCloudAmt * (0.12 + (idx % 3) * 0.04);
        cl.mat.opacity = op;
        cl.sprite.visible = op > 0.008;
        if (cl.sprite.visible && !isReduced) {
          cl.sprite.position.x = cl.baseX + Math.sin(t * 0.35 + idx) * 0.36;
        }
      });

      // Seamless atmospheric sky deepening along the timeline
      const depth = THREE.MathUtils.clamp(tunnelProgress / Math.max(1, TRAJECTORY_NODES.length - 1), 0, 1);
      const startCol = isAlt ? spaceStartLight : spaceStartDark;
      const endCol = isAlt ? spaceEndLight : spaceEndDark;
      tmpSpaceCol.copy(startCol).lerp(endCol, Math.pow(depth, 0.85));
      scene.background.copy(tmpSpaceCol);
      scene.fog.color.copy(tmpSpaceCol);
      scene.fog.density = THREE.MathUtils.lerp(isAlt ? 0.007 : 0.016, isAlt ? 0.0055 : 0.011, depth);

      const baseFov = isPortrait ? 52 : 40;
      const targetFov = baseFov + depth * 6.5 + exitBoost * 38.0 + enterFovBoost;
      if (Math.abs(camera.fov - targetFov) > 0.04) {
        camera.fov += (targetFov - camera.fov) * (1 - Math.exp(-(trajExit ? 12 : 6) * dt));
        camera.updateProjectionMatrix();
      }

      // Serene breathing horizon aperture glow (swells dramatically on exit dive)
      const pulse = isReduced ? 0 : Math.sin(t * 0.9) * 0.04;
      const glowW = 38 + depth * 12 + exitBoost * 54 + pulse * 4;
      const glowH = 24 + depth * 8 + exitBoost * 36;
      horizonGlow.scale.set(glowW, glowH, 1);
      horizonGlowMat.opacity = (isAlt ? (0.48 + depth * 0.14) : (0.56 + depth * 0.28 + pulse * 0.3)) + exitBoost * 0.45;
      horizonLight.intensity = (isAlt ? (0.28 + depth * 0.16) : (0.95 + depth * 0.9)) + exitBoost * 1.8;

      meridianRings.forEach((mr, idx) => {
        mr.mesh.rotation.z += dt * (0.015 + idx * 0.008) * (1 + exitBoost * 7);
        mr.mat.opacity = mr.baseOpacity * (0.75 + depth * 0.55 + exitBoost * 0.85);
      });

      starMat.opacity = (isAlt ? (0.12 + depth * 0.1) : (0.45 + depth * 0.38)) + exitBoost * 0.32;
      streakMat.opacity = (isAlt ? (0.06 + depth * 0.08) : (0.07 + depth * 0.16)) + exitBoost * 0.82 + enterCloudAmt * 0.34;

      if (!isReduced) {
        const sArr = streakGeo.attributes.position.array;
        const speedBoost = 1 + depth * 1.6 + exitBoost * 22.0 + enterCloudAmt * 5.8;
        for (let i = 0; i < streakCount; i++) {
          const b = stBase[i];
          let zNow = sArr[i * 6 + 2] + b.speed * speedBoost * dt;
          if (zNow > TUNNEL_START_Z + 14) zNow = horizonZ - 6;
          const stretch = b.len * (1 + depth * 0.6 + exitBoost * 10.0 + enterCloudAmt * 2.4);
          sArr[i * 6 + 2] = zNow;
          sArr[i * 6 + 5] = zNow - stretch;
        }
        streakGeo.attributes.position.needsUpdate = true;

        gravRipples.forEach((gr, idx) => {
          gr.mesh.rotation.z += dt * (0.03 + idx * 0.01);
          gr.mat.opacity = (0.02 + depth * 0.05) * (0.7 + 0.3 * Math.sin(t * 0.7 + gr.phase));
          const rs = 0.96 + Math.sin(t * 0.5 + gr.phase) * 0.05;
          gr.mesh.scale.setScalar(rs);
        });
      }
    }

    // Smooth non-Trajectory FOV relaxation + subtle optical breath during cross-tab morphs & turntable whips
    if (currentZone !== 'trajectory' && !(toTrajPortal && !toTrajPortal.swapped)) {
      if (portalFovBoost > 0.01) {
        portalFovBoost *= Math.exp(-4.4 * dt);
        if (portalFovBoost < 0.02) portalFovBoost = 0;
      }
      let breathFov = 0;
      if (spinMorph) {
        const sp = Math.min(1, spinMorph.elapsed / spinMorph.duration);
        breathFov = Math.pow(Math.sin(Math.PI * sp), 1.4) * 2.1;
      } else if (stageMorph) {
        const mp = Math.min(1, stageMorph.elapsed / stageMorph.duration);
        breathFov = Math.sin(Math.PI * smootherStep01(0.0, 0.94, mp)) * 1.8;
      }
      const goalFov = 40 + portalFovBoost + breathFov;
      if (Math.abs(camera.fov - goalFov) > 0.03) {
        camera.fov += (goalFov - camera.fov) * (1 - Math.exp(-8.5 * dt));
        camera.updateProjectionMatrix();
      }
    }

    const pScale = isReduced ? 0 : 0.34;
    if (!cvMorphIn && !cvMorphOut && !stageMorph && !(toTrajPortal && !toTrajPortal.swapped)) {
      offsetVec.copy(camDesiredPos).sub(camDesiredTarget);
      const sph = new THREE.Spherical().setFromVector3(offsetVec);
      sph.radius *= currentZone === 'trajectory' ? 1 : zoomFactor;
      sph.theta += orbitYaw + ptrX * (currentZone === 'trajectory' ? 0.02 : 0.04) * pScale;
      sph.phi = THREE.MathUtils.clamp(
        sph.phi - orbitPitch - ptrY * (currentZone === 'trajectory' ? 0.012 : 0.022) * pScale,
        0.35,
        Math.PI / 2 - 0.06
      );
      offsetVec.setFromSpherical(sph);

      tmpVec.copy(camDesiredTarget).add(offsetVec);
      camera.position.lerp(tmpVec, damp);
      camCurrentTarget.lerp(camDesiredTarget, damp);
      camera.lookAt(camCurrentTarget);
    }

    if (!isReduced) {
      particles.rotation.y += dt * 0.004;
      cvCore.rotation.y += dt * 0.25;
      cvCore.rotation.x += dt * 0.14;
      if (!stageMorph && !cvEnter && !cvExit) {
        skillCluster.rotation.y = Math.sin(t * 0.2) * 0.11;
        skillCluster.position.y = SKILL_REST_Y;
      }
      aboutRingOuter.rotation.z += dt * 0.04;
      aboutRingMid.rotation.z -= dt * 0.055;
      aboutDagGroup.rotation.y = Math.sin(t * 0.26) * 0.10;
    }
    if (aboutGroup.visible) {
      const isAvatarHov = Boolean(hoveredObj && hoveredObj.userData?.kind === 'about-portrait');
      avatarHoverBlend += ((isAvatarHov ? 1 : 0) - avatarHoverBlend) * (1 - Math.exp(-9 * dt));
      if (!stageMorph) {
        avatarMat.emissiveIntensity = (isAlt ? 0.14 : 0.24) + avatarHoverBlend * 0.06;
        avatarRimPoint.position.set(1.6 + ptrX * 1.2, 3.2 - ptrY * 0.6, 2.3);
      }
      if (avatarMixer) avatarMixer.update(dt);
      if (!isReduced) {
        const headGoalYaw = THREE.MathUtils.clamp(ptrX * 0.16, -0.16, 0.16) + Math.sin(t * 0.55) * 0.025;
        const headGoalPitch = THREE.MathUtils.clamp(ptrY * 0.08, -0.08, 0.08) + Math.sin(t * 0.41) * 0.012;
        const ad = 1 - Math.exp(-5.0 * dt);
        if (avatarShake > 0.004) {
          avatarShake *= Math.exp(-5.8 * dt);
          avatarShakePhase += dt * 42;
        } else {
          avatarShake = 0;
        }
        const shakeZ = avatarShake * Math.sin(avatarShakePhase) * 0.065;
        const popScale = 1 + avatarShake * 0.045;
        avatarReliefGroup.scale.setScalar(popScale);
        if (glbAvatarLoaded && avatarHeadBone && avatarHeadRestRot) {
          avatarHeadBone.rotation.y += (avatarHeadRestRot.y + headGoalYaw * 0.72 - avatarHeadBone.rotation.y) * ad;
          avatarHeadBone.rotation.x += (avatarHeadRestRot.x + headGoalPitch * 0.55 - avatarHeadBone.rotation.x) * ad;
          if (avatarNeckBone && avatarNeckRestRot) {
            avatarNeckBone.rotation.y += (avatarNeckRestRot.y + headGoalYaw * 0.28 - avatarNeckBone.rotation.y) * ad;
          }
          avatarPivot.rotation.y += (0 - avatarPivot.rotation.y) * ad;
          avatarPivot.rotation.x += (0 - avatarPivot.rotation.x) * ad;
          avatarPivot.rotation.z = shakeZ;
        } else {
          avatarPivot.rotation.y += (headGoalYaw - avatarPivot.rotation.y) * ad;
          avatarPivot.rotation.x += (headGoalPitch - avatarPivot.rotation.x) * ad;
          avatarPivot.rotation.z = shakeZ;
        }
        avatarPivot.position.y = Math.sin(t * 0.9) * 0.032;
        if (avatarBlinkTargets.length > 0) {
          if (t >= nextBlinkAt) {
            blinkPhase = 0.001;
            nextBlinkAt = t + 2.8 + Math.random() * 2.6;
          }
          let bv = 0;
          if (blinkPhase > 0) {
            blinkPhase += dt * 7.2;
            if (blinkPhase >= Math.PI) {
              blinkPhase = 0;
              bv = 0;
            } else {
              bv = Math.sin(blinkPhase);
            }
          }
          avatarBlinkTargets.forEach(bt => {
            if (typeof bt.lIdx === 'number') bt.mesh.morphTargetInfluences[bt.lIdx] = bv;
            if (typeof bt.rIdx === 'number') bt.mesh.morphTargetInfluences[bt.rIdx] = bv;
          });
        }
      }
      if (avatarBubbleActive) positionAvatarBubble();
    }

    if (tunnelGroup.visible) tunnelGates.forEach((g) => {
      const dist = Math.abs(g.idx - tunnelProgress);
      const near = Math.max(0, 1 - dist / 1.35);
      const match = activeTrajFilter === 'all' || g.node.group === activeTrajFilter;
      const filterFade = match ? 1 : 0.16;

      // Smooth 180-degree card flip turning inward toward the aisle
      const goalFlip = g.flipped ? 1 : 0;
      g.flipProgress += (goalFlip - g.flipProgress) * (1 - Math.exp(-(isReduced ? 22 : 9.0) * dt));
      const eFlip = g.flipProgress < 0.5
        ? 2 * g.flipProgress * g.flipProgress
        : 1 - Math.pow(-2 * g.flipProgress + 2, 2) / 2;
      const restYaw = g.baseYaw * (1 - eFlip * 0.72);
      g.steleGroup.rotation.y = restYaw + g.flipDir * Math.PI * eFlip;

      const writeDepth = filterFade > 0.5;
      g.bridgeMat.opacity = (0.45 + near * 0.5) * filterFade;
      g.bridgeMat.emissiveIntensity = (0.06 + near * 0.42) * filterFade;
      g.sepMat.opacity = filterFade;
      g.sepMat.depthWrite = writeDepth;
      g.markerMat.opacity = filterFade;
      g.markerMat.depthWrite = writeDepth;
      g.markerMat.emissiveIntensity = (0.14 + near * 0.5) * filterFade;
      g.steleMetalMat.opacity = filterFade;
      g.steleMetalMat.depthWrite = writeDepth;
      const glassRestOp = isAlt ? 0.28 : 0.20;
      const glassFlipOp = isAlt ? 0.42 : 0.48;
      g.steleHousingMat.opacity = THREE.MathUtils.lerp(glassRestOp, glassFlipOp, eFlip) * filterFade;
      g.steleEdgeMat.opacity = ((isAlt ? 0.46 : 0.38) + near * 0.28 + eFlip * 0.16) * filterFade;
      const faceAlpha = (dist < 4.5 ? 1.0 : Math.max(0.38, 1 - (dist - 4.5) * 0.12)) * filterFade;
      g.steleFaceMat.opacity = faceAlpha;
      g.steleFaceMat.depthWrite = writeDepth;
      g.steleBackMat.opacity = g.flipped ? 1.0 : faceAlpha;
      g.steleBackMat.depthWrite = g.flipped || writeDepth;

      const isHov = hoveredObj === g.marker || hoveredObj?.userData?.node?.id === g.node.id;
      const goalScale = isHov ? 1.24 : 1 + near * 0.18;
      g.marker.scale.set(goalScale, 1, goalScale);
      const steleScale = 0.95 + near * 0.07 + eFlip * 0.18 + (isHov ? 0.03 : 0);
      g.steleGroup.scale.setScalar(steleScale);
    });

    // Continuous quintic spin + seamless crossfade between Research / Projects / Blog
    if (spinMorph) {
      spinMorph.elapsed += dt;
      const p = Math.min(1, spinMorph.elapsed / spinMorph.duration);
      // C¹-matched brisk whip + extended 84% exaggerated coasting deceleration tail
      const k = 0.16;
      const h = 0.3396;
      const eased = p < k
        ? h * Math.pow(p / k, 2.0)
        : h + (1 - h) * (1 - Math.pow(1 - (p - k) / (1 - k), 5.4));
      tableAngle = THREE.MathUtils.lerp(spinMorph.startAngle, spinMorph.endAngle, eased);
      turntable.rotation.y = tableAngle;

      const outFade = 1 - smoothStep01(0.06, 0.28, p);
      const outScale = 1 - 0.28 * smoothStep01(0.0, 0.30, p);
      const outRad = 1 - 0.18 * smoothStep01(0.0, 0.30, p);
      const outLift = 0.24 * smoothStep01(0.0, 0.30, p);

      const inFade = smoothStep01(0.20, 0.56, p);
      const inScale = 0.72 + 0.28 * smoothStep01(0.20, 0.90, p);
      const inRad = 0.82 + 0.18 * smoothStep01(0.20, 0.94, p);
      const inLift = 0.26 * (1 - smoothStep01(0.20, 0.90, p));

      ringByKind[spinMorph.from].visible = outFade > 0.005;
      ringByKind[spinMorph.to].visible = inFade > 0.005;

      const outMeshes = meshesByKind[spinMorph.from] || [];
      outMeshes.forEach(g => {
        g.scale.setScalar(outScale);
        g.position.x = Math.sin(g.userData.angle) * g.userData.baseRadius * outRad;
        g.position.z = Math.cos(g.userData.angle) * g.userData.baseRadius * outRad;
        g.position.y = g.userData.baseY + outLift;
      });
      updateRingCardVisuals(outMeshes, outFade, false, false, dt, t, now);

      const inMeshes = meshesByKind[spinMorph.to] || [];
      inMeshes.forEach(g => {
        g.scale.setScalar(inScale);
        g.position.x = Math.sin(g.userData.angle) * g.userData.baseRadius * inRad;
        g.position.z = Math.cos(g.userData.angle) * g.userData.baseRadius * inRad;
        g.position.y = g.userData.baseY + inLift;
      });
      updateRingCardVisuals(inMeshes, inFade, false, false, dt, t, now);

      if (!spinMorph.swapped && p >= 0.48) {
        spinMorph.swapped = true;
        activeTableKind = spinMorph.to;
        carouselIndex = indexByKind[activeTableKind] || 0;
        updateCarouselCounter();
        renderSubrail();
      }

      if (p >= 1) {
        applyTableRingVisibility(spinMorph.to);
        outMeshes.forEach(g => {
          g.scale.setScalar(1);
          g.position.set(
            Math.sin(g.userData.angle) * g.userData.baseRadius,
            g.userData.baseY,
            Math.cos(g.userData.angle) * g.userData.baseRadius
          );
        });
        inMeshes.forEach(g => {
          g.scale.setScalar(1);
          g.position.set(
            Math.sin(g.userData.angle) * g.userData.baseRadius,
            g.userData.baseY,
            Math.cos(g.userData.angle) * g.userData.baseRadius
          );
        });
        tableAngle = spinMorph.endAngle;
        targetTableAngle = spinMorph.endAngle;
        turntable.rotation.y = spinMorph.endAngle;
        spinMorph = null;
      }
    } else if (stageMorph) {
      stageMorph.elapsed += dt;
      const p = Math.min(1, stageMorph.elapsed / stageMorph.duration);
      const camEase = smootherStep01(0.0, 0.94, p);
      camera.position.lerpVectors(stageMorph.startPos, stageMorph.endPos, camEase);
      camera.position.y += Math.sin(Math.PI * camEase) * 0.72;
      camCurrentTarget.lerpVectors(stageMorph.startTarget, stageMorph.endTarget, camEase);
      camera.lookAt(camCurrentTarget);

      // Phase 1 (0.00 -> 0.44): outgoing stage recedes cleanly off the shared round table
      if (!stageMorph.fromHidden) {
        const outP = smootherStep01(0.0, 0.44, p);
        const outFade = 1 - smootherStep01(0.04, 0.40, p);
        if (stageMorph.from === 'about') {
          setAboutVisualAlpha(
            outFade,
            1 - 0.55 * outP,
            Math.PI * 0.85 * outP,
            THREE.MathUtils.lerp(ABOUT_REST_Y, ABOUT_LOW_Y, outP)
          );
        } else if (stageMorph.from === 'cv') {
          const foldP = THREE.MathUtils.clamp((p - 0.02) / 0.42, 0, 1);
          const foldEase = Math.pow(foldP, 1.9);
          skillCluster.rotation.y = Math.PI * 1.8 * foldEase;
          skillCluster.position.y = THREE.MathUtils.lerp(SKILL_REST_Y, SKILL_LOW_Y, foldEase);
          orbitRingMat.opacity = (isAlt ? 0.42 : 0.36) * outFade;
          cvStemMat.opacity = outFade;
          skillEdges.forEach(e => { e.mat.opacity = e.baseOpacity * outFade; });
          const radMul = 1 - foldEase * 0.82;
          const scaleMul = 1 - foldEase * 0.78;
          skillNodes.forEach(sn => {
            sn.group.scale.setScalar(scaleMul);
            sn.group.position.set(sn.pos.x * radMul, sn.pos.y * radMul, sn.pos.z * radMul);
            sn.faceMat.opacity = outFade;
            sn.rimMat.opacity = outFade;
            sn.faceMat.depthWrite = outFade > 0.5;
            sn.rimMat.depthWrite = outFade > 0.5;
            sn.group.lookAt(camera.position);
          });
        } else if (TABLE_ZONE_SET.has(stageMorph.from)) {
          const outSpin = Math.pow(smoothStep01(0.0, 0.46, p), 1.35);
          tableAngle = THREE.MathUtils.lerp(stageMorph.startAngle, stageMorph.endAngle, outSpin);
          turntable.rotation.y = tableAngle;
          const outScale = 1 - 0.26 * outP;
          const outRad = 1 - 0.16 * outP;
          const outLift = 0.24 * outP;
          const outMeshes = meshesByKind[stageMorph.from] || [];
          outMeshes.forEach(g => {
            g.scale.setScalar(outScale);
            g.position.x = Math.sin(g.userData.angle) * g.userData.baseRadius * outRad;
            g.position.z = Math.cos(g.userData.angle) * g.userData.baseRadius * outRad;
            g.position.y = g.userData.baseY + outLift;
          });
          updateRingCardVisuals(outMeshes, outFade, false, false, dt, t, now);
        }
        if (p >= 0.44) {
          stageMorph.fromHidden = true;
          if (stageMorph.from === 'about') {
            aboutGroup.visible = false;
            setAboutVisualAlpha(1, 1, 0, ABOUT_REST_Y);
          } else if (stageMorph.from === 'cv') {
            cvGroup.visible = false;
            skillCluster.position.y = SKILL_REST_Y;
            skillCluster.rotation.y = 0;
          } else if (TABLE_ZONE_SET.has(stageMorph.from)) {
            ringByKind[stageMorph.from].visible = false;
            resetTableRingTransforms(stageMorph.from);
          }
        }
      }

      // Phase 2 (0.24 -> 1.00): incoming stage blooms/spins smoothly onto the SAME round table
      if (stageMorph.to === 'about') {
        const inP = THREE.MathUtils.clamp((p - 0.24) / 0.64, 0, 1);
        const inEase = 1 - Math.pow(1 - inP, 3.2);
        const inFade = smoothStep01(0.26, 0.72, p);
        setAboutVisualAlpha(
          inFade,
          0.45 + 0.55 * inEase,
          -Math.PI * 0.85 * (1 - inEase),
          THREE.MathUtils.lerp(ABOUT_LOW_Y, ABOUT_REST_Y, inEase)
        );
      } else if (stageMorph.to === 'cv') {
        const spinP = THREE.MathUtils.clamp((p - 0.22) / 0.62, 0, 1);
        const spinEase = 1 - Math.pow(1 - spinP, 3.4);
        skillCluster.rotation.y = -Math.PI * 2 * (1 - spinEase);
        skillCluster.position.y = THREE.MathUtils.lerp(SKILL_LOW_Y, SKILL_REST_Y, spinEase);
        const ringAlpha = isAlt ? 0.42 : 0.36;
        orbitRingMat.opacity = ringAlpha * smoothStep01(0.32, 0.78, p);
        cvStemMat.opacity = smoothStep01(0.32, 0.78, p);
        const edgeFade = smoothStep01(0.42, 0.88, p);
        skillEdges.forEach(e => {
          if (!activeSkill) e.mat.opacity = e.baseOpacity * edgeFade;
        });
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const maxLabelX = cachedCvLeft > 180 ? cachedCvLeft - 24 : vw;
        camUp.set(0, 1, 0).applyQuaternion(camera.quaternion);
        skillNodes.forEach((sn, idx) => {
          const delay = 0.22 + idx * 0.032;
          const localP = THREE.MathUtils.clamp((p - delay) / 0.42, 0, 1);
          const easeOut = 1 - Math.pow(1 - localP, 3.2);
          const radMul = 0.22 + easeOut * 0.78;
          const scaleMul = 0.22 + easeOut * 0.78;
          sn.group.scale.setScalar(scaleMul);
          sn.group.position.set(sn.pos.x * radMul, sn.pos.y * radMul, sn.pos.z * radMul);
          sn.faceMat.opacity = easeOut;
          sn.rimMat.opacity = easeOut;
          sn.faceMat.depthWrite = easeOut > 0.5;
          sn.rimMat.depthWrite = easeOut > 0.5;
          sn.group.lookAt(camera.position);
          sn.group.getWorldPosition(projVec);
          projVec.addScaledVector(camUp, -(MEDALLION_R * scaleMul + 0.09));
          projVec.project(camera);
          const sx = (projVec.x * 0.5 + 0.5) * vw;
          const sy = (-projVec.y * 0.5 + 0.5) * vh;
          const behindPanel = projVec.z > 1 || sx > maxLabelX || sx < 24 || sy < 72 || sy > vh - 72;
          sn.label.classList.toggle('is-hidden', behindPanel);
          sn.label.style.transform = `translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px) translate(-50%, 0)`;
          if (!behindPanel) sn.label.style.opacity = String(easeOut);
        });
      } else if (TABLE_ZONE_SET.has(stageMorph.to)) {
        const inP = THREE.MathUtils.clamp((p - 0.22) / 0.78, 0, 1);
        const inEase = 1 - Math.pow(1 - inP, 5.2);
        tableAngle = THREE.MathUtils.lerp(stageMorph.startAngle, stageMorph.endAngle, inEase);
        turntable.rotation.y = tableAngle;
        const inFade = smoothStep01(0.22, 0.56, p);
        const inScale = 0.72 + 0.28 * smoothStep01(0.22, 0.92, p);
        const inRad = 0.82 + 0.18 * smoothStep01(0.22, 0.94, p);
        const inLift = 0.28 * (1 - smoothStep01(0.22, 0.92, p));
        const inMeshes = meshesByKind[stageMorph.to] || [];
        inMeshes.forEach(g => {
          g.scale.setScalar(inScale);
          g.position.x = Math.sin(g.userData.angle) * g.userData.baseRadius * inRad;
          g.position.z = Math.cos(g.userData.angle) * g.userData.baseRadius * inRad;
          g.position.y = g.userData.baseY + inLift;
        });
        updateRingCardVisuals(inMeshes, inFade, false, false, dt, t, now);
      }

      if (!stageMorph.toUiShown && p >= 0.48) {
        stageMorph.toUiShown = true;
        currentZone = stageMorph.to;
        if (stageMorph.to === 'about') {
          heroCard.classList.add('is-visible');
        } else if (stageMorph.to === 'cv') {
          cvPanel.classList.add('is-visible');
          labelContainer.classList.add('is-visible');
          requestAnimationFrame(refreshCvRectCache);
        } else if (TABLE_ZONE_SET.has(stageMorph.to)) {
          activeTableKind = stageMorph.to;
          carouselIndex = indexByKind[stageMorph.to] || 0;
          updateCarouselCounter();
          renderSubrail();
        }
      }

      if (p >= 1) {
        const m = stageMorph;
        camDesiredPos.copy(m.endPos);
        camDesiredTarget.copy(m.endTarget);
        settleStageMorph(m);
        if (m.to === 'cv') refreshCvRectCache();
      }
    } else if (TABLE_ZONE_SET.has(currentZone)) {
      tableAngle += (targetTableAngle - tableAngle) * (1 - Math.exp(-7.2 * dt));
      turntable.rotation.y = tableAngle;
      updateRingCardVisuals(meshesByKind[activeTableKind] || [], 1, true, true, dt, t, now);
    }

    if (currentZone === 'cv' && cvGroup.visible && !stageMorph) {
      let cvTransitionActive = Boolean(cvEnter || cvExit);
      let cvExitP = 0;
      if (cvEnter) {
        cvEnter.elapsed += dt;
        const cp = Math.min(1, cvEnter.elapsed / cvEnter.duration);
        const camEase = smootherStep01(0.0, 1.0, cp);
        camera.position.lerpVectors(cvEnter.startPos, cvEnter.endPos, camEase);
        camCurrentTarget.lerpVectors(cvEnter.startTarget, cvEnter.endTarget, camEase);
        camera.lookAt(camCurrentTarget);
        const edgeFade = smoothStep01(0.28, 0.96, cp);
        orbitRingMat.opacity = (isAlt ? 0.42 : 0.36) * smoothStep01(0.0, 0.72, cp);
        cvStemMat.opacity = smoothStep01(0.0, 0.72, cp);
        skillCluster.position.y = THREE.MathUtils.lerp(SKILL_LOW_Y, SKILL_REST_Y, camEase);
        skillEdges.forEach(e => {
          if (!activeSkill) e.mat.opacity = e.baseOpacity * edgeFade;
        });
        if (cp >= 1) {
          cvEnter = null;
          skillCluster.position.y = SKILL_REST_Y;
          orbitRingMat.opacity = isAlt ? 0.42 : 0.36;
          cvStemMat.opacity = 1;
          updateSkillVisuals();
        }
      } else if (cvExit) {
        cvExit.elapsed += dt;
        cvExitP = Math.min(1, cvExit.elapsed / cvExit.duration);
        const eOut = cvExitP * cvExitP;
        camera.position.lerpVectors(cvExit.startPos, cvExit.endPos, eOut);
        camera.lookAt(camCurrentTarget);
        const fadeInv = 1 - smoothStep01(0.0, 0.82, cvExitP);
        orbitRingMat.opacity = (isAlt ? 0.42 : 0.36) * fadeInv;
        cvStemMat.opacity = fadeInv;
        skillEdges.forEach(e => {
          e.mat.opacity = e.baseOpacity * fadeInv;
        });
        if (cvExitP >= 1) {
          const dest = cvExit.to;
          const updHist = cvExit.updateHistory;
          cvExit = null;
          finalizeZoneSwap(dest, 'cv', { updateHistory: updHist, instantCamera: true });
          cvTransitionActive = false;
        }
      }
      if (currentZone === 'cv' && cvGroup.visible && !stageMorph) {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const maxLabelX = cachedCvLeft > 180 ? cachedCvLeft - 24 : vw;
        camUp.set(0, 1, 0).applyQuaternion(camera.quaternion);
        skillNodes.forEach((sn, idx) => {
          const isSelected = activeSkill === sn.skill.name;
          const isHov = hoveredObj?.userData?.kind === 'skill' && hoveredObj?.userData?.skill === sn.skill.name;
          const targetScale = isSelected ? 1.18 : isHov ? 1.1 : 1.0;
          let nodeFade = 1;
          let radMul = 1;
          let scaleMul = 1;
          if (cvEnter) {
            const delay = idx * 0.045;
            const localP = THREE.MathUtils.clamp((cvEnter.elapsed - delay) / Math.max(0.12, cvEnter.duration - delay * 0.85), 0, 1);
            const easeOut = 1 - Math.pow(1 - localP, 3.4);
            nodeFade = easeOut;
            radMul = 0.22 + easeOut * 0.78;
            scaleMul = 0.2 + easeOut * 0.8;
          } else if (cvExit) {
            const eIn = Math.pow(cvExitP, 1.8);
            nodeFade = 1 - smoothStep01(0.05, 0.85, cvExitP);
            radMul = 1 - eIn * 0.72;
            scaleMul = 1 - eIn * 0.78;
          }
          sn.scaleNow += (targetScale - sn.scaleNow) * (1 - Math.exp(-12 * dt));
          sn.group.scale.setScalar(sn.scaleNow * scaleMul);
          sn.group.position.set(
            sn.pos.x * radMul,
            sn.pos.y * radMul + (isReduced ? 0 : Math.sin(t * 1.1 + sn.phase) * 0.032),
            sn.pos.z * radMul
          );
          if (cvTransitionActive) {
            sn.faceMat.opacity = nodeFade;
            sn.rimMat.opacity = nodeFade;
            sn.faceMat.depthWrite = nodeFade > 0.5;
            sn.rimMat.depthWrite = nodeFade > 0.5;
          }
          // Keep every official technology logo crisp, upright, and facing the viewer
          sn.group.lookAt(camera.position);
          if (isHov && !isSelected) {
            sn.haloMat.opacity = Math.max(sn.haloMat.opacity, 0.55);
          } else if (!activeSkill) {
            sn.haloMat.opacity += (0.0 - sn.haloMat.opacity) * (1 - Math.exp(-10 * dt));
          }

          // Anchor compact caption cleanly BELOW the medallion rim so it never covers the logo
          sn.group.getWorldPosition(projVec);
          projVec.addScaledVector(camUp, -(MEDALLION_R * sn.scaleNow * scaleMul + 0.09));
          projVec.project(camera);
          if (projVec.z > 1) {
            sn.label.classList.add('is-hidden');
            return;
          }
          const sx = (projVec.x * 0.5 + 0.5) * vw;
          const sy = (-projVec.y * 0.5 + 0.5) * vh;
          const behindPanel = sx > maxLabelX || sx < 24 || sy < 72 || sy > vh - 72;
          sn.label.classList.toggle('is-hidden', behindPanel);
          sn.label.style.transform = `translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px) translate(-50%, 0)`;
          if (!behindPanel) {
            const baseOp = (activeSkill && activeSkill !== sn.skill.name) ? 0.32 : 1;
            sn.label.style.opacity = String(baseOp * nodeFade);
          }
        });
      }
    }

    renderer.render(scene, camera);
  }

  updateZoneUI();
  populateManifestZones();
  rafId = requestAnimationFrame(animate);

  const instance = {
    setTheme,
    navigateZone,
    unmount() {
      isUnmounted = true;
      cancelAnimationFrame(rafId);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('wheel', onWheel, { capture: true });
      clearTimeout(avatarBubbleTimer);
      clearTimeout(tableScrollTimer);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);

      const disposedGeos = new Set();
      const disposedMats = new Set();
      scene.traverse(obj => {
        if (obj.geometry && !disposedGeos.has(obj.geometry)) {
          disposedGeos.add(obj.geometry);
          obj.geometry.dispose();
        }
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach(m => {
            if (m && !disposedMats.has(m)) {
              disposedMats.add(m);
              m.dispose();
            }
          });
        }
      });
      plateTextures.forEach(p => p.dispose());
      disposableTex.forEach(t => t.dispose());
      if (floorLegendTex) floorLegendTex.dispose();
      if (keyLight.shadow && keyLight.shadow.map) keyLight.shadow.map.dispose();
      envRT.dispose();
      renderer.dispose();
      if (hiddenGifBin && hiddenGifBin.childElementCount === 0 && hiddenGifBin.isConnected) {
        hiddenGifBin.remove();
        hiddenGifBin = null;
      }

      root.remove();
      document.documentElement.classList.remove('theme-3d-hub');
      activeInstance = null;
    },
  };
  activeInstance = instance;
  return instance;
}

function mountAmbientReading3D({ isAltInit, isReduced }) {
  document.documentElement.classList.add('theme-3d-reading');
  document.documentElement.classList.remove('theme-3d-hub');

  const canvas = document.createElement('canvas');
  canvas.id = 'world3d-ambient-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.prepend(canvas);

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch {
    return {
      setTheme: () => {},
      navigateZone: () => {},
      unmount: () => {
        canvas.remove();
        document.documentElement.classList.remove('theme-3d-reading');
      },
    };
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth <= 768 ? 1.5 : 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.5, 100);
  camera.position.set(0, 1.5, 16);

  let isAlt = isAltInit();
  const group = new THREE.Group();
  scene.add(group);

  const softTex = createSoftParticleTexture();
  const nodeCount = 60;
  const pts = [];
  const pArr = new Float32Array(nodeCount * 3);
  for (let i = 0; i < nodeCount; i++) {
    const v = new THREE.Vector3(
      (Math.random() - 0.5) * 32,
      (Math.random() - 0.5) * 20,
      (Math.random() - 0.5) * 14 - 4
    );
    pts.push(v);
    pArr[i * 3] = v.x;
    pArr[i * 3 + 1] = v.y;
    pArr[i * 3 + 2] = v.z;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pArr, 3));
  const pMat = new THREE.PointsMaterial({
    color: isAlt ? 0x475569 : 0xc8ced6,
    map: softTex,
    size: 0.30,
    transparent: true,
    opacity: isAlt ? 0.24 : 0.32,
    depthWrite: false,
  });
  group.add(new THREE.Points(pGeo, pMat));

  const lineCoords = [];
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      if (pts[i].distanceTo(pts[j]) < 5.6) {
        lineCoords.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
      }
    }
  }
  const lGeo = new THREE.BufferGeometry();
  lGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineCoords, 3));
  const lMat = new THREE.LineBasicMaterial({
    color: isAlt ? 0x94a3b8 : 0x64748b,
    transparent: true,
    opacity: isAlt ? 0.08 : 0.12,
  });
  group.add(new THREE.LineSegments(lGeo, lMat));

  let isUnmounted = false;
  let isHidden = document.hidden;
  let rafId = 0;
  let ptrX = 0, ptrY = 0;
  const renderOnce = () => {
    if (isUnmounted) return;
    group.position.y = (window.scrollY || 0) * 0.0025;
    renderer.render(scene, camera);
  };
  const onMove = (e) => {
    ptrX = (e.clientX / window.innerWidth) * 2 - 1;
    ptrY = (e.clientY / window.innerHeight) * 2 - 1;
  };
  const onResize = () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth <= 768 ? 1.5 : 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    if (isReduced) renderOnce();
  };
  const onScroll = () => {
    if (isReduced) renderOnce();
  };
  const onVisibility = () => {
    isHidden = document.hidden;
    if (!isHidden && !isReduced && !isUnmounted && !rafId) {
      rafId = requestAnimationFrame(render);
    }
  };
  window.addEventListener('pointermove', onMove, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);

  const render = (now) => {
    rafId = 0;
    if (isUnmounted || isHidden || isReduced) return;
    const t = (now || 0) * 0.00022;
    group.rotation.y = Math.sin(t) * 0.12 + ptrX * 0.05;
    group.rotation.x = Math.cos(t * 0.8) * 0.06 + ptrY * 0.03;
    group.position.y = (window.scrollY || 0) * 0.0025;
    renderer.render(scene, camera);
    rafId = requestAnimationFrame(render);
  };
  if (isReduced) renderOnce();
  else rafId = requestAnimationFrame(render);

  return {
    setTheme(nextAlt) {
      isAlt = Boolean(nextAlt);
      pMat.color.setHex(isAlt ? 0x475569 : 0xc8ced6);
      pMat.opacity = isAlt ? 0.24 : 0.32;
      lMat.color.setHex(isAlt ? 0x94a3b8 : 0x64748b);
      lMat.opacity = isAlt ? 0.08 : 0.12;
      if (isReduced) renderOnce();
    },
    navigateZone: () => {},
    unmount() {
      isUnmounted = true;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
      pGeo.dispose();
      pMat.dispose();
      lGeo.dispose();
      lMat.dispose();
      softTex.dispose();
      renderer.dispose();
      canvas.remove();
      document.documentElement.classList.remove('theme-3d-reading');
      activeInstance = null;
    },
  };
}

export function unmount3DMode() {
  if (activeInstance) {
    activeInstance.unmount();
    activeInstance = null;
  }
}

export function set3DTheme(isAlt) {
  if (activeInstance) activeInstance.setTheme(isAlt);
}

export function navigate3DZone(zone, opts) {
  if (activeInstance) activeInstance.navigateZone(zone, opts);
}

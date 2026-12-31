import * as THREE from 'three';

function createCanvas(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

function finalizeTexture(canvas, { colorSpace = THREE.SRGBColorSpace, anisotropy = 8 } = {}) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = colorSpace;
  texture.anisotropy = anisotropy;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates radial micro-groove bump + warm terracotta-labeled vinyl disc textures.
 */
export function createVinylTextures() {
  const size = 1024;
  const half = size / 2;

  const colorCanvas = createCanvas(size, size);
  const cCtx = colorCanvas.getContext('2d');
  cCtx.fillStyle = '#18161a';
  cCtx.fillRect(0, 0, size, size);

  for (let r = half * 0.34; r < half * 0.985; r += 2) {
    const band = Math.sin(r * 0.22) * 0.5 + 0.5;
    const isBreak = (r > half * 0.56 && r < half * 0.578) || (r > half * 0.78 && r < half * 0.796);
    const tone = isBreak ? 10 : Math.round(18 + band * 14);
    cCtx.strokeStyle = `rgb(${tone + 2}, ${tone}, ${tone + 1})`;
    cCtx.lineWidth = isBreak ? 2 : 1.1;
    cCtx.beginPath();
    cCtx.arc(half, half, r, 0, Math.PI * 2);
    cCtx.stroke();
  }

  // Warm parchment & slate anisotropic light reflections
  const sheenGrad = cCtx.createConicGradient(Math.PI * 0.65, half, half);
  sheenGrad.addColorStop(0, 'rgba(255,253,248,0)');
  sheenGrad.addColorStop(0.08, 'rgba(229,183,159,0.18)');
  sheenGrad.addColorStop(0.14, 'rgba(255,253,248,0.03)');
  sheenGrad.addColorStop(0.5, 'rgba(255,253,248,0)');
  sheenGrad.addColorStop(0.58, 'rgba(178,196,210,0.16)');
  sheenGrad.addColorStop(0.66, 'rgba(255,253,248,0)');
  sheenGrad.addColorStop(1, 'rgba(255,253,248,0)');
  cCtx.fillStyle = sheenGrad;
  cCtx.fillRect(0, 0, size, size);

  // Center terracotta & cream printed record label
  const labelR = half * 0.345;
  cCtx.beginPath();
  cCtx.arc(half, half, labelR, 0, Math.PI * 2);
  cCtx.fillStyle = '#c96f4e';
  cCtx.fill();

  cCtx.beginPath();
  cCtx.arc(half, half, labelR * 0.9, 0, Math.PI * 2);
  cCtx.strokeStyle = 'rgba(255,253,248,0.45)';
  cCtx.lineWidth = 3;
  cCtx.stroke();

  cCtx.beginPath();
  cCtx.arc(half, half, labelR * 0.45, 0, Math.PI * 2);
  cCtx.fillStyle = '#a5563b';
  cCtx.fill();

  cCtx.fillStyle = '#fffdf8';
  cCtx.font = '700 22px Georgia, serif';
  cCtx.textAlign = 'center';
  cCtx.textBaseline = 'middle';
  cCtx.fillText('STUDIOFLOW', half, half - labelR * 0.62);

  cCtx.fillStyle = 'rgba(255,253,248,0.88)';
  cCtx.font = '600 15px "Helvetica Neue", Helvetica, Arial, sans-serif';
  cCtx.fillText('SIDE A  ·  33 RPM', half, half + labelR * 0.62);

  // Spindle hole graphic
  cCtx.beginPath();
  cCtx.arc(half, half, labelR * 0.1, 0, Math.PI * 2);
  cCtx.fillStyle = '#f7f0e0';
  cCtx.fill();

  // Bump map
  const bumpCanvas = createCanvas(size, size);
  const bCtx = bumpCanvas.getContext('2d');
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);
  for (let r = half * 0.35; r < half * 0.985; r += 2) {
    const shade = r % 4 === 0 ? 225 : 42;
    bCtx.strokeStyle = `rgb(${shade},${shade},${shade})`;
    bCtx.lineWidth = 1.1;
    bCtx.beginPath();
    bCtx.arc(half, half, r, 0, Math.PI * 2);
    bCtx.stroke();
  }
  bCtx.beginPath();
  bCtx.arc(half, half, labelR, 0, Math.PI * 2);
  bCtx.fillStyle = '#909090';
  bCtx.fill();

  return {
    map: finalizeTexture(colorCanvas),
    bumpMap: finalizeTexture(bumpCanvas, { colorSpace: THREE.NoColorSpace }),
  };
}

/**
 * Generates an archival letterpress editorial card texture.
 */
export function createCardTexture({
  eyebrow = 'RELEASE KIT',
  title = 'After Midnight',
  lines = ['5 Editorial Titles', '12 Discovery Tags'],
  accent = '#c96f4e',
  dark = false,
  width = 512,
  height = 320,
}) {
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = dark ? '#1c1a1f' : '#fffdf8';
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = dark ? 'rgba(255,253,248,0.16)' : 'rgba(43,36,29,0.22)';
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, width - 6, height - 6);

  ctx.fillStyle = accent;
  ctx.fillRect(36, 36, 52, 5);

  ctx.fillStyle = dark ? '#e5b79f' : '#524c40';
  ctx.font = '700 18px "Helvetica Neue", Helvetica, Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(eyebrow.toUpperCase(), 36, 62);

  ctx.fillStyle = dark ? '#fffdf8' : '#1c1a1f';
  ctx.font = '700 42px Georgia, serif';
  const words = title.split(' ');
  let line = '';
  let y = 104;
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > width - 72 && line) {
      ctx.fillText(line, 36, y);
      line = w;
      y += 48;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, 36, y);

  ctx.fillStyle = dark ? 'rgba(255,253,248,0.72)' : '#68625c';
  ctx.font = '500 22px "Courier New", Courier, monospace';
  let ly = Math.max(y + 62, height - 42 - lines.length * 32);
  lines.forEach((text) => {
    ctx.fillText(text, 36, ly);
    ly += 34;
  });

  return finalizeTexture(canvas);
}

/**
 * Generates a warm pastel-wash vinyl jacket cover echoing Urbanworks' architectural art direction.
 */
export function createSleeveTexture({
  catalog = 'FOLIO 01 / 2027',
  title = 'After\nMidnight',
  footer = 'AUDIO · FILM · PRINT',
  accent = '#c96f4e',
}) {
  const size = 768;
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');

  const bg = ctx.createLinearGradient(0, 0, size, size);
  bg.addColorStop(0, '#fffdf8');
  bg.addColorStop(1, '#f3e6d4');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = 'rgba(43,36,29,0.22)';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, size - 4, size - 4);

  // Warm painted horizon block
  ctx.fillStyle = '#e7d6c2';
  ctx.fillRect(54, 108, size - 108, 490);

  ctx.save();
  ctx.beginPath();
  ctx.rect(54, 108, size - 108, 490);
  ctx.clip();

  // Slate sky wash + terracotta sun block
  const wash = ctx.createLinearGradient(54, 108, size - 54, 598);
  wash.addColorStop(0, '#b2c4d2');
  wash.addColorStop(0.55, '#e8d7c5');
  wash.addColorStop(1, '#c96f4e');
  ctx.fillStyle = wash;
  ctx.fillRect(54, 108, size - 108, 490);

  ctx.fillStyle = '#17213a';
  ctx.beginPath();
  ctx.arc(size - 120, 560, 230, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(195, 220, 108, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = 'rgba(28,26,31,0.14)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(54, 180 + i * 72);
    ctx.lineTo(size - 54, 180 + i * 72);
    ctx.stroke();
  }
  ctx.restore();

  ctx.fillStyle = '#524c40';
  ctx.font = '700 20px "Helvetica Neue", Helvetica, Arial, sans-serif';
  ctx.fillText(catalog, 54, 64);

  ctx.fillStyle = '#766c5c';
  ctx.font = '600 18px "Helvetica Neue", Helvetica, Arial, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('PRESSING 01', size - 54, 64);
  ctx.textAlign = 'left';

  ctx.fillStyle = '#fffdf8';
  ctx.font = 'italic 700 72px Georgia, serif';
  const rows = title.split('\n');
  rows.forEach((row, idx) => {
    ctx.fillText(row, 84, 468 + idx * 72);
  });

  ctx.strokeStyle = 'rgba(43,36,29,0.2)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(54, 650);
  ctx.lineTo(size - 54, 650);
  ctx.stroke();

  ctx.fillStyle = '#68625c';
  ctx.font = '600 18px "Helvetica Neue", Helvetica, Arial, sans-serif';
  ctx.fillText(footer, 54, 696);

  ctx.fillStyle = '#1c1a1f';
  ctx.font = '700 18px "Helvetica Neue", Helvetica, Arial, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('STEREO', size - 54, 696);

  return finalizeTexture(canvas);
}

/**
 * Generates a warm dusk cinematic 35mm film frame texture.
 */
export function createFilmFrameTexture() {
  const width = 640;
  const height = 400;
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  const sky = ctx.createLinearGradient(0, 0, width, height);
  sky.addColorStop(0, '#17213a');
  sky.addColorStop(0.55, '#4b6476');
  sky.addColorStop(1, '#c96f4e');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = 'rgba(255, 214, 140, 0.35)';
  ctx.beginPath();
  ctx.arc(430, 175, 88, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#fff5dc';
  ctx.beginPath();
  ctx.arc(430, 175, 34, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = 'rgba(255,253,248,0.22)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(width / 3, 28);
  ctx.lineTo(width / 3, height - 28);
  ctx.moveTo((width * 2) / 3, 28);
  ctx.lineTo((width * 2) / 3, height - 28);
  ctx.moveTo(28, height / 2);
  ctx.lineTo(width - 28, height / 2);
  ctx.stroke();

  ctx.fillStyle = 'rgba(255,253,248,0.9)';
  ctx.font = '600 18px "Courier New", Courier, monospace';
  ctx.fillText('35MM  ·  24 FPS', 34, 48);
  ctx.fillText('SCENE 04  —  TAKE 02', 34, height - 30);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#ffd68c';
  ctx.fillText('2.39:1', width - 34, 48);
  ctx.fillStyle = '#fffdf8';
  ctx.fillText('00:02:14:08', width - 34, height - 30);

  return finalizeTexture(canvas);
}

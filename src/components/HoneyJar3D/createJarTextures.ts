import * as THREE from 'three';

export interface JarTextureSet {
  frontLabel: THREE.CanvasTexture;
  backLabel: THREE.CanvasTexture;
  lidSticker: THREE.CanvasTexture;
  sealStrip: THREE.CanvasTexture;
  woodAlbedo: THREE.CanvasTexture;
  woodBump: THREE.CanvasTexture;
  woodRoughness: THREE.CanvasTexture;
  bottomBump: THREE.CanvasTexture;
  shadowTexture: THREE.CanvasTexture;
  glowSprite: THREE.CanvasTexture;
  dispose: () => void;
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');
  return [canvas, ctx];
}

function configureTexture(
  canvas: HTMLCanvasElement,
  isColor: boolean,
  anisotropy = 4,
  repeatX = 1,
  repeatY = 1
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = Math.max(1, anisotropy);
  tex.wrapS = repeatX > 1 ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  tex.wrapT = repeatY > 1 ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  if (repeatX !== 1 || repeatY !== 1) tex.repeat.set(repeatX, repeatY);
  tex.needsUpdate = true;
  return tex;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawHex(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i - Math.PI / 6;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

function drawBaobabSilhouette(
  ctx: CanvasRenderingContext2D,
  cx: number,
  baseY: number,
  scale: number,
  color: string
) {
  ctx.save();
  ctx.translate(cx, baseY);
  ctx.scale(scale, scale);
  ctx.fillStyle = color;

  ctx.beginPath();
  ctx.moveTo(-26, 0);
  ctx.quadraticCurveTo(-18, -45, -14, -95);
  ctx.lineTo(-42, -132);
  ctx.lineTo(-26, -136);
  ctx.lineTo(-8, -110);
  ctx.lineTo(0, -142);
  ctx.lineTo(12, -110);
  ctx.lineTo(34, -138);
  ctx.lineTo(44, -128);
  ctx.lineTo(16, -92);
  ctx.quadraticCurveTo(18, -45, 28, 0);
  ctx.closePath();
  ctx.fill();

  const puffs = [
    [-46, -136, 28],
    [-20, -150, 32],
    [12, -154, 34],
    [42, -136, 28],
    [0, -138, 26],
  ];
  puffs.forEach(([x, y, r]) => {
    ctx.beginPath();
    ctx.ellipse(x, y, r * 1.15, r * 0.62, 0, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.restore();
}

function drawBrandLogo(
  ctx: CanvasRenderingContext2D,
  logoImg: HTMLImageElement | null,
  cx: number,
  cy: number,
  maxW: number,
  maxH: number
) {
  if (logoImg && logoImg.complete && logoImg.naturalWidth > 0) {
    const ratio = logoImg.naturalWidth / logoImg.naturalHeight;
    let w = maxW;
    let h = w / ratio;
    if (h > maxH) {
      h = maxH;
      w = h * ratio;
    }
    ctx.save();
    ctx.globalCompositeOperation = 'multiply';
    ctx.drawImage(logoImg, cx - w / 2, cy - h / 2, w, h);
    ctx.restore();
    return;
  }

  ctx.save();
  ctx.translate(cx, cy - maxH * 0.14);
  ctx.fillStyle = '#612F12';
  ctx.beginPath();
  ctx.ellipse(0, 0, maxH * 0.13, maxH * 0.19, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#6E6002';
  ctx.lineWidth = Math.max(2, maxH * 0.03);
  ctx.beginPath();
  ctx.ellipse(-maxH * 0.16, -maxH * 0.06, maxH * 0.16, maxH * 0.08, -0.5, 0, Math.PI * 2);
  ctx.ellipse(maxH * 0.16, -maxH * 0.06, maxH * 0.16, maxH * 0.08, 0.5, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.fillStyle = '#612F12';
  ctx.font = `700 ${Math.round(maxH * 0.28)}px Inter, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Kër Lem', cx, cy + maxH * 0.26);
  ctx.restore();
}

function buildFrontLabelCanvas(logoImg: HTMLImageElement | null): HTMLCanvasElement {
  const [canvas, ctx] = makeCanvas(1024, 680);

  const bg = ctx.createLinearGradient(0, 0, 0, 680);
  bg.addColorStop(0, '#FBF3EC');
  bg.addColorStop(0.55, '#F5E5D8');
  bg.addColorStop(1, '#E8C589');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 680);

  for (let i = 0; i < 1800; i++) {
    const x = Math.random() * 1024;
    const y = Math.random() * 680;
    const alpha = 0.015 + Math.random() * 0.02;
    ctx.fillStyle = Math.random() > 0.5 ? `rgba(97,47,18,${alpha})` : `rgba(255,255,255,${alpha})`;
    ctx.fillRect(x, y, 2, 2);
  }

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, 445);
  ctx.quadraticCurveTo(512, 340, 1024, 445);
  ctx.lineTo(1024, 680);
  ctx.lineTo(0, 680);
  ctx.closePath();
  const goldGrad = ctx.createLinearGradient(0, 360, 0, 680);
  goldGrad.addColorStop(0, 'rgba(245,179,33,0.42)');
  goldGrad.addColorStop(0.55, 'rgba(224,142,20,0.68)');
  goldGrad.addColorStop(1, 'rgba(181,96,10,0.85)');
  ctx.fillStyle = goldGrad;
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.strokeStyle = '#6E6002';
  ctx.lineWidth = 4;
  drawRoundedRect(ctx, 26, 22, 972, 636, 30);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(97,47,18,0.28)';
  ctx.lineWidth = 1.5;
  drawRoundedRect(ctx, 38, 34, 948, 612, 24);
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.strokeStyle = 'rgba(110,96,2,0.16)';
  ctx.lineWidth = 2;
  const hexes = [
    [118, 128, 32],
    [174, 160, 32],
    [118, 192, 32],
    [906, 128, 32],
    [850, 160, 32],
    [906, 192, 32],
  ];
  hexes.forEach(([x, y, r]) => {
    drawHex(ctx, x, y, r);
    ctx.stroke();
  });
  ctx.restore();

  drawBaobabSilhouette(ctx, 185, 598, 0.9, 'rgba(97,47,18,0.18)');
  drawBaobabSilhouette(ctx, 845, 598, 0.78, 'rgba(97,47,18,0.15)');

  drawBrandLogo(ctx, logoImg, 512, 168, 340, 198);

  ctx.save();
  ctx.fillStyle = '#6E6002';
  ctx.font = 'italic 500 28px "Cormorant Garamond", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('Le miel comme il devrait être.', 512, 294);

  ctx.strokeStyle = 'rgba(97,47,18,0.4)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(260, 322);
  ctx.lineTo(492, 322);
  ctx.moveTo(532, 322);
  ctx.lineTo(764, 322);
  ctx.stroke();
  ctx.fillStyle = '#F5B321';
  ctx.beginPath();
  ctx.moveTo(512, 314);
  ctx.lineTo(520, 322);
  ctx.lineTo(512, 330);
  ctx.lineTo(504, 322);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#341707';
  ctx.font = 'italic 700 94px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('miel pur', 512, 412);

  ctx.fillStyle = '#341707';
  ctx.font = '700 27px Inter, sans-serif';
  ctx.fillText('100 % NATUREL', 512, 468);

  ctx.fillStyle = '#612F12';
  ctx.font = '600 24px "DM Sans", sans-serif';
  ctx.fillText('Non chauffé  ·  Origine Tambacounda', 512, 506);

  ctx.save();
  ctx.translate(684, 566);
  ctx.rotate(-0.45);
  ctx.fillStyle = '#612F12';
  ctx.fillRect(-5, -24, 10, 56);
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.ellipse(0, -28 + i * 7, 16 - Math.abs(i) * 1.6, 3.8, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  drawRoundedRect(ctx, 418, 540, 188, 66, 33);
  ctx.fillStyle = '#341707';
  ctx.fill();
  ctx.strokeStyle = '#F5B321';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.fillStyle = '#F5E5D8';
  ctx.font = '700 34px Inter, sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillText('500 g', 512, 574);
  ctx.restore();

  return canvas;
}

function buildBackLabelCanvas(): HTMLCanvasElement {
  const [canvas, ctx] = makeCanvas(768, 580);

  const bg = ctx.createLinearGradient(0, 0, 0, 580);
  bg.addColorStop(0, '#3B1B09');
  bg.addColorStop(1, '#261004');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 768, 580);

  ctx.strokeStyle = '#F5B321';
  ctx.lineWidth = 3.5;
  drawRoundedRect(ctx, 26, 26, 716, 528, 26);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(245,229,216,0.22)';
  ctx.lineWidth = 1.5;
  drawRoundedRect(ctx, 40, 40, 688, 500, 18);
  ctx.stroke();

  ctx.save();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#F5B321';
  ctx.font = '700 36px Inter, sans-serif';
  ctx.fillText('KËR LEM', 384, 100);

  ctx.fillStyle = '#F5E5D8';
  ctx.font = 'italic 500 24px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('La maison du quotidien', 384, 136);

  ctx.strokeStyle = 'rgba(245,179,33,0.45)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(150, 162);
  ctx.lineTo(618, 162);
  ctx.stroke();

  ctx.textAlign = 'left';
  const rows: Array<[string, string]> = [
    ['Produit :', 'Miel Pur'],
    ['Origine :', 'Tambacounda, Sénégal'],
    ['Poids net :', '500 g'],
    ['Pureté :', '100 % naturel · non chauffé'],
  ];

  rows.forEach(([label, value], idx) => {
    const y = 216 + idx * 48;
    ctx.fillStyle = '#F5B321';
    ctx.font = '600 23px Inter, sans-serif';
    ctx.fillText(label, 86, y);
    ctx.fillStyle = '#F5E5D8';
    ctx.font = '400 23px "DM Sans", sans-serif';
    ctx.fillText(value, 268, y);
  });

  ctx.textAlign = 'center';
  ctx.strokeStyle = 'rgba(245,229,216,0.2)';
  ctx.beginPath();
  ctx.moveTo(120, 412);
  ctx.lineTo(648, 412);
  ctx.stroke();

  ctx.fillStyle = '#F5E5D8';
  ctx.font = '500 21px "DM Sans", sans-serif';
  ctx.fillText('Sans additifs  ·  Sans sucre ajouté', 384, 452);

  ctx.fillStyle = 'rgba(245,229,216,0.78)';
  ctx.font = '400 18px "DM Sans", sans-serif';
  ctx.fillText('À conserver dans un endroit frais et sec,', 384, 492);
  ctx.fillText('à l’abri de la lumière et de la chaleur.', 384, 518);
  ctx.restore();

  return canvas;
}

function buildLidStickerCanvas(logoImg: HTMLImageElement | null): HTMLCanvasElement {
  const [canvas, ctx] = makeCanvas(512, 512);
  const cx = 256;
  const cy = 256;

  ctx.fillStyle = '#FBF3EC';
  ctx.beginPath();
  ctx.arc(cx, cy, 250, 0, Math.PI * 2);
  ctx.fill();

  const rad = ctx.createRadialGradient(cx, cy, 40, cx, cy, 250);
  rad.addColorStop(0, '#FBF3EC');
  rad.addColorStop(0.75, '#F5E5D8');
  rad.addColorStop(1, '#E6C9A8');
  ctx.fillStyle = rad;
  ctx.beginPath();
  ctx.arc(cx, cy, 248, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#6E6002';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(cx, cy, 224, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(97,47,18,0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, 206, 0, Math.PI * 2);
  ctx.stroke();

  drawBrandLogo(ctx, logoImg, cx, cy - 18, 255, 195);

  ctx.fillStyle = '#612F12';
  ctx.font = '700 22px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('MIEL PUR · 500 g', cx, cy + 132);

  ctx.fillStyle = '#6E6002';
  ctx.font = '500 18px "DM Sans", sans-serif';
  ctx.fillText('Tambacounda', cx, cy + 162);

  return canvas;
}

function buildSealStripCanvas(logoImg: HTMLImageElement | null): HTMLCanvasElement {
  const [canvas, ctx] = makeCanvas(256, 768);

  const grad = ctx.createLinearGradient(0, 0, 256, 0);
  grad.addColorStop(0, '#E9D3B8');
  grad.addColorStop(0.5, '#FBF3EC');
  grad.addColorStop(1, '#E9D3B8');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 768);

  ctx.strokeStyle = '#6E6002';
  ctx.lineWidth = 5;
  ctx.strokeRect(14, 14, 228, 740);

  ctx.strokeStyle = 'rgba(245,179,33,0.7)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(28, 12);
  ctx.lineTo(28, 756);
  ctx.moveTo(228, 12);
  ctx.lineTo(228, 756);
  ctx.stroke();

  ctx.save();
  ctx.translate(128, 384);
  ctx.rotate(-Math.PI / 2);
  drawBrandLogo(ctx, logoImg, 0, -20, 220, 140);
  ctx.fillStyle = '#612F12';
  ctx.font = '700 22px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('SCELLÉ · 100 % PUR', 0, 74);
  ctx.restore();

  return canvas;
}

function buildWoodTextures(): {
  albedo: HTMLCanvasElement;
  bump: HTMLCanvasElement;
  roughness: HTMLCanvasElement;
} {
  const [albedo, actx] = makeCanvas(512, 512);
  const [bump, bctx] = makeCanvas(512, 512);
  const [roughness, rctx] = makeCanvas(512, 512);

  actx.fillStyle = '#B88452';
  actx.fillRect(0, 0, 512, 512);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, 512, 512);
  rctx.fillStyle = '#A8A8A8';
  rctx.fillRect(0, 0, 512, 512);

  for (let y = 0; y < 512; y++) {
    const wave =
      Math.sin(y * 0.09) * 0.5 +
      Math.sin(y * 0.23 + 1.4) * 0.3 +
      Math.sin(y * 0.61) * 0.2;
    const tone = Math.round(wave * 24);
    const r = Math.max(0, Math.min(255, 178 + tone));
    const g = Math.max(0, Math.min(255, 126 + Math.round(tone * 0.78)));
    const b = Math.max(0, Math.min(255, 76 + Math.round(tone * 0.58)));
    actx.fillStyle = `rgb(${r},${g},${b})`;
    actx.fillRect(0, y, 512, 1);

    const bg = Math.max(0, Math.min(255, 128 + tone * 2));
    bctx.fillStyle = `rgb(${bg},${bg},${bg})`;
    bctx.fillRect(0, y, 512, 1);

    // Subtle satin/matte roughness variation along turned wood rings (0.58 .. 0.82)
    const rg = Math.max(148, Math.min(210, 176 - tone));
    rctx.fillStyle = `rgb(${rg},${rg},${rg})`;
    rctx.fillRect(0, y, 512, 1);
  }

  for (let i = 0; i < 65; i++) {
    const y = Math.random() * 512;
    const w = 80 + Math.random() * 340;
    const x = Math.random() * 512;
    const alpha = 0.06 + Math.random() * 0.12;
    actx.fillStyle = Math.random() > 0.45 ? `rgba(74,40,15,${alpha})` : `rgba(225,180,124,${alpha})`;
    actx.fillRect(x, y, w, 1.5);
    actx.fillRect(x - 512, y, w, 1.5);

    bctx.fillStyle = `rgba(50,50,50,${alpha * 1.4})`;
    bctx.fillRect(x, y, w, 1.5);

    rctx.fillStyle = `rgba(228,228,228,${alpha * 1.6})`;
    rctx.fillRect(x, y, w, 1.5);
  }

  return { albedo, bump, roughness };
}

function buildBottomBumpCanvas(): HTMLCanvasElement {
  const [canvas, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 256; i += 8) {
    ctx.fillStyle = '#c8c8c8';
    ctx.fillRect(i, 0, 3, 256);
    ctx.fillStyle = '#404040';
    ctx.fillRect(i + 4, 0, 2, 256);
  }
  return canvas;
}

function buildShadowTextureCanvas(): HTMLCanvasElement {
  const [canvas, ctx] = makeCanvas(256, 256);
  const g = ctx.createRadialGradient(128, 128, 14, 128, 128, 122);
  g.addColorStop(0, 'rgba(28, 11, 2, 0.72)');
  g.addColorStop(0.45, 'rgba(42, 18, 5, 0.36)');
  g.addColorStop(0.8, 'rgba(42, 18, 5, 0.08)');
  g.addColorStop(1, 'rgba(42, 18, 5, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  return canvas;
}

function buildGlowSpriteCanvas(): HTMLCanvasElement {
  const [canvas, ctx] = makeCanvas(256, 256);
  const g = ctx.createRadialGradient(128, 128, 6, 128, 128, 126);
  g.addColorStop(0, 'rgba(255, 224, 128, 0.92)');
  g.addColorStop(0.32, 'rgba(245, 179, 33, 0.56)');
  g.addColorStop(0.68, 'rgba(204, 108, 12, 0.16)');
  g.addColorStop(1, 'rgba(204, 108, 12, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  return canvas;
}

export function createJarTextures(
  logoImg: HTMLImageElement | null,
  maxAnisotropy = 4
): JarTextureSet {
  const wood = buildWoodTextures();

  const frontLabel = configureTexture(buildFrontLabelCanvas(logoImg), true, maxAnisotropy);
  const backLabel = configureTexture(buildBackLabelCanvas(), true, maxAnisotropy);
  const lidSticker = configureTexture(buildLidStickerCanvas(logoImg), true, maxAnisotropy);
  const sealStrip = configureTexture(buildSealStripCanvas(logoImg), true, maxAnisotropy);
  const woodAlbedo = configureTexture(wood.albedo, true, maxAnisotropy, 1, 1);
  const woodBump = configureTexture(wood.bump, false, maxAnisotropy, 1, 1);
  const woodRoughness = configureTexture(wood.roughness, false, maxAnisotropy, 1, 1);
  const bottomBump = configureTexture(buildBottomBumpCanvas(), false, maxAnisotropy, 4, 1);
  const shadowTexture = configureTexture(buildShadowTextureCanvas(), true, maxAnisotropy);
  const glowSprite = configureTexture(buildGlowSpriteCanvas(), true, maxAnisotropy);

  return {
    frontLabel,
    backLabel,
    lidSticker,
    sealStrip,
    woodAlbedo,
    woodBump,
    woodRoughness,
    bottomBump,
    shadowTexture,
    glowSprite,
    dispose: () => {
      frontLabel.dispose();
      backLabel.dispose();
      lidSticker.dispose();
      sealStrip.dispose();
      woodAlbedo.dispose();
      woodBump.dispose();
      woodRoughness.dispose();
      bottomBump.dispose();
      shadowTexture.dispose();
      glowSprite.dispose();
    },
  };
}

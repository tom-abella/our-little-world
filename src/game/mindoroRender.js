function rounded(ctx, x, y, w, h, radius, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, radius);
  ctx.fill();
}

function drawMotorbike(ctx, { x, y, w, h }) {
  const wheelR = h * 0.27;
  const wheelY = y + h - wheelR - 2;
  ctx.fillStyle = "rgba(0,0,0,.2)";
  ctx.beginPath();
  ctx.ellipse(x + w / 2, y + h, w * 0.42, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  for (const wx of [x + w * 0.2, x + w * 0.8]) {
    ctx.fillStyle = "#23252b";
    ctx.beginPath();
    ctx.arc(wx, wheelY, wheelR, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#8d939c";
    ctx.beginPath();
    ctx.arc(wx, wheelY, wheelR * 0.4, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = "#b6362f";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x + w * 0.28, wheelY - 3);
  ctx.lineTo(x + w * 0.46, y + h * 0.42);
  ctx.lineTo(x + w * 0.72, wheelY - 3);
  ctx.stroke();
  ctx.lineCap = "butt";

  rounded(ctx, x + w * 0.3, y + h * 0.3, w * 0.42, h * 0.24, 6, "#d3423a");
  rounded(ctx, x + w * 0.34, y + h * 0.19, w * 0.3, h * 0.13, 4, "#2b2733");
  rounded(ctx, x + w * 0.24, y + h * 0.36, w * 0.16, h * 0.1, 3, "#c13a33");

  ctx.strokeStyle = "#3a3d46";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + w * 0.76, y + h * 0.4);
  ctx.lineTo(x + w * 0.86, y + h * 0.17);
  ctx.stroke();

  ctx.fillStyle = "#ffd98a";
  ctx.beginPath();
  ctx.arc(x + w * 0.86, y + h * 0.42, 4, 0, Math.PI * 2);
  ctx.fill();
}

function drawStairs(ctx, { x, y, w, h }) {
  rounded(ctx, x, y, w, h, 8, "#3a2c22");
  for (let i = 0; i < 4; i++) {
    const stepY = y + 10 + i * ((h - 20) / 4);
    ctx.fillStyle = i % 2 ? "#8a6a4a" : "#a8875f";
    ctx.fillRect(x + 8, stepY, w - 16, 10);
  }
  ctx.fillStyle = "#f8ead2";
  ctx.font = "bold 10px ui-monospace, monospace";
  ctx.textAlign = "center";
  ctx.fillText("CARNIVAL", x + w / 2, y + h + 16);
}

export function drawMindoroWorld(ctx, map) {
  const sky = ctx.createLinearGradient(0, 0, 0, 200);
  sky.addColorStop(0, "#79c3e2");
  sky.addColorStop(1, "#e7f5e6");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 960, 200);

  ctx.fillStyle = "rgba(255,233,168,.9)";
  ctx.beginPath();
  ctx.arc(770, 66, 34, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(255,255,255,.72)";
  for (const [cx, cy, s] of [[150, 62, 1], [420, 38, 0.75], [640, 92, 0.55]]) {
    for (const [dx, dy, r] of [[-30, 6, 20], [0, 0, 26], [28, 8, 18], [4, 12, 22]]) {
      ctx.beginPath();
      ctx.arc(cx + dx * s, cy + dy * s, r * s, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Two mountain ranges behind the water.
  ctx.fillStyle = "#8ba7ad";
  ctx.beginPath();
  ctx.moveTo(0, 200);
  ctx.lineTo(90, 92);
  ctx.lineTo(170, 160);
  ctx.lineTo(260, 70);
  ctx.lineTo(360, 158);
  ctx.lineTo(466, 84);
  ctx.lineTo(560, 166);
  ctx.lineTo(664, 90);
  ctx.lineTo(760, 160);
  ctx.lineTo(856, 104);
  ctx.lineTo(960, 186);
  ctx.lineTo(960, 200);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#5f8a6b";
  ctx.beginPath();
  ctx.moveTo(0, 200);
  ctx.lineTo(60, 150);
  ctx.lineTo(150, 190);
  ctx.lineTo(250, 128);
  ctx.lineTo(340, 186);
  ctx.lineTo(430, 142);
  ctx.lineTo(520, 192);
  ctx.lineTo(620, 138);
  ctx.lineTo(710, 188);
  ctx.lineTo(820, 146);
  ctx.lineTo(900, 192);
  ctx.lineTo(960, 168);
  ctx.lineTo(960, 200);
  ctx.closePath();
  ctx.fill();

  // Sea and beach below the mountains.
  const sea = ctx.createLinearGradient(0, 200, 0, 300);
  sea.addColorStop(0, "#4d9fc0");
  sea.addColorStop(1, "#8fd7d6");
  ctx.fillStyle = sea;
  ctx.fillRect(0, 200, 960, 100);
  ctx.strokeStyle = "rgba(255,255,255,.5)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 7; i++) {
    const y = 210 + i * 12;
    for (let x = (i % 2) * 30; x < 960; x += 60) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 22, y);
      ctx.stroke();
    }
  }
  ctx.fillStyle = "#f2e2bb";
  ctx.fillRect(0, 300, 960, 34);
  ctx.fillStyle = "rgba(255,255,255,.55)";
  ctx.fillRect(0, 300, 960, 4);

  // The roof deck in the foreground.
  ctx.fillStyle = "#cfa87b";
  ctx.fillRect(0, 334, 960, 242);
  ctx.fillStyle = "rgba(120,82,50,.25)";
  for (let y = 348; y < 576; y += 34) ctx.fillRect(0, y, 960, 2);
  for (let x = 0; x < 960; x += 96) ctx.fillRect(x, 334, 2, 242);
  ctx.fillStyle = "#7a5a3e";
  ctx.fillRect(0, 326, 960, 10);
  for (let x = 20; x < 960; x += 48) {
    ctx.fillStyle = "#8c6a48";
    ctx.fillRect(x, 316, 6, 18);
  }

  ctx.fillStyle = "#f8ead2";
  ctx.font = "bold 12px ui-monospace, monospace";
  ctx.textAlign = "left";
  ctx.fillText("OCCIDENTAL MINDORO · ROOF DECK", 40, 356);

  for (const prop of map.props) {
    if (prop.type === "mindoro-bike") drawMotorbike(ctx, prop);
    else if (prop.type === "mindoro-stairs") drawStairs(ctx, prop);
  }
}

function drawFerrisWheel(ctx) {
  const cx = 760;
  const cy = 230;
  const r = 116;

  ctx.strokeStyle = "#9aa2b7";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(cx - 62, 412);
  ctx.lineTo(cx, cy + 10);
  ctx.lineTo(cx + 62, 412);
  ctx.moveTo(cx - 46, 348);
  ctx.lineTo(cx + 46, 348);
  ctx.stroke();

  const colors = ["#e8836a", "#f2c15c", "#8bc7a4", "#c78bc0", "#7eb3dd", "#e8dfae"];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    ctx.strokeStyle = "rgba(233,227,210,.55)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(x, y);
    ctx.stroke();
    rounded(ctx, x - 8, y - 4, 16, 12, 3, colors[i % colors.length]);
  }
  ctx.strokeStyle = "#e9e3d2";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = "#8f96a8";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.62, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#ffe9a8";
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * (r + 8), cy + Math.sin(a) * (r + 8), 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = "#e9e3d2";
  ctx.beginPath();
  ctx.arc(cx, cy, 8, 0, Math.PI * 2);
  ctx.fill();
}

function drawCarnivalStall(ctx, p) {
  ctx.fillStyle = "rgba(0,0,0,.25)";
  ctx.fillRect(p.x + 6, p.y + 10, p.w, p.h);
  rounded(ctx, p.x, p.y + 24, p.w, p.h - 24, 6, "#6d3f33");
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = i % 2 ? "#f2e3c4" : "#c8554b";
    ctx.fillRect(p.x + i * (p.w / 5), p.y + 8, p.w / 5 + 1, 30);
  }
  rounded(ctx, p.x + 12, p.y - 4, p.w - 24, 18, 4, "#4a2f24");
  ctx.fillStyle = "#ffe9c9";
  ctx.font = "bold 11px ui-monospace, monospace";
  ctx.textAlign = "center";
  ctx.fillText(p.label, p.x + p.w / 2, p.y + 9);
  rounded(ctx, p.x + 10, p.y + p.h - 38, p.w - 20, 28, 4, "#9a6a4a");
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = i % 2 ? "#ffe9a8" : "#ffb3a0";
    ctx.beginPath();
    ctx.arc(p.x + 22 + i * ((p.w - 44) / 3), p.y + 32, 3, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawCarnivalCrowd(ctx, p) {
  // Kuya, his wife, and their son and daughter.
  const people = [
    { color: "#7fb0d8", scale: 1 },
    { color: "#f0a3c0", scale: 1 },
    { color: "#f2c15c", scale: 0.62 },
    { color: "#8cc9a5", scale: 0.62 },
  ];
  people.forEach((person, i) => {
    const s = person.scale;
    const x = p.x + 24 + (i * (p.w - 48)) / (people.length - 1);
    const feet = p.y + p.h - 10 - (i % 2) * 6;
    ctx.fillStyle = "rgba(0,0,0,.22)";
    ctx.beginPath();
    ctx.ellipse(x, feet + 2, 12 * s, 4 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    rounded(ctx, x - 7 * s, feet - 26 * s, 14 * s, 24 * s, 5, person.color);
    ctx.fillStyle = "#f2c9a7";
    ctx.beginPath();
    ctx.arc(x, feet - 32 * s, 6 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#33251d";
    ctx.beginPath();
    ctx.arc(x, feet - 34 * s, 6 * s, Math.PI, Math.PI * 2);
    ctx.fill();
  });
}

function drawHorrorTrain(ctx, p) {
  const trackY = p.y + p.h - 14;
  ctx.fillStyle = "rgba(0,0,0,.3)";
  ctx.beginPath();
  ctx.ellipse(p.x + p.w / 2, trackY + 8, p.w * 0.46, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#6b5a48";
  ctx.fillRect(p.x - 8, trackY + 2, p.w + 16, 4);

  const carW = (p.w - 12) / 3;
  for (let i = 0; i < 3; i++) {
    const x = p.x + i * (carW + 6);
    const top = p.y + 16;
    const h = p.h - 36;
    rounded(ctx, x, top, carW, h, 8, i === 0 ? "#4a3563" : "#3a2c4d");
    rounded(ctx, x + 2, top - 9, carW - 4, 14, 6, "#241a33");
    for (let w = 0; w < 2; w++) {
      const lit = i === 0 && w === 0;
      rounded(ctx, x + 10 + w * (carW / 2 - 2), top + 12, carW / 2 - 20, 18, 3, lit ? "#c9f29b" : "#ffd98a");
    }
    ctx.fillStyle = "#1c1a22";
    for (const wx of [x + carW * 0.3, x + carW * 0.72]) {
      ctx.beginPath();
      ctx.arc(wx, trackY - 2, 7, 0, Math.PI * 2);
      ctx.fill();
    }
    if (i === 1) {
      ctx.fillStyle = "#f8ead2";
      ctx.font = "bold 10px ui-monospace, monospace";
      ctx.textAlign = "center";
      ctx.fillText("HORROR TRAIN", x + carW / 2, top + h - 10);
    }
  }
  rounded(ctx, p.x + 8, p.y + 2, 22, 16, 4, "#241a33");
  ctx.fillStyle = "rgba(201,242,155,.35)";
  ctx.beginPath();
  ctx.arc(p.x + 19, p.y + 2, 10, Math.PI, Math.PI * 2);
  ctx.fill();
}

function drawKapeCart(ctx, p) {
  ctx.fillStyle = "rgba(0,0,0,.25)";
  ctx.fillRect(p.x + 5, p.y + 10, p.w, p.h);
  rounded(ctx, p.x, p.y + 18, p.w, p.h - 18, 6, "#7a4a3a");
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = i % 2 ? "#f2e3c4" : "#4f8a7b";
    ctx.fillRect(p.x + i * (p.w / 4), p.y + 4, p.w / 4 + 1, 22);
  }
  rounded(ctx, p.x + 8, p.y + p.h - 28, p.w - 16, 20, 4, "#9a6a4a");
  rounded(ctx, p.x + p.w / 2 - 11, p.y + 34, 22, 18, 3, "#fdf7ec");
  ctx.strokeStyle = "#c9a37a";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(p.x + p.w / 2 + 12, p.y + 43, 5, -Math.PI / 2, Math.PI / 2);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,.55)";
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 2; i++) {
    ctx.beginPath();
    ctx.moveTo(p.x + p.w / 2 - 4 + i * 8, p.y + 30);
    ctx.quadraticCurveTo(p.x + p.w / 2 - 8 + i * 8, p.y + 24, p.x + p.w / 2 - 4 + i * 8, p.y + 18);
    ctx.stroke();
  }
  ctx.fillStyle = "#f8ead2";
  ctx.font = "bold 10px ui-monospace, monospace";
  ctx.textAlign = "center";
  ctx.fillText("KAPE", p.x + p.w / 2, p.y + p.h + 12);
}

function drawStringLights(ctx, y) {
  ctx.strokeStyle = "rgba(255,233,168,.35)";
  ctx.lineWidth = 1.5;
  for (const [x1, x2] of [[0, 480], [480, 960]]) {
    ctx.beginPath();
    ctx.moveTo(x1, y);
    ctx.quadraticCurveTo((x1 + x2) / 2, y + 34, x2, y);
    ctx.stroke();
    for (let i = 1; i < 7; i++) {
      const t = i / 7;
      const lx = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
      const ly = (1 - t) * (1 - t) * y + 2 * (1 - t) * t * (y + 34) + t * t * y + 2;
      ctx.fillStyle = i % 2 ? "#ffe9a8" : "#ff9d8a";
      ctx.beginPath();
      ctx.arc(lx, ly, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

export function drawMindoroCarnivalWorld(ctx, map) {
  const sky = ctx.createLinearGradient(0, 0, 0, 200);
  sky.addColorStop(0, "#141a33");
  sky.addColorStop(1, "#3c2d51");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 960, 200);
  for (let i = 0; i < 40; i++) {
    ctx.fillStyle = i % 3 ? "rgba(255,255,255,.5)" : "rgba(255,233,168,.75)";
    ctx.fillRect((i * 197) % 940, 8 + ((i * 53) % 170), 2, 2);
  }
  drawStringLights(ctx, 58);

  ctx.fillStyle = "#4f4436";
  ctx.fillRect(0, 200, 960, 376);
  for (let i = 0; i < 70; i++) {
    ctx.fillStyle = i % 2 ? "rgba(122,104,80,.35)" : "rgba(60,72,52,.3)";
    ctx.fillRect((i * 137) % 950, 210 + ((i * 71) % 340), 10, 4);
  }
  ctx.fillStyle = "#6b5a48";
  ctx.beginPath();
  ctx.moveTo(420, 576);
  ctx.lineTo(540, 576);
  ctx.lineTo(520, 240);
  ctx.lineTo(440, 240);
  ctx.closePath();
  ctx.fill();

  drawFerrisWheel(ctx);

  for (const prop of map.props) {
    if (prop.type === "carnival-stall") drawCarnivalStall(ctx, prop);
    else if (prop.type === "carnival-crowd") drawCarnivalCrowd(ctx, prop);
    else if (prop.type === "horror-train") drawHorrorTrain(ctx, prop);
    else if (prop.type === "carnival-kape") drawKapeCart(ctx, prop);
  }

  ctx.fillStyle = "#ffe9c9";
  ctx.font = "bold 12px ui-monospace, monospace";
  ctx.textAlign = "left";
  ctx.fillText("CARNIVAL · OCCIDENTAL MINDORO", 40, 224);
}

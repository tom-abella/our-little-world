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

const GATES = [
  { x: 220, label: "MT. ZION", color: "#5f8f6b" },
  { x: 480, label: "AROMA BEACH", color: "#4f8fa8" },
  { x: 740, label: "CARNIVAL", color: "#c06a4c" },
];

function drawFerry(ctx) {
  const sea = ctx.createLinearGradient(0, 64, 0, 204);
  sea.addColorStop(0, "#3f93b5");
  sea.addColorStop(1, "#7cc9cf");
  ctx.fillStyle = sea;
  ctx.fillRect(0, 64, 960, 140);
  ctx.strokeStyle = "rgba(255,255,255,.4)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 9; i++) {
    const y = 78 + i * 14;
    for (let x = (i % 2) * 34; x < 960; x += 68) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 24, y);
      ctx.stroke();
    }
  }

  ctx.fillStyle = "#f4f1e8";
  ctx.beginPath();
  ctx.moveTo(270, 126);
  ctx.lineTo(762, 126);
  ctx.quadraticCurveTo(800, 128, 782, 158);
  ctx.lineTo(744, 188);
  ctx.lineTo(300, 188);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#c65b52";
  ctx.fillRect(272, 148, 496, 12);
  ctx.fillStyle = "#8a9aa3";
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.arc(320 + i * 38, 172, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  rounded(ctx, 350, 82, 370, 50, 10, "#e8e4d8");
  for (let i = 0; i < 7; i++) {
    rounded(ctx, 366 + i * 48, 92, 34, 24, 4, "#8fc0d6");
  }
  rounded(ctx, 618, 50, 48, 38, 6, "#c65b52");
  ctx.fillStyle = "#3b4552";
  ctx.fillRect(616, 46, 52, 10);

  ctx.fillStyle = "#37424e";
  ctx.font = "bold 15px ui-monospace, monospace";
  ctx.textAlign = "center";
  ctx.fillText("MINDORO FERRY", 650, 176);

  ctx.strokeStyle = "#f8ead2";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(322, 166, 7, 0, Math.PI * 2);
  ctx.stroke();
}

export function drawMindoroTerminal(ctx) {
  const sky = ctx.createLinearGradient(0, 0, 0, 64);
  sky.addColorStop(0, "#8ec9de");
  sky.addColorStop(1, "#cfe8ea");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 960, 64);

  drawFerry(ctx);

  ctx.fillStyle = "#7a5a3e";
  ctx.fillRect(0, 198, 960, 12);
  for (let x = 24; x < 960; x += 56) {
    ctx.fillStyle = "#8c6a48";
    ctx.fillRect(x, 190, 6, 22);
  }

  ctx.fillStyle = "#b98f63";
  ctx.fillRect(0, 210, 960, 366);
  ctx.fillStyle = "rgba(110,76,44,.3)";
  for (let y = 218; y < 576; y += 26) ctx.fillRect(0, y, 960, 2);
  for (let x = 0; x < 960; x += 120) ctx.fillRect(x, 210, 2, 366);

  for (const gate of GATES) {
    ctx.save();
    ctx.globalAlpha = 0.3;
    ctx.fillStyle = gate.color;
    ctx.fillRect(gate.x - 60, 292, 120, 46);
    ctx.restore();

    ctx.fillStyle = "#5a4632";
    ctx.fillRect(gate.x - 70, 292, 6, 18);
    ctx.fillRect(gate.x + 64, 292, 6, 18);

    rounded(ctx, gate.x - 84, 250, 168, 42, 7, "#2c3540");
    ctx.fillStyle = gate.color;
    ctx.fillRect(gate.x - 84, 250, 8, 42);
    ctx.fillRect(gate.x + 76, 250, 8, 42);
    ctx.fillStyle = "#cbd4dd";
    ctx.font = "bold 9px ui-monospace, monospace";
    ctx.textAlign = "center";
    ctx.fillText("GO TO", gate.x, 265);
    ctx.fillStyle = "#f7f1e4";
    ctx.font = "bold 14px ui-monospace, monospace";
    ctx.fillText(gate.label, gate.x, 284);
  }

  ctx.fillStyle = "#f8ead2";
  ctx.font = "bold 11px ui-monospace, monospace";
  ctx.textAlign = "left";
  ctx.fillText("OCCIDENTAL MINDORO FERRY TERMINAL", 40, 360);
}

function drawMountainSeat(ctx, p) {
  const { x, y, w, h } = p;
  const cx = x + w / 2;
  const cy = y + h / 2 + 4;
  ctx.fillStyle = "rgba(35,25,15,.2)";
  ctx.beginPath();
  ctx.ellipse(cx, y + h - 2, w * 0.43, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  // Natural soil mound on the mountain.
  ctx.fillStyle = "#966744";
  ctx.beginPath();
  ctx.moveTo(x + 8, y + h - 8);
  ctx.quadraticCurveTo(x + 18, y + 24, x + 62, y + 18);
  ctx.quadraticCurveTo(cx - 8, y + 2, x + w - 58, y + 18);
  ctx.quadraticCurveTo(x + w - 10, y + 30, x + w - 6, y + h - 12);
  ctx.quadraticCurveTo(cx, y + h + 6, x + 8, y + h - 8);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#b58659";
  ctx.beginPath();
  ctx.ellipse(cx, cy + 2, w * 0.3, h * 0.24, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(110,74,46,.35)";
  for (const [dx, dy, r] of [[-48, -16, 3], [38, 16, 2.5], [-20, 24, 2], [58, -12, 2.5]]) {
    ctx.beginPath();
    ctx.arc(cx + dx, cy + dy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Golden and green mountain grass tufts around the soil.
  const grassColors = ["#c6a14f", "#d6b761", "#e2c773", "#7b9953", "#93ad62"];
  for (let i = 0; i < 46; i++) {
    const gx = x + 10 + ((i * 37) % (w - 20));
    const gy = y + 22 + ((i * 53) % (h - 32));
    const nx = (gx - cx) / (w * 0.24);
    const ny = (gy - cy) / (h * 0.19);
    if (nx * nx + ny * ny < 0.65) continue;
    ctx.strokeStyle = grassColors[i % grassColors.length];
    ctx.lineWidth = i % 3 === 0 ? 2 : 1.4;
    ctx.lineCap = "round";
    for (let b = 0; b < 3; b++) {
      const bx = gx + b * 3 - 3;
      const bh = 8 + ((i * 7 + b * 5) % 10);
      ctx.beginPath();
      ctx.moveTo(bx, gy + 4);
      ctx.quadraticCurveTo(bx + (b - 1) * 4, gy - bh / 2, bx + (b - 1) * 6, gy - bh);
      ctx.stroke();
    }
  }
  ctx.lineCap = "butt";

  // Wildflowers and a few grass blades on the bare soil seat.
  for (const [fx, fy, color] of [
    [x + 32, y + 52, "#f5b0c4"],
    [x + w - 34, y + 46, "#ffe2a0"],
    [x + 46, y + h - 24, "#f7c0cf"],
    [cx + 58, y + h - 26, "#ffe9c2"],
  ]) {
    ctx.fillStyle = color;
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
      ctx.beginPath();
      ctx.arc(fx + Math.cos(a) * 3, fy + Math.sin(a) * 3, 2.3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "#ffe6a0";
    ctx.beginPath();
    ctx.arc(fx, fy, 1.8, 0, Math.PI * 2);
    ctx.fill();
  }
  for (const [bx, by, s] of [[cx - 54, cy - 20, 1], [cx + 48, cy - 16, 0.8]]) {
    ctx.fillStyle = "#e989a4";
    ctx.beginPath();
    ctx.moveTo(bx, by + 7 * s);
    ctx.bezierCurveTo(bx - 11 * s, by - 1, bx - 6 * s, by - 9 * s, bx, by - 3 * s);
    ctx.bezierCurveTo(bx + 6 * s, by - 9 * s, bx + 11 * s, by - 1, bx, by + 7 * s);
    ctx.fill();
  }

  ctx.fillStyle = "#2c3440";
  rounded(ctx, cx - 64, y - 12, 128, 22, 6, "#2c3440");
  ctx.fillStyle = "#ffe9d2";
  ctx.font = "bold 10px ui-monospace, monospace";
  ctx.textAlign = "center";
  ctx.fillText("MOUNTAIN SOIL", cx, y + 3);
}

export function drawMindoroZion(ctx, map) {
  const sky = ctx.createLinearGradient(0, 0, 0, 220);
  sky.addColorStop(0, "#8fd3e8");
  sky.addColorStop(1, "#e8f2e2");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 960, 220);

  ctx.fillStyle = "rgba(255,233,168,.9)";
  ctx.beginPath();
  ctx.arc(160, 60, 30, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(255,255,255,.7)";
  for (const [cx, cy, s] of [[420, 52, 0.8], [660, 84, 0.6]]) {
    for (const [dx, dy, r] of [[-30, 6, 20], [0, 0, 26], [28, 8, 18], [4, 12, 22]]) {
      ctx.beginPath();
      ctx.arc(cx + dx * s, cy + dy * s, r * s, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.fillStyle = "#8ba7ad";
  ctx.beginPath();
  ctx.moveTo(0, 230);
  ctx.lineTo(130, 84);
  ctx.lineTo(230, 168);
  ctx.lineTo(348, 52);
  ctx.lineTo(470, 160);
  ctx.lineTo(596, 74);
  ctx.lineTo(710, 172);
  ctx.lineTo(830, 96);
  ctx.lineTo(960, 198);
  ctx.lineTo(960, 230);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#5f8a6b";
  ctx.beginPath();
  ctx.moveTo(0, 240);
  ctx.lineTo(90, 156);
  ctx.lineTo(190, 218);
  ctx.lineTo(300, 130);
  ctx.lineTo(400, 222);
  ctx.lineTo(520, 148);
  ctx.lineTo(630, 228);
  ctx.lineTo(740, 138);
  ctx.lineTo(850, 220);
  ctx.lineTo(960, 168);
  ctx.lineTo(960, 240);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#7ba55f";
  ctx.fillRect(0, 230, 960, 346);
  for (let i = 0; i < 90; i++) {
    ctx.fillStyle = i % 2 ? "rgba(88,124,66,.35)" : "rgba(148,180,116,.35)";
    ctx.fillRect((i * 131) % 950, 244 + ((i * 67) % 316), 9, 4);
  }
  ctx.strokeStyle = "#b99f74";
  ctx.lineWidth = 24;
  ctx.beginPath();
  ctx.moveTo(300, 576);
  ctx.quadraticCurveTo(460, 420, 620, 330);
  ctx.stroke();
  ctx.strokeStyle = "#d7c49a";
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.moveTo(300, 576);
  ctx.quadraticCurveTo(460, 420, 620, 330);
  ctx.stroke();

  ctx.fillStyle = "#5a4632";
  ctx.fillRect(160, 290, 6, 34);
  rounded(ctx, 110, 258, 110, 40, 6, "#2f6b4f");
  ctx.strokeStyle = "#eaf4e6";
  ctx.lineWidth = 3;
  ctx.strokeRect(114, 262, 102, 24);
  ctx.fillStyle = "#f2fbf0";
  ctx.font = "bold 14px ui-monospace, monospace";
  ctx.textAlign = "center";
  ctx.fillText("MT. ZION", 165, 280);

  ctx.fillStyle = "#f8ead2";
  ctx.font = "bold 12px ui-monospace, monospace";
  ctx.textAlign = "left";
  ctx.fillText("MT. ZION · OCCIDENTAL MINDORO", 300, 336);

  for (const prop of map.props) {
    if (prop.type === "mindoro-bike") drawMotorbike(ctx, prop);
    else if (prop.type === "mountain-seat") drawMountainSeat(ctx, prop);
  }
}

export function drawMindoroBeach(ctx, map) {
  const sky = ctx.createLinearGradient(0, 0, 0, 200);
  sky.addColorStop(0, "#79c3e2");
  sky.addColorStop(1, "#e7f5e6");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 960, 200);

  ctx.fillStyle = "rgba(255,233,168,.9)";
  ctx.beginPath();
  ctx.arc(790, 62, 32, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(255,255,255,.72)";
  for (const [cx, cy, s] of [[150, 62, 1], [420, 38, 0.75], [640, 92, 0.55]]) {
    for (const [dx, dy, r] of [[-30, 6, 20], [0, 0, 26], [28, 8, 18], [4, 12, 22]]) {
      ctx.beginPath();
      ctx.arc(cx + dx * s, cy + dy * s, r * s, 0, Math.PI * 2);
      ctx.fill();
    }
  }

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
  ctx.fillStyle = "#f6ecca";
  ctx.fillRect(0, 296, 960, 280);
  ctx.fillStyle = "rgba(255,255,255,.6)";
  ctx.fillRect(0, 296, 960, 5);
  for (let i = 0; i < 60; i++) {
    ctx.fillStyle = i % 2 ? "rgba(214,190,140,.55)" : "rgba(255,250,235,.6)";
    ctx.fillRect((i * 151) % 950, 316 + ((i * 83) % 240), 8, 4);
  }

  // Beach umbrella
  for (const [ux, uy, color] of [[560, 360, "#5f9fb4"]]) {
    ctx.fillStyle = "#8c6a48";
    ctx.fillRect(ux - 2, uy + 14, 4, 44);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(ux - 46, uy + 16);
    ctx.quadraticCurveTo(ux, uy - 22, ux + 46, uy + 16);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.4)";
    ctx.beginPath();
    ctx.moveTo(ux - 46, uy + 16);
    ctx.quadraticCurveTo(ux - 22, uy - 8, ux, uy + 16);
    ctx.closePath();
    ctx.fill();
  }

  ctx.fillStyle = "#f8ead2";
  ctx.font = "bold 12px ui-monospace, monospace";
  ctx.textAlign = "left";
  ctx.fillText("AROMA BEACH · OCCIDENTAL MINDORO", 380, 322);

  for (const prop of map.props) {
    if (prop.type === "beach-friends") drawBeachFriends(ctx, prop);
    else if (prop.type === "beach-family") drawBeachFamily(ctx, prop);
  }
}

function drawSittingFriend(ctx, x, y, s, shirt, hair, skin, extra = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = "rgba(20,16,18,.25)";
  ctx.beginPath();
  ctx.ellipse(4, 4, 24, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  // Legs folded on the pavement.
  rounded(ctx, -10, -10, 38, 13, 6, "#3e3b49");
  rounded(ctx, 14, -2, 24, 11, 5, "#514d5e");
  rounded(ctx, -12, -34, 24, 30, 9, shirt);
  // Arms.
  rounded(ctx, -17, -29, 9, 22, 4, shirt);
  rounded(ctx, 9, -29, 9, 22, 4, shirt);
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.arc(-14, -7, 4, 0, Math.PI * 2);
  ctx.arc(14, -7, 4, 0, Math.PI * 2);
  ctx.fill();
  // Head.
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.arc(0, -45, 10.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = hair;
  ctx.beginPath();
  ctx.arc(0, -47, 10.5, Math.PI, Math.PI * 2);
  ctx.quadraticCurveTo(8, -44, 4, -41);
  ctx.quadraticCurveTo(-5, -43, -10, -41);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#2d2130";
  ctx.beginPath();
  ctx.arc(-3.5, -45, 1.4, 0, Math.PI * 2);
  ctx.arc(3.5, -45, 1.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#8a4658";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(0, -42, 3, 0.2, Math.PI - 0.2);
  ctx.stroke();
  if (extra.phone) {
    rounded(ctx, 11, -64, 13, 19, 3, "#23252e");
    ctx.fillStyle = "#8fd9d2";
    rounded(ctx, 13, -62, 9, 14, 2, "#8fd9d2");
    ctx.fillStyle = skin;
    ctx.beginPath();
    ctx.arc(15, -44, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }
  if (extra.drink) {
    ctx.fillStyle = "rgba(245,248,252,.92)";
    ctx.beginPath();
    ctx.moveTo(13, -42);
    ctx.lineTo(23, -42);
    ctx.lineTo(21, -27);
    ctx.lineTo(15, -27);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#d46f88";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(18, -42);
    ctx.lineTo(20, -54);
    ctx.stroke();
    ctx.fillStyle = skin;
    ctx.beginPath();
    ctx.arc(15, -30, 4.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawBeachFriends(ctx, p) {
  const { x, y, w, h } = p;
  const cx = x + w / 2;
  rounded(ctx, x + 5, y + 12, w, h - 10, 14, "rgba(32,25,22,.22)");
  // Concrete pavement/road where the barkada sits.
  rounded(ctx, x, y + 10, w, h - 10, 12, "#747b7e");
  rounded(ctx, x + 5, y + 15, w - 10, h - 20, 9, "#92999a");
  ctx.fillStyle = "#c9c6bb";
  ctx.fillRect(x + 6, y + 14, w - 12, 5);
  ctx.strokeStyle = "rgba(70,74,76,.35)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x + 28, y + h - 10);
  ctx.lineTo(x + 66, y + 32);
  ctx.moveTo(x + 198, y + h - 12);
  ctx.lineTo(x + 232, y + 26);
  ctx.moveTo(x + 118, y + 44);
  ctx.lineTo(x + 142, y + 54);
  ctx.stroke();
  ctx.fillStyle = "rgba(255,255,255,.16)";
  for (const [dx, dy] of [[34, 78], [96, 88], [166, 70], [238, 86], [216, 52]]) {
    ctx.beginPath();
    ctx.arc(x + dx, y + dy, 2.4, 0, Math.PI * 2);
    ctx.fill();
  }
  // Six friends sitting together on the pavement, like a barkada selfie.
  const friends = [
    [30, 86, 0.96, "#9cb86a", "#3b2a1f", "#f2c9a7", { phone: true }],
    [70, 80, 1, "#2c2c34", "#2f2520", "#f2c9a7", {}],
    [108, 88, 0.94, "#2e2f38", "#3b2a1f", "#f6d0b3", {}],
    [148, 78, 1.02, "#606c72", "#2f2520", "#eabf9d", {}],
    [190, 82, 0.98, "#5d5f68", "#c7b8e6", "#f6d0b3", {}],
    [238, 88, 0.96, "#4f6fd0", "#2f2520", "#f2c9a7", { drink: true }],
  ];
  for (const [dx, dy, s, shirt, hair, skin, extra] of friends) {
    drawSittingFriend(ctx, x + dx, y + dy, s, shirt, hair, skin, extra);
  }
  // Small heart between the group.
  ctx.fillStyle = "#e97f9b";
  ctx.beginPath();
  ctx.moveTo(cx, y + 54);
  ctx.bezierCurveTo(cx - 9, y + 46, cx - 4, y + 40, cx, y + 45);
  ctx.bezierCurveTo(cx + 4, y + 40, cx + 9, y + 46, cx, y + 54);
  ctx.fill();
  ctx.fillStyle = "#2c3440";
  rounded(ctx, cx - 58, y - 10, 116, 22, 6, "#2c3440");
  ctx.fillStyle = "#ffe9d2";
  ctx.font = "bold 10px ui-monospace, monospace";
  ctx.textAlign = "center";
  ctx.fillText("WITH FRIENDS", cx, y + 5);
}

function drawBeachPerson(ctx, x, feet, s, shirt, hair = "#33251d") {
  ctx.fillStyle = "rgba(0,0,0,.2)";
  ctx.beginPath();
  ctx.ellipse(x, feet + 2, 12 * s, 4 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  rounded(ctx, x - 7 * s, feet - 26 * s, 14 * s, 24 * s, 5, shirt);
  ctx.fillStyle = "#f2c9a7";
  ctx.beginPath();
  ctx.arc(x, feet - 32 * s, 6 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = hair;
  ctx.beginPath();
  ctx.arc(x, feet - 34 * s, 6 * s, Math.PI, Math.PI * 2);
  ctx.fill();
}

function drawBeachFamily(ctx, p) {
  const { x, y, w, h } = p;
  const cx = x + w / 2;
  rounded(ctx, x + 4, y + 22, w, h - 18, 16, "rgba(42,30,20,.18)");
  rounded(ctx, x + 6, y + 16, w - 12, h - 20, 14, "#f1b7c2");
  rounded(ctx, x + 12, y + 22, w - 24, h - 32, 10, "#fbe4dc");
  ctx.fillStyle = "rgba(255,255,255,.32)";
  for (let i = 0; i < 5; i++) {
    ctx.fillRect(x + 22 + i * 42, y + 24, 12, h - 36);
  }
  // Picnic table with food.
  const ty = y + h - 36;
  rounded(ctx, cx - 56, ty - 8, 112, 30, 9, "#a06f4f");
  rounded(ctx, cx - 50, ty - 4, 100, 20, 7, "#e7c9aa");
  for (const [dx, color] of [[-32, "#d9685a"], [-4, "#8dbb6a"], [26, "#f0b85a"], [44, "#fff1d4"]]) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(cx + dx, ty + 4, 11, 6, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = "#fff4e3";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 10, ty + 2);
  ctx.quadraticCurveTo(cx, ty - 12, cx + 12, ty + 2);
  ctx.stroke();
  drawBeachPerson(ctx, x + 28, y + 74, 0.92, "#e88a9d", "#3b2a1f");
  drawBeachPerson(ctx, x + 58, y + 48, 0.98, "#7fb0d8", "#2f2520");
  drawBeachPerson(ctx, x + w - 58, y + 48, 0.98, "#f2c15c", "#3b2a1f");
  drawBeachPerson(ctx, x + w - 28, y + 74, 0.92, "#8cc9a5", "#2f2520");
  ctx.fillStyle = "#2c3440";
  rounded(ctx, cx - 54, y - 14, 108, 22, 6, "#2c3440");
  ctx.fillStyle = "#ffe9d2";
  ctx.font = "bold 10px ui-monospace, monospace";
  ctx.textAlign = "center";
  ctx.fillText("FAMILY REUNION", cx, y + 1);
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

function drawCrowd(ctx, p) {
  const scales = p.scales || [1, 1, 1, 1];
  const colors = ["#7fb0d8", "#f0a3c0", "#f2c15c", "#8cc9a5"];
  scales.forEach((s, i) => {
    const x = p.x + 24 + (i * (p.w - 48)) / (scales.length - 1);
    const feet = p.y + p.h - 10 - (i % 2) * 6;
    ctx.fillStyle = "rgba(0,0,0,.22)";
    ctx.beginPath();
    ctx.ellipse(x, feet + 2, 12 * s, 4 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    rounded(ctx, x - 7 * s, feet - 26 * s, 14 * s, 24 * s, 5, colors[i % colors.length]);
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

function drawCarnivalFence(ctx, p) {
  const { x, y, w, h } = p;
  const cx = x + w / 2;
  ctx.fillStyle = "rgba(0,0,0,.28)";
  ctx.beginPath();
  ctx.ellipse(cx, y + h + 4, w * 0.43, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,214,138,.12)";
  ctx.beginPath();
  ctx.ellipse(cx, y + 46, w * 0.46, 42, 0, 0, Math.PI * 2);
  ctx.fill();

  // Colorful spinning ride behind the barrier fence.
  const hubX = x + w - 58;
  const hubY = y + 36;
  const rideColors = ["#ef7d4e", "#7cc26b", "#f0c24e", "#d87ab8", "#5fb4d4"];
  ctx.strokeStyle = "#5f9a74";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(hubX, hubY);
  ctx.lineTo(hubX, y + h - 8);
  ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
    const ex = hubX + Math.cos(a) * 38;
    const ey = hubY + Math.sin(a) * 30;
    ctx.strokeStyle = i % 2 ? "#5f9a74" : "#d7b64d";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(hubX, hubY);
    ctx.lineTo(ex, ey);
    ctx.stroke();
    rounded(ctx, ex - 12, ey - 7, 24, 15, 6, rideColors[i % rideColors.length]);
    ctx.fillStyle = "rgba(255,255,255,.55)";
    ctx.beginPath();
    ctx.arc(ex - 4, ey - 2, 2.4, 0, Math.PI * 2);
    ctx.arc(ex + 4, ey + 1, 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = "#e7c85c";
  ctx.beginPath();
  ctx.arc(hubX, hubY, 9, 0, Math.PI * 2);
  ctx.fill();

  // Metal barrier fence.
  ctx.fillStyle = "#424a4f";
  ctx.fillRect(x + 4, y + 46, w - 8, 4);
  ctx.fillRect(x + 4, y + h - 20, w - 8, 4);
  ctx.fillStyle = "#929da2";
  for (let bx = x + 12; bx < x + w - 8; bx += 14) {
    ctx.fillRect(bx, y + 46, 2.5, h - 62);
  }
  ctx.fillStyle = "rgba(255,255,255,.28)";
  ctx.fillRect(x + 4, y + 47, w - 8, 1.5);
  ctx.strokeStyle = "#4b555a";
  ctx.lineWidth = 5;
  for (const px of [x + 12, x + w - 16]) {
    ctx.beginPath();
    ctx.moveTo(px, y + 40);
    ctx.lineTo(px, y + h - 8);
    ctx.stroke();
  }

  // String lights along the top.
  ctx.strokeStyle = "rgba(255,224,160,.55)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x + 4, y + 10);
  ctx.quadraticCurveTo(cx, y + 24, x + w - 4, y + 6);
  ctx.stroke();
  for (let i = 1; i < 8; i++) {
    const t = i / 8;
    const lx = (1 - t) * (1 - t) * (x + 4) + 2 * (1 - t) * t * cx + t * t * (x + w - 4);
    const ly = (1 - t) * (1 - t) * (y + 10) + 2 * (1 - t) * t * (y + 24) + t * t * (y + 6);
    ctx.fillStyle = i % 2 ? "#ffe6a6" : "#ffb3c8";
    ctx.beginPath();
    ctx.arc(lx, ly + 3, 2.6, 0, Math.PI * 2);
    ctx.fill();
  }

  // Girl in a denim jacket holding hands inside the carnival.
  const gx = x + 78;
  const gy = y + h - 10;
  ctx.fillStyle = "#b89be0";
  ctx.beginPath();
  ctx.ellipse(gx, gy - 63, 24, 29, 0, 0, Math.PI * 2);
  ctx.fill();
  rounded(ctx, gx - 22, gy - 53, 44, 49, 12, "#4c5a6a");
  rounded(ctx, gx - 9, gy - 48, 18, 34, 5, "#f0e8e0");
  ctx.fillStyle = "#3d4959";
  ctx.beginPath();
  ctx.moveTo(gx - 12, gy - 51);
  ctx.lineTo(gx - 2, gy - 28);
  ctx.lineTo(gx - 13, gy - 24);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(gx + 12, gy - 51);
  ctx.lineTo(gx + 2, gy - 28);
  ctx.lineTo(gx + 13, gy - 24);
  ctx.closePath();
  ctx.fill();
  // Extended arm holding a hand from the right.
  rounded(ctx, gx + 15, gy - 42, 46, 12, 6, "#4c5a6a");
  ctx.fillStyle = "#f6d0b3";
  ctx.beginPath();
  ctx.arc(gx + 62, gy - 36, 7, 0, Math.PI * 2);
  ctx.fill();
  rounded(ctx, gx + 58, gy - 46, 34, 11, 5, "#f2c9a7");
  ctx.fillStyle = "#f6d0b3";
  ctx.beginPath();
  ctx.arc(gx + 59, gy - 40, 5.5, 0, Math.PI * 2);
  ctx.fill();
  // Head, glasses, smile.
  ctx.fillStyle = "#f6d0b3";
  ctx.beginPath();
  ctx.arc(gx, gy - 64, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(190,160,230,.9)";
  ctx.beginPath();
  ctx.arc(gx, gy - 70, 15, Math.PI, Math.PI * 2);
  ctx.quadraticCurveTo(gx + 12, gy - 62, gx + 8, gy - 57);
  ctx.quadraticCurveTo(gx - 2, gy - 64, gx - 14, gy - 60);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#4b3a4e";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(gx - 6, gy - 64, 4.6, 0, Math.PI * 2);
  ctx.arc(gx + 6, gy - 64, 4.6, 0, Math.PI * 2);
  ctx.moveTo(gx - 1.4, gy - 64);
  ctx.lineTo(gx + 1.4, gy - 64);
  ctx.stroke();
  ctx.fillStyle = "#2d2130";
  ctx.beginPath();
  ctx.arc(gx - 6, gy - 64, 1.3, 0, Math.PI * 2);
  ctx.arc(gx + 6, gy - 64, 1.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#984d5e";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(gx, gy - 59, 4, 0.2, Math.PI - 0.2);
  ctx.stroke();

  ctx.fillStyle = "#2c3440";
  rounded(ctx, cx - 68, y - 28, 136, 22, 6, "#2c3440");
  ctx.fillStyle = "#ffe9d2";
  ctx.font = "bold 10px ui-monospace, monospace";
  ctx.textAlign = "center";
  ctx.fillText("INSIDE CARNIVAL", cx, y - 13);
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
    else if (prop.type === "carnival-crowd") drawCrowd(ctx, prop);
    else if (prop.type === "carnival-fence") drawCarnivalFence(ctx, prop);
    else if (prop.type === "horror-train") drawHorrorTrain(ctx, prop);
    else if (prop.type === "carnival-kape") drawKapeCart(ctx, prop);
  }

  ctx.fillStyle = "#ffe9c9";
  ctx.font = "bold 12px ui-monospace, monospace";
  ctx.textAlign = "left";
  ctx.fillText("CARNIVAL · OCCIDENTAL MINDORO", 40, 224);
}

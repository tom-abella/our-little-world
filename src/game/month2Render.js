const MONO = "ui-monospace, SFMono-Regular, Menlo, monospace";
const SERIF = "Georgia, 'Times New Roman', serif";

function rounded(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

function outline(ctx, x, y, w, h, r, color, lineWidth = 1.5) {
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.stroke();
}

function text(ctx, value, x, y, size, color, weight = "bold", family = MONO) {
  ctx.font = `${weight} ${size}px ${family}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.fillText(value, x + 1, y + 1);
  ctx.fillStyle = color;
  ctx.fillText(value, x, y);
}

function doubleTag(ctx, title, subtitle, x, y, minWidth = 150) {
  const width = Math.max(
    minWidth,
    title.length * 7.2 + 30,
    (subtitle?.length || 0) * 4.6 + 26,
  );
  const height = subtitle ? 38 : 24;
  rounded(ctx, x - width / 2, y - height / 2, width, height, 9, "rgba(38,25,48,0.94)");
  outline(ctx, x - width / 2, y - height / 2, width, height, 9, "rgba(255,205,148,0.8)", 1.5);
  text(ctx, title, x, y - (subtitle ? 8 : 0), 11, "#ffe8d5");
  if (subtitle) text(ctx, subtitle, x, y + 9, 8, "#f4b6cd", "500");
}

function glow(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

function drawFlower(ctx, x, y, color, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = color;
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    ctx.beginPath();
    ctx.arc(Math.cos(a) * 3.4, Math.sin(a) * 3.4, 2.7, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = "#ffe6a0";
  ctx.beginPath();
  ctx.arc(0, 0, 2.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawTree(ctx, x, y, scale = 1, dark = "#3f7038", light = "#5b9550") {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = "rgba(45,30,40,0.18)";
  ctx.beginPath();
  ctx.ellipse(0, 26, 28, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  rounded(ctx, -5, 4, 10, 24, 4, "#6c4a35");
  for (const [dx, dy, r] of [[0, -12, 26], [-20, -2, 18], [20, -2, 18], [0, 6, 19]]) {
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.arc(dx, dy, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = light;
  ctx.beginPath();
  ctx.arc(-7, -17, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/* ------------------------------ Month 2 town ------------------------------ */

function drawMonth2Background(ctx) {
  const base = ctx.createLinearGradient(0, 0, 0, 576);
  base.addColorStop(0, "#f8e7d6");
  base.addColorStop(0.55, "#efd1bd");
  base.addColorStop(1, "#e4b7a5");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 960, 576);

  // Soft cobblestone pattern.
  ctx.strokeStyle = "rgba(152,104,92,0.11)";
  ctx.lineWidth = 1;
  for (let y = 24; y < 576; y += 36) {
    for (let x = (Math.floor(y / 36) % 2) * 22 + 12; x < 960; x += 44) {
      ctx.beginPath();
      ctx.arc(x, y, 16, 0.15, Math.PI - 0.15);
      ctx.stroke();
    }
  }
  glow(ctx, 480, 298, 260, "rgba(255,241,214,0.62)");
  glow(ctx, 130, 356, 210, "rgba(255,225,186,0.22)");
  glow(ctx, 786, 420, 190, "rgba(255,206,208,0.22)");

  // Garden lawns behind the park and the bench nook.
  rounded(ctx, 22, 286, 294, 270, 46, "#74a668");
  rounded(ctx, 32, 296, 274, 250, 38, "#84b676");
  rounded(ctx, 630, 340, 310, 190, 46, "#74a668");
  rounded(ctx, 640, 350, 290, 170, 38, "#84b676");
  for (const [x, y] of [[52, 312], [286, 320], [88, 524], [248, 524], [662, 366], [914, 386], [672, 498], [900, 502]]) {
    ctx.fillStyle = "rgba(255,255,255,0.18)";
    ctx.beginPath();
    ctx.ellipse(x, y, 24, 7, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Paths connecting the plaza to every landmark.
  const paths = [
    [["M", 480, 560], ["L", 480, 448]],
    [["M", 388, 292], ["Q", 282, 286, 136, 212]],
    [["M", 462, 200], ["Q", 446, 193, 426, 190]],
    [["M", 588, 288], ["Q", 664, 254, 766, 214]],
    [["M", 388, 364], ["Q", 338, 388, 288, 398]],
    [["M", 580, 362], ["Q", 624, 388, 668, 420]],
    [["M", 596, 314], ["Q", 670, 314, 744, 300]],
  ];
  const strokePaths = (width, color) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    for (const steps of paths) {
      ctx.beginPath();
      for (const [op, ...args] of steps) {
        if (op === "M") ctx.moveTo(args[0], args[1]);
        else if (op === "L") ctx.lineTo(args[0], args[1]);
        else ctx.quadraticCurveTo(args[0], args[1], args[2], args[3]);
      }
      ctx.stroke();
    }
  };
  strokePaths(50, "#d4ae93");
  strokePaths(40, "#f9e8d4");

  // Central plaza.
  ctx.fillStyle = "#d8b499";
  ctx.beginPath();
  ctx.arc(480, 320, 130, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#f7e6d2";
  ctx.beginPath();
  ctx.arc(480, 320, 124, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#e7c5a8";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(480, 320, 112, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,0.65)";
  ctx.lineWidth = 2;
  ctx.setLineDash([7, 9]);
  ctx.beginPath();
  ctx.arc(480, 320, 103, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const x = 480 + Math.cos(a) * 118;
    const y = 320 + Math.sin(a) * 118;
    drawFlower(ctx, x, y, i % 2 ? "#f6b6c8" : "#ffe0a3", 0.9);
  }

  // Flower beds and greenery dotted around the plaza edges.
  for (const [x, y, color] of [
    [318, 208, "#f5b1c4"], [334, 220, "#ffe0a0"], [612, 258, "#f5b1c4"],
    [640, 330, "#ffe0a0"], [338, 438, "#f7c0cf"], [608, 442, "#ffe0a0"],
    [302, 292, "#fff1cf"], [622, 286, "#fff1cf"], [416, 462, "#f5b1c4"],
    [544, 462, "#ffe0a0"],
  ]) {
    drawFlower(ctx, x, y, color, 1.1);
  }

  // String lights over the plaza.
  ctx.strokeStyle = "rgba(91,58,66,0.6)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(286, 246);
  ctx.quadraticCurveTo(480, 190, 674, 246);
  ctx.stroke();
  for (let i = 1; i < 14; i++) {
    const t = i / 14;
    const x = (1 - t) * (1 - t) * 286 + 2 * (1 - t) * t * 480 + t * t * 674;
    const y = (1 - t) * (1 - t) * 246 + 2 * (1 - t) * t * 190 + t * t * 246;
    glow(ctx, x, y + 6, 12, "rgba(255,218,140,0.34)");
    ctx.fillStyle = i % 2 ? "#ffe2a0" : "#ffd0bd";
    ctx.beginPath();
    ctx.arc(x, y + 5, 2.8, 0, Math.PI * 2);
    ctx.fill();
  }

  // Tiny hearts and sparkles in the air.
  for (const [x, y, s, o] of [[350, 246, 1, 0.5], [586, 226, 0.8, 0.45], [480, 244, 0.7, 0.4]]) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.globalAlpha = o;
    ctx.fillStyle = "#e97d9b";
    ctx.beginPath();
    ctx.moveTo(0, 9);
    ctx.bezierCurveTo(-13, -1, -7, -10, 0, -3);
    ctx.bezierCurveTo(7, -10, 13, -1, 0, 9);
    ctx.fill();
    ctx.restore();
  }
}

function drawHouseProp(ctx, p) {
  const { x, y, w, h } = p;
  const cx = x + w / 2;
  ctx.fillStyle = "rgba(69,43,49,0.2)";
  ctx.beginPath();
  ctx.ellipse(cx, y + h + 4, w * 0.48, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  // Chimney and heart smoke.
  rounded(ctx, x + w - 45, y + 12, 20, 39, 4, "#8d5045");
  rounded(ctx, x + w - 50, y + 8, 30, 10, 4, "#a86658");
  ctx.fillStyle = "rgba(255,244,233,0.7)";
  for (const [dx, dy, r] of [[8, -10, 9], [16, -28, 7], [4, -42, 5]]) {
    ctx.beginPath();
    ctx.arc(x + w - 38 + dx, y + dy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // House body and roof.
  rounded(ctx, x, y + 40, w, h - 40, 8, "#f4e1c4");
  outline(ctx, x, y + 40, w, h - 40, 8, "#d7b896", 2);
  ctx.strokeStyle = "rgba(160,122,94,0.24)";
  ctx.lineWidth = 1;
  for (let sy = y + 54; sy < y + h; sy += 12) {
    ctx.beginPath();
    ctx.moveTo(x + 4, sy);
    ctx.lineTo(x + w - 4, sy);
    ctx.stroke();
  }
  ctx.fillStyle = "#9d4d44";
  ctx.beginPath();
  ctx.moveTo(x - 10, y + 48);
  ctx.lineTo(cx, y + 6);
  ctx.lineTo(x + w + 10, y + 48);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#863f3a";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x - 10, y + 48);
  ctx.lineTo(cx, y + 6);
  ctx.lineTo(x + w + 10, y + 48);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,208,176,0.24)";
  ctx.lineWidth = 1.5;
  for (let i = 1; i < 5; i++) {
    const yy = y + 12 + i * 7;
    const half = (i / 5) * (w / 2 + 5);
    ctx.beginPath();
    ctx.moveTo(cx - half, yy);
    ctx.quadraticCurveTo(cx, yy + 4, cx + half, yy);
    ctx.stroke();
  }
  ctx.fillStyle = "#c97563";
  ctx.beginPath();
  ctx.arc(cx, y + 31, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ffe3ae";
  ctx.beginPath();
  ctx.arc(cx, y + 31, 5, 0, Math.PI * 2);
  ctx.fill();

  // Warm windows with flower boxes.
  for (let i = 0; i < 2; i++) {
    const wx = x + 18 + i * (w - 72);
    glow(ctx, wx + 20, y + 78, 34, "rgba(255,215,140,0.32)");
    rounded(ctx, wx, y + 60, 40, 35, 5, "#ffe0a0");
    outline(ctx, wx, y + 60, 40, 35, 5, "#7c5b48", 3);
    ctx.strokeStyle = "#7c5b48";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(wx + 20, y + 60);
    ctx.lineTo(wx + 20, y + 95);
    ctx.moveTo(wx, y + 77);
    ctx.lineTo(wx + 40, y + 77);
    ctx.stroke();
    rounded(ctx, wx - 4, y + 94, 48, 7, 3, "#8d5b45");
    for (let f = 0; f < 4; f++) {
      drawFlower(ctx, wx + 3 + f * 11, y + 93, f % 2 ? "#f4a9bd" : "#ffe29d", 0.65);
    }
  }

  // Door, wreath, porch and lanterns.
  rounded(ctx, cx - 17, y + h - 45, 34, 45, 10, "#7c4d3e");
  outline(ctx, cx - 17, y + h - 45, 34, 45, 10, "#5f392e", 2);
  rounded(ctx, cx - 10, y + h - 32, 20, 22, 4, "#93604d");
  ctx.fillStyle = "#e9c46f";
  ctx.beginPath();
  ctx.arc(cx + 10, y + h - 22, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#7b9a68";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, y + h - 32, 8, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#f2a2b8";
  ctx.beginPath();
  ctx.arc(cx, y + h - 41, 2.8, 0, Math.PI * 2);
  ctx.fill();
  rounded(ctx, cx - 26, y + h, 52, 7, 3, "#c8a58d");
  for (const side of [-1, 1]) {
    const lx = cx + side * 34;
    glow(ctx, lx, y + h - 44, 24, "rgba(255,214,138,0.42)");
    rounded(ctx, lx - 5, y + h - 46, 10, 7, 2, "#ffe4a6");
    rounded(ctx, lx - 3, y + h - 38, 6, 6, 2, "#6d493e");
  }
  doubleTag(ctx, p.label, p.sublabel, cx, y - 14, 178);
}

function drawMallProp(ctx, p) {
  const { x, y, w, h } = p;
  const cx = x + w / 2;
  ctx.fillStyle = "rgba(42,46,65,0.2)";
  ctx.fillRect(x + 6, y + 9, w, h);
  rounded(ctx, x, y + 14, w, h - 14, 10, "#60788c");
  rounded(ctx, x, y + 14, w, 18, 10, "#42576a");
  rounded(ctx, x + 10, y + 26, w - 20, 58, 8, "#7590a4");
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = i % 2 ? "#8ca8ba" : "#688396";
    ctx.fillRect(x + 14 + i * ((w - 28) / 5), y + 30, 2, 50);
  }

  // Glowing glass atrium.
  const archX = cx - 66;
  const archY = y + 2;
  const glass = ctx.createLinearGradient(0, archY, 0, archY + 112);
  glass.addColorStop(0, "#d4f1f5");
  glass.addColorStop(1, "#95c7d9");
  ctx.fillStyle = glass;
  ctx.beginPath();
  ctx.moveTo(archX, archY + 112);
  ctx.lineTo(archX, archY + 56);
  ctx.quadraticCurveTo(archX, archY + 2, cx, archY + 2);
  ctx.quadraticCurveTo(archX + 132, archY + 2, archX + 132, archY + 56);
  ctx.lineTo(archX + 132, archY + 112);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#eef9fb";
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,0.55)";
  ctx.lineWidth = 2;
  for (let i = 1; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(archX + i * 33, archY + 16);
    ctx.lineTo(archX + i * 33, archY + 110);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(archX + 2, archY + 64);
  ctx.lineTo(archX + 130, archY + 64);
  ctx.stroke();
  ctx.fillStyle = "rgba(255,255,255,0.26)";
  ctx.beginPath();
  ctx.moveTo(archX + 12, archY + 46);
  ctx.lineTo(archX + 48, archY + 10);
  ctx.lineTo(archX + 72, archY + 10);
  ctx.lineTo(archX + 20, archY + 64);
  ctx.closePath();
  ctx.fill();

  // Entrance doors.
  rounded(ctx, cx - 26, y + 82, 52, 30, 4, "#2b3a48");
  rounded(ctx, cx - 22, y + 86, 21, 26, 3, "#f9d99b");
  rounded(ctx, cx + 1, y + 86, 21, 26, 3, "#f9d99b");
  ctx.fillStyle = "#3f5363";
  ctx.fillRect(cx - 1, y + 84, 2, 28);

  // Marquee sign.
  rounded(ctx, x + 18, y + 114, w - 36, 26, 6, "#26313d");
  outline(ctx, x + 18, y + 114, w - 36, 26, 6, "#ffd48c", 1.5);
  text(ctx, p.label || "SM GRAND CENTRAL", cx, y + 128, 12, "#fff3df");
  for (let i = 0; i < 8; i++) {
    const lx = x + 28 + i * ((w - 56) / 7);
    ctx.fillStyle = i % 2 ? "#ffdc9a" : "#ffb8ca";
    ctx.beginPath();
    ctx.arc(lx, y + 113, 2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Planters and flags.
  for (const side of [-1, 1]) {
    const px = cx + side * (w / 2 - 18);
    rounded(ctx, px - 7, y + h - 18, 14, 12, 3, "#8d5a45");
    for (const [dx, dy, r] of [[0, -8, 8], [-5, -3, 6], [5, -3, 6]]) {
      ctx.fillStyle = "#4d8a55";
      ctx.beginPath();
      ctx.arc(px + dx, y + h - 18 + dy, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = "#5f4634";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(px + side * 14, y + 18);
    ctx.lineTo(px + side * 14, y - 2);
    ctx.stroke();
    ctx.fillStyle = side < 0 ? "#ef8ba5" : "#ffd27d";
    ctx.beginPath();
    ctx.moveTo(px + side * 14, y - 2);
    ctx.lineTo(px + side * 28, y + 4);
    ctx.lineTo(px + side * 14, y + 10);
    ctx.closePath();
    ctx.fill();
  }
}

function drawPenthouseProp(ctx, p) {
  const { x, y, w, h } = p;
  const cx = x + w / 2;
  ctx.fillStyle = "rgba(25,14,36,0.25)";
  ctx.fillRect(x + 6, y + 9, w, h);
  rounded(ctx, x, y + 6, w, h - 6, 10, "#3c2444");
  rounded(ctx, x + 6, y, w - 12, 18, 6, "#28172f");
  ctx.strokeStyle = "#d4a55f";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 8, y + 6);
  ctx.lineTo(x + w - 8, y + 6);
  ctx.stroke();
  for (let i = 0; i < 9; i++) {
    const lx = x + 22 + i * ((w - 44) / 8);
    glow(ctx, lx, y + 2, 12, "rgba(255,214,140,0.35)");
    ctx.fillStyle = i % 2 ? "#ffe2a0" : "#ffb2c8";
    ctx.beginPath();
    ctx.arc(lx, y + 2, 2.6, 0, Math.PI * 2);
    ctx.fill();
  }

  // Sign board.
  rounded(ctx, x + 18, y + 22, w - 36, 46, 7, "#f4e2c8");
  outline(ctx, x + 18, y + 22, w - 36, 46, 7, "#c89552", 2);
  text(ctx, p.label || "THE PENTHOUSE", cx, y + 37, 11, "#472b22");
  text(ctx, p.sublabel || "", cx, y + 53, 7.5, "#84604c", "600");

  // Warm windows with candlelit tables inside.
  const winY = y + 78;
  for (let i = 0; i < 3; i++) {
    const wx = x + 20 + i * ((w - 56) / 3);
    glow(ctx, wx + 19, winY + 17, 30, "rgba(255,208,130,0.24)");
    rounded(ctx, wx, winY, 38, 30, 5, "#ffdb9f");
    outline(ctx, wx, winY, 38, 30, 5, "#6f454f", 2);
    ctx.fillStyle = "#8a4e58";
    ctx.beginPath();
    ctx.arc(wx + 13, winY + 20, 4, 0, Math.PI * 2);
    ctx.arc(wx + 25, winY + 20, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#8a4e58";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(wx + 19, winY + 22);
    ctx.lineTo(wx + 19, winY + 29);
    ctx.stroke();
  }

  // Awning and entrance.
  for (let i = 0; i < Math.ceil(w / 24); i++) {
    ctx.fillStyle = i % 2 ? "#f1dfc8" : "#a7445d";
    ctx.fillRect(x + i * 24, y + h - 12, Math.min(24, x + w - (x + i * 24)), 12);
  }
  rounded(ctx, cx - 20, y + h - 44, 40, 40, 12, "#28182f");
  outline(ctx, cx - 20, y + h - 44, 40, 40, 12, "#d2a35d", 2);
  glow(ctx, cx, y + h - 28, 30, "rgba(255,211,138,0.36)");
  rounded(ctx, cx - 13, y + h - 37, 26, 30, 5, "#ffdb9d");
  ctx.fillStyle = "#c79554";
  ctx.beginPath();
  ctx.arc(cx, y + h - 22, 2.8, 0, Math.PI * 2);
  ctx.fill();

  // Wall sconces.
  for (const side of [-1, 1]) {
    const sx = cx + side * (w / 2 + 2);
    glow(ctx, sx, y + 86, 24, "rgba(255,208,130,0.34)");
    rounded(ctx, sx - 4, y + 80, 8, 10, 3, "#e7ba74");
  }
}

function drawLunetaProp(ctx, p) {
  const { x, y, w, h } = p;
  const cx = x + w / 2;
  ctx.fillStyle = "rgba(51,46,35,0.18)";
  ctx.fillRect(x + 5, y + 7, w, h);
  rounded(ctx, x, y, w, h, 18, "#6c9d63");
  rounded(ctx, x + 5, y + 5, w - 10, h - 10, 14, "#80b471");
  outline(ctx, x + 5, y + 5, w - 10, h - 10, 14, "rgba(215,242,193,0.55)", 2);

  // Winding garden path.
  ctx.strokeStyle = "#d8b99d";
  ctx.lineWidth = 26;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(cx, y + h - 6);
  ctx.quadraticCurveTo(cx - 24, y + h - 46, cx, y + 110);
  ctx.stroke();
  ctx.strokeStyle = "#f7e7d1";
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.moveTo(cx, y + h - 6);
  ctx.quadraticCurveTo(cx - 24, y + h - 46, cx, y + 110);
  ctx.stroke();
  ctx.lineCap = "butt";

  // Trees.
  drawTree(ctx, x + 43, y + 72, 0.72);
  drawTree(ctx, x + w - 40, y + 68, 0.68);
  drawTree(ctx, x + 36, y + 156, 0.44, "#4a7c42", "#6ba45c");
  drawTree(ctx, x + w - 36, y + 154, 0.42, "#4a7c42", "#6ba45c");

  // Rizal-style monument obelisk.
  const baseY = y + 152;
  rounded(ctx, cx - 29, baseY, 58, 13, 3, "#666c7b");
  rounded(ctx, cx - 21, baseY - 10, 42, 12, 3, "#7c8291");
  ctx.fillStyle = "#8b91a0";
  ctx.beginPath();
  ctx.moveTo(cx - 10, baseY - 10);
  ctx.lineTo(cx - 6, y + 56);
  ctx.lineTo(cx, y + 34);
  ctx.lineTo(cx + 6, y + 56);
  ctx.lineTo(cx + 10, baseY - 10);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.28)";
  ctx.beginPath();
  ctx.moveTo(cx - 10, baseY - 10);
  ctx.lineTo(cx - 6, y + 56);
  ctx.lineTo(cx, y + 34);
  ctx.lineTo(cx - 1, y + 56);
  ctx.lineTo(cx - 4, baseY - 10);
  ctx.closePath();
  ctx.fill();
  glow(ctx, cx, y + 76, 15, "rgba(255,225,160,0.45)");
  ctx.fillStyle = "#ffe5a6";
  ctx.beginPath();
  ctx.arc(cx, y + 76, 4, 0, Math.PI * 2);
  ctx.fill();

  // Lamp posts and flowers.
  for (const side of [-1, 1]) {
    const lx = cx + side * 28;
    ctx.strokeStyle = "#4c3a44";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(lx, y + 118);
    ctx.lineTo(lx, y + 144);
    ctx.stroke();
    glow(ctx, lx, y + 114, 17, "rgba(255,215,140,0.4)");
    ctx.fillStyle = "#ffe4a8";
    ctx.beginPath();
    ctx.arc(lx, y + 114, 3.6, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let i = 0; i < 10; i++) {
    const side = i % 2 ? -1 : 1;
    drawFlower(
      ctx,
      cx + side * (42 + ((i * 19) % 62)),
      y + 118 + ((i * 31) % 52),
      ["#f5a9bf", "#ffe1a1", "#fff3dc"][i % 3],
      0.86,
    );
  }
  doubleTag(ctx, p.label || "LUNETA PARK", null, cx, y - 14, 138);
}

function drawMakeupBenchProp(ctx, p) {
  const { x, y, w, h } = p;
  const cx = x + w / 2;
  // Shadow and wooden deck.
  ctx.fillStyle = "rgba(55,35,38,0.18)";
  ctx.beginPath();
  ctx.ellipse(cx, y + h - 2, w * 0.45, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  rounded(ctx, x + 8, y + 42, w - 16, h - 50, 15, "#d5ad8e");
  outline(ctx, x + 8, y + 42, w - 16, h - 50, 15, "#b98a6e", 2);
  ctx.strokeStyle = "rgba(122,82,63,0.28)";
  ctx.lineWidth = 1;
  for (let sx = x + 24; sx < x + w - 12; sx += 22) {
    ctx.beginPath();
    ctx.moveTo(sx, y + 46);
    ctx.lineTo(sx, y + h - 12);
    ctx.stroke();
  }

  // Romantic garden arch with vines and lights.
  ctx.strokeStyle = "#8c5c43";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(x + 30, y + h - 10);
  ctx.lineTo(x + 30, y + 34);
  ctx.quadraticCurveTo(cx, y - 4, x + w - 30, y + 34);
  ctx.lineTo(x + w - 30, y + h - 10);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,0.2)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 27, y + h - 10);
  ctx.lineTo(x + 27, y + 34);
  ctx.quadraticCurveTo(cx, y - 8, x + w - 27, y + 34);
  ctx.stroke();
  for (let i = 0; i < 9; i++) {
    const t = i / 8;
    const ax = x + 34 + t * (w - 68);
    const archY = y + 30 - Math.sin(t * Math.PI) * 27;
    drawFlower(ctx, ax, archY, i % 2 ? "#f6acc0" : "#ffe3a2", 0.8);
    if (i % 2 === 0) {
      glow(ctx, ax, archY + 10, 13, "rgba(255,214,138,0.42)");
      ctx.fillStyle = "#ffe6ad";
      ctx.beginPath();
      ctx.arc(ax, archY + 10, 2.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = i % 2 ? "#4f8757" : "#67a16e";
    ctx.beginPath();
    ctx.arc(x + 30 + (i % 2) * 4, y + 48 + i * 20, 7, 0, Math.PI * 2);
    ctx.arc(x + w - 30 - (i % 2) * 4, y + 52 + i * 18, 6, 0, Math.PI * 2);
    ctx.fill();
  }

  // Bench with cushions and two cups.
  rounded(ctx, x + 48, y + 40, w - 96, 16, 7, "#8e5b42");
  rounded(ctx, x + 48, y + 54, w - 96, 10, 5, "#b57d58");
  rounded(ctx, x + 54, y + 62, w - 108, 22, 9, "#a86579");
  outline(ctx, x + 54, y + 62, w - 108, 22, 9, "#7c465b", 2);
  for (const side of [-1, 1]) {
    rounded(ctx, cx + side * ((w - 108) / 2 - 22), y + 67, 32, 15, 7, "#f4c1cd");
    ctx.fillStyle = "#7a4c38";
    ctx.fillRect(cx + side * (w / 2 - 57) - 3, y + 78, 6, 13);
  }
  rounded(ctx, x + 62, y + 58, 18, 11, 4, "#fff4e8");
  rounded(ctx, x + w - 80, y + 58, 18, 11, 4, "#ffd9e2");
  ctx.fillStyle = "#e9879f";
  ctx.beginPath();
  ctx.moveTo(cx, y + 78);
  ctx.bezierCurveTo(cx - 12, y + 68, cx - 6, y + 60, cx, y + 67);
  ctx.bezierCurveTo(cx + 6, y + 60, cx + 12, y + 68, cx, y + 78);
  ctx.fill();
  for (const [fx, fy] of [[x + 20, y + h - 20], [x + w - 24, y + h - 22], [x + w - 58, y + h - 14]]) {
    drawFlower(ctx, fx, fy, fx % 2 ? "#f6b0c4" : "#ffe1a0", 0.9);
  }
  doubleTag(ctx, p.label || "OUR AWAY BATI", null, cx, p.y - 14, 142);
}

function drawNoodleBarProp(ctx, p) {
  const { x, y, w, h } = p;
  const cx = x + w / 2;
  ctx.fillStyle = "rgba(38,25,22,0.22)";
  ctx.fillRect(x + 5, y + 9, w, h);
  rounded(ctx, x, y + 4, w, h - 4, 9, "#d9b58c");
  rounded(ctx, x, y + 4, w, 14, 7, "#6d4937");
  outline(ctx, x, y + 4, w, h - 4, 9, "#b48661", 2);
  ctx.strokeStyle = "rgba(110,74,52,0.4)";
  ctx.lineWidth = 1;
  for (let sx = x + 10; sx < x + w - 6; sx += 8) {
    ctx.beginPath();
    ctx.moveTo(sx, y + 12);
    ctx.lineTo(sx, y + h - 4);
    ctx.stroke();
  }

  // Green Noo Bar sign.
  rounded(ctx, x + 12, y + 12, w - 24, 28, 6, "#2f6b55");
  outline(ctx, x + 12, y + 12, w - 24, 28, 6, "#f8ead2", 1.5);
  text(ctx, p.label || "NOO BAR", cx, y + 27, 12, "#fff5df");

  // Warm window with steaming noodle bowls.
  const winX = x + 10;
  const winY = y + 46;
  const winW = w - 66;
  const winH = h - 54;
  glow(ctx, winX + winW / 2, winY + winH / 2, 44, "rgba(255,211,141,0.35)");
  rounded(ctx, winX, winY, winW, winH, 6, "#51312d");
  outline(ctx, winX, winY, winW, winH, 6, "#f3e4cd", 2);
  for (const [bx, color] of [[winX + 26, "#ffd88f"], [winX + 60, "#ffb47a"]]) {
    ctx.fillStyle = "#fff6e6";
    ctx.beginPath();
    ctx.ellipse(bx, winY + winH - 14, 17, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(bx, winY + winH - 16, 12, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,245,230,0.75)";
    ctx.lineWidth = 1.6;
    for (const dx of [-5, 2]) {
      ctx.beginPath();
      ctx.moveTo(bx + dx, winY + winH - 26);
      ctx.quadraticCurveTo(bx + dx - 4, winY + winH - 34, bx + dx + 1, winY + winH - 41);
      ctx.stroke();
    }
  }
  rounded(ctx, winX + 2, winY + winH - 8, winW - 4, 8, 3, "#9a684b");

  // Door and little menu poster.
  const doorX = x + w - 48;
  rounded(ctx, doorX, y + 50, 36, h - 60, 7, "#6f4438");
  rounded(ctx, doorX + 6, y + 56, 24, 22, 4, "#f0cc8f");
  ctx.fillStyle = "#e9c36b";
  ctx.beginPath();
  ctx.arc(doorX + 28, y + 82, 2.4, 0, Math.PI * 2);
  ctx.fill();
  rounded(ctx, x + w - 54, y + h - 22, 44, 14, 4, "#f5e3c8");
  text(ctx, "NOODLES", x + w - 32, y + h - 15, 6.5, "#7d4e3d", "700");

  ctx.fillStyle = "#c34f48";
  ctx.beginPath();
  ctx.arc(x + 16, y + 20, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ffd88f";
  ctx.beginPath();
  ctx.arc(x + 16, y + 20, 1.6, 0, Math.PI * 2);
  ctx.fill();
}

function drawNewYearOncallProp(ctx, p) {
  const { x, y, w, h } = p;
  const cx = x + w / 2;
  ctx.fillStyle = "rgba(36,24,45,0.22)";
  rounded(ctx, x + 5, y + 8, w, h - 4, 10, "rgba(36,24,45,0.22)");
  rounded(ctx, x, y + 3, w, h - 3, 10, "#3a2a4a");
  outline(ctx, x, y + 3, w, h - 3, 10, "#c6985a", 2);

  // Small title plaque.
  rounded(ctx, x + 10, y + 5, w - 20, 16, 4, "#251b32");
  outline(ctx, x + 10, y + 5, w - 20, 16, 4, "rgba(255,204,145,0.75)", 1);
  text(ctx, p.label || "NEW YEAR ONCALL", cx, y + 13, 7, "#ffe5c7", "700");

  // Wide video-call screen with two tiles.
  const sx = x + 12;
  const sy = y + 24;
  const sw = w - 24;
  const sh = h - 30;
  glow(ctx, cx, sy + sh / 2, 42, "rgba(255,204,145,0.2)");
  rounded(ctx, sx, sy, sw, sh, 5, "#211b2d");
  rounded(ctx, sx + 3, sy + 3, sw - 6, sh - 6, 3, "#2d3d67");
  outline(ctx, sx + 3, sy + 3, sw - 6, sh - 6, 3, "#8395c2", 1);
  const tileW = (sw - 14) / 2;
  const tileH = sh - 10;
  const faceR = Math.max(5, Math.min(10, tileH * 0.2));
  for (const [i, tileX] of [sx + 4, sx + 10 + tileW].entries()) {
    rounded(ctx, tileX, sy + 5, tileW, tileH, 3, i === 0 ? "#3e4f7d" : "#5a456f");
    const px = tileX + tileW / 2;
    const py = sy + 5 + tileH * 0.44;
    ctx.fillStyle = i === 0 ? "#f2c9a7" : "#f6d0b3";
    ctx.beginPath();
    ctx.arc(px, py, faceR, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = i === 0 ? "#3b2a1f" : "#7d4fc4";
    ctx.beginPath();
    ctx.arc(px, py - faceR * 0.25, faceR, Math.PI, Math.PI * 2);
    ctx.fill();
    if (i === 1) {
      ctx.fillRect(px - faceR, py - faceR * 0.25, faceR * 0.4, faceR * 1.3);
      ctx.fillRect(px + faceR * 0.6, py - faceR * 0.25, faceR * 0.4, faceR * 1.3);
    }
    const bodyW = faceR * 1.8;
    const bodyH = Math.max(6, Math.min(14, faceR + 4));
    rounded(ctx, px - bodyW / 2, py + faceR + 1, bodyW, bodyH, 4, i === 0 ? "#3f7d5a" : "#4f74a8");
  }
  ctx.fillStyle = "#ffd48a";
  ctx.beginPath();
  ctx.arc(x + w - 18, y + 15, 3, 0, Math.PI * 2);
  ctx.fill();
  for (const [dx, dy, color] of [
    [x + 16, y + 15, "#ffd48a"], [x + w - 32, y + 52, "#9be0d0"],
  ]) {
    ctx.fillStyle = color;
    ctx.fillRect(dx, dy, 3, 4);
  }
}

function drawFountainProp(ctx, p) {
  const cx = p.x + p.w / 2;
  const cy = p.y + p.h / 2 + 14;
  glow(ctx, cx, cy - 12, 95, "rgba(255,220,161,0.35)");
  ctx.fillStyle = "rgba(51,32,40,0.2)";
  ctx.beginPath();
  ctx.ellipse(cx, cy + 22, 67, 19, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#c5a48a";
  ctx.beginPath();
  ctx.ellipse(cx, cy + 6, 64, 29, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ecd7be";
  ctx.beginPath();
  ctx.ellipse(cx, cy, 58, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#5eb4c8";
  ctx.beginPath();
  ctx.ellipse(cx, cy, 48, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#8ad5de";
  ctx.beginPath();
  ctx.ellipse(cx, cy - 1, 39, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.68)";
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, 16 + i * 12, 3.5 + i * 3.5, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  rounded(ctx, cx - 8, cy - 30, 16, 30, 5, "#d9bea1");
  ctx.fillStyle = "#f1dfc8";
  ctx.beginPath();
  ctx.ellipse(cx, cy - 30, 24, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#76c4d3";
  ctx.beginPath();
  ctx.ellipse(cx, cy - 30, 18, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  // Heart topiary finial.
  ctx.fillStyle = "#e87f9c";
  ctx.beginPath();
  ctx.moveTo(cx, cy - 30);
  ctx.bezierCurveTo(cx - 19, cy - 44, cx - 10, cy - 58, cx, cy - 48);
  ctx.bezierCurveTo(cx + 10, cy - 58, cx + 19, cy - 44, cx, cy - 30);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.48)";
  ctx.beginPath();
  ctx.arc(cx - 5, cy - 49, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(232,247,250,0.8)";
  ctx.lineWidth = 2;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(cx - 12, cy - 34);
  ctx.quadraticCurveTo(cx - 42, cy - 22, cx - 38, cy + 2);
  ctx.moveTo(cx + 12, cy - 34);
  ctx.quadraticCurveTo(cx + 42, cy - 22, cx + 38, cy + 2);
  ctx.stroke();
  ctx.lineCap = "butt";
  for (const [dx, dy, r] of [[-44, -24, 2.4], [42, -27, 2.1], [56, -4, 1.8], [-58, -3, 1.8]]) {
    ctx.fillStyle = "rgba(255,255,255,0.78)";
    ctx.beginPath();
    ctx.arc(cx + dx, cy + dy, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function drawMonth2World(ctx, map) {
  drawMonth2Background(ctx);
  for (const prop of map.props) {
    if (prop.type === "house") drawHouseProp(ctx, prop);
    else if (prop.type === "megamall") drawMallProp(ctx, prop);
    else if (prop.type === "penthouse") drawPenthouseProp(ctx, prop);
    else if (prop.type === "luneta") drawLunetaProp(ctx, prop);
    else if (prop.type === "makeup-bench") drawMakeupBenchProp(ctx, prop);
    else if (prop.type === "noodle-bar") drawNoodleBarProp(ctx, prop);
    else if (prop.type === "new-year-oncall") drawNewYearOncallProp(ctx, prop);
    else if (prop.type === "fountain") drawFountainProp(ctx, prop);
  }
}

/* -------------------------- Penthouse date scene -------------------------- */

function drawCityView(ctx, x, y, w, h) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();

  const sky = ctx.createLinearGradient(0, y, 0, y + h);
  sky.addColorStop(0, "#0d1332");
  sky.addColorStop(0.5, "#2d2658");
  sky.addColorStop(1, "#7a486e");
  ctx.fillStyle = sky;
  ctx.fillRect(x, y, w, h);

  // Stars.
  for (let i = 0; i < 46; i++) {
    const sx = x + ((i * 137 + 31) % w);
    const sy = y + ((i * 73 + 19) % (h * 0.55));
    ctx.fillStyle = i % 4 === 0 ? "rgba(255,220,180,0.9)" : "rgba(255,255,255,0.55)";
    ctx.beginPath();
    ctx.arc(sx, sy, i % 5 === 0 ? 1.8 : 1.1, 0, Math.PI * 2);
    ctx.fill();
  }

  // Moon.
  glow(ctx, x + w * 0.78, y + 52, 78, "rgba(255,224,170,0.25)");
  ctx.fillStyle = "#ffe8b6";
  ctx.beginPath();
  ctx.arc(x + w * 0.78, y + 52, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#162044";
  ctx.beginPath();
  ctx.arc(x + w * 0.78 + 8, y + 47, 18, 0, Math.PI * 2);
  ctx.fill();

  // Far skyline.
  for (let i = 0; i < 26; i++) {
    const bw = 22 + ((i * 13) % 22);
    const bh = 38 + ((i * 31) % 90);
    const bx = x + i * 34 - 8;
    ctx.fillStyle = i % 2 ? "#282952" : "#23234a";
    ctx.fillRect(bx, y + h - bh, bw, bh);
    ctx.fillStyle = "rgba(255,211,143,0.45)";
    for (let r = 0; r < Math.floor(bh / 18); r++) {
      for (let c = 0; c < Math.floor(bw / 12); c++) {
        if ((i + r * 2 + c) % 4 !== 0) {
          ctx.fillRect(bx + 4 + c * 11, y + h - bh + 8 + r * 15, 4, 6);
        }
      }
    }
  }

  // Near skyline with lit windows.
  const horizon = y + h;
  for (let i = 0; i < 15; i++) {
    const bw = 40 + ((i * 17) % 28);
    const bh = 52 + ((i * 41) % 94);
    const bx = x + i * 66 - 26;
    ctx.fillStyle = i % 3 === 0 ? "#171735" : "#1c1b3c";
    ctx.fillRect(bx, horizon - bh, bw, bh);
    if (i % 4 === 1) {
      ctx.fillRect(bx + bw / 2 - 2, horizon - bh - 22, 4, 22);
      ctx.fillStyle = "#ff9ab6";
      ctx.beginPath();
      ctx.arc(bx + bw / 2, horizon - bh - 22, 3, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let row = 0; row < Math.floor(bh / 17); row++) {
      for (let col = 0; col < Math.floor((bw - 8) / 12); col++) {
        const lit = (i * 3 + row * 2 + col) % 5;
        if (lit < 2) {
          ctx.fillStyle = lit === 0 ? "#ffd58c" : "#ffb1c5";
          ctx.fillRect(bx + 5 + col * 12, horizon - bh + 9 + row * 16, 5, 7);
        }
      }
    }
  }

  // Horizon glow.
  const haze = ctx.createLinearGradient(0, horizon - 42, 0, horizon);
  haze.addColorStop(0, "rgba(255,169,152,0)");
  haze.addColorStop(1, "rgba(255,175,157,0.3)");
  ctx.fillStyle = haze;
  ctx.fillRect(x, horizon - 42, w, 42);

  ctx.restore();
}

function drawSeatedPerson(ctx, { x, y, look, facing }) {
  const dir = facing === "left" ? -1 : 1;
  // Shoulders and torso.
  ctx.fillStyle = look.shirt;
  ctx.beginPath();
  ctx.roundRect(x - 30, y + 6, 60, 62, 23);
  ctx.fill();
  if (look.inner) {
    // White shirt inside an open denim long-sleeve top.
    ctx.fillStyle = look.inner;
    ctx.beginPath();
    ctx.moveTo(x - 15, y + 7);
    ctx.quadraticCurveTo(x, y + 20, x + 15, y + 7);
    ctx.lineTo(x + 10, y + 48);
    ctx.quadraticCurveTo(x, y + 54, x - 10, y + 48);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = look.shirt;
    ctx.beginPath();
    ctx.moveTo(x - 15, y + 7);
    ctx.lineTo(x, y + 26);
    ctx.lineTo(x - 7, y + 31);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x + 15, y + 7);
    ctx.lineTo(x, y + 26);
    ctx.lineTo(x + 7, y + 31);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.2)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x - 21, y + 32);
    ctx.lineTo(x - 21, y + 58);
    ctx.moveTo(x + 21, y + 32);
    ctx.lineTo(x + 21, y + 58);
    ctx.stroke();
  } else {
    ctx.fillStyle = look.trim;
    ctx.beginPath();
    ctx.moveTo(x - 11, y + 8);
    ctx.lineTo(x, y + 26);
    ctx.lineTo(x + 11, y + 8);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = look.pants;
  ctx.beginPath();
  ctx.roundRect(x - 27, y + 50, 54, 26, 16);
  ctx.fill();

  // Long hair behind the head.
  if (look.longHair) {
    ctx.fillStyle = look.hair;
    ctx.beginPath();
    ctx.ellipse(x, y - 4, 27, 35, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(x - 23, y + 18, 10, 23, 0.12, 0, Math.PI * 2);
    ctx.ellipse(x + 23, y + 18, 10, 23, -0.12, 0, Math.PI * 2);
    ctx.fill();
  }

  // Neck and face.
  ctx.fillStyle = look.skin;
  rounded(ctx, x - 8, y - 3, 16, 17, 7, look.skin);
  ctx.beginPath();
  ctx.arc(x, y - 21, 21, 0, Math.PI * 2);
  ctx.fill();

  // Hair cap, kept above the eyes so their faces stay visible.
  ctx.fillStyle = look.hair;
  ctx.beginPath();
  ctx.arc(x, y - 25, 22, Math.PI, Math.PI * 2);
  if (look.longHair) {
    ctx.quadraticCurveTo(x + 22, y - 11, x + 17, y + 3);
    ctx.quadraticCurveTo(x + 13, y - 19, x + 4, y - 29);
    ctx.quadraticCurveTo(x - 5, y - 35, x - 15, y - 27);
    ctx.quadraticCurveTo(x - 19, y - 15, x - 19, y + 2);
    ctx.quadraticCurveTo(x - 23, y - 10, x - 22, y - 25);
  } else {
    ctx.quadraticCurveTo(x + 21, y - 16, x + 15, y - 14);
    ctx.quadraticCurveTo(x + 9, y - 30, x - 2, y - 30);
    ctx.quadraticCurveTo(x - 14, y - 29, x - 20, y - 18);
    ctx.quadraticCurveTo(x - 22, y - 21, x - 22, y - 25);
  }
  ctx.closePath();
  ctx.fill();
  if (look.longHair) {
    ctx.fillStyle = "rgba(255,255,255,0.16)";
    ctx.beginPath();
    ctx.arc(x - 8, y - 29, 8, Math.PI * 1.1, Math.PI * 1.7);
    ctx.fill();
  }

  // Eyes, blush, smile.
  ctx.fillStyle = "#2d2130";
  ctx.beginPath();
  ctx.arc(x - 7 + dir * 2.2, y - 20, 2.6, 0, Math.PI * 2);
  ctx.arc(x + 7 + dir * 2.2, y - 20, 2.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,145,174,0.48)";
  ctx.beginPath();
  ctx.arc(x - 12, y - 13, 4, 0, Math.PI * 2);
  ctx.arc(x + 12, y - 13, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#8a4658";
  ctx.lineWidth = 1.8;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(x + dir * 1.4, y - 13, 4.5, 0.2, Math.PI - 0.2);
  ctx.stroke();
  ctx.lineCap = "butt";
}

function drawGiftBox(ctx, x, y, w, h, color, ribbon) {
  rounded(ctx, x, y, w, h, 5, color);
  ctx.fillStyle = ribbon;
  ctx.fillRect(x + w / 2 - 4, y, 8, h);
  ctx.fillRect(x, y + h / 2 - 3, w, 6);
  ctx.strokeStyle = ribbon;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(x + w / 2 - 7, y - 2, 8, 5, -0.3, 0, Math.PI * 2);
  ctx.ellipse(x + w / 2 + 7, y - 2, 8, 5, 0.3, 0, Math.PI * 2);
  ctx.stroke();
}

function drawGiftTable(ctx, p) {
  const cx = p.x + p.w / 2;
  const tx = p.x - 36;
  const ty = p.y - 24;
  const tw = p.w + 72;
  const th = p.h + 34;

  ctx.fillStyle = "rgba(9,5,16,0.35)";
  ctx.beginPath();
  ctx.ellipse(cx, ty + th + 2, tw * 0.44, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  // Tablecloth.
  const cloth = ctx.createLinearGradient(0, ty, 0, ty + th);
  cloth.addColorStop(0, "#fdf2e3");
  cloth.addColorStop(1, "#ead4c1");
  ctx.fillStyle = cloth;
  ctx.beginPath();
  ctx.roundRect(tx, ty, tw, th, 24);
  ctx.fill();
  outline(ctx, tx, ty, tw, th, 24, "#d3a978", 2.5);
  ctx.strokeStyle = "rgba(190,145,111,0.25)";
  ctx.lineWidth = 1;
  for (let i = 1; i < 8; i++) {
    const fx = tx + (tw * i) / 8;
    ctx.beginPath();
    ctx.moveTo(fx, ty + 10);
    ctx.lineTo(fx + (i % 2 ? -4 : 4), ty + th - 10);
    ctx.stroke();
  }
  rounded(ctx, tx + 16, ty + th - 26, tw - 32, 12, 6, "rgba(199,137,111,0.18)");

  // Plates and cutlery.
  for (const side of [-1, 1]) {
    const px = cx + side * 112;
    const py = ty + 68;
    ctx.fillStyle = "rgba(115,79,66,0.15)";
    ctx.beginPath();
    ctx.ellipse(px, py + 4, 37, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fff9ef";
    ctx.beginPath();
    ctx.ellipse(px, py, 36, 17, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#d2ad7c";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(px, py, 27, 12, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "rgba(160,123,102,0.6)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(px + side * 48, py - 16);
    ctx.lineTo(px + side * 48, py + 16);
    ctx.moveTo(px + side * 54, py - 16);
    ctx.lineTo(px + side * 54, py + 16);
    ctx.stroke();
  }

  // Wine glasses.
  for (const side of [-1, 1]) {
    const gx = cx + side * 76;
    const gy = ty + 34;
    ctx.strokeStyle = "rgba(232,243,250,0.6)";
    ctx.fillStyle = "rgba(244,247,255,0.16)";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(gx - 10, gy - 20);
    ctx.quadraticCurveTo(gx - 12, gy + 6, gx, gy + 10);
    ctx.quadraticCurveTo(gx + 12, gy + 6, gx + 10, gy - 20);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(gx, gy + 10);
    ctx.lineTo(gx, gy + 27);
    ctx.moveTo(gx - 8, gy + 28);
    ctx.lineTo(gx + 8, gy + 28);
    ctx.stroke();
    ctx.strokeStyle = "rgba(255,190,198,0.55)";
    ctx.beginPath();
    ctx.moveTo(gx - 7, gy - 16);
    ctx.lineTo(gx + 7, gy - 16);
    ctx.stroke();
  }

  // Candle centerpiece.
  glow(ctx, cx, ty + 24, 82, "rgba(255,205,125,0.5)");
  rounded(ctx, cx - 5, ty + 18, 10, 24, 3, "#f6dfc2");
  rounded(ctx, cx - 13, ty + 40, 26, 6, 3, "#c99858");
  ctx.fillStyle = "#ffd36e";
  ctx.beginPath();
  ctx.moveTo(cx, ty + 2);
  ctx.quadraticCurveTo(cx + 9, ty + 14, cx, ty + 20);
  ctx.quadraticCurveTo(cx - 9, ty + 14, cx, ty + 2);
  ctx.fill();
  ctx.fillStyle = "#fff4c9";
  ctx.beginPath();
  ctx.ellipse(cx, ty + 14, 2.4, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Watch gift, open box.
  const wx = cx - 69;
  const wy = ty + 48;
  rounded(ctx, wx - 6, wy + 24, 76, 28, 6, "#6d3c50");
  rounded(ctx, wx - 2, wy + 6, 68, 20, 6, "#8c5067");
  rounded(ctx, wx + 2, wy + 22, 60, 24, 5, "#f2e1cf");
  rounded(ctx, wx + 1, wy + 32, 62, 18, 5, "#7d465d");
  ctx.fillStyle = "#b67b51";
  rounded(ctx, wx + 22, wy + 18, 18, 10, 4, "#9a623e");
  rounded(ctx, wx + 22, wy + 46, 18, 12, 4, "#9a623e");
  ctx.fillStyle = "#f2c55e";
  ctx.beginPath();
  ctx.arc(wx + 31, wy + 37, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fff7e8";
  ctx.beginPath();
  ctx.arc(wx + 31, wy + 37, 10.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#6d4650";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(wx + 31, wy + 37);
  ctx.lineTo(wx + 31, wy + 29);
  ctx.moveTo(wx + 31, wy + 37);
  ctx.lineTo(wx + 37, wy + 41);
  ctx.stroke();
  glow(ctx, wx + 31, wy + 35, 26, "rgba(255,225,150,0.32)");
  text(ctx, "WATCH", wx + 31, wy + 58, 6.5, "#ffe8c2", "700");

  // Perfume gift.
  const px = cx + 58;
  const py = ty + 44;
  drawGiftBox(ctx, px + 10, py + 18, 38, 30, "#7d67c2", "#ffd1e2");
  const perfume = ctx.createLinearGradient(px - 16, py - 10, px + 18, py + 36);
  perfume.addColorStop(0, "#ffc6d7");
  perfume.addColorStop(1, "#b84f7e");
  ctx.fillStyle = perfume;
  ctx.beginPath();
  ctx.roundRect(px - 17, py - 4, 36, 46, 12);
  ctx.fill();
  outline(ctx, px - 17, py - 4, 36, 46, 12, "rgba(255,238,245,0.55)", 1.5);
  rounded(ctx, px - 7, py - 17, 14, 16, 4, "#d8a55f");
  rounded(ctx, px - 4, py - 21, 8, 6, 2, "#ffe5ad");
  rounded(ctx, px - 10, py + 12, 22, 16, 4, "#fff5f8");
  text(ctx, "babe", px + 1, py + 20, 8, "#8a3d63", "italic", SERIF);
  glow(ctx, px + 1, py + 14, 29, "rgba(255,195,216,0.32)");
  for (const [dx, dy, r] of [[-25, 5, 2], [25, 26, 1.8], [18, -14, 1.6], [-14, 38, 1.6]]) {
    ctx.fillStyle = "rgba(255,255,255,0.8)";
    ctx.beginPath();
    ctx.arc(px + dx, py + dy, r, 0, Math.PI * 2);
    ctx.fill();
  }
  text(ctx, "PERFUME", px + 1, py + 53, 6.5, "#ffe8c2", "700");

  // Tiny heart between the gifts.
  ctx.fillStyle = "#e96f91";
  ctx.beginPath();
  ctx.moveTo(cx, ty + 72);
  ctx.bezierCurveTo(cx - 8, ty + 65, cx - 4, ty + 59, cx, ty + 64);
  ctx.bezierCurveTo(cx + 4, ty + 59, cx + 8, ty + 65, cx, ty + 72);
  ctx.fill();
}

function drawTerracePlanter(ctx, x, y, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = "rgba(8,4,12,0.35)";
  ctx.beginPath();
  ctx.ellipse(0, 8, 28, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#9e5f50";
  ctx.beginPath();
  ctx.moveTo(-21, -28);
  ctx.lineTo(21, -28);
  ctx.lineTo(15, 5);
  ctx.lineTo(-15, 5);
  ctx.closePath();
  ctx.fill();
  rounded(ctx, -25, -34, 50, 9, 4, "#c98268");
  ctx.strokeStyle = "#3f6b4f";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, -32);
  ctx.quadraticCurveTo(-4, -58, 0, -78);
  ctx.stroke();
  ctx.lineCap = "butt";
  for (const [dx, dy, rot] of [
    [-31, -60, -0.72],
    [-17, -76, -0.36],
    [0, -86, 0],
    [18, -76, 0.4],
    [33, -60, 0.76],
  ]) {
    ctx.save();
    ctx.translate(dx, dy);
    ctx.rotate(rot);
    ctx.fillStyle = "#4c8160";
    ctx.beginPath();
    ctx.ellipse(0, 0, 23, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#6ea47a";
    ctx.beginPath();
    ctx.ellipse(4, -2, 14, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

function drawPenthouseInterior(ctx, p) {
  // Open-air rooftop overlooking the city: no window frame or room walls.
  drawCityView(ctx, 0, 0, 960, 320);

  // Festoon lights strung across the open sky.
  ctx.strokeStyle = "rgba(38,26,46,0.85)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 48);
  ctx.quadraticCurveTo(480, 6, 960, 48);
  ctx.stroke();
  for (let i = 1; i < 17; i++) {
    const t = i / 17;
    const x = (1 - t) * (1 - t) * 0 + 2 * (1 - t) * t * 480 + t * t * 960;
    const y = (1 - t) * (1 - t) * 48 + 2 * (1 - t) * t * 6 + t * t * 48;
    glow(ctx, x, y + 9, 16, "rgba(255,210,130,0.34)");
    ctx.fillStyle = i % 3 === 0 ? "#ffc4d7" : "#ffe3a4";
    ctx.beginPath();
    ctx.arc(x, y + 9, 3.4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Open-air terrace floor.
  const floor = ctx.createLinearGradient(0, 296, 0, 576);
  floor.addColorStop(0, "#4b2538");
  floor.addColorStop(1, "#241221");
  ctx.fillStyle = floor;
  ctx.fillRect(0, 296, 960, 280);
  ctx.strokeStyle = "rgba(255,206,170,0.09)";
  ctx.lineWidth = 1.5;
  for (let x = -120; x < 1040; x += 80) {
    ctx.beginPath();
    ctx.moveTo(x, 296);
    ctx.lineTo(x + 46, 576);
    ctx.stroke();
  }
  for (let y = 330; y < 576; y += 44) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(960, y);
    ctx.stroke();
  }
  glow(ctx, 306, 420, 260, "rgba(255,198,132,0.18)");
  glow(ctx, 790, 436, 170, "rgba(255,183,145,0.12)");

  // Outdoor rug beneath the corner table.
  rounded(ctx, 116, 346, 416, 204, 48, "#53223e");
  outline(ctx, 116, 346, 416, 204, 48, "#c99a5d", 2.5);
  rounded(ctx, 128, 358, 392, 180, 40, "#6a2d4d");
  outline(ctx, 140, 370, 368, 156, 32, "rgba(255,214,170,0.24)", 1.5);

  // Balcony edge railing separating the terrace from the city view.
  ctx.fillStyle = "rgba(9,5,15,0.32)";
  ctx.fillRect(0, 320, 960, 8);
  rounded(ctx, 0, 322, 960, 4, 2, "#2e1b2d");
  for (let x = 12; x < 960; x += 26) {
    rounded(ctx, x, 298, 3, 26, 1.5, "#3a2130");
    ctx.fillStyle = "rgba(255,215,160,0.28)";
    ctx.fillRect(x, 300, 1, 22);
  }
  for (let x = 0; x <= 960; x += 120) {
    rounded(ctx, x - 4, 286, 8, 44, 3, "#3a2130");
    rounded(ctx, x - 7, 282, 14, 8, 4, "#d0a05f");
  }
  rounded(ctx, 0, 288, 960, 8, 4, "#c6985a");
  rounded(ctx, 0, 286, 960, 4, 2, "#e7c182");
  for (let i = 0; i < 20; i++) {
    const lx = 24 + i * 48;
    glow(ctx, lx, 298, 15, "rgba(255,212,135,0.36)");
    ctx.fillStyle = i % 2 ? "#ffe4a6" : "#ffc5d8";
    ctx.beginPath();
    ctx.arc(lx, 297, 2.8, 0, Math.PI * 2);
    ctx.fill();
  }

  // Edge planters at both corners.
  drawTerracePlanter(ctx, 42, 332, 1);
  drawTerracePlanter(ctx, 918, 332, 1);

  // Another empty table in the foreground right.
  ctx.fillStyle = "rgba(8,4,12,0.32)";
  ctx.beginPath();
  ctx.ellipse(792, 470, 96, 28, 0, 0, Math.PI * 2);
  ctx.fill();
  rounded(ctx, 712, 424, 160, 60, 24, "#33203b");
  rounded(ctx, 724, 434, 136, 40, 18, "#f1dfcc");
  outline(ctx, 724, 434, 136, 40, 18, "#c49a6b", 2);
  glow(ctx, 792, 442, 52, "rgba(255,205,130,0.4)");
  rounded(ctx, 788, 432, 8, 24, 3, "#f5dcc0");
  ctx.fillStyle = "#ffd26f";
  ctx.beginPath();
  ctx.ellipse(792, 426, 4, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  for (const gx of [744, 842]) {
    ctx.strokeStyle = "rgba(240,240,250,0.48)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(gx, 450, 10, 0.15, Math.PI - 0.15);
    ctx.moveTo(gx, 458);
    ctx.lineTo(gx, 472);
    ctx.moveTo(gx - 7, 473);
    ctx.lineTo(gx + 7, 473);
    ctx.stroke();
  }
  for (const cx of [684, 898]) {
    rounded(ctx, cx - 16, 472, 32, 54, 12, "#291933");
    rounded(ctx, cx - 11, 482, 22, 38, 8, "#4d2a45");
  }

  // Corner banquette behind the couple.
  rounded(ctx, 128, 300, 368, 114, 40, "#6c294a");
  outline(ctx, 128, 300, 368, 114, 40, "#d2a15f", 3);
  rounded(ctx, 142, 314, 340, 88, 34, "#7c3154");
  ctx.fillStyle = "rgba(255,205,170,0.18)";
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 7; c++) {
      const bx = 176 + c * 48 + (r % 2) * 18;
      const by = 342 + r * 36;
      ctx.beginPath();
      ctx.arc(bx, by, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  rounded(ctx, 148, 390, 328, 26, 13, "#54203f");

  // Seated couple facing each other across the corner table.
  drawSeatedPerson(ctx, {
    x: 236,
    y: 348,
    look: {
      hair: "#3b2a1f",
      shirt: "#3f7d5a",
      trim: "#e4f0e5",
      pants: "#232329",
      skin: "#f2c9a7",
      longHair: false,
    },
    facing: "right",
  });
  drawSeatedPerson(ctx, {
    x: 382,
    y: 348,
    look: {
      hair: "#7d4fc4",
      shirt: "#4f74a8",
      trim: "#f8f5ee",
      inner: "#f8f5ee",
      pants: "#3f3660",
      skin: "#f6d0b3",
      longHair: true,
    },
    facing: "left",
  });

  // Their hands meeting on the table edge.
  ctx.fillStyle = "#f2c9a7";
  rounded(ctx, 286, 398, 26, 15, 8, "#f2c9a7");
  ctx.fillStyle = "#f6d0b3";
  rounded(ctx, 310, 396, 26, 15, 8, "#f6d0b3");

  // Table with the gifts.
  for (const prop of p) {
    if (prop.type === "gift-table") drawGiftTable(ctx, prop);
  }

  // Foreground rose petals and candlelight.
  for (const [x, y, rot] of [[150, 520, -0.3], [522, 536, 0.35], [648, 504, -0.2], [870, 540, 0.4]]) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = "rgba(224,103,139,0.72)";
    ctx.beginPath();
    ctx.ellipse(0, 0, 7, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

export function drawPenthouseDateWorld(ctx, map) {
  drawPenthouseInterior(ctx, map.props || []);
}

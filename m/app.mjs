// m/app.mjs - Mesin Utama PS Studio Video HP v3 (Chibi Dinamis + Kamera Sinematik + Impor MP3)
export function start({ root }) {
  const style = document.createElement("style");
  style.textContent = `
    * { box-sizing: border-box; }
    .ps-wrap { max-width: 480px; margin: 0 auto; padding: 14px; display: flex; flex-direction: column; gap: 12px; color: #f4f4f6; font-family: system-ui, -apple-system, sans-serif; }
    .ps-header { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #23232a; padding-bottom: 8px; }
    .ps-header h1 { font-size: 16px; margin: 0; color: #38bdf8; }
    .ps-badge { font-size: 11px; background: #1e293b; color: #7dd3fc; padding: 3px 8px; border-radius: 6px; font-weight: 600; }
    .canvas-box { position: relative; width: 100%; max-width: 270px; aspect-ratio: 9 / 16; margin: 0 auto; background: #000; border-radius: 16px; overflow: hidden; border: 2px solid #2e3440; box-shadow: 0 12px 30px rgba(0,0,0,0.7); }
    canvas { width: 100%; height: 100%; display: block; }
    .card { background: #15171e; border: 1px solid #252834; border-radius: 12px; padding: 12px; display: flex; flex-direction: column; gap: 10px; }
    .sec-title { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.6px; color: #38bdf8; margin-bottom: -2px; }
    label { font-size: 12px; color: #a1a1aa; display: block; margin-bottom: 4px; }
    select, textarea, input[type="range"] { width: 100%; background: #0d0f14; color: #fff; border: 1px solid #2b2f3c; border-radius: 8px; padding: 8px 10px; font-size: 13px; font-family: inherit; }
    input[type="range"] { padding: 0; accent-color: #38bdf8; }
    textarea { resize: vertical; min-height: 78px; line-height: 1.4; }
    .row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .btn-group { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px; }
    button { border: none; border-radius: 8px; padding: 10px 8px; font-weight: 700; font-size: 13px; cursor: pointer; transition: transform 0.1s; }
    button:active { transform: scale(0.97); }
    .btn-play { background: #38bdf8; color: #090d16; }
    .btn-stop { background: #3f3f46; color: #fff; }
    .btn-rec { background: #ef4444; color: #fff; }
    .btn-rec.recording { animation: pulse 1s infinite; }
    .file-btn { display: flex; align-items: center; justify-content: center; gap: 6px; background: #1e293b; border: 1px dashed #38bdf8; color: #7dd3fc; padding: 9px; border-radius: 8px; font-size: 12px; font-weight: 600; cursor: pointer; text-align: center; }
    @keyframes pulse { 50% { opacity: 0.5; } }
    .status { font-size: 12px; color: #9ca3af; text-align: center; min-height: 16px; }
  `;
  document.head.appendChild(style);

  root.innerHTML = `
    <div class="ps-wrap">
      <div class="ps-header">
        <h1>PS Studio Video HP v3</h1>
        <span class="ps-badge" id="durBadge">9:16 • 30 Detik</span>
      </div>
      <div class="canvas-box"><canvas id="stage" width="540" height="960"></canvas></div>
      <div class="status" id="statusText">Mode Chibi Dinamis v3 siap.</div>
      <div class="btn-group">
        <button class="btn-play" id="btnPlay">▶ Putar + VO</button>
        <button class="btn-stop" id="btnStop">■ Berhenti</button>
        <button class="btn-rec" id="btnRec">● Rekam Video</button>
      </div>
      <div class="card">
        <div class="sec-title">Latar, Kamera & Durasi</div>
        <div class="row">
          <div>
            <label>Latar Lingkungan</label>
            <select id="bgTheme">
              <option value="sawah">Pegunungan & Sawah (Siang)</option>
              <option value="senja">Senja Pedesaan</option>
              <option value="horor">Malam Horor / Misteri</option>
              <option value="kota">Jalanan Kota 2.5D</option>
              <option value="studio">Studio Meja & Layar</option>
            </select>
          </div>
          <div>
            <label>Durasi Video</label>
            <select id="durSelect">
              <option value="15">15 Detik (Shorts)</option>
              <option value="30" selected>30 Detik (Standar)</option>
              <option value="45">45 Detik</option>
              <option value="60">60 Detik</option>
            </select>
          </div>
        </div>
        <div class="row">
          <div>
            <label>Ekspresi Karakter Utama</label>
            <select id="exprMain">
              <option value="auto" selected>Otomatis Ikuti Naskah</option>
              <option value="senang">Senang / Bersemangat (><)</option>
              <option value="kaget">Terkejut / Melotot</option>
              <option value="pusing">Pusing / Bingung (@_@)</option>
              <option value="takut">Panik / Berkeringat</option>
            </select>
          </div>
          <div>
            <label>Gestur & Gerak Tubuh</label>
            <select id="poseMode">
              <option value="dinamis" selected>Akting Dinamis (Otomatis)</option>
              <option value="tunjuk">Menunjuk Poin Penting</option>
              <option value="sorak">Angkat Kedua Tangan</option>
              <option value="garuk">Garuk Kepala / Mikir</option>
              <option value="jalan">Jalan Pantul Santai</option>
            </select>
          </div>
        </div>
        <div class="row">
          <div>
            <label>Gaya Kamera</label>
            <select id="camMode">
              <option value="cinematic" selected>Sinematik (Auto Zoom/Pan)</option>
              <option value="closeup">Close-Up Dramatis</option>
              <option value="wide">Wide Shot Latar Penuh</option>
            </select>
          </div>
          <div>
            <label>Gaya Subtitle</label>
            <select id="subStyle">
              <option value="pop" selected>Pop-Up Besar Per Kata</option>
              <option value="box">Kotak Kalimat Bawah</option>
            </select>
          </div>
        </div>
      </div>
      <div class="card">
        <div class="sec-title">Audio VO & Naskah Cerita</div>
        <div>
          <label class="file-btn" for="audioFile">📁 Pilih File Audio VO (.mp3 / .wav) dari HP (Opsional)</label>
          <input type="file" id="audioFile" accept="audio/*" style="display:none" />
          <div id="audioInfo" style="font-size:11px;color:#7dd3fc;margin-top:4px;text-align:center;">Menggunakan Suara Narator Otomatis (atau unggah MP3)</div>
        </div>
        <div class="row">
          <div>
            <label>Suara Otomatis (Jika Tanpa MP3)</label>
            <select id="voiceGender">
              <option value="pria">Pria (Tegas Storytelling)</option>
              <option value="wanita">Wanita (Jernih)</option>
              <option value="berat">Suara Berat (Horor)</option>
            </select>
          </div>
          <div>
            <label>Kecepatan Bicara: <span id="rateLabel">1.05</span>x</label>
            <input type="range" id="voiceRate" min="0.8" max="1.4" step="0.05" value="1.05" />
          </div>
        </div>
        <div>
          <label>Naskah Cerita / Subtitle</label>
          <textarea id="scriptInput">Banyak orang tidak sadar! Di balik tenangnya persawahan di kaki gunung ini, ternyata tersimpan satu rahasia besar yang bikin merinding. Perhatikan baik-baik apa yang terjadi!</textarea>
        </div>
      </div>
    </div>
  `;

  const canvas = document.getElementById("stage");
  const ctx = canvas.getContext("2d");
  const statusText = document.getElementById("statusText");
  let isPlaying = false, startTime = 0, animId = null, mediaRecorder = null, recordedChunks = [];
  let availableVoices = [], customAudio = null, customAudioUrl = null;

  function loadVoices() {
    if ("speechSynthesis" in window) availableVoices = window.speechSynthesis.getVoices();
  }
  loadVoices();
  if ("speechSynthesis" in window) window.speechSynthesis.onvoiceschanged = loadVoices;

  document.getElementById("audioFile").onchange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (customAudioUrl) URL.revokeObjectURL(customAudioUrl);
    customAudioUrl = URL.createObjectURL(file);
    customAudio = new Audio(customAudioUrl);
    document.getElementById("audioInfo").textContent = "Audio terpasang: " + file.name;
    customAudio.onloadedmetadata = () => {
      if (customAudio.duration && isFinite(customAudio.duration)) {
        const d = Math.min(60, Math.max(10, Math.ceil(customAudio.duration)));
        const sel = document.getElementById("durSelect");
        let opt = Array.from(sel.options).find(o => Number(o.value) >= d);
        if (opt) {
          sel.value = opt.value;
          document.getElementById("durBadge").textContent = "9:16 • " + opt.value + " Detik";
        }
      }
    };
  };

  function roundRectPath(x, y, w, h, r) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
  }

  function drawSceneBackground(theme, t, sceneIdx) {
    if (theme === "studio") {
      ctx.fillStyle = "#1e1b2e";
      ctx.fillRect(0, 0, 540, 960);
      const glow = ctx.createRadialGradient(270, 180, 20, 270, 260, 420);
      glow.addColorStop(0, "rgba(251, 191, 36, 0.25)");
      glow.addColorStop(1, "rgba(30, 27, 46, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, 540, 960);
      ctx.fillStyle = "#0f172a";
      ctx.strokeStyle = "#334155";
      ctx.lineWidth = 8;
      roundRectPath(65, 160, 410, 250, 18);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#38bdf8";
      const bar1 = 50 + Math.abs(Math.sin(t * 2)) * 80;
      const bar2 = 70 + Math.abs(Math.cos(t * 2.5)) * 90;
      const bar3 = 90 + Math.abs(Math.sin(t * 1.8)) * 100;
      ctx.fillRect(120, 360 - bar1, 55, bar1);
      ctx.fillStyle = "#facc15";
      ctx.fillRect(210, 360 - bar2, 55, bar2);
      ctx.fillStyle = "#f43f5e";
      ctx.fillRect(300, 360 - bar3, 55, bar3);
      ctx.fillStyle = "#292524";
      ctx.fillRect(0, 740, 540, 220);
      ctx.fillStyle = "#78350f";
      ctx.strokeStyle = "#1c1917";
      ctx.lineWidth = 5;
      roundRectPath(30, 710, 480, 45, 10);
      ctx.fill(); ctx.stroke();
      return;
    }

    if (theme === "kota") {
      const sky = ctx.createLinearGradient(0, 0, 0, 620);
      sky.addColorStop(0, "#0f172a");
      sky.addColorStop(1, "#334155");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, 540, 960);
      const bldgs = [
        { x: 20, y: 240, w: 130, h: 420, c: "#1e293b" },
        { x: 170, y: 170, w: 160, h: 490, c: "#0f172a" },
        { x: 350, y: 220, w: 170, h: 440, c: "#1e293b" }
      ];
      bldgs.forEach((b, idx) => {
        ctx.fillStyle = b.c;
        ctx.strokeStyle = "#090d16";
        ctx.lineWidth = 4;
        ctx.fillRect(b.x, b.y, b.w, b.h);
        ctx.strokeRect(b.x, b.y, b.w, b.h);
        for (let wy = b.y + 25; wy < b.y + b.h - 40; wy += 45) {
          for (let wx = b.x + 20; wx < b.x + b.w - 30; wx += 40) {
            ctx.fillStyle = ((wx + wy + idx) % 3 === 0) ? "#fde047" : "#38bdf8";
            ctx.globalAlpha = 0.75;
            ctx.fillRect(wx, wy, 20, 24);
            ctx.globalAlpha = 1;
          }
        }
      });
      ctx.fillStyle = "#475569";
      ctx.fillRect(0, 650, 540, 90);
      ctx.fillStyle = "#18181b";
      ctx.fillRect(0, 740, 540, 220);
      ctx.fillStyle = "#facc15";
      const dashOffset = (t * 140) % 120;
      for (let dx = -120; dx < 600; dx += 120) {
        ctx.fillRect(dx + dashOffset, 835, 65, 10);
      }
      return;
    }

    const skyGrad = ctx.createLinearGradient(0, 0, 0, 560);
    if (theme === "horor") {
      skyGrad.addColorStop(0, "#05070e");
      skyGrad.addColorStop(1, "#171c2e");
    } else if (theme === "senja") {
      skyGrad.addColorStop(0, "#311042");
      skyGrad.addColorStop(0.55, "#ea580c");
      skyGrad.addColorStop(1, "#fde047");
    } else {
      skyGrad.addColorStop(0, "#0284c7");
      skyGrad.addColorStop(1, "#bae6fd");
    }
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, 540, 960);

    ctx.fillStyle = theme === "horor" ? "#e2e8f0" : "#fef08a";
    ctx.beginPath();
    ctx.arc(410, 150, 46, 0, Math.PI * 2);
    ctx.fill();

    const cx = ((t * 14) % 680) - 120;
    ctx.fillStyle = theme === "horor" ? "rgba(30,41,59,0.75)" : "rgba(255,255,255,0.85)";
    ctx.beginPath();
    ctx.arc(cx, 130, 28, 0, Math.PI * 2);
    ctx.arc(cx + 28, 122, 34, 0, Math.PI * 2);
    ctx.arc(cx + 58, 132, 26, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = theme === "horor" ? "#0f172a" : (theme === "senja" ? "#4c1d95" : "#1e3a8a");
    ctx.beginPath();
    ctx.moveTo(-20, 520); ctx.lineTo(140, 270); ctx.lineTo(310, 490); ctx.lineTo(460, 260); ctx.lineTo(580, 520);
    ctx.closePath(); ctx.fill();

    ctx.fillStyle = theme === "horor" ? "#1e293b" : (theme === "senja" ? "#5b21b6" : "#1d4ed8");
    ctx.beginPath();
    ctx.moveTo(-20, 540); ctx.lineTo(90, 350); ctx.lineTo(250, 510); ctx.lineTo(390, 330); ctx.lineTo(560, 540);
    ctx.closePath(); ctx.fill();

    const fieldGrad = ctx.createLinearGradient(0, 520, 0, 960);
    if (theme === "horor") {
      fieldGrad.addColorStop(0, "#064e3b");
      fieldGrad.addColorStop(1, "#022c22");
    } else if (theme === "senja") {
      fieldGrad.addColorStop(0, "#65a30d");
      fieldGrad.addColorStop(1, "#365314");
    } else {
      fieldGrad.addColorStop(0, "#22c55e");
      fieldGrad.addColorStop(1, "#15803d");
    }
    ctx.fillStyle = fieldGrad;
    ctx.fillRect(0, 520, 540, 440);

    ctx.strokeStyle = theme === "horor" ? "#047857" : "#bef264";
    ctx.lineWidth = 4;
    for (let i = 0; i < 4; i++) {
      const y = 570 + i * 65;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.quadraticCurveTo(270, y - 18, 540, y + 10);
      ctx.stroke();
    }

    ctx.fillStyle = theme === "horor" ? "#18181b" : "#78350f";
    ctx.fillRect(0, 770, 540, 190);
  }

  function drawChibiActor({ x, y, scale, flip, isMain, expr, gesture, isTalking, t }) {
    ctx.save();
    ctx.translate(x, y);

    ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
    ctx.beginPath();
    ctx.ellipse(0, 0, 46 * scale, 13 * scale, 0, 0, Math.PI * 2);
    ctx.fill();

    const bounce = gesture === "jalan" ? Math.abs(Math.sin(t * 7)) * 14 : Math.abs(Math.sin(t * 3.2)) * 4;
    const stretchY = 1 + Math.sin(t * 6.4) * 0.025;
    const stretchX = 1 / stretchY;
    ctx.translate(0, -bounce * scale);
    ctx.scale((flip ? -1 : 1) * scale * stretchX, scale * stretchY);

    const outline = "#111827";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    const walkSwing = gesture === "jalan" ? Math.sin(t * 7) * 14 : 0;
    ctx.strokeStyle = outline;
    ctx.lineWidth = 13;
    ctx.beginPath(); ctx.moveTo(-16, -42); ctx.lineTo(-18 - walkSwing, -6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(16, -42); ctx.lineTo(18 + walkSwing, -6); ctx.stroke();
    ctx.strokeStyle = "#fde6d8";
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(-16, -42); ctx.lineTo(-18 - walkSwing, -6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(16, -42); ctx.lineTo(18 + walkSwing, -6); ctx.stroke();

    ctx.fillStyle = isMain ? "#f8fafc" : "#1e293b";
    ctx.strokeStyle = outline;
    ctx.lineWidth = 4;
    roundRectPath(-30 - walkSwing, -12, 22, 12, 6); ctx.fill(); ctx.stroke();
    roundRectPath(8 + walkSwing, -12, 22, 12, 6); ctx.fill(); ctx.stroke();

    ctx.fillStyle = isMain ? "#ffffff" : "#334155";
    roundRectPath(-30, -56, 60, 24, 8);
    ctx.fill(); ctx.stroke();

    ctx.fillStyle = isMain ? "#18181b" : "#dc2626";
    roundRectPath(-35, -112, 70, 64, 24);
    ctx.fill(); ctx.stroke();

    if (isMain) {
      ctx.strokeStyle = "#f8fafc";
      ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(-10, -104); ctx.lineTo(-10, -82); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(10, -104); ctx.lineTo(10, -82); ctx.stroke();
    }

    const armWave = Math.sin(t * 6) * 8;
    const drawArm = (sx, sy, ex, ey) => {
      ctx.strokeStyle = outline;
      ctx.lineWidth = 14;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo((sx + ex) / 2, sy + 12, ex, ey); ctx.stroke();
      ctx.strokeStyle = isMain ? "#18181b" : "#dc2626";
      ctx.lineWidth = 7;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo((sx + ex) / 2, sy + 12, ex, ey); ctx.stroke();
      ctx.fillStyle = "#fde6d8";
      ctx.strokeStyle = outline;
      ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.arc(ex, ey, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    };

    if (gesture === "sorak") {
      drawArm(-32, -98, -52, -145 + armWave);
      drawArm(32, -98, 52, -145 - armWave);
    } else if (gesture === "tunjuk") {
      drawArm(-32, -96, -42, -62);
      drawArm(32, -98, 66, -104 + armWave * 0.5);
    } else if (gesture === "garuk") {
      drawArm(-32, -96, -40, -60);
      drawArm(32, -98, 28, -155 + armWave * 0.4);
    } else {
      drawArm(-32, -96, -44, -62 + armWave * 0.5);
      drawArm(32, -96, 44, -62 - armWave * 0.5);
    }

    ctx.save();
    const headTilt = isTalking ? Math.sin(t * 11) * 0.06 : Math.sin(t * 2.5) * 0.02;
    ctx.translate(0, -112);
    ctx.rotate(headTilt);

    ctx.fillStyle = "#ffedd5";
    ctx.strokeStyle = outline;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(0, -44, 46, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();

    ctx.fillStyle = "#111827";
    ctx.beginPath();
    ctx.arc(0, -48, 47, Math.PI * 0.95, Math.PI * 2.05);
    ctx.quadraticCurveTo(22, -58, 6, -68);
    ctx.quadraticCurveTo(-8, -56, -24, -66);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    ctx.strokeStyle = outline;
    ctx.fillStyle = outline;
    ctx.lineWidth = 3.5;

    if (expr === "senang") {
      ctx.beginPath(); ctx.moveTo(-24, -46); ctx.lineTo(-14, -40); ctx.lineTo(-24, -34); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(24, -46); ctx.lineTo(14, -40); ctx.lineTo(24, -34); ctx.stroke();
    } else if (expr === "pusing") {
      [-18, 18].forEach(ex => {
        ctx.beginPath();
        ctx.arc(ex, -40, 8, 0, Math.PI * 1.7);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(ex, -40, 3.5, 0, Math.PI * 2);
        ctx.stroke();
      });
    } else if (expr === "kaget" || expr === "takut") {
      [-18, 18].forEach(ex => {
        ctx.fillStyle = "#ffffff";
        ctx.beginPath(); ctx.arc(ex, -40, 9.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = outline;
        ctx.beginPath(); ctx.arc(ex, -40, 3.5, 0, Math.PI * 2); ctx.fill();
      });
      if (expr === "takut") {
        ctx.fillStyle = "#38bdf8";
        ctx.beginPath();
        ctx.arc(32, -56 + (t * 12) % 10, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      const blink = Math.sin(t * 2.1) > 0.96;
      if (blink) {
        ctx.beginPath(); ctx.moveTo(-25, -40); ctx.lineTo(-11, -40); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(11, -40); ctx.lineTo(25, -40); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.arc(-18, -40, 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(18, -40, 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.beginPath(); ctx.arc(-16, -42, 2, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(20, -42, 2, 0, Math.PI * 2); ctx.fill();
      }
    }

    ctx.fillStyle = "#e11d48";
    ctx.strokeStyle = outline;
    ctx.lineWidth = 3;
    if (isTalking) {
      const openH = 4 + Math.abs(Math.sin(t * 16)) * 8;
      ctx.beginPath();
      ctx.ellipse(0, -21, 8, openH, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
    } else if (expr === "senang") {
      ctx.beginPath();
      ctx.arc(0, -24, 10, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.fill(); ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(-8, -21); ctx.lineTo(8, -21);
      ctx.stroke();
    }

    ctx.restore();
    ctx.restore();
  }

  function renderFrame(now) {
    const totalDur = Number(document.getElementById("durSelect").value) || 30;
    const elapsed = isPlaying ? (now - startTime) / 1000 : 0;
    const theme = document.getElementById("bgTheme").value;
    const exprChoice = document.getElementById("exprMain").value;
    const poseChoice = document.getElementById("poseMode").value;
    const camMode = document.getElementById("camMode").value;
    const subStyle = document.getElementById("subStyle").value;
    const script = document.getElementById("scriptInput").value.trim();

    const sentences = script ? script.split(/[.!?]+/).map(s => s.trim()).filter(Boolean) : ["Halo"];
    const sceneIdx = Math.min(sentences.length - 1, Math.floor((elapsed / totalDur) * sentences.length));

    let zoom = 1.0, panX = 0, panY = 0;
    if (camMode === "closeup") {
      zoom = 1.38 + Math.sin(elapsed * 1.5) * 0.04;
      panX = 75;
      panY = -140;
    } else if (camMode === "cinematic" && isPlaying) {
      const cycle = sceneIdx % 3;
      if (cycle === 1) {
        zoom = 1.28 + Math.sin(elapsed * 2) * 0.03;
        panX = 70;
        panY = -115;
      } else if (cycle === 2) {
        zoom = 1.12;
        panX = Math.sin(elapsed * 1.4) * 28;
        panY = -45;
      } else {
        zoom = 1.0 + (elapsed % 5) * 0.02;
      }
      if (theme === "horor" && cycle === 1) {
        panX += (Math.random() - 0.5) * 8;
        panY += (Math.random() - 0.5) * 8;
      }
    }

    ctx.save();
    ctx.translate(270 + panX, 480 + panY);
    ctx.scale(zoom, zoom);
    ctx.translate(-270, -480);

    drawSceneBackground(theme, elapsed, sceneIdx);

    const autoExprs = ["normal", "kaget", "senang", "pusing", "takut"];
    const autoGestures = ["tunjuk", "sorak", "garuk", "jalan"];
    const activeExpr = exprChoice === "auto" ? autoExprs[sceneIdx % autoExprs.length] : exprChoice;
    const activeGesture = poseChoice === "dinamis" ? autoGestures[sceneIdx % autoGestures.length] : poseChoice;

    drawChibiActor({
      x: 185,
      y: 785,
      scale: 1.32,
      flip: false,
      isMain: true,
      expr: activeExpr,
      gesture: activeGesture,
      isTalking: isPlaying && (sceneIdx % 2 === 0),
      t: elapsed
    });

    drawChibiActor({
      x: 375,
      y: 785,
      scale: 1.28,
      flip: true,
      isMain: false,
      expr: sceneIdx % 2 === 1 ? "kaget" : "senang",
      gesture: sceneIdx % 2 === 1 ? "tunjuk" : "jalan",
      isTalking: isPlaying && (sceneIdx % 2 === 1),
      t: elapsed + 1.2
    });

    ctx.restore();

    const progress = Math.min(elapsed / totalDur, 1);
    ctx.fillStyle = "rgba(255,255,255,0.2)";
    ctx.fillRect(20, 22, 500, 6);
    ctx.fillStyle = "#38bdf8";
    ctx.fillRect(20, 22, 500 * progress, 6);

    if (script) {
      const words = script.split(/\s+/);
      const wordIdx = Math.min(words.length - 1, Math.floor((elapsed / totalDur) * words.length));
      if (subStyle === "pop") {
        const chunkStart = Math.floor(wordIdx / 2) * 2;
        const popText = words.slice(chunkStart, chunkStart + 2).join(" ").toUpperCase();
        const popScale = 1 + Math.max(0, 0.16 - ((elapsed * 3) % 0.5) * 0.3);
        ctx.save();
        ctx.translate(270, 560);
        ctx.scale(popScale, popScale);
        ctx.font = "900 42px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.lineWidth = 9;
        ctx.strokeStyle = "#090d16";
        ctx.strokeText(popText, 0, 0);
        ctx.fillStyle = (wordIdx % 2 === 0) ? "#facc15" : "#ffffff";
        ctx.fillText(popText, 0, 0);
        ctx.restore();
      } else {
        const phrase = words.slice(Math.floor(wordIdx / 4) * 4, Math.floor(wordIdx / 4) * 4 + 4).join(" ");
        ctx.font = "bold 26px system-ui, sans-serif";
        ctx.textAlign = "center";
        const tw = ctx.measureText(phrase).width;
        ctx.fillStyle = "rgba(9,13,22,0.82)";
        roundRectPath(270 - tw / 2 - 18, 525, tw + 36, 48, 12);
        ctx.fill();
        ctx.fillStyle = "#facc15";
        ctx.fillText(phrase, 270, 558);
      }
    }

    if (isPlaying) {
      if (elapsed >= totalDur) {
        stopPlayback();
        statusText.textContent = `Selesai (${totalDur} detik).`;
        return;
      }
      animId = requestAnimationFrame(renderFrame);
    }
  }

  function startPlayback() {
    stopPlayback();
    isPlaying = true;
    startTime = performance.now();
    statusText.textContent = "Memutar animasi chibi v3...";
    const text = document.getElementById("scriptInput").value.trim();

    if (customAudio) {
      customAudio.currentTime = 0;
      customAudio.play().catch(() => {});
    } else if (text && "speechSynthesis" in window) {
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "id-ID";
      const gender = document.getElementById("voiceGender").value;
      const baseRate = parseFloat(document.getElementById("voiceRate").value) || 1.05;
      const idVoices = availableVoices.filter(v => v.lang.toLowerCase().includes("id"));
      if (idVoices.length > 0) utter.voice = (gender === "wanita" && idVoices.length > 1) ? idVoices[1] : idVoices[0];
      utter.pitch = gender === "pria" ? 0.94 : (gender === "wanita" ? 1.18 : 0.7);
      utter.rate = baseRate;
      window.speechSynthesis.speak(utter);
    }
    animId = requestAnimationFrame(renderFrame);
  }

  function stopPlayback() {
    isPlaying = false;
    if (animId) cancelAnimationFrame(animId);
    if (customAudio) { customAudio.pause(); customAudio.currentTime = 0; }
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    if (mediaRecorder && mediaRecorder.state === "recording") mediaRecorder.stop();
    renderFrame(performance.now());
  }

  document.getElementById("btnPlay").onclick = startPlayback;
  document.getElementById("btnStop").onclick = () => { stopPlayback(); statusText.textContent = "Dihentikan."; };
  document.getElementById("btnRec").onclick = () => {
    const btnRec = document.getElementById("btnRec");
    if (mediaRecorder && mediaRecorder.state === "recording") { stopPlayback(); return; }
    try {
      const stream = canvas.captureStream(30);
      recordedChunks = [];
      mediaRecorder = new MediaRecorder(stream, { mimeType: "video/webm" });
      mediaRecorder.ondataavailable = (e) => { if (e.data.size > 0) recordedChunks.push(e.data); };
      mediaRecorder.onstop = () => {
        btnRec.classList.remove("recording");
        btnRec.textContent = "● Rekam Video";
        const a = document.createElement("a");
        a.href = URL.createObjectURL(new Blob(recordedChunks, { type: "video/webm" }));
        a.download = `PS-Studio-v3-${Date.now()}.webm`;
        a.click();
        statusText.textContent = "Video v3 berhasil diunduh ke HP!";
      };
      mediaRecorder.start();
      btnRec.classList.add("recording");
      btnRec.textContent = "■ Stop & Simpan";
      startPlayback();
      statusText.textContent = "Merekam animasi chibi 9:16...";
    } catch (err) {
      statusText.textContent = "Browser tidak mendukung rekam langsung: " + err.message;
    }
  };

  document.getElementById("voiceRate").oninput = (e) => {
    document.getElementById("rateLabel").textContent = parseFloat(e.target.value).toFixed(2);
  };
  document.getElementById("durSelect").onchange = (e) => {
    document.getElementById("durBadge").textContent = `9:16 • ${e.target.value} Detik`;
  };
  ["bgTheme", "exprMain", "poseMode", "camMode", "subStyle"].forEach(id => {
    document.getElementById(id).onchange = () => { if (!isPlaying) renderFrame(performance.now()); };
  });

  renderFrame(performance.now());
}

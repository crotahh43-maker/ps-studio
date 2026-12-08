// app.mjs - Mesin Utama PS Studio Video HP v2 (9:16 + Multi-Style + Kontrol Suara)
export function start({ root }) {
  const style = document.createElement("style");
  style.textContent = `
    * { box-sizing: border-box; }
    .ps-wrap { max-width: 480px; margin: 0 auto; padding: 14px; display: flex; flex-direction: column; gap: 12px; color: #f4f4f6; font-family: system-ui, -apple-system, sans-serif; }
    .ps-header { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #23232a; padding-bottom: 8px; }
    .ps-header h1 { font-size: 16px; margin: 0; color: #38bdf8; }
    .ps-badge { font-size: 11px; background: #1e293b; color: #7dd3fc; padding: 3px 8px; border-radius: 6px; }
    .canvas-box { position: relative; width: 100%; max-width: 260px; aspect-ratio: 9 / 16; margin: 0 auto; background: #000; border-radius: 14px; overflow: hidden; border: 2px solid #27272f; box-shadow: 0 10px 25px rgba(0,0,0,0.6); }
    canvas { width: 100%; height: 100%; display: block; }
    .card { background: #16161b; border: 1px solid #26262e; border-radius: 12px; padding: 12px; display: flex; flex-direction: column; gap: 10px; }
    .sec-title { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; color: #38bdf8; margin-bottom: -4px; }
    label { font-size: 12px; color: #a1a1aa; display: block; margin-bottom: 4px; }
    select, textarea, input[type="range"] { width: 100%; background: #0f0f12; color: #fff; border: 1px solid #2e2e38; border-radius: 8px; padding: 8px 10px; font-size: 13px; font-family: inherit; }
    input[type="range"] { padding: 0; accent-color: #38bdf8; }
    textarea { resize: vertical; min-height: 75px; }
    .row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .btn-group { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px; }
    button { border: none; border-radius: 8px; padding: 10px 8px; font-weight: 600; font-size: 13px; cursor: pointer; }
    button:active { opacity: 0.75; }
    .btn-play { background: #38bdf8; color: #090d16; }
    .btn-stop { background: #3f3f46; color: #fff; }
    .btn-rec { background: #ef4444; color: #fff; }
    .btn-rec.recording { animation: pulse 1s infinite; }
    @keyframes pulse { 50% { opacity: 0.5; } }
    .status { font-size: 12px; color: #9ca3af; text-align: center; }
  `;
  document.head.appendChild(style);

  root.innerHTML = `
    <div class="ps-wrap">
      <div class="ps-header">
        <h1>PS Studio Video HP v2</h1>
        <span class="ps-badge" id="durBadge">9:16 • 40 Detik</span>
      </div>
      <div class="canvas-box"><canvas id="stage" width="540" height="960"></canvas></div>
      <div class="status" id="statusText">Siap memproduksi animasi storytelling.</div>
      <div class="btn-group">
        <button class="btn-play" id="btnPlay">▶ Putar + VO</button>
        <button class="btn-stop" id="btnStop">⏹ Berhenti</button>
        <button class="btn-rec" id="btnRec">⏺ Rekam Video</button>
      </div>
      <div class="card">
        <div class="sec-title">Visual & Adegan</div>
        <div class="row">
          <div>
            <label>Gaya Visual / Latar</label>
            <select id="bgTheme">
              <option value="sawah">Pegunungan & Sawah</option>
              <option value="senja">Senja Pedesaan</option>
              <option value="horor">Malam Horor / Misteri</option>
              <option value="wayang">Wayang Nusantara</option>
              <option value="8bit">8-Bit Retro Pixel</option>
            </select>
          </div>
          <div>
            <label>Durasi Video</label>
            <select id="durSelect">
              <option value="15">15 Detik (Shorts Cepat)</option>
              <option value="30">30 Detik</option>
              <option value="40" selected>40 Detik (Standar)</option>
              <option value="60">60 Detik</option>
            </select>
          </div>
        </div>
        <div class="row">
          <div>
            <label>Ekspresi Karakter Utama</label>
            <select id="exprMain">
              <option value="senang">Senang (Ceria)</option>
              <option value="terkejut">Terkejut (Kaget)</option>
              <option value="lemas">Lemas (Lelah)</option>
              <option value="takut">Takut (Panik)</option>
            </select>
          </div>
          <div>
            <label>Ekspresi Lawan Bicara</label>
            <select id="exprSide">
              <option value="terkejut">Terkejut</option>
              <option value="senang">Senang</option>
              <option value="takut">Takut</option>
              <option value="lemas">Lemas</option>
            </select>
          </div>
        </div>
        <div>
          <label>Interaksi Adegan</label>
          <select id="sceneAction">
            <option value="ngobrol">Ngobrol & Berdebat</option>
            <option value="kaget">Mundur Terkejut</option>
            <option value="jalan">Jalan Santai</option>
          </select>
        </div>
      </div>
      <div class="card">
        <div class="sec-title">Pengaturan Suara (Voice-Over)</div>
        <div class="row">
          <div>
            <label>Karakter Suara</label>
            <select id="voiceGender">
              <option value="pria">Pria (Narator Tegas)</option>
              <option value="wanita">Wanita (Jernih)</option>
              <option value="berat">Suara Berat (Horor/Misteri)</option>
            </select>
          </div>
          <div>
            <label>Emosi / Nada Suara</label>
            <select id="voiceMood">
              <option value="normal">Normal Storytelling</option>
              <option value="ceria">Ceria & Bersemangat</option>
              <option value="sedih">Sedih / Puitis</option>
              <option value="horor">Tegang & Mistis</option>
            </select>
          </div>
        </div>
        <div>
          <label>Kecepatan Bicara: <span id="rateLabel">1.0x</span></label>
          <input type="range" id="voiceRate" min="0.7" max="1.4" step="0.05" value="1.0">
        </div>
        <div>
          <label>Naskah Voice-Over (Bahasa Indonesia)</label>
          <textarea id="scriptInput">Di balik indahnya pegunungan dan hijaunya persawahan ini, ternyata ada satu rahasia besar yang belum banyak orang tahu. Coba perhatikan baik-baik!</textarea>
        </div>
      </div>
    </div>
  `;

  const canvas = document.getElementById("stage");
  const ctx = canvas.getContext("2d");
  const statusText = document.getElementById("statusText");
  let isPlaying = false, startTime = 0, animId = null, mediaRecorder = null, recordedChunks = [], availableVoices = [];

  function loadVoices() { if ("speechSynthesis" in window) availableVoices = window.speechSynthesis.getVoices(); }
  loadVoices();
  if ("speechSynthesis" in window) window.speechSynthesis.onvoiceschanged = loadVoices;function drawBackground(theme, t) {
    if (theme === "wayang") {
      const kelir = ctx.createRadialGradient(270, 450, 40, 270, 450, 520);
      kelir.addColorStop(0, "#fef3c7"); kelir.addColorStop(0.65, "#d97706"); kelir.addColorStop(1, "#451a03");
      ctx.fillStyle = kelir; ctx.fillRect(0, 0, 540, 960);
      ctx.fillStyle = "#290e02"; ctx.fillRect(0, 0, 540, 95); ctx.fillRect(0, 815, 540, 145);
      ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 4; ctx.strokeRect(14, 14, 512, 932);
      ctx.fillStyle = "rgba(69, 26, 3, 0.25)"; ctx.beginPath(); ctx.moveTo(270, 180);
      ctx.quadraticCurveTo(420, 420, 390, 815); ctx.lineTo(150, 815); ctx.quadraticCurveTo(120, 420, 270, 180); ctx.fill();
      return;
    }
    if (theme === "8bit") {
      ctx.fillStyle = "#38bdf8"; ctx.fillRect(0, 0, 540, 560);
      ctx.fillStyle = "#facc15"; ctx.fillRect(380, 110, 72, 72);
      const cx = Math.floor(((t * 16) % 660) - 100);
      ctx.fillStyle = "#ffffff"; ctx.fillRect(cx, 140, 96, 24); ctx.fillRect(cx + 24, 116, 48, 24);
      ctx.fillStyle = "#1e3a8a";
      for (let i = 0; i < 6; i++) {
        const w = 240 - i * 36;
        ctx.fillRect(140 - w / 2, 520 - i * 32, w, 32); ctx.fillRect(400 - w / 2, 520 - i * 28, w, 28);
      }
      ctx.fillStyle = "#22c55e"; ctx.fillRect(0, 540, 540, 275);
      ctx.fillStyle = "#15803d";
      for (let r = 0; r < 6; r++) for (let c = 0; c < 10; c++) if ((r + c) % 2 === 0) ctx.fillRect(c * 54, 540 + r * 46, 54, 46);
      ctx.fillStyle = "#92400e"; ctx.fillRect(0, 815, 540, 145);
      return;
    }
    const skyGrad = ctx.createLinearGradient(0, 0, 0, 580);
    if (theme === "horor") { skyGrad.addColorStop(0, "#090a10"); skyGrad.addColorStop(1, "#1e2235"); }
    else if (theme === "senja") { skyGrad.addColorStop(0, "#3b1d4a"); skyGrad.addColorStop(0.6, "#ea580c"); skyGrad.addColorStop(1, "#fde047"); }
    else { skyGrad.addColorStop(0, "#0284c7"); skyGrad.addColorStop(1, "#bae6fd"); }
    ctx.fillStyle = skyGrad; ctx.fillRect(0, 0, 540, 960);
    ctx.fillStyle = theme === "horor" ? "#e2e8f0" : "#fef08a"; ctx.beginPath(); ctx.arc(420, 160, 42, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = theme === "horor" ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.75)";
    const cx = ((t * 12) % 660) - 100;
    ctx.beginPath(); ctx.arc(cx, 130, 26, 0, Math.PI * 2); ctx.arc(cx + 24, 122, 32, 0, Math.PI * 2); ctx.arc(cx + 52, 130, 24, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = theme === "horor" ? "#111827" : (theme === "senja" ? "#4c1d95" : "#1e3a8a");
    ctx.beginPath(); ctx.moveTo(0, 520); ctx.lineTo(130, 310); ctx.lineTo(290, 480); ctx.lineTo(430, 290); ctx.lineTo(540, 450); ctx.lineTo(540, 560); ctx.lineTo(0, 560); ctx.fill();
    ctx.fillStyle = theme === "horor" ? "#0f172a" : (theme === "senja" ? "#312e81" : "#15803d");
    ctx.beginPath(); ctx.moveTo(0, 540); ctx.lineTo(90, 390); ctx.lineTo(240, 510); ctx.lineTo(380, 370); ctx.lineTo(540, 520); ctx.lineTo(540, 600); ctx.lineTo(0, 600); ctx.fill();
    const fg = ctx.createLinearGradient(0, 540, 0, 960);
    if (theme === "horor") { fg.addColorStop(0, "#064e3b"); fg.addColorStop(1, "#022c22"); }
    else if (theme === "senja") { fg.addColorStop(0, "#65a30d"); fg.addColorStop(1, "#365314"); }
    else { fg.addColorStop(0, "#4ade80"); fg.addColorStop(1, "#166534"); }
    ctx.fillStyle = fg; ctx.fillRect(0, 540, 540, 420);
    ctx.strokeStyle = theme === "horor" ? "#065f46" : "#bef264"; ctx.lineWidth = 4;
    for (let i = 0; i < 4; i++) { const y = 590 + i * 75; ctx.beginPath(); ctx.moveTo(0, y); ctx.quadraticCurveTo(270, y - 18, 540, y + 10); ctx.stroke(); }
    ctx.fillStyle = theme === "horor" ? "#1c1917" : "#78350f"; ctx.fillRect(0, 815, 540, 145);
  }

  function drawCharacter({ x, y, scale, flip, isMain, expr, isTalking, theme, t }) {
    ctx.save(); ctx.translate(x, y); ctx.scale(flip ? -scale : scale, scale);
    const bob = theme === "8bit" ? Math.round(Math.sin(t * 6)) * 4 : Math.sin(t * 6) * 4;
    const isWayang = theme === "wayang", is8Bit = theme === "8bit";
    const skin = isWayang ? "#f59e0b" : "#ffe4d6", top = isWayang ? "#1c1917" : (isMain ? "#111115" : "#b91c1c"), pants = isWayang ? "#fef3c7" : (isMain ? "#ffffff" : "#1e293b");
    ctx.fillStyle = skin; ctx.fillRect(-22, 55, 14, 55); ctx.fillRect(8, 55, 14, 55);
    ctx.fillStyle = "#18181b"; ctx.fillRect(-25, 105, 22, 12); ctx.fillRect(5, 105, 22, 12);
    ctx.fillStyle = pants; ctx.fillRect(-28, 25 + bob * 0.3, 56, 36);
    ctx.fillStyle = top;
    if (is8Bit) ctx.fillRect(-34, -48 + bob, 68, 78);
    else { ctx.beginPath(); ctx.roundRect(-34, -48 + bob, 68, 78, 16); ctx.fill(); }
    if (isMain && !isWayang) { ctx.strokeStyle = "#e4e4e7"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-10, -36 + bob); ctx.lineTo(-10, -10 + bob); ctx.moveTo(10, -36 + bob); ctx.lineTo(10, -10 + bob); ctx.stroke(); }
    const arm = isTalking ? Math.sin(t * 14) * (isWayang ? 0.45 : 0.25) : 0;
    ctx.save(); ctx.translate(34, -35 + bob); ctx.rotate(arm); ctx.fillStyle = top; ctx.fillRect(0, 0, 14, isWayang ? 68 : 52);
    ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(7, isWayang ? 70 : 55, 8, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    ctx.fillStyle = skin;
    if (is8Bit) { ctx.fillRect(-34, -116 + bob, 68, 68); ctx.fillStyle = "#18181b"; ctx.fillRect(-36, -122 + bob, 72, 22); }
    else {
      ctx.beginPath(); ctx.arc(0, -82 + bob, 36, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#18181b"; ctx.beginPath();
      if (isWayang) { ctx.moveTo(-36, -88 + bob); ctx.lineTo(-20, -135 + bob); ctx.lineTo(0, -120 + bob); ctx.lineTo(20, -135 + bob); ctx.lineTo(36, -88 + bob); ctx.fill(); }
      else { ctx.arc(0, -88 + bob, 37, Math.PI, Math.PI * 2); ctx.fill(); }
    }
    const eyeY = -84 + bob, mouthY = -66 + bob;
    ctx.fillStyle = "#09090b"; ctx.strokeStyle = "#09090b"; ctx.lineWidth = 3;
    if (expr === "terkejut") { ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(-12, eyeY, 8, 0, Math.PI * 2); ctx.arc(14, eyeY, 8, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#09090b"; ctx.beginPath(); ctx.arc(-12, eyeY, 3, 0, Math.PI * 2); ctx.arc(14, eyeY, 3, 0, Math.PI * 2); ctx.fill(); }
    else if (expr === "lemas") { ctx.beginPath(); ctx.moveTo(-19, eyeY); ctx.lineTo(-6, eyeY + 3); ctx.moveTo(7, eyeY + 3); ctx.lineTo(20, eyeY); ctx.stroke(); }
    else if (expr === "takut") { const s = Math.sin(t * 30) * 1.5; ctx.beginPath(); ctx.arc(-12 + s, eyeY, 5, 0, Math.PI * 2); ctx.arc(14 + s, eyeY, 5, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(-26, eyeY - 4, 4, 0, Math.PI * 2); ctx.fill(); }
    else { ctx.beginPath(); ctx.arc(-12, eyeY, 4.5, 0, Math.PI * 2); ctx.arc(14, eyeY, 4.5, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = "#7f1d1d";
    if (isTalking) { const h = 4 + Math.abs(Math.sin(t * 18)) * 9; ctx.beginPath(); ctx.ellipse(2, mouthY, 9, h, 0, 0, Math.PI * 2); ctx.fill(); }
    else { ctx.beginPath(); if (expr === "senang") { ctx.arc(2, mouthY - 3, 10, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke(); } else if (expr === "terkejut") { ctx.arc(2, mouthY + 2, 7, 0, Math.PI * 2); ctx.fill(); } else { ctx.moveTo(-7, mouthY + 3); ctx.lineTo(10, mouthY + 3); ctx.stroke(); } }
    ctx.restore();
  }

  function renderFrame(now) {
    const totalDur = Number(document.getElementById("durSelect").value) || 40;
    const elapsed = isPlaying ? (now - startTime) / 1000 : 0;
    const theme = document.getElementById("bgTheme").value;
    const exprMain = document.getElementById("exprMain").value;
    const exprSide = document.getElementById("exprSide").value;
    const action = document.getElementById("sceneAction").value;
    const script = document.getElementById("scriptInput").value.trim();

    drawBackground(theme, elapsed);
    let mainX = 185, sideX = 365;
    if (action === "kaget" && isPlaying) { mainX = 165 - Math.abs(Math.sin(elapsed * 3)) * 20; sideX = 385 + Math.abs(Math.sin(elapsed * 3)) * 20; }
    else if (action === "jalan" && isPlaying) { mainX = 170 + Math.sin(elapsed * 2) * 30; sideX = 350 + Math.sin(elapsed * 2) * 30; }

    drawCharacter({ x: mainX, y: 720, scale: 1.25, flip: false, isMain: true, expr: exprMain, isTalking: isPlaying && Math.floor(elapsed * 2) % 2 === 0, theme, t: elapsed });
    drawCharacter({ x: sideX, y: 725, scale: 1.22, flip: true, isMain: false, expr: exprSide, isTalking: isPlaying && Math.floor(elapsed * 2) % 2 === 1, theme, t: elapsed + 1.5 });

    const progress = Math.min(elapsed / totalDur, 1);
    ctx.fillStyle = "rgba(255,255,255,0.2)"; ctx.fillRect(20, 24, 500, 6);
    ctx.fillStyle = "#38bdf8"; ctx.fillRect(20, 24, 500 * progress, 6);
    ctx.fillStyle = "#fff"; ctx.font = "bold 16px system-ui"; ctx.textAlign = "right";
    ctx.fillText(`${Math.floor(elapsed)}s / ${totalDur}s`, 518, 52);

    if (script) {
      const words = script.split(" ");
      const idx = Math.floor(elapsed * 2.2) % Math.max(1, Math.ceil(words.length / 4));
      const phrase = words.slice(idx * 4, idx * 4 + 4).join(" ");
      if (phrase) {
        ctx.font = "bold 28px system-ui"; ctx.textAlign = "center";
        const tw = ctx.measureText(phrase).width;
        ctx.fillStyle = "rgba(0,0,0,0.72)"; ctx.beginPath(); ctx.roundRect(270 - tw / 2 - 18, 250, tw + 36, 48, 12); ctx.fill();
        ctx.fillStyle = "#facc15"; ctx.fillText(phrase, 270, 284);
      }
    }

    if (isPlaying) {
      if (elapsed >= totalDur) { stopPlayback(); statusText.textContent = `Selesai (${totalDur} detik).`; return; }
      animId = requestAnimationFrame(renderFrame);
    }
  }

  function startPlayback() {
    stopPlayback(); isPlaying = true; startTime = performance.now();
    statusText.textContent = "Memutar animasi & narasi suara...";
    const text = document.getElementById("scriptInput").value.trim();
    const gender = document.getElementById("voiceGender").value;
    const mood = document.getElementById("voiceMood").value;
    const baseRate = parseFloat(document.getElementById("voiceRate").value) || 1.0;

    if (text && "speechSynthesis" in window) {
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "id-ID";
      const idVoices = availableVoices.filter((v) => v.lang.toLowerCase().includes("id"));
      if (idVoices.length > 0) utter.voice = (gender === "wanita" && idVoices.length > 1) ? idVoices[1] : idVoices[0];
      let pitch = gender === "pria" ? 0.92 : (gender === "wanita" ? 1.18 : 0.68);
      let rate = baseRate;
      if (mood === "ceria") { pitch += 0.12; rate *= 1.08; }
      else if (mood === "sedih") { pitch -= 0.1; rate *= 0.88; }
      else if (mood === "horor") { pitch -= 0.18; rate *= 0.84; }
      utter.pitch = Math.max(0.5, Math.min(2.0, pitch));
      utter.rate = Math.max(0.5, Math.min(2.0, rate));
      window.speechSynthesis.speak(utter);
    }
    animId = requestAnimationFrame(renderFrame);
  }

  function stopPlayback() {
    isPlaying = false;
    if (animId) cancelAnimationFrame(animId);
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
      const stream = canvas.captureStream(30); recordedChunks = [];
      mediaRecorder = new MediaRecorder(stream, { mimeType: "video/webm" });
      mediaRecorder.ondataavailable = (e) => { if (e.data.size > 0) recordedChunks.push(e.data); };
      mediaRecorder.onstop = () => {
        btnRec.classList.remove("recording"); btnRec.textContent = "⏺ Rekam Video";
        const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(recordedChunks, { type: "video/webm" }));
        a.download = `PS-Studio-${Date.now()}.webm`; a.click(); statusText.textContent = "Video berhasil diunduh!";
      };
      mediaRecorder.start(); btnRec.classList.add("recording"); btnRec.textContent = "⏹ Stop & Simpan";
      startPlayback(); statusText.textContent = "Merekam kanvas 9:16...";
    } catch (err) { statusText.textContent = "Browser tidak mendukung rekam langsung: " + err.message; }
  };

  document.getElementById("voiceRate").oninput = (e) => { document.getElementById("rateLabel").textContent = `${parseFloat(e.target.value).toFixed(2)}x`; };
  document.getElementById("durSelect").onchange = (e) => { document.getElementById("durBadge").textContent = `9:16 • ${e.target.value} Detik`; if (!isPlaying) renderFrame(performance.now()); };
  ["exprMain", "exprSide", "bgTheme", "sceneAction"].forEach((id) => { document.getElementById(id).onchange = () => { if (!isPlaying) renderFrame(performance.now()); }; });

  renderFrame(performance.now());
      }

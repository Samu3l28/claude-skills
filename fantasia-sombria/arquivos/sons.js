/* Sons do Tema Dourado Sombrio — tudo sintetizado na hora com Web Audio (originais, sem arquivos de áudio).
   Uso: <script src="sons.js"></script>  e depois chame:
     SomDourado.marcar()     // tilintar de sino (item concluído)
     SomDourado.desmarcar()  // toque grave curto
     SomDourado.vitoria()    // impacto grave + coro que cresce (etapa/chefe vencido)
     SomDourado.reliquia()   // arpejo de sinos (recompensa)
     SomDourado.fogueira()   // estalos de fogo (descanso / fechar)
   Botões: qualquer <button data-som="efeitos"> ou <button data-som="ambiente"> vira liga/desliga
   automaticamente (aria-pressed), e a escolha fica salva no navegador. */
(function () {
  let ctx = null, saida = null, eco = null, amb = null;
  const ler = (k, p) => { try { const v = localStorage.getItem(k); return v === null ? p : v === '1'; } catch (e) { return p; } };
  const gravar = (k, v) => { try { localStorage.setItem(k, v ? '1' : '0'); } catch (e) {} };
  let efeitos = ler('dourado-som', true), ambiente = ler('dourado-amb', false);

  function iniciar() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return ctx; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    ctx = new AC(); saida = ctx.createGain(); saida.gain.value = .9; saida.connect(ctx.destination);
    // reverberação de salão de pedra: ruído que decai
    eco = ctx.createConvolver(); const n = ctx.sampleRate * 3.2, ir = ctx.createBuffer(2, n, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3.2); }
    eco.buffer = ir; const ge = ctx.createGain(); ge.gain.value = .55; eco.connect(ge).connect(saida);
    return ctx;
  }
  const env = (g, t, a, pico, dur) => { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(pico, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + dur); };
  function tom(f, t, dur, pico, tipo = 'sine', molhado = .5) {
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = tipo; o.frequency.value = f;
    env(g, t, .008, pico, dur); o.connect(g); g.connect(saida);
    const w = ctx.createGain(); w.gain.value = molhado; g.connect(w).connect(eco);
    o.start(t); o.stop(t + dur + .05);
  }
  function ruido(dur) { const b = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = ctx.createBufferSource(); s.buffer = b; return s; }
  function sino(base, t, vol) { for (const [m, v] of [[1, 1], [2.01, .45], [3.02, .22], [4.17, .12]]) tom(base * m, t, 1.6 / m + .3, vol * v); }

  const api = {
    get efeitos() { return efeitos; }, get ambiente() { return ambiente; },
    marcar() {
      if (!efeitos || !iniciar()) return; const t = ctx.currentTime;
      sino(659.25, t, .09); sino(987.77, t + .07, .05);
      const r = ruido(.4), f = ctx.createBiquadFilter(), g = ctx.createGain(); f.type = 'highpass'; f.frequency.value = 6000; env(g, t, .01, .03, .4); r.connect(f).connect(g).connect(eco); r.start(t);
    },
    desmarcar() { if (!efeitos || !iniciar()) return; tom(196, ctx.currentTime, .25, .08, 'triangle', .2); },
    vitoria() {
      if (!efeitos || !iniciar()) return; const t = ctx.currentTime;
      const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(32, t + 1.2);
      env(g, t, .005, .7, 1.8); o.connect(g).connect(saida); g.connect(eco); o.start(t); o.stop(t + 2);
      const r = ruido(1.5), lp = ctx.createBiquadFilter(), gr = ctx.createGain(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(1800, t); lp.frequency.exponentialRampToValueAtTime(120, t + 1.2);
      env(gr, t, .003, .5, 1.4); r.connect(lp).connect(gr).connect(saida); gr.connect(eco); r.start(t);
      // coro: acorde menor que cresce e se abre em maior
      const notas = [110, 164.81, 220, 261.63, 329.63], fim = [110, 164.81, 220, 277.18, 329.63];
      notas.forEach((fq, i) => { for (const det of [-7, 0, 7]) {
        const v = ctx.createOscillator(), bp = ctx.createBiquadFilter(), gv = ctx.createGain();
        v.type = 'sawtooth'; v.frequency.setValueAtTime(fq, t + .35); v.frequency.setValueAtTime(fim[i], t + 2.4); v.detune.value = det + (Math.random() * 6 - 3);
        bp.type = 'bandpass'; bp.frequency.value = 700 + i * 90; bp.Q.value = 1.4;
        gv.gain.setValueAtTime(0, t + .35); gv.gain.linearRampToValueAtTime(.022, t + 1.6); gv.gain.setValueAtTime(.022, t + 3.4); gv.gain.exponentialRampToValueAtTime(.0001, t + 6);
        v.connect(bp).connect(gv); gv.connect(saida); gv.connect(eco); v.start(t + .35); v.stop(t + 6.1);
      } });
      sino(440, t + 2.4, .06);
    },
    reliquia() { if (!efeitos || !iniciar()) return; const t = ctx.currentTime; [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => sino(f, t + i * .11, .06)); },
    fogueira() {
      if (!efeitos || !iniciar()) return; const t = ctx.currentTime;
      for (let i = 0; i < 16; i++) { const r = ruido(.05), f = ctx.createBiquadFilter(), g = ctx.createGain(), q = t + Math.random() * 1.2;
        f.type = 'bandpass'; f.frequency.value = 1500 + Math.random() * 2500; env(g, q, .002, .05 + Math.random() * .06, .06); r.connect(f).connect(g).connect(saida); r.start(q); }
      const r = ruido(1.6), f = ctx.createBiquadFilter(), g = ctx.createGain(); f.type = 'lowpass'; f.frequency.value = 500; env(g, t, .3, .05, 1.6); r.connect(f).connect(g).connect(saida); r.start(t);
    },
    setEfeitos(v) { efeitos = v; gravar('dourado-som', v); if (v) api.marcar(); sincronizar(); },
    setAmbiente(v) {
      ambiente = v; gravar('dourado-amb', v); sincronizar();
      if (!iniciar()) return; const t = ctx.currentTime;
      if (v && !amb) {
        const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + 3); g.connect(saida);
        const r = ruido(4); r.loop = true; const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 500; bp.Q.value = .8;
        const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = .07; lg.gain.value = 320; lfo.connect(lg).connect(bp.frequency);
        const gv = ctx.createGain(); gv.gain.value = .05; r.connect(bp).connect(gv).connect(g); gv.connect(eco);
        const ds = [55, 82.41, 110].map((f, i) => { const o = ctx.createOscillator(), go = ctx.createGain(); o.type = i ? 'sine' : 'triangle'; o.frequency.value = f; o.detune.value = i * 3; go.gain.value = [.05, .03, .015][i]; o.connect(go).connect(g); go.connect(eco); o.start(); return o; });
        r.start(); lfo.start(); amb = { g, fontes: [r, lfo, ...ds] };
      } else if (!v && amb) {
        const a = amb; amb = null; a.g.gain.cancelScheduledValues(t); a.g.gain.setValueAtTime(a.g.gain.value, t); a.g.gain.linearRampToValueAtTime(0, t + 1.2);
        setTimeout(() => a.fontes.forEach(x => { try { x.stop(); } catch (e) {} }), 1400);
      }
    }
  };
  function sincronizar() {
    document.querySelectorAll('[data-som="efeitos"]').forEach(b => b.setAttribute('aria-pressed', efeitos));
    document.querySelectorAll('[data-som="ambiente"]').forEach(b => b.setAttribute('aria-pressed', ambiente));
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-som]'); if (!b) return;
    if (b.dataset.som === 'efeitos') api.setEfeitos(!efeitos);
    if (b.dataset.som === 'ambiente') api.setAmbiente(!ambiente);
  });
  // o navegador só toca som depois de um clique: se o ambiente estava ligado, volta no primeiro clique
  if (ambiente) addEventListener('pointerdown', () => api.setAmbiente(true), { once: true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', sincronizar); else sincronizar();
  window.SomDourado = api;
})();

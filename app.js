/* ---- safety net: show errors on the page instead of failing silently ---- */
function showSiteError(msg) {
  let bar = document.getElementById('errBar');
  if (!bar) {
    bar = document.createElement('div'); bar.id = 'errBar';
    bar.style.cssText = 'position:fixed;left:0;right:0;top:0;z-index:99;padding:8px 12px;background:#b3123a;color:#fff;font:700 13px monospace';
    document.body.appendChild(bar);
  }
  bar.textContent = msg;
}
window.addEventListener('error', e => showSiteError('Site error: ' + e.message + ' (' + String(e.filename || '').split('/').pop() + ':' + e.lineno + ')'));
const songsFileOk = !!window.SONGS;
window.CONFIG = window.CONFIG || { name: 'Broooo', tagline: 'Guess the track from the tiniest snippet.' };
window.ARTISTS = window.ARTISTS || []; window.SONGS = window.SONGS || []; window.CHANNELS = window.CHANNELS || {};
if (!songsFileOk) showSiteError('songs.js has an error (usually a missing comma or quote). Open the browser console (F12) to see the line.');

(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const LEN = [1, 2, 4, 7, 11, 16];
  const MAX = LEN.length;
  const KEY = { custom: 'cs_custom', stats: 'cs_stats', daily: 'cs_daily', filter: 'cs_filter' };

  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
  };

  /* ---------------- song pool ---------------- */
  const keyOf = s => (s.artist + '|' + s.title).toLowerCase();
  function parseUrl(url) {
    if (!url) return null;
    try {
      let raw = url.trim(); if (!/^https?:\/\//i.test(raw)) raw = 'https://' + raw;
      const u = new URL(raw);
      const h = u.hostname.replace(/\.$/, '').replace(/^www\.|^m\.|^music\./, '');
      if (h === 'youtu.be') return { type: 'yt', id: u.pathname.slice(1) };
      if (h === 'youtube.com') {
        const id = u.searchParams.get('v') || (u.pathname.match(/\/(embed|shorts)\/([\w-]{11})/) || [])[2];
        return id ? { type: 'yt', id } : null;
      }
      if (h === 'soundcloud.com' && u.pathname.split('/').filter(Boolean).length >= 2) return { type: 'sc', url: 'https://soundcloud.com' + u.pathname };
    } catch {}
    return null;
  }
  const custom = () => store.get(KEY.custom, []);
  function pool() {
    const seen = new Map();
    [...window.SONGS, ...custom()].forEach(s => {
      const k = keyOf(s);
      const prev = seen.get(k);
      if (!prev || (!prev.url && s.url)) seen.set(k, s);
    });
    return [...seen.values()];
  }
  const playable = () => pool().filter(s => parseUrl(s.url));

  /* ---------------- audio engine ---------------- */
  const loadScript = src => new Promise((res, rej) => {
    const el = document.createElement('script'); el.src = src; el.onload = res; el.onerror = rej; document.head.appendChild(el);
  });
  const Audio = {
    yt: null, ytReady: null, sc: null, scFrame: null, scUrl: null, timer: null, raf: null, token: 0,
    async ensureYT() {
      if (this.ytReady) return this.ytReady;
      this.ytReady = new Promise(async resolve => {
        window.onYouTubeIframeAPIReady = () => {
          this.yt = new YT.Player('ytPlayer', {
            width: 200, height: 200, playerVars: { controls: 0, disablekb: 1, playsinline: 1 },
            events: { onReady: () => resolve(), onStateChange: e => this.onYT(e) }
          });
        };
        await loadScript('https://www.youtube.com/iframe_api');
      });
      return this.ytReady;
    },
    onYT(e) {
      if (e.data === YT.PlayerState.PLAYING && this.pending) { const p = this.pending; this.pending = null; p(); }
    },
    async ensureSC(url) {
      if (!window.SC) await loadScript('https://w.soundcloud.com/player/api.js');
      if (this.scUrl === url && this.sc) return this.sc;
      $('#scHost').innerHTML = '';
      const f = document.createElement('iframe');
      f.allow = 'autoplay'; f.width = 200; f.height = 120;
      f.src = 'https://w.soundcloud.com/player/?url=' + encodeURIComponent(url) + '&auto_play=false&visual=false&show_artwork=false';
      $('#scHost').appendChild(f);
      this.sc = SC.Widget(f); this.scUrl = url;
      await new Promise(r => this.sc.bind(SC.Widget.Events.READY, r));
      return this.sc;
    },
    stop() {
      this.token++; clearTimeout(this.timer); cancelAnimationFrame(this.raf); this.pending = null;
      try { this.yt && this.yt.pauseVideo && this.yt.pauseVideo(); } catch {}
      try { this.sc && this.sc.pause(); } catch {}
      setPlaying(false); fill(0);
    },
    async play(song, secs) {
      this.stop();
      const my = this.token; const src = parseUrl(song.url); const start = Number(song.start) || 0;
      setPlaying(true); status('Loading…');
      const begin = () => {
        if (my !== this.token) return;
        status('');
        const t0 = performance.now();
        const tick = () => { if (my !== this.token) return; const p = Math.min((performance.now() - t0) / (secs * 1000), 1); fill(p); if (p < 1) this.raf = requestAnimationFrame(tick); };
        tick();
        this.timer = setTimeout(() => { if (my === this.token) this.stop(); }, secs * 1000);
      };
      try {
        if (src.type === 'yt') {
          await this.ensureYT();
          if (my !== this.token) return;
          this.pending = begin;
          this.yt.loadVideoById({ videoId: src.id, startSeconds: start });
        } else {
          const w = await this.ensureSC(src.url);
          if (my !== this.token) return;
          const onPlay = () => { w.unbind(SC.Widget.Events.PLAY); w.seekTo(start * 1000); begin(); };
          w.bind(SC.Widget.Events.PLAY, onPlay);
          w.seekTo(start * 1000); w.play();
        }
      } catch (e) { setPlaying(false); status("Couldn't load that track. Check its link."); }
    }
  };

  /* ---------------- ui helpers ---------------- */
  function setPlaying(on) { $('#playBtn').classList.toggle('playing', on); }
  function fill(p) { $('#meterFill').style.width = (p * 100) + '%'; }
  function status(t) { $('#status').textContent = t; }
  let toastT;
  function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 2200); }
  function show(id) {
    document.querySelectorAll('.screen').forEach(s => { if (s.id !== id) { s.classList.remove('show'); setTimeout(() => { if (!s.classList.contains('show')) s.classList.remove('on'); }, 450); } });
    const el = $('#' + id); el.classList.add('on'); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('show')));
  }
  const openModal = id => { $('#' + id).hidden = false; };
  const closeModals = () => document.querySelectorAll('.modal').forEach(m => (m.hidden = true));

  function confetti() {
    const box = $('#confetti'); const cols = ['#ff4f9a', '#ff9a3c', '#c8ff5a', '#5ad7ff', '#fff4e6'];
    for (let i = 0; i < 70; i++) {
      const c = document.createElement('i');
      c.style.left = Math.random() * 100 + '%'; c.style.background = cols[i % cols.length];
      c.style.animationDuration = (2 + Math.random() * 2.2) + 's'; c.style.animationDelay = Math.random() * .6 + 's';
      c.style.width = 6 + Math.random() * 8 + 'px';
      box.appendChild(c); setTimeout(() => c.remove(), 5200);
    }
  }

  /* ---------------- game state ---------------- */
  let G = null;
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  function hash(s) { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }

  function startGame(mode) {
    const list = playable().sort((a, b) => keyOf(a).localeCompare(keyOf(b)));
    if (!list.length) { toast('Add some songs with links first!'); openAdd(); return; }
    let song, guesses = [], done = false, won = false;
    if (mode === 'daily') {
      song = list[hash(today()) % list.length];
      const saved = store.get(KEY.daily, null);
      if (saved && saved.date === today() && saved.key === keyOf(song)) { guesses = saved.guesses; done = saved.done; won = saved.won; }
    } else {
      const off = disabledArtists();
      const allowed = list.filter(s => !off.has(s.artist));
      if (!allowed.length) { toast('No songs match your artist filter'); openSettings(); return; }
      const last = sessionStorage.getItem('cs_last');
      const opts = allowed.length > 1 ? allowed.filter(s => keyOf(s) !== last) : allowed;
      song = opts[Math.floor(Math.random() * opts.length)];
      sessionStorage.setItem('cs_last', keyOf(song));
    }
    G = { mode, song, guesses, done, won, pick: null };
    $('#modeTag').textContent = mode === 'daily' ? 'Daily · ' + today() : 'Endless';
    $('#guessInput').value = ''; closeModals(); Audio.stop(); show('game'); render();
    if (done) setTimeout(() => finish(true), 500);
  }

  function render() {
    const n = G.guesses.length; const cur = Math.min(n, MAX - 1);
    $('#clipTag').textContent = LEN[cur] + 's';
    const seg = $('#segments'); seg.innerHTML = '';
    LEN.forEach((l, i) => {
      const d = document.createElement('div'); d.className = 'seg'; d.style.flex = (i === 0 ? 1 : l - LEN[i - 1]);
      if (i < n) d.classList.add('used-' + G.guesses[i].t); else if (i === cur && !G.done) d.classList.add('cur'); else if (i <= cur) d.classList.add('open');
      seg.appendChild(d);
    });
    const rows = $('#rows'); rows.innerHTML = '';
    for (let i = 0; i < MAX; i++) {
      const li = document.createElement('li'); li.className = 'row'; const g = G.guesses[i];
      li.innerHTML = '<span class="n"></span><span class="tx"></span>';
      li.firstChild.textContent = i + 1;
      if (g) { li.classList.add('filled', g.t); li.lastChild.textContent = g.t === 'skip' ? 'Skipped' : g.text; }
      rows.appendChild(li);
    }
    const hint = $('#hint'); hint.innerHTML = '';
    if (n >= 3 || G.done) { const t = document.createElement('span'); t.className = 'tag'; t.textContent = 'Artist: ' + G.song.artist; hint.appendChild(t); }
    const nextLen = LEN[Math.min(n + 1, MAX - 1)] - LEN[cur];
    $('#skipBtn').textContent = n >= MAX - 1 ? 'Give up' : `Skip (+${nextLen}s)`;
    $('#guessBox').style.display = G.done ? 'none' : '';
  }

  function saveDaily() {
    if (G.mode !== 'daily') return;
    store.set(KEY.daily, { date: today(), key: keyOf(G.song), guesses: G.guesses, done: G.done, won: G.won });
  }

  function addGuess(g) {
    G.guesses.push(g);
    if (g.t === 'right') { G.done = true; G.won = true; }
    else if (G.guesses.length >= MAX) { G.done = true; G.won = false; }
    saveDaily(); Audio.stop(); render();
    if (G.done) { recordStats(); setTimeout(() => finish(false), 700); }
  }

  function submitGuess() {
    if (G.done) return;
    const input = $('#guessInput');
    const text = input.value.trim();
    const match = G.pick || pool().find(s => s.title.toLowerCase() === text.toLowerCase());
    if (!match) { shakeNext(); toast('Pick a song from the list'); return; }
    const right = keyOf(match) === keyOf(G.song);
    input.value = ''; G.pick = null; closeSuggest();
    addGuess({ t: right ? 'right' : 'wrong', text: `${match.title} — ${match.artist}` });
  }
  function shakeNext() { const r = $('#rows').children[G.guesses.length]; if (r) { r.classList.remove('shake'); void r.offsetWidth; r.classList.add('shake'); } }

  /* ---------------- results / stats ---------------- */
  function emojiGrid() {
    return Array.from({ length: MAX }, (_, i) => { const g = G.guesses[i]; return !g ? '⬜' : g.t === 'right' ? '🟩' : g.t === 'skip' ? '⬛' : '🟥'; }).join('');
  }
  function finish(restored) {
    Audio.stop();
    $('#resEmoji').textContent = G.won ? '🎉' : '💀';
    $('#resTitle').textContent = G.won ? (G.guesses.length === 1 ? 'First try?! Legend.' : 'Nailed it!') : 'So close…';
    $('#resSong').textContent = G.song.title;
    $('#resArtist').textContent = 'by ' + G.song.artist;
    $('#resGrid').textContent = emojiGrid();
    const raw = G.song.url; $('#listenBtn').href = raw;
    $('#againBtn').textContent = G.mode === 'daily' ? 'Try endless' : 'Play again';
    $('#nextDaily').textContent = G.mode === 'daily' ? 'New daily song at midnight.' : '';
    openModal('resultModal');
    if (G.won && !restored) confetti();
    const rem = $('#guessBox'); rem.style.display = 'none';
  }
  function recordStats() {
    if (G.mode !== 'daily' && G.mode !== 'endless') return;
    const s = store.get(KEY.stats, { played: 0, wins: 0, streak: 0, best: 0, dist: [0, 0, 0, 0, 0, 0], lastWin: '' });
    s.played++;
    if (G.won) { s.wins++; s.dist[G.guesses.length - 1]++; s.streak++; s.best = Math.max(s.best, s.streak); } else s.streak = 0;
    store.set(KEY.stats, s);
  }
  function openStats() {
    const s = store.get(KEY.stats, { played: 0, wins: 0, streak: 0, best: 0, dist: [0, 0, 0, 0, 0, 0] });
    const pct = s.played ? Math.round(s.wins / s.played * 100) : 0;
    $('#statRow').innerHTML = [['played', s.played], ['win %', pct], ['streak', s.streak], ['best', s.best]]
      .map(([k, v]) => `<div class="stat"><b>${v}</b><span>${k}</span></div>`).join('');
    const max = Math.max(1, ...s.dist);
    $('#spread').innerHTML = s.dist.map((v, i) => `<div class="bar-line">${i + 1}<div class="bar" style="width:${Math.max(8, v / max * 100)}%">${v}</div></div>`).join('');
    openModal('statsModal');
  }

  /* ---------------- autocomplete ---------------- */
  let acIndex = -1, acItems = [];
  function closeSuggest() { $('#suggest').classList.remove('open'); acIndex = -1; }
  function updateSuggest() {
    const q = $('#guessInput').value.trim().toLowerCase(); G.pick = null;
    const ul = $('#suggest');
    if (!q) return closeSuggest();
    acItems = pool().filter(s => s.title.toLowerCase().includes(q) || s.artist.toLowerCase().includes(q))
      .sort((a, b) => a.title.toLowerCase().indexOf(q) - b.title.toLowerCase().indexOf(q)).slice(0, 8);
    ul.innerHTML = '';
    acItems.forEach((s, i) => {
      const li = document.createElement('li'); li.innerHTML = '<span></span><small></small>';
      li.firstChild.textContent = s.title; li.lastChild.textContent = s.artist;
      li.addEventListener('mousedown', e => { e.preventDefault(); choose(i); });
      ul.appendChild(li);
    });
    acIndex = acItems.length ? 0 : -1; markAc();
    ul.classList.toggle('open', acItems.length > 0);
  }
  function markAc() { [...$('#suggest').children].forEach((li, i) => li.classList.toggle('act', i === acIndex)); }
  function choose(i) { const s = acItems[i]; if (!s) return; $('#guessInput').value = s.title; G.pick = s; closeSuggest(); $('#guessInput').focus(); }

  /* ---------------- settings (endless artist filter) ---------------- */
  const disabledArtists = () => new Set(store.get(KEY.filter, []));
  function saveFilter() {
    const off = [...document.querySelectorAll('#artistFilter input')].filter(i => !i.checked).map(i => i.value);
    store.set(KEY.filter, off);
    $('#filterErr').textContent = off.length >= window.ARTISTS.length ? 'Pick at least one artist.' : '';
  }
  function openSettings() {
    const off = disabledArtists(); const counts = {};
    playable().forEach(s => { counts[s.artist] = (counts[s.artist] || 0) + 1; });
    const box = $('#artistFilter'); box.innerHTML = '';
    window.ARTISTS.forEach(a => {
      const label = document.createElement('label'); label.className = 'fopt';
      const cb = document.createElement('input'); cb.type = 'checkbox'; cb.value = a; cb.checked = !off.has(a);
      cb.addEventListener('change', saveFilter);
      const name = document.createElement('span'); name.textContent = a;
      const n = document.createElement('small'); n.textContent = (counts[a] || 0) + ' songs';
      label.append(cb, name, n); box.appendChild(label);
    });
    $('#filterErr').textContent = ''; openModal('settingsModal');
  }
  function setAllFilter(on) { document.querySelectorAll('#artistFilter input').forEach(i => { i.checked = on; }); saveFilter(); }

  /* ---------------- add songs ---------------- */
  function openAdd() {
    const opts = window.ARTISTS.map(a => `<option>${a.replace(/</g, '&lt;')}</option>`).join('');
    $('#aArtist').innerHTML = opts; $('#bArtist').innerHTML = opts;
    $('#iArtist').innerHTML = Object.keys(window.CHANNELS || {}).map(a => `<option>${a.replace(/</g, '&lt;')}</option>`).join('');
    renderCustom(); $('#addErr').textContent = ''; openModal('addModal');
  }
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  async function titleFor(url) {
    const src = parseUrl(url);
    const api = src.type === 'yt'
      ? 'https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent('https://www.youtube.com/watch?v=' + src.id)
      : 'https://soundcloud.com/oembed?format=json&url=' + encodeURIComponent(src.url);
    const r = await fetch(api); if (!r.ok) throw new Error('oembed');
    let t = (await r.json()).title || '';
    if (src.type === 'sc') t = t.replace(/ by .+$/, '');
    if (!t) throw new Error('no title');
    return t.trim();
  }
  function addMany(items) {
    const c = custom(); let added = 0;
    items.forEach(it => { if (!c.some(x => x.url === it.url)) { c.push(it); added++; } });
    store.set(KEY.custom, c); renderCustom(); meta(); return added;
  }
  async function importChannel() {
    const artist = $('#iArtist').value, id = (window.CHANNELS || {})[artist]; const btn = $('#importBtn'); const err = $('#addErr');
    err.textContent = ''; btn.disabled = true; btn.textContent = 'Importing…';
    try {
      Audio.stop(); await Audio.ensureYT();
      Audio.yt.cuePlaylist({ list: 'UU' + id.slice(2) });
      let ids = []; for (let i = 0; i < 30 && !ids.length; i++) { await sleep(300); ids = (Audio.yt.getPlaylist && Audio.yt.getPlaylist()) || []; }
      if (!ids.length) throw new Error('none');
      const res = await Promise.allSettled(ids.map(v => titleFor('https://www.youtube.com/watch?v=' + v)));
      const items = []; res.forEach((r, i) => { if (r.status === 'fulfilled') items.push({ title: r.value, artist, url: 'https://www.youtube.com/watch?v=' + ids[i], start: 0 }); });
      const n = addMany(items);
      toast(n ? `Imported ${n} video${n === 1 ? '' : 's'}` : 'Nothing new to import');
      if (!items.length) err.textContent = 'Found videos but could not read their titles. Use Bulk add with "Title | link".';
    } catch (e) { err.textContent = "Couldn't read that channel here. Use Bulk add with links instead."; }
    btn.disabled = false; btn.textContent = 'Import uploads';
  }
  async function bulkAdd() {
    const artist = $('#bArtist').value, err = $('#addErr'); err.textContent = '';
    const lines = $('#bulk').value.split('\n').map(l => l.trim()).filter(Boolean);
    if (!lines.length) return;
    const btn = $('#bulkBtn'); btn.disabled = true; btn.textContent = 'Adding…';
    const items = [], bad = [];
    for (const line of lines) {
      const parts = line.split('|').map(s => s.trim()); const url = parts.pop(); let title = parts.join(' | ');
      if (!parseUrl(url)) { bad.push(line); continue; }
      if (!title) { try { title = await titleFor(url); } catch { bad.push(line + '  (title not found; add as "Title | link")'); continue; } }
      items.push({ title, artist, url, start: 0 });
    }
    const n = addMany(items); toast(`Added ${n} song${n === 1 ? '' : 's'}`);
    $('#bulk').value = bad.join('\n'); if (bad.length) err.textContent = `${bad.length} line(s) need fixing. They're left in the box.`;
    btn.disabled = false; btn.textContent = 'Add all';
  }
  function renderCustom() {
    const ul = $('#customList'); ul.innerHTML = '';
    custom().forEach((s, i) => {
      const li = document.createElement('li'); li.innerHTML = '<span></span><button title="Remove">✕</button>';
      li.firstChild.textContent = `${s.title} — ${s.artist}`;
      li.lastChild.addEventListener('click', () => { const c = custom(); c.splice(i, 1); store.set(KEY.custom, c); renderCustom(); meta(); });
      ul.appendChild(li);
    });
  }
  function meta() {
    const all = pool().length, ok = playable().length;
    $('#poolMeta').textContent = `${ok} playable song${ok === 1 ? '' : 's'} · ${all} in the guess list`;
  }

  /* ---------------- wire up ---------------- */
  function init() {
    $('#crewName').textContent = window.CONFIG.name; $('#tagline').textContent = window.CONFIG.tagline;
    document.title = window.CONFIG.name + ' Songless';
    const cloud = $('#artistCloud');
    window.ARTISTS.forEach((a, i) => { const s = document.createElement('span'); s.textContent = a; s.style.animationDelay = (.5 + i * .08) + 's'; cloud.appendChild(s); });
    meta();

    $('#playDaily').onclick = () => startGame('daily');
    $('#playEndless').onclick = () => startGame('endless');
    $('#logoBtn').onclick = () => { Audio.stop(); closeModals(); show('home'); meta(); };
    $('#statsBtn').onclick = openStats; $('#addBtn').onclick = openAdd; $('#settingsBtn').onclick = openSettings; $('#creditsBtn').onclick = () => openModal('creditsModal');
    $('#selAll').onclick = () => setAllFilter(true); $('#selNone').onclick = () => setAllFilter(false);
    $('#filterDone').onclick = () => {
      if (![...document.querySelectorAll('#artistFilter input')].some(i => i.checked)) { $('#filterErr').textContent = 'Pick at least one artist.'; return; }
      closeModals(); toast('Endless filter saved');
    };
    document.querySelectorAll('[data-close]').forEach(b => (b.onclick = closeModals));
    document.querySelectorAll('.modal').forEach(m => m.addEventListener('mousedown', e => { if (e.target === m && m.id !== 'resultModal') m.hidden = true; }));

    $('#playBtn').onclick = () => {
      if (!G) return;
      if ($('#playBtn').classList.contains('playing')) return Audio.stop();
      Audio.play(G.song, G.done ? LEN[MAX - 1] : LEN[Math.min(G.guesses.length, MAX - 1)]);
    };
    $('#skipBtn').onclick = () => { if (G && !G.done) addGuess({ t: 'skip' }); };
    $('#submitBtn').onclick = submitGuess;
    const inp = $('#guessInput');
    inp.addEventListener('input', updateSuggest);
    inp.addEventListener('blur', () => setTimeout(closeSuggest, 120));
    inp.addEventListener('keydown', e => {
      const open = $('#suggest').classList.contains('open');
      if (e.key === 'ArrowDown' && open) { e.preventDefault(); acIndex = (acIndex + 1) % acItems.length; markAc(); }
      else if (e.key === 'ArrowUp' && open) { e.preventDefault(); acIndex = (acIndex - 1 + acItems.length) % acItems.length; markAc(); }
      else if (e.key === 'Enter') { e.preventDefault(); if (open && acIndex >= 0) choose(acIndex); else submitGuess(); }
      else if (e.key === 'Escape') closeSuggest();
    });

    $('#shareBtn').onclick = async () => {
      const label = G.mode === 'daily' ? 'Daily ' + today() : 'Endless';
      const txt = `${window.CONFIG.name} Songless · ${label}\n${emojiGrid()} ${G.won ? G.guesses.length : 'X'}/${MAX}`;
      try { await navigator.clipboard.writeText(txt); toast('Copied!'); } catch { toast('Copy failed'); }
    };
    $('#againBtn').onclick = () => startGame('endless');

    $('#addForm').addEventListener('submit', e => {
      e.preventDefault();
      const title = $('#aTitle').value.trim(), artist = $('#aArtist').value, url = $('#aUrl').value.trim(), start = Math.max(0, Number($('#aStart').value) || 0);
      if (!parseUrl(url)) { $('#addErr').textContent = 'Use a YouTube / YouTube Music or SoundCloud track link.'; return; }
      const c = custom(); c.push({ title, artist, url, start }); store.set(KEY.custom, c);
      $('#addErr').textContent = ''; e.target.reset(); $('#aStart').value = 0; renderCustom(); meta(); toast('Song added');
    });
    $('#importBtn').onclick = importChannel; $('#bulkBtn').onclick = bulkAdd;
    $('#exportBtn').onclick = async () => {
      const lines = custom().map(s => `  { title: ${JSON.stringify(s.title)}, artist: ${JSON.stringify(s.artist)}, url: ${JSON.stringify(s.url)}, start: ${s.start || 0} }`).join(',\n');
      try { await navigator.clipboard.writeText(lines); toast('Copied. Paste into songs.js'); } catch { toast('Copy failed'); }
    };
  }
  init();
})();

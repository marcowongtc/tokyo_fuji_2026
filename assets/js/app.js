// Images are served directly from assets/images/{banners,maps,photos}/
// 1. Dropdown & Page Router
function toggleDropdown(e) {
  e.stopPropagation();
  document.getElementById('itin-dropdown').classList.toggle('open');
}
document.addEventListener('click', () => {
  document.getElementById('itin-dropdown').classList.remove('open');
});

function goPage(pageId) {
  document.getElementById('itin-dropdown').classList.remove('open');
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + pageId);
  if (target) target.classList.add('active');
  document.querySelectorAll('.nav-pill[data-page]').forEach(b => b.classList.toggle('active', b.dataset.page === pageId));
  const isDay = pageId.startsWith('day');
  const ddBtn = document.getElementById('itin-dropdown-btn');
  ddBtn.classList.toggle('active', isDay);
  ddBtn.textContent = isDay ? ('📅 ' + pageId.toUpperCase().replace('DAY','Day ') + ' ▾') : '📅 行程表 ▾';
  document.querySelectorAll('.dd-item').forEach(b => b.classList.toggle('active', b.dataset.page === pageId));
  document.querySelectorAll('.bottom-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.bpage === pageId || (isDay && b.dataset.bpage === 'day1'));
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 2. Live Preview Toggle: Photo Mode A (Button Only) vs Mode B (Mini Thumbnail Preview)
function setPhotoMode(mode) {
  document.body.classList.toggle('photo-mode-a', mode === 'a');
  document.body.classList.toggle('photo-mode-b', mode === 'b');
  document.querySelectorAll('.mode-btn-a').forEach(b => b.classList.toggle('active', mode === 'a'));
  document.querySelectorAll('.mode-btn-b').forEach(b => b.classList.toggle('active', mode === 'b'));
}

function toggleSlotPhotos(btn) {
  const id = btn.dataset.target;
  const cnt = btn.dataset.count;
  const box = document.getElementById(id);
  const willOpen = !box.classList.contains('open');
  box.classList.toggle('open', willOpen);
  // Sync both mode A and mode B trigger buttons for this slot
  document.querySelectorAll('[data-target="' + id + '"]').forEach(el => {
    el.classList.toggle('open', willOpen);
    if (el.classList.contains('photo-toggle-btn')) {
      el.textContent = willOpen ? ('🔼 收起實景相片（' + cnt + ' 張）') : ('📸 查看實景相片（' + cnt + ' 張）▾');
    } else {
      const lbl = el.querySelector('.thumb-label');
      if (lbl) lbl.textContent = willOpen ? ('🔼 收起大圖（' + cnt + ' 張）') : ('📸 按此展開大圖（' + cnt + ' 張）▾');
    }
  });
}

function toggleAllDayPhotos(dayId, btn) {
  const page = document.getElementById('page-' + dayId);
  const boxes = page.querySelectorAll('.slot-photos-collapse');
  const anyClosed = Array.from(boxes).some(b => !b.classList.contains('open'));
  boxes.forEach(b => {
    const id = b.id;
    const isOpen = b.classList.contains('open');
    if (anyClosed && !isOpen) {
      const trigger = page.querySelector('[data-target="' + id + '"]');
      if (trigger) toggleSlotPhotos(trigger);
    } else if (!anyClosed && isOpen) {
      const trigger = page.querySelector('[data-target="' + id + '"]');
      if (trigger) toggleSlotPhotos(trigger);
    }
  });
  btn.textContent = anyClosed ? '🔼 收起全日相片' : '📂 展開全日相片';
}

// 3. Plan C Route Map Switcher
function switchRouteView(view, btn) {
  document.querySelectorAll('.route-pane').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.route-tab').forEach(b => b.classList.remove('active'));
  document.getElementById('route-' + view).classList.add('active');
  btn.classList.add('active');
}

// 4. Lightbox with Plan A Zoom Controls
let lbScale = 1;
function applyZoom() {
  const img = document.getElementById('lightbox-img');
  img.style.transform = 'scale(' + lbScale + ')';
  document.getElementById('lb-zoom-lbl').textContent = Math.round(lbScale * 100) + '%';
}
function zoomLightbox(delta) {
  lbScale = Math.min(3, Math.max(1, +(lbScale + delta).toFixed(2)));
  applyZoom();
}
function resetZoom() { lbScale = 1; applyZoom(); }
function openLightbox(src, cap) {
  lbScale = 1;
  const img = document.getElementById('lightbox-img');
  img.src = src;
  img.style.transform = 'scale(1)';
  document.getElementById('lb-zoom-lbl').textContent = '100%';
  document.getElementById('lightbox-cap').textContent = cap || '';
  document.getElementById('lightbox').classList.add('open');
}
function closeLightbox() { document.getElementById('lightbox').classList.remove('open'); }
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

// 4b. Food Category Filter
function filterFood(cat, btn) {
  document.querySelectorAll('.food-chip').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('#food-grid .food-card').forEach(card => {
    const c = card.dataset.cat;
    const show = (cat === 'all') || (c === cat);
    card.classList.toggle('hidden-food', !show);
  });
}

// 5. Day 3 Plan Switcher & Copy Phrase
function switchPlan(id, btn) {
  document.querySelectorAll('.plan-pane').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('plan-' + id).classList.add('active');
  btn.classList.add('active');
}
function copyText(id, btn) {
  navigator.clipboard.writeText(document.getElementById(id).innerText).then(() => {
    const old = btn.textContent; btn.textContent = '✅ 已複製！';
    setTimeout(() => btn.textContent = old, 1400);
  });
}

// 6. Checklist
const STORE_KEY = 'tokyo_fuji_2026_v2_chk';
let hideDone = false;
function loadState() { try { return JSON.parse(localStorage.getItem(STORE_KEY) || '{}'); } catch { return {}; } }
function saveState(st) { try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch {} }
function updateUI() {
  const boxes = document.querySelectorAll('input[type=checkbox][data-id]');
  const st = loadState();
  let done = 0;
  boxes.forEach(cb => {
    const isDone = !!st[cb.dataset.id];
    cb.checked = isDone;
    const lbl = cb.closest('.chk-item');
    lbl.classList.toggle('done', isDone);
    lbl.classList.toggle('hidden-done', hideDone && isDone);
    if (isDone) done++;
  });
  const pct = boxes.length ? Math.round((done / boxes.length) * 100) : 0;
  document.getElementById('prog-text').textContent = '已完成 ' + done + ' / ' + boxes.length + ' 項';
  document.getElementById('prog-pct').textContent = pct + '%';
  document.getElementById('prog-bar').style.width = pct + '%';
}
document.querySelectorAll('input[type=checkbox][data-id]').forEach(cb => {
  cb.addEventListener('change', () => { const st = loadState(); st[cb.dataset.id] = cb.checked; saveState(st); updateUI(); });
});
function toggleFilter() {
  hideDone = !hideDone;
  document.getElementById('filter-btn').textContent = hideDone ? '📋 顯示全部項目' : '🔍 只看未完成項目';
  updateUI();
}
function resetChecks() { if (confirm('確定重設全部打勾紀錄？')) { saveState({}); updateUI(); } }
updateUI();

// 7. Live Weather
const WMO = {0:['☀️','晴朗'],1:['🌤️','大致天晴'],2:['⛅','晴間多雲'],3:['☁️','多雲陰天'],45:['🌫️','有霧'],51:['🌦️','毛毛雨'],61:['🌧️','小雨'],63:['🌧️','中雨'],71:['🌨️','小雪'],80:['🌦️','陣雨'],95:['⛈️','雷雨']};
const WD = ['日','一','二','三','四','五','六'];
const TLAB = {'2026-12-28':'Day 1 東京','2026-12-29':'Day 2 東京','2026-12-30':'Day 3 東京','2026-12-31':'★ Day 4 富士山','2027-01-01':'★ Day 5 山中湖','2027-01-02':'★ Day 6 下吉田','2027-01-03':'Day 7 返港'};
function wmoStr(c) { const m = WMO[c] || ['🌤️','多雲間晴']; return m[0] + ' ' + m[1]; }
function calcFujiScore(cloud, rain) {
  let raw = 10 - (cloud * 0.075) - (rain * 0.035);
  return Math.max(1, Math.min(10, Math.round(raw)));
}
function fujiVis(cloud, rain) {
  const s = calcFujiScore(cloud, rain);
  if (s >= 8) return '<span class="pill mint"><b>' + s + ' / 10</b> · 極高</span><br><small>雲量約 ' + cloud + '%</small>';
  if (s >= 6) return '<span class="pill sky"><b>' + s + ' / 10</b> · 高（朝早更清）</span><br><small>雲量約 ' + cloud + '%</small>';
  if (s >= 4) return '<span class="pill butter"><b>' + s + ' / 10</b> · 中等</span><br><small>雲量約 ' + cloud + '%</small>';
  return '<span class="pill pink"><b>' + s + ' / 10</b> · 偏低（雲厚）</span><br><small>雲量約 ' + cloud + '%</small>';
}
async function fetchJMA(code, kw, boxId, timeId) {
  try {
    const data = await fetch('https://www.jma.go.jp/bosai/forecast/data/forecast/' + code + '.json').then(r=>r.json());
    const rep = data[0];
    document.getElementById(timeId).textContent = '發表：' + new Date(rep.reportDatetime).toLocaleString('zh-HK', {month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'}) + ' JST';
    const ts0 = rep.timeSeries[0];
    const area = ts0.areas.find(a => a.area.name.includes(kw)) || ts0.areas[0];
    let h = '<div style="font-weight:800;margin-bottom:6px;">📍 ' + area.area.name + '</div>';
    for (let i = 0; i < Math.min(3, ts0.timeDefines.length); i++) {
      const d = new Date(ts0.timeDefines[i]);
      h += '<div style="margin-bottom:5px;padding:6px 10px;background:#F8FBFF;border-radius:10px;"><b>' + (d.getMonth()+1) + '/' + d.getDate() + ' (' + WD[d.getDay()] + ')</b>：' + (area.weathers[i] || '') + '</div>';
    }
    document.getElementById(boxId).innerHTML = h;
  } catch { document.getElementById(boxId).textContent = '請點下方「日本氣象廳 JMA」按鈕查看最新實況。'; }
}
async function fetchOM() {
  const uT = 'https://api.open-meteo.com/v1/forecast?latitude=35.6895&longitude=139.6917&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FTokyo&models=jma_seamless';
  const uF = 'https://api.open-meteo.com/v1/forecast?latitude=35.5011&longitude=138.7647&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,cloud_cover_mean&timezone=Asia%2FTokyo&models=jma_seamless';
  const tb = document.getElementById('forecast-tbody');
  try {
    const [rT, rF] = await Promise.all([fetch(uT).then(r=>r.json()), fetch(uF).then(r=>r.json())]);
    let rows = '';
    for (let i = 0; i < rT.daily.time.length; i++) {
      const ds = rT.daily.time[i], d = new Date(ds + 'T00:00:00');
      const tag = TLAB[ds] ? '<br><span class="pill pink" style="margin-top:3px;">' + TLAB[ds] + '</span>' : '';
      const tR = rT.daily.precipitation_probability_max[i] ?? 0, fR = rF.daily.precipitation_probability_max[i] ?? 0;
      const fC = rF.daily.cloud_cover_mean ? Math.round(rF.daily.cloud_cover_mean[i] ?? 30) : (fR > 30 ? 70 : 25);
      if (i === 0) {
        const sc = calcFujiScore(fC, fR);
        document.getElementById('today-vis-score').textContent = sc + ' / 10';
        document.getElementById('today-vis-bar').style.width = (sc * 10) + '%';
        document.getElementById('today-vis-label').textContent = sc >= 8 ? '☀️ 極高（見山大機會！）' : (sc >= 6 ? '🌤️ 高（朝早更清）' : (sc >= 4 ? '⛅ 中等（雲間見山）' : '☁️ 偏低（雲厚遮山）'));
      }
      rows += '<tr><td><b>' + ds.slice(5) + ' (' + WD[d.getDay()] + ')</b>' + tag + '</td>'
        + '<td>' + wmoStr(rT.daily.weather_code[i]) + '<br><b>' + Math.round(rT.daily.temperature_2m_max[i]) + '°C</b> / ' + Math.round(rT.daily.temperature_2m_min[i]) + '°C｜降雨 ' + tR + '%</td>'
        + '<td>' + wmoStr(rF.daily.weather_code[i]) + '<br><b>' + Math.round(rF.daily.temperature_2m_max[i]) + '°C</b> / ' + Math.round(rF.daily.temperature_2m_min[i]) + '°C｜降雨 ' + fR + '%</td>'
        + '<td>' + fujiVis(fC, fR) + '</td></tr>';
    }
    tb.innerHTML = rows;
    document.getElementById('update-status').textContent = '✅ 已同步最新 JMA 官方預報';
  } catch {
    document.getElementById('update-status').textContent = '⚠️ 暫時未能連線日本氣象廳，請按「🔄 重新整理」或點下方官方連結查看';
    document.getElementById('today-vis-score').textContent = '即時連線顯示';
    document.getElementById('today-vis-label').textContent = '請按「🔄 重新整理」或點下方官方連結查看';
    tb.innerHTML = '<tr><td colspan="4">暫時未能取得預報資料，請按右上「🔄 重新整理」或點下方日本氣象廳官方連結查看。</td></tr>';
  }
}
function loadAllWeather() {
  fetchJMA('130000','東京地方','jma-tokyo-box','jma-tokyo-time');
  fetchJMA('190000','東部・富士五湖','jma-fuji-box','jma-fuji-time');
  fetchOM();
}
loadAllWeather();

// views.js — semua fungsi yang menggambar tampilan: kartu ringkasan, kartu
// kategori dengan bilah progres, tujuan menabung, grafik SVG (donat dan
// batang tren), dan tabel transaksi. Tidak ada logika state di sini; data
// masuk sebagai argumen dan keluar sebagai HTML.

export function formatRupiah(n) {
  return 'Rp' + Math.round(n).toLocaleString('id-ID');
}

export function formatShort(n) {
  if (n >= 1_000_000) return 'Rp' + (n / 1_000_000).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + ' jt';
  if (n >= 1_000) return 'Rp' + Math.round(n / 1_000) + ' rb';
  return formatRupiah(n);
}

export function pct(part, whole) {
  if (!whole) return 0;
  return Math.min(100, Math.round((part / whole) * 100));
}

export function barClass(used, budget) {
  const p = budget ? used / budget : 0;
  if (p > 1) return 'over'; // benar-benar melebihi anggaran
  if (p >= 1) return 'ok'; // tepat habis — tercapai, bukan pelanggaran
  if (p >= 0.8) return 'warn';
  return 'ok';
}

export function summaryCards(income, spent, saved, budgetTotal) {
  const remain = income - spent;
  const cards = [
    { label: 'Pemasukan bulan ini', value: formatRupiah(income), sub: '3 sumber penghasilan', tone: 'in' },
    { label: 'Pengeluaran bulan ini', value: formatRupiah(spent), sub: pct(spent, budgetTotal) + '% dari total anggaran', tone: 'out' },
    { label: 'Sisa uang', value: formatRupiah(remain), sub: remain >= 0 ? 'Aman — masih ada sisa' : 'Melebihi pemasukan!', tone: remain >= 0 ? 'left' : 'over' },
    { label: 'Ditabung bulan ini', value: formatRupiah(saved), sub: pct(saved, income) + '% dari pemasukan', tone: 'save' },
  ];
  return cards.map((c) => `
    <article class="card summary ${c.tone}">
      <p class="card-label">${c.label}</p>
      <p class="card-value">${c.value}</p>
      <p class="card-sub">${c.sub}</p>
    </article>`).join('');
}

// Grafik donat SVG: pembagian pengeluaran per kategori.
export function donutChart(slices, size = 220) {
  const total = slices.reduce((s, x) => s + x.value, 0) || 1;
  const r = 80, cx = size / 2, cy = size / 2;
  let angle = -Math.PI / 2;
  const parts = slices.map((s) => {
    const frac = s.value / total;
    const a0 = angle, a1 = angle + frac * Math.PI * 2;
    angle = a1;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    if (frac >= 0.999) return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${s.color}" />`;
    return `<path d="M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${s.color}" />`;
  }).join('');
  const legend = slices.map((s) => `
    <li><span class="dot" style="background:${s.color}"></span>${s.label}
      <strong>${formatShort(s.value)}</strong> · ${pct(s.value, total)}%</li>`).join('');
  return `<div class="donut-wrap">
    <svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Pengeluaran per kategori">
      ${parts}<circle cx="${cx}" cy="${cy}" r="46" fill="var(--surface)" />
      <text x="${cx}" y="${cy - 4}" text-anchor="middle" class="donut-total">${formatShort(total)}</text>
      <text x="${cx}" y="${cy + 18}" text-anchor="middle" class="donut-caption">total belanja</text>
    </svg>
    <ul class="legend">${legend}</ul>
  </div>`;
}

// Grafik batang SVG: tren pemasukan vs pengeluaran 6 bulan terakhir.
export function trendChart(months) {
  const w = 560, h = 220, pad = 34;
  const max = Math.max(...months.map((m) => Math.max(m.income, m.spent))) * 1.08;
  const bw = (w - pad * 2) / months.length;
  const bars = months.map((m, i) => {
    const x = pad + i * bw;
    const ih = (m.income / max) * (h - pad - 20);
    const sh = (m.spent / max) * (h - pad - 20);
    return `<g>
      <rect x="${(x + bw * 0.18).toFixed(1)}" y="${(h - pad - ih).toFixed(1)}" width="${(bw * 0.3).toFixed(1)}" height="${ih.toFixed(1)}" rx="3" fill="#2f9e6e"><title>Pemasukan ${m.label}: ${formatRupiah(m.income)}</title></rect>
      <rect x="${(x + bw * 0.52).toFixed(1)}" y="${(h - pad - sh).toFixed(1)}" width="${(bw * 0.3).toFixed(1)}" height="${sh.toFixed(1)}" rx="3" fill="#e07b39"><title>Pengeluaran ${m.label}: ${formatRupiah(m.spent)}</title></rect>
      <text x="${(x + bw / 2).toFixed(1)}" y="${h - 12}" text-anchor="middle" class="axis">${m.label}</text>
    </g>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" class="trend" role="img" aria-label="Tren pemasukan dan pengeluaran 6 bulan">
    <line x1="${pad}" y1="${h - pad}" x2="${w - 8}" y2="${h - pad}" class="axis-line" />
    ${bars}
  </svg>
  <p class="chart-key"><span class="key-in"></span> Pemasukan &nbsp; <span class="key-out"></span> Pengeluaran</p>`;
}

export function categoryCards(categories, spentByCat) {
  return categories.map((c) => {
    const used = spentByCat[c.id] || 0;
    const left = c.budget - used;
    return `<article class="card category">
      <header><span class="cat-icon">${c.icon}</span>
        <div><h3>${c.label}</h3><p class="cat-spent">${formatRupiah(used)} dari ${formatRupiah(c.budget)}</p></div>
        <span class="cat-pct">${pct(used, c.budget)}%</span>
      </header>
      <div class="progress"><span class="${barClass(used, c.budget)}" style="width:${pct(used, c.budget)}%"></span></div>
      <p class="cat-left">${left >= 0 ? 'Sisa ' + formatRupiah(left) : 'Lebih ' + formatRupiah(-left) + ' dari anggaran!'}</p>
    </article>`;
  }).join('');
}

export function goalCards(goals) {
  return goals.map((g) => {
    const p = pct(g.saved, g.target);
    return `<article class="card goal">
      <header><h3>${g.name}</h3><span class="cat-pct">${p}%</span></header>
      <div class="progress"><span class="ok" style="width:${p}%"></span></div>
      <p class="goal-nums"><strong>${formatRupiah(g.saved)}</strong> dari ${formatRupiah(g.target)}</p>
      <p class="card-sub">${g.note}</p>
      <p class="card-sub">Kurang ${formatRupiah(g.target - g.saved)} lagi — nabung ${formatRupiah((g.target - g.saved) / 3)} / bulan selesai dalam 3 bulan.</p>
    </article>`;
  }).join('');
}

export function transactionRows(transactions, categories) {
  const byId = Object.fromEntries(categories.map((c) => [c.id, c]));
  if (!transactions.length) {
    return `<tr><td colspan="4" class="empty">Belum ada transaksi untuk filter ini. Tambahkan pengeluaran baru di atas.</td></tr>`;
  }
  return transactions.map((t) => {
    const cat = byId[t.category];
    const isIncome = t.category === 'income';
    return `<tr>
      <td>${t.date.slice(8, 10)} Nov 2026</td>
      <td>${t.desc}</td>
      <td><span class="chip" style="--chip:${isIncome ? '#2f9e6e' : (cat?.color ?? '#888')}">${isIncome ? '💰 Pemasukan' : (cat?.icon ?? '') + ' ' + (cat?.label ?? t.category)}</span></td>
      <td class="amount ${isIncome ? 'in' : 'out'}">${isIncome ? '+' : '−'} ${formatRupiah(t.amount)}</td>
    </tr>`;
  }).join('');
}

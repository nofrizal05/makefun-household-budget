// main.js — logika aplikasi Dompet Keluarga: memuat data contoh, menggabungkan
// transaksi tambahan dari localStorage, menghitung ringkasan, merender semua
// bagian, dan menangani filter serta formulir tambah pengeluaran.

import { HOUSEHOLD, INCOME, CATEGORIES, GOALS, MONTHLY, TRANSACTIONS } from './data.js';
import {
  formatRupiah, pct, summaryCards, donutChart, trendChart,
  categoryCards, goalCards, transactionRows,
} from './views.js';

const STORE_KEY = 'dompet-keluarga-transactions-v1';

function loadExtraTransactions() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveExtraTransactions(list) {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(list)); } catch { /* penyimpanan penuh / diblokir */ }
}

const state = {
  month: HOUSEHOLD.month,
  categoryFilter: 'all',
  extra: loadExtraTransactions(),
};

function allTransactions() {
  return [...TRANSACTIONS, ...state.extra].sort((a, b) => (a.date < b.date ? 1 : -1));
}

function monthTransactions() {
  return allTransactions().filter((t) => t.date.startsWith(state.month));
}

function totals() {
  const tx = monthTransactions();
  const income = tx.filter((t) => t.category === 'income').reduce((s, t) => s + t.amount, 0);
  const spent = tx.filter((t) => t.category !== 'income').reduce((s, t) => s + t.amount, 0);
  const saved = tx.filter((t) => t.category === 'tabungan').reduce((s, t) => s + t.amount, 0);
  const budgetTotal = CATEGORIES.reduce((s, c) => s + c.budget, 0);
  return { income, spent, saved, budgetTotal };
}

function spentByCategory() {
  const out = {};
  for (const t of monthTransactions()) {
    if (t.category === 'income') continue;
    out[t.category] = (out[t.category] || 0) + t.amount;
  }
  return out;
}

function render() {
  const { income, spent, saved, budgetTotal } = totals();
  const byCat = spentByCategory();

  document.getElementById('summary').innerHTML = summaryCards(income, spent, saved, budgetTotal);
  document.getElementById('donut').innerHTML = donutChart(
    CATEGORIES.filter((c) => c.id !== 'tabungan').map((c) => ({ label: c.label, value: byCat[c.id] || 0, color: c.color })),
  );
  document.getElementById('trend').innerHTML = trendChart(MONTHLY);
  document.getElementById('categories').innerHTML = categoryCards(CATEGORIES, byCat);
  document.getElementById('goals').innerHTML = goalCards(GOALS);

  const filtered = monthTransactions().filter((t) =>
    state.categoryFilter === 'all' || t.category === state.categoryFilter);
  document.getElementById('tx-body').innerHTML = transactionRows(filtered, CATEGORIES);
  document.getElementById('tx-count').textContent =
    `${filtered.length} transaksi · total ${formatRupiah(filtered.filter((t) => t.category !== 'income').reduce((s, t) => s + t.amount, 0))} keluar`;

  const month = MONTHLY.find((m) => m.month === state.month);
  document.getElementById('insight').textContent = insightText(income, spent, byCat, month);
}

function insightText(income, spent, byCat) {
  // Tabungan bukan pengeluaran: jangan jadikan "pengeluaran terbesar".
  const spending = Object.fromEntries(Object.entries(byCat).filter(([id]) => id !== 'tabungan'));
  const top = Object.entries(spending).sort((a, b) => b[1] - a[1])[0];
  const topCat = CATEGORIES.find((c) => c.id === (top?.[0] ?? ''));
  const over = CATEGORIES.filter((c) => (byCat[c.id] || 0) > c.budget);
  const parts = [
    `Bulan ini keluarga memakai ${pct(spent, income)}% dari pemasukan ${formatRupiah(income)}.`,
  ];
  if (topCat) parts.push(`Pengeluaran terbesar: ${topCat.label} (${formatRupiah(top[1])}).`);
  if (over.length) {
    parts.push(`Melebihi anggaran: ${over.map((c) => c.label).join(', ')} — kurangi minggu depan.`);
  } else {
    parts.push('Semua kategori masih dalam anggaran. Bagus, pertahankan!');
  }
  parts.push(`Sisa ${formatRupiah(income - spent)} bisa masuk tabungan.`);
  return parts.join(' ');
}

function buildFilters() {
  const sel = document.getElementById('filter-category');
  for (const c of CATEGORIES) {
    const opt = document.createElement('option');
    opt.value = c.id;
    opt.textContent = c.icon + ' ' + c.label;
    sel.appendChild(opt);
  }
  sel.addEventListener('change', () => { state.categoryFilter = sel.value; render(); });

  document.getElementById('month-label').textContent = HOUSEHOLD.monthLabel;
  document.getElementById('household-name').textContent = HOUSEHOLD.name;
  document.getElementById('household-city').textContent = `${HOUSEHOLD.city} · ${HOUSEHOLD.members} anggota keluarga`;

  document.getElementById('add-form').addEventListener('submit', (ev) => {
    ev.preventDefault();
    const desc = document.getElementById('f-desc').value.trim();
    const amount = Number(document.getElementById('f-amount').value);
    const category = document.getElementById('f-category').value;
    const date = document.getElementById('f-date').value || '2026-11-26';
    if (!desc || !amount || amount <= 0) return;
    state.extra.push({ id: 'u' + Date.now(), date, desc, category, amount });
    saveExtraTransactions(state.extra);
    ev.target.reset();
    document.getElementById('f-date').value = '2026-11-26';
    document.getElementById('added-note').textContent =
      `✓ “${desc}” (${formatRupiah(amount)}) ditambahkan dan tersimpan di perangkat ini.`;
    render();
    document.getElementById('transaksi').scrollIntoView({ behavior: 'smooth' });
  });
}

buildFilters();
render();

// Lompat ke jangkar setelah konten dirender: sebelum render, halaman masih
// pendek sehingga lompatan bawaan browser mendarat di posisi yang salah.
if (location.hash) {
  const target = document.querySelector(location.hash);
  if (target) target.scrollIntoView({ behavior: 'instant', block: 'start' });
}

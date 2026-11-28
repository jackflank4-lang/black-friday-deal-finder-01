// Bargain Beacon's front end: renders the deal board, filters it, sorts it,
// and shows one deal's page on a hash route. No network requests: every deal
// comes from deals.js, which ships with the site.

import { deals, comparisons, SIGNAL_LABELS } from "./deals.js";

const app = document.getElementById("app");
const searchBox = document.getElementById("search");
const categoryBox = document.getElementById("category");
const storeBox = document.getElementById("store");
const discountBox = document.getElementById("discount");
const sortBox = document.getElementById("sort");
const statsBox = document.getElementById("stats");

const SIGNAL_RANK = { "new-low": 0, strong: 1, routine: 2, inflated: 3 };

function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

function discountOf(d) {
  return Math.round((1 - d.price / d.was) * 100);
}

function savingOf(d) {
  return d.was - d.price;
}

function checkedLabel(d) {
  const date = new Date(d.checked);
  return "Checked " + date.toUTCString().slice(5, 22) + " UTC";
}

// Fill the category and store menus from the deals themselves.
for (const c of [...new Set(deals.map((d) => d.category))].sort()) {
  const o = document.createElement("option");
  o.value = c;
  o.textContent = c;
  categoryBox.appendChild(o);
}
for (const s of [...new Set(deals.map((d) => d.store))].sort()) {
  const o = document.createElement("option");
  o.value = s;
  o.textContent = s;
  storeBox.appendChild(o);
}

function filteredDeals() {
  const q = searchBox.value.trim().toLowerCase();
  const cat = categoryBox.value;
  const store = storeBox.value;
  const minOff = Number(discountBox.value);
  let list = deals.filter((d) => {
    if (cat && d.category !== cat) return false;
    if (store && d.store !== store) return false;
    if (discountOf(d) < minOff) return false;
    if (q && !(d.title + " " + d.store + " " + d.category).toLowerCase().includes(q)) return false;
    return true;
  });
  const sort = sortBox.value;
  const by = {
    discount: (a, b) => discountOf(b) - discountOf(a),
    saving: (a, b) => savingOf(b) - savingOf(a),
    price: (a, b) => a.price - b.price,
    signal: (a, b) => SIGNAL_RANK[a.signal] - SIGNAL_RANK[b.signal] || discountOf(b) - discountOf(a),
    name: (a, b) => a.title.localeCompare(b.title),
  }[sort];
  return list.sort(by);
}

function cardHtml(d) {
  const off = discountOf(d);
  return (
    '<article class="card">' +
    '<span class="signal ' + d.signal + '">' + SIGNAL_LABELS[d.signal] + '</span>' +
    '<h2><a href="#/deal/' + d.id + '">' + d.title + '</a></h2>' +
    '<div class="meta">' + d.store + ' &middot; ' + d.category + '</div>' +
    '<div class="prices"><span class="now">' + money(d.price) + '</span>' +
    '<span class="was">' + money(d.was) + '</span>' +
    '<span class="off">' + off + '% off</span></div>' +
    '<p class="evidence">' + d.evidence + '</p>' +
    '<p class="checked">' + checkedLabel(d) + ' &middot; ' + d.source + '</p>' +
    '<a class="store-link" href="' + d.url + '" target="_blank" rel="noopener">View at ' + d.store + ' &rarr;</a>' +
    '</article>'
  );
}

function renderBoard() {
  const list = filteredDeals();
  const avg = Math.round(deals.reduce((s, d) => s + discountOf(d), 0) / deals.length);
  const best = Math.max(...deals.map(discountOf));
  const stores = new Set(deals.map((d) => d.store)).size;
  statsBox.innerHTML =
    '<span><b>' + deals.length + '</b> deals</span>' +
    '<span><b>' + stores + '</b> stores</span>' +
    '<span><b>' + avg + '%</b> average discount</span>' +
    '<span><b>' + best + '%</b> biggest cut</span>' +
    '<span>Showing <b>' + list.length + '</b></span>';
  if (!list.length) {
    app.innerHTML = '<p class="empty">No deals match those filters. Try clearing the search or lowering the discount.</p>';
    return;
  }
  app.innerHTML = '<div class="grid">' + list.map(cardHtml).join("") + '</div>';
}

function renderDetail(id) {
  const d = deals.find((x) => x.id === id);
  if (!d) {
    app.innerHTML = '<p class="empty">That deal is not on the board. <a href="#/">Back to all deals</a></p>';
    return;
  }
  const off = discountOf(d);
  const cmp = comparisons.find((c) => c.dealId === id);
  let compareHtml = "";
  if (cmp) {
    const lowest = Math.min(...cmp.prices.map((p) => p.price));
    const rows = cmp.prices
      .map((p) => '<tr><td>' + p.store + '</td><td class="' + (p.price === lowest ? "best" : "") + '">' + money(p.price) + (p.price === lowest ? " — lowest" : "") + '</td><td>' + p.source + '</td></tr>')
      .join("");
    compareHtml =
      '<section class="compare"><h2>' + cmp.title + '</h2>' +
      '<table><tr><th>Store</th><th>Price</th><th>Read from</th></tr>' + rows + '</table></section>';
  }
  statsBox.innerHTML = "";
  app.innerHTML =
    '<div class="detail">' +
    '<a class="back" href="#/">&larr; All deals</a>' +
    '<h1>' + d.title + '</h1>' +
    '<span class="signal ' + d.signal + '">' + SIGNAL_LABELS[d.signal] + '</span>' +
    '<div class="meta">' + d.store + ' &middot; ' + d.category + '</div>' +
    '<div class="prices"><span class="now">' + money(d.price) + '</span>' +
    '<span class="was">' + money(d.was) + '</span>' +
    '<span class="off">' + off + '% off — you save ' + money(savingOf(d)) + '</span></div>' +
    '<p class="evidence">' + d.evidence + '</p>' +
    '<p class="checked">' + checkedLabel(d) + ' &middot; Source: ' + d.source + '</p>' +
    '<p><a class="store-link" href="' + d.url + '" target="_blank" rel="noopener">View at ' + d.store + ' &rarr;</a></p>' +
    compareHtml +
    '</div>';
}

function route() {
  const hash = location.hash || "#/";
  const m = hash.match(/^#\/deal\/([\w-]+)$/);
  if (m) renderDetail(m[1]);
  else renderBoard();
}

for (const el of [searchBox, categoryBox, storeBox, discountBox, sortBox]) {
  el.addEventListener("input", () => {
    if (location.hash.startsWith("#/deal/")) location.hash = "#/";
    else renderBoard();
  });
}
window.addEventListener("hashchange", route);
route();

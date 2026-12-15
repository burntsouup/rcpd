// Client-side filter for the doctor directory. The full list is rendered into
// the page at build time (good for SEO and works without JS); this just hides
// the cards that don't match the search terms.
"use strict";

var LETTERS = { æ: "ae", ø: "o", ß: "ss", ð: "d", þ: "th", œ: "oe", ł: "l", đ: "d" };

function foldSearch(value) {
  var out = value.normalize ? value.normalize("NFD").replace(/[\u0300-\u036f]/g, "") : value;
  return out
    .replace(/[æøßðþœłđ]/g, function (c) {
      return LETTERS[c];
    })
    .replace(/[\u2010-\u2015]/g, "-")
    .toLowerCase()
    .trim();
}

function matchesSearch(haystack, query) {
  var tokens = foldSearch(query).split(/\s+/).filter(Boolean);
  return tokens.every(function (token) {
    return haystack.indexOf(token) !== -1;
  });
}

function queryFromUrl(href) {
  try {
    return new URL(href).searchParams.get("q") || "";
  } catch (e) {
    return "";
  }
}

function urlWithQuery(href, query) {
  var url = new URL(href);
  var trimmed = query.trim();
  if (trimmed) url.searchParams.set("q", trimmed);
  else url.searchParams.delete("q");
  return url.pathname + url.search + url.hash;
}

function initDoctorSearch() {
  if (typeof document === "undefined") return;

  var input = document.getElementById("doctor-search");
  var clear = document.getElementById("doctor-clear");
  var grid = document.getElementById("doctor-grid");
  var count = document.getElementById("doctor-count");
  var empty = document.getElementById("finder-empty");
  if (!input || !grid) return;

  var cards = Array.prototype.slice.call(grid.querySelectorAll(".doctor"));
  var totalLabel = count ? count.getAttribute("data-total") || cards.length : cards.length;
  var urlTimer;

  function update(syncUrl) {
    var query = input.value.trim();
    var shown = 0;

    cards.forEach(function (card) {
      var match = matchesSearch(card.getAttribute("data-search") || "", query);
      card.hidden = !match;
      if (match) shown++;
    });

    if (count) {
      count.textContent = query
        ? "Showing " + shown + " of " + totalLabel + " doctors"
        : totalLabel + " doctors listed";
    }
    if (clear) clear.hidden = !query;
    if (empty) empty.hidden = shown !== 0;

    if (syncUrl && window.history && window.history.replaceState) {
      window.clearTimeout(urlTimer);
      urlTimer = window.setTimeout(function () {
        window.history.replaceState(null, "", urlWithQuery(window.location.href, query));
      }, 150);
    }
  }

  input.value = queryFromUrl(window.location.href);
  input.addEventListener("input", function () {
    update(true);
  });
  input.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && input.value) {
      input.value = "";
      update(true);
      input.focus();
    }
    if (event.key === "Enter") event.preventDefault();
  });
  if (clear) {
    clear.addEventListener("click", function () {
      input.value = "";
      update(true);
      input.focus();
    });
  }
  window.addEventListener("popstate", function () {
    input.value = queryFromUrl(window.location.href);
    update(false);
  });
  update(false);
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { foldSearch, matchesSearch, queryFromUrl, urlWithQuery };
}

initDoctorSearch();

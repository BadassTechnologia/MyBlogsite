(function () {
  "use strict";

  var library = document.querySelector("[data-article-library]");
  if (!library) return;

  var grid = library.querySelector("[data-library-grid]");
  var search = library.querySelector("[data-library-search]");
  var category = library.querySelector("[data-library-category]");
  var status = library.querySelector("[data-library-status]");
  var more = library.querySelector("[data-library-more]");
  var cards = Array.prototype.slice.call(library.querySelectorAll("[data-library-card]"));
  var pageSize = 6;
  var visibleLimit = pageSize;

  if (!grid || !search || !category || !status || !more || !cards.length) return;

  function normalize(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLocaleLowerCase()
      .trim();
  }

  function update() {
    var query = normalize(search.value);
    var selectedCategory = category.value;
    var matches = cards.filter(function (card) {
      var cardText = normalize(card.dataset.searchText);
      var matchesQuery = !query || query.split(/\s+/).every(function (token) {
        return cardText.indexOf(token) !== -1;
      });
      var matchesCategory = !selectedCategory || card.dataset.category === selectedCategory;
      return matchesQuery && matchesCategory;
    });

    cards.forEach(function (card) {
      card.hidden = true;
    });

    matches.forEach(function (card, index) {
      card.hidden = index >= visibleLimit;
    });

    var shown = Math.min(visibleLimit, matches.length);
    if (!matches.length) {
      status.textContent = "No articles match those filters. Try another search or category.";
    } else if (query || selectedCategory) {
      status.textContent = "Showing " + shown + " of " + matches.length + " matching articles.";
    } else {
      status.textContent = "Showing " + shown + " of " + matches.length + " articles, newest first.";
    }

    more.hidden = shown >= matches.length;
  }

  search.addEventListener("input", function () {
    visibleLimit = pageSize;
    update();
  });
  category.addEventListener("change", function () {
    visibleLimit = pageSize;
    update();
  });
  more.addEventListener("click", function () {
    visibleLimit += pageSize;
    update();
  });

  update();
})();

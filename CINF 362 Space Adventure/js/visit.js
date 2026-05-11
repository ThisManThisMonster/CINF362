// js/visit.js
// Generic page visit marker: read meta[name="chapter-id"] and set localStorage "<id>" = "visited"
(function () {
  try {
    var m = document.querySelector('meta[name="chapter-id"]');
    if (m && m.content) {
      try {
        localStorage.setItem(String(m.content), 'visited');
      } catch (e) {
        // ignore storage errors (e.g., blocked or unavailable)
      }
    }
  } catch (e) {
    // defensive: swallow any errors
  }
}());
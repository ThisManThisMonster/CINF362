// js/all-chapters.js
// Progress detection for All Chapters page: scans localStorage and updates UI.
(function () {
  function normalizeKey(k) { return String(k || "").toLowerCase().replace(/[\s\-_]+/g, ""); }

  var chapters = [
    "chapter1","chapter2a","chapter2b","chapter3a","chapter3b",
    "chapter3c","chapter3d","chapter4a","chapter4b","chapter4c","chapter4d"
  ];

  var acceptedVisitedValues = new Set(["visited","true","1","yes"]);
  var visitedNormSet = new Set();

  for (var i = 0; i < localStorage.length; i++) {
    var k = localStorage.key(i);
    var v = null;
    try { v = localStorage.getItem(k); } catch (e) { v = null; }
    if (v !== null) {
      var vNorm = String(v).toLowerCase().trim();
      if (acceptedVisitedValues.has(vNorm)) visitedNormSet.add(normalizeKey(k));
    }
  }

  function isVisitedLogical(chapterId) {
    var chNorm = normalizeKey(chapterId);
    if (visitedNormSet.has(chNorm)) return true;
    for (var s of visitedNormSet) {
      if (s.indexOf(chNorm) !== -1 || chNorm.indexOf(s) !== -1) return true;
    }
    return false;
  }

  // Mark UI and compute counts
  var visitedCount = 0;
  chapters.forEach(function (ch) {
    var visited = isVisitedLogical(ch);
    var card = document.getElementById(ch);
    if (card) {
      var status = card.querySelector(".status");
      if (visited) {
        card.classList.add("visited");
        if (status) status.textContent = "Visited";
        visitedCount++;
      } else {
        card.classList.remove("visited");
        if (status) status.textContent = "";
      }
    }
  });

  // Endings
  var goodEndings = [
    { id: "chapter4b", title: "Alien Civilization Ending" },
    { id: "chapter4d", title: "Martian Rock Candy Ending" }
  ];
  var badEndings = [
    { id: "chapter3a", title: "Moon Dust Storm Ending" },
    { id: "chapter3d", title: "Asteroid Collision Ending" },
    { id: "chapter4a", title: "Mission Failure Ending" },
    { id: "chapter4c", title: "Lost on Mars Ending" }
  ];

  var endingContainer = document.getElementById("ending-list");
  if (endingContainer) {
    endingContainer.innerHTML = "";
    var goodCount = 0, badCount = 0;
    goodEndings.forEach(function (e) {
      if (isVisitedLogical(e.id)) {
        var el = document.createElement("div");
        el.className = "ending-badge";
        el.textContent = "Unlocked: " + e.title;
        endingContainer.appendChild(el);
        goodCount++;
      }
    });
    badEndings.forEach(function (e) {
      if (isVisitedLogical(e.id)) {
        var el2 = document.createElement("div");
        el2.className = "dead-badge";
        el2.textContent = "Dead End Found: " + e.title;
        endingContainer.appendChild(el2);
        badCount++;
      }
    });
    var summary = document.createElement("p");
    summary.id = "endings-summary";
    summary.textContent = "Unlocked " + goodCount + " good ending(s), " + badCount + " dead end(s).";
    endingContainer.insertAdjacentElement("afterbegin", summary);
  }

  // Progress bar
  var total = chapters.length;
  var percent = total ? Math.round((visitedCount / total) * 100) : 0;
  var grid = document.querySelector(".chapter-grid");
  if (grid) {
    var existing = document.querySelector(".progress-wrap");
    if (existing) existing.remove();
    var wrap = document.createElement("div");
    wrap.className = "progress-wrap";
    wrap.innerHTML = '<div style="margin-bottom:10px;">Progress: ' + visitedCount + '/' + total + ' chapters - ' + percent + '%</div>' +
      '<div class="progress-bar" aria-hidden="true"><div class="progress-fill" style="width:' + percent + '%;"></div></div>';
    grid.parentNode.insertBefore(wrap, grid);
  }
}());
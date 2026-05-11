// js/chapter3c.js
// Arrow-key sequence mini-game for chapter3C. Requires sequence: Up, Down, Left, Right, Up
(function () {
  var sequence = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowUp'];
  var pos = 0;
  var choices = document.getElementById('choices');
  var resultText = document.getElementById('result-text');

  if (choices) choices.style.display = 'none';

  function resetSequence() {
    pos = 0;
    if (resultText) resultText.textContent = 'Sequence failed - try again.';
  }

  function success() {
    if (resultText) resultText.textContent = 'Success. You evaded the asteroids.';
    if (choices) choices.style.display = '';
    try { localStorage.setItem("chapter3c", "visited"); } catch (e) {}
    window.removeEventListener('keydown', keyHandler);
  }

  function keyHandler(e) {
    var k = e.key;
    if (k === sequence[pos]) {
      pos++;
      if (resultText) resultText.textContent = 'Progress: ' + pos + ' / ' + sequence.length;
      if (pos === sequence.length) success();
    } else {
      if (k === sequence[0]) {
        pos = 1;
        if (resultText) resultText.textContent = 'Partial match: ' + pos + ' / ' + sequence.length;
      } else {
        resetSequence();
      }
    }
  }

  window.addEventListener('keydown', keyHandler);
}());
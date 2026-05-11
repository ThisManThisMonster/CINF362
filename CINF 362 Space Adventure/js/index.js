// js/index.js
// Countdown timer for Chapter 1: disables choice links until liftoff.
(function () {
  // Configuration: change countdownSeconds to adjust timer length
  var countdownSeconds = 10;

  function $(sel) { return document.querySelector(sel); }

  var timerEl = $('#timer');
  var countdownEl = $('#countdown');
  var choicesWrap = $('#choices');
  var anchors = choicesWrap ? choicesWrap.querySelectorAll('a') : [];

  function disableChoices() {
    if (!choicesWrap) return;
    anchors.forEach(function (a) {
      a.classList.add('disabled');
      a.setAttribute('aria-disabled', 'true');
      a.setAttribute('tabindex', '-1');
    });
  }

  function enableChoices() {
    if (!choicesWrap) return;
    anchors.forEach(function (a) {
      a.classList.remove('disabled');
      a.removeAttribute('aria-disabled');
      a.removeAttribute('tabindex');
    });
    var firstButton = choicesWrap.querySelector('button');
    if (firstButton) firstButton.focus();
  }

  function updateDisplay(seconds) {
    if (timerEl) timerEl.textContent = String(seconds);
    if (countdownEl) {
      if (seconds > 0) {
        countdownEl.setAttribute('aria-live', 'polite');
        countdownEl.textContent = 'Blast off in ' + seconds + ' seconds.';
      } else {
        countdownEl.setAttribute('aria-live', 'assertive');
        countdownEl.textContent = 'Liftoff! Choices are now available.';
      }
    }
  }

  // Initialize only when DOM ready
  document.addEventListener('DOMContentLoaded', function () {
    disableChoices();
    updateDisplay(countdownSeconds);

    var remaining = countdownSeconds;
    var intervalId = setInterval(function () {
      remaining -= 1;
      if (remaining >= 0) updateDisplay(remaining);
      if (remaining <= 0) {
        clearInterval(intervalId);
        enableChoices();
      }
    }, 1000);

    // Safety fallback: ensure choices become available after an extended timeout
    setTimeout(function () {
      if (intervalId) {
        clearInterval(intervalId);
        enableChoices();
        updateDisplay(0);
      }
    }, (countdownSeconds + 15) * 1000);
  });
}());
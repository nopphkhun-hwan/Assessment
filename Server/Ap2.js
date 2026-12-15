document.addEventListener("DOMContentLoaded", function () {
  const D2_QUESTIONS = ["d2_q7", "d2_q8", "d2_q9", "d2_q10", "d2_q11"];
  const MAX_D2_SCORE = 25;
  const PASS_PERCENT = 75;

  function calcD2() {
    let score = 0;

    for (const name of D2_QUESTIONS) {
      const checkedRadio = document.querySelector(`input[name="${name}"]:checked`);
      if (checkedRadio) {
        score += Number(checkedRadio.value);
      }
    }

    const percent = (score / MAX_D2_SCORE) * 100;
    const isPassed = percent >= PASS_PERCENT;
    const isFailed = !isPassed;

    const scoreEl = document.getElementById("d2_score");
    const percentEl = document.getElementById("d2_percent");
    const passEl = document.getElementById("d2_pass");
    const failEl = document.getElementById("d2_fail");
    const passBadge = document.getElementById("d2_pass_badge");
    const failBadge = document.getElementById("d2_fail_badge");

    if (scoreEl) scoreEl.textContent = score;
    if (percentEl) percentEl.textContent = percent.toFixed(2);

    if (passEl) passEl.checked = isPassed;
    if (failEl) failEl.checked = isFailed;

    if (passBadge) passBadge.classList.toggle("is-active", isPassed);
    if (failBadge) failBadge.classList.toggle("is-active", isFailed);
  }

  for (const name of D2_QUESTIONS) {
    const radios = document.querySelectorAll(`input[name="${name}"]`);
    radios.forEach(function (radio) {
      radio.addEventListener("change", calcD2);
    });
  }

  calcD2();
});
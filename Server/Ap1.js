document.addEventListener("DOMContentLoaded", () => {
  const MAX_D1 = 30;
  const qD1 = ["d1_q1", "d1_q2", "d1_q3", "d1_q4", "d1_q5", "d1_q6"];

  function calcD1() {
    let score = 0;

    // รวมคะแนนของข้อที่ถูกเลือก
    for (const name of qD1) {
      const pick = document.querySelector(`input[name="${name}"]:checked`);
      if (pick) score += Number(pick.value);
    }

    // คำนวณร้อยละและแสดงผล
    const pct = (score / MAX_D1) * 100;
    const scoreEl = document.getElementById("d1_score");
    const percentEl = document.getElementById("d1_percent");
    const pass = document.getElementById("d1_pass");
    const fail = document.getElementById("d1_fail");
    const passBadge = document.querySelector(".badge-pass");
    const failBadge = document.querySelector(".badge-fail");

    const isPassed = score > 0 && pct >= 75;
    const isFailed = score > 0 && pct < 75;

    if (scoreEl) scoreEl.textContent = score;
    if (percentEl) percentEl.textContent = pct.toFixed(2);
    if (pass) pass.checked = isPassed;
    if (fail) fail.checked = isFailed;

    if (passBadge) passBadge.classList.toggle("is-active", isPassed);
    if (failBadge) failBadge.classList.toggle("is-active", isFailed);
  }

  // อัปเดตคะแนนและสีผลลัพธ์ทันทีเมื่อมีการเลือกหรือเปลี่ยนตัวเลือก
  document.addEventListener("change", (e) => {
    if (qD1.includes(e.target.name)) calcD1();
  });
});
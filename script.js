document.getElementById("chake").addEventListener("click", () => {

  const day = +document.getElementById("day").value;
  const month = +document.getElementById("month").value;
  const year = +document.getElementById("year").value;

  if (!day || !month || !year) {
    alert("Please enter full birth date");
    return;
  }

  const birthDate = new Date(year, month - 1, day);
  const today = new Date();

  let age = today.getFullYear() - birthDate.getFullYear();

  let lifespan = 75;

  const smoker = document.querySelector('input[name="smoker"]:checked')?.value;
  const alcohol = document.querySelector('input[name="alcohol"]:checked')?.value;
  const exercise = document.querySelector('input[name="exercise"]:checked')?.value;

  if (smoker === "yes") lifespan -= 8;
  if (alcohol === "yes") lifespan -= 3;

  if (exercise === "regular") lifespan += 4;
  if (exercise === "sometimes") lifespan += 1;

  const estimatedYear = year + lifespan;

  const resultBox = document.getElementById("resultBox");

  resultBox.innerHTML = `
    Estimated lifespan: <b>${lifespan} years</b><br>
    Approximate year: <b>${estimatedYear}</b><br>
    Current age: ${age}
    <br><br>
    ⚠️ This is only a fun estimate — not medical advice.
  `;

  // ✅ Auto scroll to result
  resultBox.scrollIntoView({
    behavior: "smooth"
  });

});

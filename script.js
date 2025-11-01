const passwordInput = document.getElementById("password");
const strengthFill = document.getElementById("strength-fill");
const feedback = document.getElementById("feedback");

passwordInput.addEventListener("input", () => {
  const pwd = passwordInput.value;
  const strength = calculateStrength(pwd);
  updateUI(strength);
});

function calculateStrength(pwd) {
  let score = 0;
  if (pwd.length >= 8) score++;
  if (/[A-Z]/.test(pwd)) score++;
  if (/[a-z]/.test(pwd)) score++;
  if (/[0-9]/.test(pwd)) score++;
  if (/[^A-Za-z0-9]/.test(pwd)) score++;
  return score;
}

function updateUI(score) {
  const percent = (score / 5) * 100;
  strengthFill.style.width = `${percent}%`;

  const messages = ["Too Short", "Weak", "Fair", "Good", "Strong", "Excellent"];
  feedback.textContent = messages[score];
}

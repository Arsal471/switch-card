// dark mode toggle
let isDark = false;

function toggleTheme() {
  isDark = !isDark;
  const body = document.body;
  const themeBtn = document.getElementById("themeBtn");

  if (isDark) {
    body.classList.add("dark");
    themeBtn.innerHTML = "Light Mode";
  } else {
    body.classList.remove("dark");
    themeBtn.innerHTML = "Dark Mode";
  }
}

// apply button click
function handleApply() {
  const applyBtn = document.getElementById("applyBtn");
  applyBtn.classList.add("applied");
  applyBtn.disabled = true;
  applyBtn.innerHTML = "Applied";
}

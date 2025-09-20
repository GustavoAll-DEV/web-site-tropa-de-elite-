const btn = document.getElementById("toggle-theme");
const currentTheme = localStorage.getItem("theme");

// Verifica se o usuário já escolheu um tema antes
if (currentTheme === "dark") {
  document.body.classList.add("dark");
  btn.textContent = "☀️ Modo Claro";
}

btn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
    btn.textContent = "☀️ Modo Claro";
  } else {
    localStorage.setItem("theme", "light");
    btn.textContent = "🌙 Modo Escuro";
  }
});



const btn = document.getElementById("showBtn");
const box = document.getElementById("messageBox");

btn.addEventListener("click", () => {
  box.classList.remove("hidden");
});
const slides = document.querySelectorAll(".slide");
const total = slides.length;
let current = 0;
const dotsEl = document.getElementById("dots");

for (let i = 0; i < total; i++) {
  const d = document.createElement("div");
  d.className = "dot" + (i === 0 ? " active" : "");
  d.onclick = () => goTo(i);
  dotsEl.appendChild(d);
}

function goTo(index) {
  if (index < 0 || index >= total) return;

  slides.forEach((s, i) => {
    s.classList.remove("active", "exit");
    if (i === current && i !== index) s.classList.add("exit");
  });

  setTimeout(() => slides.forEach((s) => s.classList.remove("exit")), 500);

  current = index;
  slides.forEach((s, i) => {
    s.classList.toggle("active", i === current);
  });

  document.querySelectorAll(".dot").forEach((d, i) => {
    d.classList.toggle("active", i === current);
  });

  document.getElementById("counter").textContent = current + 1 + " / " + total;
  document.getElementById("progress").style.width =
    ((current + 1) / total) * 100 + "%";
  document.getElementById("prev").style.opacity = current === 0 ? "0.3" : "1";
  document.getElementById("next").style.opacity =
    current === total - 1 ? "0.3" : "1";
}

function navigate(dir) {
  goTo(current + dir);
}

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight" || e.key === " ") {
    e.preventDefault();
    navigate(1);
  }
  if (e.key === "ArrowLeft") navigate(-1);
  if (e.key === "Home") goTo(0);
  if (e.key === "End") goTo(total - 1);
});

let touchX = 0;
document.addEventListener("touchstart", (e) => {
  touchX = e.touches[0].clientX;
});

document.addEventListener("touchend", (e) => {
  const diff = touchX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) navigate(diff > 0 ? 1 : -1);
});

goTo(0);

window.navigate = navigate;

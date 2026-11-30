
const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

async function toggleMusic() {
  if (music.paused) {
    try {
      await music.play();
      musicBtn.textContent = "Ⅱ";
    } catch (error) {
      alert("Please upload music.mp3 to your GitHub repository.");
    }
  } else {
    music.pause();
    musicBtn.textContent = "▶";
  }
}

// Relationship story counter
const startDate = new Date(2026, 2, 21);

function updateCounter() {
  let difference = Math.max(0, new Date() - startDate);

  const days = Math.floor(difference / 86400000);
  difference %= 86400000;

  const hours = Math.floor(difference / 3600000);
  difference %= 3600000;

  const minutes = Math.floor(difference / 60000);
  const seconds = Math.floor((difference % 60000) / 1000);

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent =
    String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent =
    String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent =
    String(seconds).padStart(2, "0");
}

updateCounter();
setInterval(updateCounter, 1000);

// Heart tree animation
const tree = document.getElementById("heartTree");
const colors = ["#ed7199", "#ff9fba", "#ffc1d2", "#e95b89"];

for (let i = 0; i < 100; i++) {
  const heart = document.createElement("span");
  heart.className = "leaf";
  heart.innerHTML = "♥";

  const angle = Math.random() * Math.PI * 2;
  const radius = Math.sqrt(Math.random());

  const x = 16 * Math.pow(Math.sin(angle), 3);
  const y = 13 * Math.cos(angle)
    - 5 * Math.cos(2 * angle)
    - 2 * Math.cos(3 * angle)
    - Math.cos(4 * angle);

  heart.style.left = (50 + x * radius * 1.4) + "%";
  heart.style.top = (48 - y * radius * 1.4) + "%";
  heart.style.fontSize = (8 + Math.random() * 12) + "px";
  heart.style.color = colors[Math.floor(Math.random() * colors.length)];
  heart.style.animationDelay = Math.random() * 2 + "s";

  tree.appendChild(heart);
}

// Letter controls
function openLetter() {
  document.getElementById("letterModal").classList.add("show");
}

function closeLetter() {
  document.getElementById("letterModal").classList.remove("show");
}

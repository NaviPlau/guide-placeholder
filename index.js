const countdownEl = document.getElementById("countdown");

const targetDate = new Date();
targetDate.setMonth(8); 
targetDate.setDate(1);
targetDate.setHours(0, 0, 0, 0);

if (targetDate < new Date()) {
  targetDate.setFullYear(targetDate.getFullYear() + 1);
}

function updateCountdown() {
  const now = new Date();
  const diff = targetDate - now;

  if (diff <= 0) {
    countdownEl.innerText = "GuideTheCode is LIVE!";
    clearInterval(interval);
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  countdownEl.innerHTML = `
    <div class="countdown-box">
      <span>${days}d</span> 
      <span>${hours}h</span> 
      <span>${minutes}m</span> 
      <span>${seconds}s</span>
    </div>
  `;
}

const teaserText = {
  EN: "Stay tuned for 1–1 coaching in Angular, HTML, CSS, and JavaScript.",
  DE: "Bleib dran für 1–1 Coaching in Angular, HTML, CSS und JavaScript."
};

const interval = setInterval(updateCountdown, 1000);
updateCountdown();

const langSwitch = document.getElementById("lang-switch");
const teaserEl = document.getElementById("teaser-text");
let currentLang = "EN";
teaserEl.innerText = teaserText[currentLang];

langSwitch.addEventListener("click", () => {
  currentLang = currentLang === "EN" ? "DE" : "EN";
  langSwitch.innerText = currentLang;
  teaserEl.innerText = teaserText[currentLang];
});





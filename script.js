let audio;

document.addEventListener("DOMContentLoaded", function() {
  audio = document.querySelector('audio');
  if (audio) audio.volume = 0.2;

  // Đảm bảo nhạc phát khi user click lần đầu
  document.body.addEventListener('click', () => {
    if (audio && audio.paused) audio.play();
  }, { once: true });
});

function toggleMore() {
  const moreInfo = document.getElementById('moreInfo');
  moreInfo.style.display = (moreInfo.style.display === 'none' || moreInfo.style.display === '') ? 'block' : 'none';
}

function toggleVolume() {
  if (!audio) return;
  const icon = document.getElementById('volumeIcon');
  if (audio.muted) {
    audio.muted = false;
    icon.classList.replace('fa-volume-mute', 'fa-volume-up');
  } else {
    audio.muted = true;
    icon.classList.replace('fa-volume-up', 'fa-volume-mute');
  }
}

// Chặn F12, Ctrl+Shift+I, Ctrl+U
document.onkeydown = function(e) {
  if (
    e.key === "F12" ||
    (e.ctrlKey && e.shiftKey && (e.key === "I" || e.key === "J" || e.key === "C")) ||
    (e.ctrlKey && e.key === "U")
  ) {
    return false;
  }
};

// Hiệu ứng glitch random tagline
const tagline = document.querySelector('.tagline');
const originalText = tagline.textContent;

function randomGlitchText(length) {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-={}[]|:;<>,.?/~`';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

setInterval(() => {
  tagline.textContent = randomGlitchText(originalText.length);
  setTimeout(() => {
    tagline.textContent = originalText;
  }, 1000);
}, 5000);
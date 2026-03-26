(function() {
  const music = document.getElementById("bg-music");
  if (!music) return;

  // Resume from saved position instantly before play
  const saved = sessionStorage.getItem("musicTime");
  if (saved) {
    music.currentTime = parseFloat(saved);
  }

  // Set volume to 0 first to avoid the glitch pop on load
  music.volume = 0;
  music.play().then(() => {
    // Fade in quickly to avoid pop
    let vol = 0;
    const fadeIn = setInterval(() => {
      vol = Math.min(1, vol + 0.1);
      music.volume = vol;
      if (vol >= 1) clearInterval(fadeIn);
    }, 30);
  }).catch(() => {
    music.volume = 1;
    const unlock = () => {
      music.play();
      document.removeEventListener("click", unlock);
      document.removeEventListener("keydown", unlock);
    };
    document.addEventListener("click", unlock);
    document.addEventListener("keydown", unlock);
  });

  // Save position frequently
  setInterval(() => {
    if (!music.paused) sessionStorage.setItem("musicTime", music.currentTime);
  }, 200);

  // Save position immediately before navigating away
  window.addEventListener("beforeunload", () => {
    sessionStorage.setItem("musicTime", music.currentTime);
  });
})();

// Persistent Background Music Player using the actual MP3
(function () {
  const toggleBtn = document.getElementById('music-toggle');
  const statusText = document.getElementById('music-status');
  const vinyl = document.getElementById('vinyl-disc');

  const audio = new Audio('assets/cant-help-falling-in-love.mp3');
  audio.loop = true;
  audio.volume = 0.7;

  let isPlaying = sessionStorage.getItem('alw_music_playing') === 'true';
  const savedTime = parseFloat(sessionStorage.getItem('alw_music_time') || '0');
  if (!isNaN(savedTime) && savedTime > 0) {
    audio.currentTime = savedTime;
  }

  // Save playback position periodically
  setInterval(() => {
    if (!audio.paused) {
      sessionStorage.setItem('alw_music_time', String(audio.currentTime));
    }
  }, 800);

  window.addEventListener('beforeunload', () => {
    sessionStorage.setItem('alw_music_time', String(audio.currentTime));
  });

  function updateUI() {
    if (toggleBtn) toggleBtn.textContent = isPlaying ? '❚❚' : '▶';
    if (statusText) statusText.textContent = isPlaying ? 'Playing: Elvis Presley 🤎' : 'Paused — Tap to play';
    if (vinyl) {
      if (isPlaying) vinyl.classList.add('playing');
      else vinyl.classList.remove('playing');
    }
  }

  function startMusic() {
    isPlaying = true;
    sessionStorage.setItem('alw_music_playing', 'true');
    audio.play().catch(() => {
      // Browser autoplay policy blocked until user gesture
      isPlaying = false;
      updateUI();
    });
    updateUI();
  }

  function stopMusic() {
    isPlaying = false;
    sessionStorage.setItem('alw_music_playing', 'false');
    audio.pause();
    updateUI();
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      if (isPlaying) stopMusic();
      else startMusic();
    });
  }

  window.startLittleWorldMusic = startMusic;

  // Resume automatically if user already started it on a previous page
  if (isPlaying) {
    audio.play().catch(() => {
      const resumeOnce = () => {
        if (sessionStorage.getItem('alw_music_playing') === 'true') {
          audio.play().catch(() => {});
        }
        window.removeEventListener('click', resumeOnce);
        window.removeEventListener('touchstart', resumeOnce);
      };
      window.addEventListener('click', resumeOnce);
      window.addEventListener('touchstart', resumeOnce);
    });
  }

  updateUI();
})();

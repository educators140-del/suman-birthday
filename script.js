/* ==========================================================================
   Suman's Birthday Website — Interactive Magic & Celebrations
   Created with love by Nadia Abbas
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     DOM Elements
     ------------------------------------------------------------------------ */
  const openingScreen = document.getElementById('opening-screen');
  const envelopeWrapper = document.getElementById('envelope-wrapper');
  const openSurpriseBtn = document.getElementById('open-surprise-btn');
  const mainContent = document.getElementById('main-content');
  const musicToggleBtn = document.getElementById('music-toggle');

  // Countdown elements
  const countdownGrid = document.getElementById('countdown-grid');
  const countdownCelebration = document.getElementById('countdown-celebration');
  const celebrationHeadline = document.getElementById('celebration-headline');
  const celebrationSubtext = document.getElementById('celebration-subtext');
  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMinutes = document.getElementById('cd-minutes');
  const cdSeconds = document.getElementById('cd-seconds');

  // Interactive Wishes elements
  const heartButtons = document.querySelectorAll('.float-heart-btn');
  const loveCounterEl = document.getElementById('love-counter');
  const wishTextEl = document.getElementById('wish-text');
  const moreLoveBtn = document.getElementById('more-love-btn');
  const secretMsgBtn = document.getElementById('secret-msg-btn');
  const secretMsgBox = document.getElementById('secret-message-box');

  // Birthday Cake elements
  const birthdayCake = document.getElementById('birthday-cake');
  const blowCandlesBtn = document.getElementById('blow-candles-btn');
  const wishGrantedMsg = document.getElementById('wish-granted-msg');

  // Final celebration button
  const celebrateAgainBtn = document.getElementById('celebrate-again-btn');

  // Ambient layers
  const petalsLayer = document.getElementById('petals-layer');
  const sparklesLayer = document.getElementById('sparkles-layer');
  const butterfliesLayer = document.getElementById('butterflies-layer');

  /* ------------------------------------------------------------------------
     1. Ambient Background Particles (Petals, Sparkles, Butterflies)
     ------------------------------------------------------------------------ */
  function createAmbientParticles() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    // Falling pastel petals
    const petalCount = window.innerWidth < 640 ? 14 : 24;
    for (let i = 0; i < petalCount; i += 1) {
      const petal = document.createElement('span');
      petal.className = 'petal';
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.animationDuration = `${8 + Math.random() * 9}s`;
      petal.style.animationDelay = `${-Math.random() * 14}s`;
      petal.style.setProperty('--sway', `${(Math.random() - 0.5) * 140}px`);
      const size = 10 + Math.random() * 9;
      petal.style.width = `${size}px`;
      petal.style.height = `${size * 1.3}px`;
      petalsLayer.appendChild(petal);
    }

    // Twinkling sparkles
    const sparkleChars = ['✦', '✧', '✨', '⋆'];
    const sparkleCount = window.innerWidth < 640 ? 18 : 30;
    for (let i = 0; i < sparkleCount; i += 1) {
      const dot = document.createElement('span');
      dot.className = 'sparkle-dot';
      dot.textContent = sparkleChars[i % sparkleChars.length];
      dot.style.left = `${Math.random() * 100}%`;
      dot.style.top = `${Math.random() * 100}%`;
      dot.style.fontSize = `${10 + Math.random() * 12}px`;
      dot.style.animationDuration = `${2.2 + Math.random() * 2.8}s`;
      dot.style.animationDelay = `${-Math.random() * 4}s`;
      sparklesLayer.appendChild(dot);
    }

    // Fluttering pastel butterflies
    const butterflyColors = [
      ['#ffb6d9', '#f472b6'],
      ['#dec2ff', '#a879ec'],
      ['#ffd2ea', '#d69eff']
    ];
    const butterflyCount = window.innerWidth < 640 ? 3 : 5;
    for (let i = 0; i < butterflyCount; i += 1) {
      const [wingLight, wingAccent] = butterflyColors[i % butterflyColors.length];
      const bf = document.createElement('div');
      bf.className = 'butterfly';
      bf.style.setProperty('--start-y', `${22 + Math.random() * 58}vh`);
      bf.style.animationDuration = `${16 + Math.random() * 10}s`;
      bf.style.animationDelay = `${-Math.random() * 18}s`;
      bf.innerHTML = `
        <svg viewBox="0 0 48 40" aria-hidden="true">
          <g class="wing-left">
            <path d="M23 20 C14 4, 2 8, 5 20 C2 28, 12 35, 23 24 Z" fill="${wingLight}" stroke="${wingAccent}" stroke-width="1.2"/>
          </g>
          <g class="wing-right">
            <path d="M25 20 C34 4, 46 8, 43 20 C46 28, 36 35, 25 24 Z" fill="${wingLight}" stroke="${wingAccent}" stroke-width="1.2"/>
          </g>
          <rect x="22.8" y="13" width="2.4" height="14" rx="1.2" fill="#784b8e"/>
        </svg>
      `;
      butterfliesLayer.appendChild(bf);
    }
  }

  /* ------------------------------------------------------------------------
     2. Confetti & Sparkle Burst Engine (Canvas)
     ------------------------------------------------------------------------ */
  const confettiCanvas = document.getElementById('confetti-canvas');
  const ctx = confettiCanvas.getContext('2d');
  let confettiPieces = [];
  let confettiFrameId = null;

  function resizeConfettiCanvas() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }

  window.addEventListener('resize', resizeConfettiCanvas);
  resizeConfettiCanvas();

  function launchConfetti(count = 110, originY = 0.35) {
    const colors = ['#ff85c0', '#ffb8dc', '#cfa8ff', '#a879ec', '#ffe39f', '#ffffff'];
    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3 + Math.random() * 8;
      confettiPieces.push({
        x: window.innerWidth * (0.2 + Math.random() * 0.6),
        y: window.innerHeight * originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4.5,
        size: 6 + Math.random() * 7,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10,
        alpha: 1,
        shape: Math.random() > 0.35 ? 'rect' : 'circle'
      });
    }

    if (!confettiFrameId) {
      confettiFrameId = requestAnimationFrame(updateConfetti);
    }
  }

  function updateConfetti() {
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

    confettiPieces = confettiPieces.filter((p) => p.alpha > 0.03 && p.y < confettiCanvas.height + 40);

    for (const p of confettiPieces) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.17; // gentle gravity
      p.vx *= 0.99;
      p.rotation += p.rotationSpeed;
      p.alpha -= 0.0055;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;

      if (p.shape === 'circle') {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.48, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66);
      }

      ctx.restore();
    }

    if (confettiPieces.length > 0) {
      confettiFrameId = requestAnimationFrame(updateConfetti);
    } else {
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      confettiFrameId = null;
    }
  }

  /* ------------------------------------------------------------------------
     3. Gentle Web Audio Music-Box Melody (No External Files, User-Triggered)
     ------------------------------------------------------------------------ */
  let audioCtx = null;
  let isMusicPlaying = false;
  let musicTimer = null;
  let noteIndex = 0;

  // Classic "Happy Birthday" melody in gentle music-box notes (frequencies in Hz)
  const melody = [
    { freq: 392.0, dur: 0.34 }, // G4
    { freq: 392.0, dur: 0.22 }, // G4
    { freq: 440.0, dur: 0.52 }, // A4
    { freq: 392.0, dur: 0.52 }, // G4
    { freq: 523.25, dur: 0.52 }, // C5
    { freq: 493.88, dur: 0.92 }, // B4

    { freq: 392.0, dur: 0.34 }, // G4
    { freq: 392.0, dur: 0.22 }, // G4
    { freq: 440.0, dur: 0.52 }, // A4
    { freq: 392.0, dur: 0.52 }, // G4
    { freq: 587.33, dur: 0.52 }, // D5
    { freq: 523.25, dur: 0.92 }, // C5

    { freq: 392.0, dur: 0.34 }, // G4
    { freq: 392.0, dur: 0.22 }, // G4
    { freq: 783.99, dur: 0.52 }, // G5
    { freq: 659.25, dur: 0.52 }, // E5
    { freq: 523.25, dur: 0.52 }, // C5
    { freq: 493.88, dur: 0.52 }, // B4
    { freq: 440.0, dur: 0.92 }, // A4

    { freq: 698.46, dur: 0.34 }, // F5
    { freq: 698.46, dur: 0.22 }, // F5
    { freq: 659.25, dur: 0.52 }, // E5
    { freq: 523.25, dur: 0.52 }, // C5
    { freq: 587.33, dur: 0.52 }, // D5
    { freq: 523.25, dur: 1.1 }  // C5
  ];

  function playMusicBoxNote(freq, duration) {
    if (!audioCtx || !isMusicPlaying) return;
    const now = audioCtx.currentTime;

    const osc = audioCtx.createOscillator();
    const overtone = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const overtoneGain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.09, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration + 0.35);

    overtoneGain.gain.setValueAtTime(0.0001, now);
    overtoneGain.gain.exponentialRampToValueAtTime(0.022, now + 0.02);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.7);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + duration + 0.4);
    overtone.stop(now + duration + 0.4);
  }

  function scheduleNextNote() {
    if (!isMusicPlaying) return;
    const step = melody[noteIndex];
    playMusicBoxNote(step.freq, step.dur);
    noteIndex = (noteIndex + 1) % melody.length;

    const pauseAfterPhrase = noteIndex === 0 ? 700 : 80;
    musicTimer = window.setTimeout(scheduleNextNote, step.dur * 1000 + pauseAfterPhrase);
  }

  function startMusic() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    if (isMusicPlaying) return;
    isMusicPlaying = true;
    updateMusicButtonUI();
    scheduleNextNote();
  }

  function stopMusic() {
    isMusicPlaying = false;
    if (musicTimer) {
      clearTimeout(musicTimer);
      musicTimer = null;
    }
    updateMusicButtonUI();
  }

  function updateMusicButtonUI() {
    const label = musicToggleBtn.querySelector('.music-label');
    musicToggleBtn.setAttribute('aria-pressed', String(isMusicPlaying));
    musicToggleBtn.classList.toggle('is-playing', isMusicPlaying);
    label.textContent = isMusicPlaying ? 'Music: On' : 'Music: Off';
  }

  musicToggleBtn.addEventListener('click', () => {
    if (isMusicPlaying) {
      stopMusic();
    } else {
      startMusic();
    }
  });

  /* ------------------------------------------------------------------------
     4. Opening Surprise Screen Interaction
     ------------------------------------------------------------------------ */
  let surpriseOpened = false;

  function openSurprise() {
    if (surpriseOpened) return;
    surpriseOpened = true;

    envelopeWrapper.classList.add('is-open');
    launchConfetti(130, 0.45);
    startMusic();

    window.setTimeout(() => {
      openingScreen.classList.add('fade-out');
      window.setTimeout(() => {
        openingScreen.classList.add('hidden');
        mainContent.classList.remove('hidden');
        mainContent.setAttribute('aria-hidden', 'false');
        musicToggleBtn.classList.remove('hidden');
        window.scrollTo({ top: 0, behavior: 'auto' });
        initScrollReveal();
        launchConfetti(90, 0.25);
      }, 650);
    }, 550);
  }

  openSurpriseBtn.addEventListener('click', openSurprise);
  envelopeWrapper.addEventListener('click', openSurprise);
  envelopeWrapper.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openSurprise();
    }
  });

  /* ------------------------------------------------------------------------
     5. Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const revealItems = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      revealItems.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    revealItems.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     6. Birthday Countdown to 7 December 2026
     ------------------------------------------------------------------------ */
  const TARGET_START = new Date(2026, 11, 7, 0, 0, 0, 0);        // 7 Dec 2026, 00:00:00 local
  const TARGET_END = new Date(2026, 11, 7, 23, 59, 59, 999);    // 7 Dec 2026, 23:59:59 local

  function padZero(num) {
    return String(num).padStart(2, '0');
  }

  function updateCountdown() {
    const now = new Date();

    if (now < TARGET_START) {
      const diffMs = TARGET_START.getTime() - now.getTime();
      const totalSeconds = Math.floor(diffMs / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      cdDays.textContent = padZero(days);
      cdHours.textContent = padZero(hours);
      cdMinutes.textContent = padZero(minutes);
      cdSeconds.textContent = padZero(seconds);

      countdownGrid.classList.remove('hidden');
      countdownCelebration.classList.add('hidden');
      return;
    }

    countdownGrid.classList.add('hidden');
    countdownCelebration.classList.remove('hidden');

    if (now <= TARGET_END) {
      celebrationHeadline.textContent = "It's Suman's Special Day! 🎉";
      celebrationSubtext.textContent =
        'Happy 7 December, Suman! Wishing you a birthday sparkling with love, joy, and all your favorite smiles!';
    } else {
      celebrationHeadline.textContent = "Celebrating Suman & Every Bright Day Ahead! 🎉💗";
      celebrationSubtext.textContent =
        '7 December 2026 was just the beginning—may your whole year stay filled with happiness, sweet surprises, and endless warmth from Nadia Abbas!';
    }
  }

  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  /* ------------------------------------------------------------------------
     7. Interactive Birthday Wishes & Floating Hearts
     ------------------------------------------------------------------------ */
  let loveCount = 0;
  let lastRandomWishIndex = -1;

  const cuteBirthdayMessages = [
    'Happy Birthday, Suman! May your smile always shine brighter than every star in the sky! 🌟💗',
    'You bring so much softness, kindness, and happiness wherever you go. Never change, Suman! 🌸',
    'Sending you a thousand pastel hugs and endless reasons to laugh today! 💕',
    'May every dream you quietly carry in your heart bloom into something magical! ✨💜',
    'You deserve gentle mornings, sweet surprises, and people who treasure you deeply! 🌷',
    'Here is to another year of glowing confidence, peace, and unforgettable smiles! 🎂💖',
    'No matter what comes next, Nadia is always cheering for your joy and success! 🩷✨',
    'Today the universe celebrates the gift of you, Suman! Keep shining! 👑💗'
  ];

  function spawnHeartBurst(x, y) {
    const emojis = ['💗', '💖', '💜', '✨', '🌸'];
    for (let i = 0; i < 5; i += 1) {
      const span = document.createElement('span');
      span.className = 'burst-heart';
      span.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      span.style.left = `${x}px`;
      span.style.top = `${y}px`;
      span.style.setProperty('--dx', `${(Math.random() - 0.5) * 90}px`);
      document.body.appendChild(span);
      window.setTimeout(() => span.remove(), 950);
    }
  }

  function setWishText(message) {
    wishTextEl.style.animation = 'none';
    // Trigger reflow so animation replays cleanly
    void wishTextEl.offsetWidth;
    wishTextEl.style.animation = 'wishFadeIn 0.35s ease';
    wishTextEl.textContent = message;
  }

  function incrementLoveCounter() {
    loveCount += 1;
    loveCounterEl.textContent = String(loveCount);
  }

  heartButtons.forEach((btn) => {
    btn.addEventListener('click', (event) => {
      const rect = btn.getBoundingClientRect();
      const x = event.clientX || rect.left + rect.width / 2;
      const y = event.clientY || rect.top + rect.height / 2;

      btn.classList.remove('popped');
      void btn.offsetWidth;
      btn.classList.add('popped');

      incrementLoveCounter();
      spawnHeartBurst(x, y);
      setWishText(btn.getAttribute('data-heart-msg'));
    });
  });

  moreLoveBtn.addEventListener('click', (event) => {
    const rect = moreLoveBtn.getBoundingClientRect();
    const x = event.clientX || rect.left + rect.width / 2;
    const y = event.clientY || rect.top + rect.height / 2;

    let nextIndex;
    do {
      nextIndex = Math.floor(Math.random() * cuteBirthdayMessages.length);
    } while (nextIndex === lastRandomWishIndex && cuteBirthdayMessages.length > 1);
    lastRandomWishIndex = nextIndex;

    incrementLoveCounter();
    spawnHeartBurst(x, y);
    setWishText(cuteBirthdayMessages[nextIndex]);
    launchConfetti(35, 0.6);
  });

  secretMsgBtn.addEventListener('click', () => {
    const isHidden = secretMsgBox.classList.contains('hidden');
    if (isHidden) {
      secretMsgBox.classList.remove('hidden');
      secretMsgBtn.setAttribute('aria-expanded', 'true');
      secretMsgBtn.querySelector('span').textContent = 'Hide Secret Message ✨';
      launchConfetti(60, 0.55);
    } else {
      secretMsgBox.classList.add('hidden');
      secretMsgBtn.setAttribute('aria-expanded', 'false');
      secretMsgBtn.querySelector('span').textContent = 'Click for a Secret Message ✨';
    }
  });

  /* ------------------------------------------------------------------------
     8. Birthday Cake Candles Blowing & Relighting
     ------------------------------------------------------------------------ */
  let candlesBlown = false;

  blowCandlesBtn.addEventListener('click', () => {
    candlesBlown = !candlesBlown;

    if (candlesBlown) {
      birthdayCake.classList.add('candles-blown');
      wishGrantedMsg.classList.remove('hidden');
      blowCandlesBtn.querySelector('span').textContent = 'Relight the Candles ✨';
      launchConfetti(140, 0.55);
    } else {
      birthdayCake.classList.remove('candles-blown');
      wishGrantedMsg.classList.add('hidden');
      blowCandlesBtn.querySelector('span').textContent = 'Make a Wish & Blow the Candles 🎂';
    }
  });

  /* ------------------------------------------------------------------------
     9. Final Confetti Button
     ------------------------------------------------------------------------ */
  celebrateAgainBtn.addEventListener('click', () => {
    launchConfetti(140, 0.45);
  });

  /* ------------------------------------------------------------------------
     Initialize Ambient Particles Immediately
     ------------------------------------------------------------------------ */
  createAmbientParticles();
})();

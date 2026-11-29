/* ============================================================
   DUMRI SHOW — Interactive Landing Page Logic
   - 45s Hero Video Storyboard Player (Mockumentary + 90s Ad)
   - Interactive "Would You Survive a SHOW?" Mini-Demo
   - 17-Card Filterable Vault + Zoom Modal
   - Direct-Sales Bundle & Indian Express Checkout Drawer
   ============================================================ */

const CARDS = [
  {
    id: 1, name: "Gold ₹20L", category: "money", badge: "+ MONEY",
    target: "CRASH-PROOF · PORTFOLIO",
    rule: "Money. Goes face up into your portfolio. Crashes can't touch Gold.",
    joke: "Your grandmother was right.",
    img: "assets/cards/Dumri_01_gold.png"
  },
  {
    id: 2, name: "Stocks ₹30L", category: "money", badge: "+ MONEY",
    target: "HIT BY MARKET CRASH · PORTFOLIO",
    rule: "Money. Goes face up into your portfolio. Market Crash wipes it.",
    joke: "Long-term investor since this morning.",
    img: "assets/cards/Dumri_02_stocks.png"
  },
  {
    id: 3, name: "Bitcoin ₹50L", category: "money", badge: "+ MONEY",
    target: "HIT BY CRYPTO CRASH · PORTFOLIO",
    rule: "Money. Goes face up into your portfolio. Crypto Crash wipes it.",
    joke: "To the moon. Or the floor.",
    img: "assets/cards/Dumri_03_bitcoin.png"
  },
  {
    id: 4, name: "Dumri Reserve", category: "defence", badge: "🛡 ANY TIME",
    target: "WHEN A CARD HITS YOU",
    rule: "Stop any card played on you. Nobody is hit. Even works on a SHOW. Not Recession.",
    joke: "Ready a day before it's due.",
    img: "assets/cards/Dumri_04_dumri-reserve.png"
  },
  {
    id: 5, name: "Revenge", category: "defence", badge: "🛡 ANY TIME",
    target: "⚡ WHEN A CARD HITS YOU",
    rule: "Throw any card aimed at you back at its sender. On Takeover or Objection, it just cancels it.",
    joke: "You started it.",
    img: "assets/cards/Dumri_05_revenge.png"
  },
  {
    id: 6, name: "Objection", category: "defence", badge: "⚡ SHOW ONLY",
    target: "⚡ ON THE SHOW CALLER",
    rule: "Someone shouts SHOW? Play this: their SHOW fails. Only works on a SHOW.",
    joke: "Not so fast.",
    img: "assets/cards/Dumri_06_objection.png"
  },
  {
    id: 7, name: "IT Raid", category: "attack", badge: "− ATTACK",
    target: "1 PLAYER · ⚡ CAN BE PLAYED ON A SHOW",
    rule: "A player's biggest money card goes to the discard pile.",
    joke: "Undisclosed income detected.",
    img: "assets/cards/Dumri_07_it-raid.png"
  },
  {
    id: 8, name: "Crypto Crash", category: "attack", badge: "− ATTACK",
    target: "1 PLAYER · ⚡ CAN BE PLAYED ON A SHOW",
    rule: "A player loses all their Bitcoin.",
    joke: "HODL harder.",
    img: "assets/cards/Dumri_08_crypto-crash.png"
  },
  {
    id: 9, name: "Market Crash", category: "attack", badge: "− ATTACK",
    target: "1 PLAYER · ⚡ CAN BE PLAYED ON A SHOW",
    rule: "A player loses all their Stocks.",
    joke: "Buy the dip? You are the dip.",
    img: "assets/cards/Dumri_09_market-crash.png"
  },
  {
    id: 10, name: "Steal", category: "grab", badge: "✋ GRAB",
    target: "1 PLAYER",
    rule: "Take a player's biggest money card into your portfolio.",
    joke: "Diversify. Into their wallet.",
    img: "assets/cards/Dumri_10_steal.png"
  },
  {
    id: 11, name: "Scam Call", category: "grab", badge: "✋ GRAB",
    target: "1 PLAYER",
    rule: "Take a random card from a player's hand into yours.",
    joke: "Sir, your OTP please.",
    img: "assets/cards/Dumri_11_scam-call.png"
  },
  {
    id: 12, name: "Pay Me", category: "grab", badge: "✋ GRAB",
    target: "1 PLAYER",
    rule: "A player pays ₹30L into your portfolio. They choose the cards. No change.",
    joke: "Send it. Now.",
    img: "assets/cards/Dumri_12_pay-me.png"
  },
  {
    id: 13, name: "EMI Due", category: "attack", badge: "− ATTACK",
    target: "1 PLAYER",
    rule: "A player pays ₹40L to the bank (discard pile). They choose the cards. No change.",
    joke: "Don't let it bounce.",
    img: "assets/cards/Dumri_13_emi-due.png"
  },
  {
    id: 14, name: "Recession", category: "attack", badge: "− ATTACK",
    target: "ALL RICHER",
    rule: "Everyone richer than you loses their biggest money card. Nothing can stop or bounce it.",
    joke: "Nobody saw it coming.",
    img: "assets/cards/Dumri_14_recession.png"
  },
  {
    id: 15, name: "Takeover", category: "grab", badge: "✋ GRAB",
    target: "1 PLAYER",
    rule: "Swap your whole portfolio with a player's. You can't call SHOW this turn.",
    joke: "Under new management.",
    img: "assets/cards/Dumri_15_takeover.png"
  },
  {
    id: 16, name: "Bailout", category: "turn", badge: "★ YOUR TURN",
    target: "YOU",
    rule: "At most one player poorer than you? Take the richest player's biggest money card. If not, draw 2.",
    joke: "Too broke to fail.",
    img: "assets/cards/Dumri_16_bailout.png"
  },
  {
    id: 17, name: "All-In", category: "turn", badge: "★ YOUR TURN",
    target: "YOU",
    rule: "Flip draw-pile cards one by one. Money goes into your portfolio. Stop any time. A 2nd non-money card? Discard all you flipped.",
    joke: "9 out of 10 traders lose. Not you, surely.",
    img: "assets/cards/Dumri_17_all-in.png"
  }
];

/* ---------- 45s HERO VIDEO SCRIPTS DATA ---------- */
const VIDEO_SCRIPTS = {
  mockumentary: {
    badge: "● MOCKUMENTARY CUT · THE FRIDAY APPRAISAL",
    beats: [
      {
        start: 0, end: 7,
        speaker: "ROHAN (26 · STILL IN OFFICE LANYARD)",
        dialogue: "“We used to play UNO on Fridays. Then we got jobs, EMIs, and trust issues. So we switched to Dumri Show.”",
        stamp: "BYE UNO. HELLO CHAOS.",
        img: "assets/cards/Dumri_18_card-back.png",
        direction: "Handheld whip-pan across living room chaos → cut to deadpan talking-head interview on sofa."
      },
      {
        start: 7, end: 16,
        speaker: "PRIYA (25 · PORTFOLIO FLEXING)",
        dialogue: "“Simple game. Stack the richest portfolio on the table — Gold, Stocks, Bitcoin. Just like real life, except here I actually have ₹200 Lakhs.”",
        stamp: "+₹20L · +₹30L · +₹50L",
        img: "assets/cards/Dumri_03_bitcoin.png",
        direction: "Overhead close-up of hands slapping Gold, Stocks & Bitcoin face-up on the coffee table."
      },
      {
        start: 16, end: 27,
        speaker: "VIKRAM (27 · VISIBLY TRAUMATISED)",
        dialogue: "“My own roommate hit me with a Market Crash AND an IT Raid on the same turn. HR won't even take my complaint.”",
        stamp: "SEIZED! · OTP PLEASE!",
        img: "assets/cards/Dumri_07_it-raid.png",
        direction: "Rapid montage of EMI Due, Scam Call ('Sir, your OTP please') & IT Raid slapping down."
      },
      {
        start: 27, end: 39,
        speaker: "KABIR (POOREST PLAYER, SIPPING CHAI)",
        dialogue: "“Priya shouted SHOW! Everyone piled on with Crypto Crash and Objection. She handed me her ₹50L Bitcoin. Honestly? Best appraisal all year.”",
        stamp: "⚡ SHOUT SHOW! → WRONG SHOW!",
        img: "assets/cards/Dumri_06_objection.png",
        direction: "Priya jumps up shouting SHOW! Friend blocks with Reserve, next slams Objection. Kabir smiles sipping chai."
      },
      {
        start: 39, end: 45,
        speaker: "ROHAN (VOICEOVER · PACKSHOT)",
        dialogue: "“Dumri Show. Get rich. Shout SHOW. Order yours before your friends do.”",
        stamp: "DUMRI SHOW · ORDER NOW",
        img: "assets/cards/Dumri_18_card-back.png",
        direction: "Clean top-down fan of 108 cards + marquee title card + COD & UPI CTA."
      }
    ]
  },
  nineties: {
    badge: "📺 90s TV AD PARODY · VHS STEREO",
    beats: [
      {
        start: 0, end: 8,
        speaker: "BOOMING 90s ANNOUNCER (B&W FOOTAGE)",
        dialogue: "“Kya aapke house parties bhi ho gaye hain... BORING?! Same old cards?! ZERO drama?!”",
        stamp: "❌ BORING FRIDAYS!",
        img: "assets/cards/Dumri_18_card-back.png",
        direction: "Grainy black-and-white infomercial fail: four friends sighing over a sad deck, spilling chips in slow-mo."
      },
      {
        start: 8, end: 15,
        speaker: "BOOMING 90s ANNOUNCER (EXPLOSION INTO COLOR!)",
        dialogue: "“PRESENTING... DUMRI SHOW!! India's #1 Paisa-Vasool, Friendship-Breaking, Portfolio-Making Card Game!!”",
        stamp: "⚡ DUMRI SHOW!!",
        img: "assets/cards/Dumri_01_gold.png",
        direction: "Cheesy CGI lightning shatters B&W into red-and-yellow sunbursts. Friends gasp in exaggerated 90s awe."
      },
      {
        start: 15, end: 26,
        speaker: "ANNOUNCER + VILLAIN FRIEND (DUTCH ANGLES)",
        dialogue: "“Stack GOLD, STOCKS & BITCOIN! Phir apne doston ko barbaad karo with EMI DUE & SCAM CALL! — ‘Sir, your OTP please! MUAHAHAHA!’”",
        stamp: "KARATE CHOP! ₹50 LAKH!",
        img: "assets/cards/Dumri_11_scam-call.png",
        direction: "Extreme Dutch angles, karate-chop card slams, friend lowers sunglasses throwing Scam Call like a ninja star."
      },
      {
        start: 26, end: 37,
        speaker: "SOAP-OPERA TRIPLE ZOOM CLIMAX",
        dialogue: "“‘SHOOOOW!!’ — PAR RUKO!! Har player ko milega EK LAST ATTACK!! Survive the chaos — AND YOU WIN!!”",
        stamp: "DHOOM-TANA! OBJECTION!",
        img: "assets/cards/Dumri_05_revenge.png",
        direction: "Woman leaps on sofa shouting SHOW! Classic Indian TV serial triple-zoom on 3 shocked faces + anime trap-card Objection!"
      },
      {
        start: 37, end: 45,
        speaker: "90s STARBURST OFFER + 1.8x FAST DISCLAIMER",
        dialogue: "“108 Cards! 3–7 Players! Zero real paisa lost! Order now! (Fast VO: Friendships damaged are not covered by Dumri Reserve.)”",
        stamp: "₹799 · FREE SHIPPING!",
        img: "assets/cards/Dumri_18_card-back.png",
        direction: "Spinning 90s starburst price tag, 108 cards fanning out, friends freeze-frame mid-high-five with cheesy thumbs up."
      }
    ]
  }
};

/* ---------- 1. HERO VIDEO & 45s STORYBOARD CONTROLLER ---------- */
let currentScriptKey = "video";
let previewSeconds = 0;
let previewTimer = null;

const videoStage = document.getElementById("videoStage");
const heroVideoEl = document.getElementById("heroVideoEl");
const videoMuteBtn = document.getElementById("videoMuteBtn");
const stageBadge = document.getElementById("stageBadge");
const stageTimer = document.getElementById("stageTimer");
const stageCardImg = document.getElementById("stageCardImg");
const stageStamp = document.getElementById("stageStamp");
const stageSpeaker = document.getElementById("stageSpeaker");
const stageDialogue = document.getElementById("stageDialogue");
const playOverlayBtn = document.getElementById("playPreviewBtn");
const togglePlayBtn = document.getElementById("togglePlayBtn");
const progressFill = document.getElementById("videoProgressFill");

function formatSec(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  const m = String(Math.floor(s / 60)).padStart(2, "0");
  const r = String(s % 60).padStart(2, "0");
  return `${m}:${r}`;
}

function updateMuteUi() {
  if (!heroVideoEl || !videoMuteBtn) return;
  videoMuteBtn.textContent = heroVideoEl.muted ? "🔇 Tap for Sound" : "🔊 Sound On";
  videoMuteBtn.setAttribute("aria-label", heroVideoEl.muted ? "Unmute video" : "Mute video");
}

function renderVideoFrame(sec) {
  if (currentScriptKey === "video") {
    videoStage.classList.add("is-video-mode");
    videoStage.dataset.theme = "nineties";
    stageBadge.textContent = "📺 90s TV AD";
    const dur = heroVideoEl && isFinite(heroVideoEl.duration) && heroVideoEl.duration > 0 ? heroVideoEl.duration : 45;
    const cur = heroVideoEl ? heroVideoEl.currentTime : 0;
    stageTimer.textContent = `${formatSec(cur)} / ${formatSec(dur)}`;
    progressFill.style.width = `${Math.min(100, (cur / dur) * 100)}%`;
    return;
  }
  videoStage.classList.remove("is-video-mode");
  const script = VIDEO_SCRIPTS[currentScriptKey];
  const beat = script.beats.find(b => sec >= b.start && sec < b.end) || script.beats[script.beats.length - 1];
  videoStage.dataset.theme = currentScriptKey;
  stageBadge.textContent = script.badge;
  const mm = String(Math.floor(sec)).padStart(2, "0");
  stageTimer.textContent = `00:${mm} / 00:45`;
  stageSpeaker.textContent = beat.speaker;
  stageDialogue.textContent = beat.dialogue;
  stageStamp.textContent = beat.stamp;
  if (!stageCardImg.src.endsWith(beat.img)) {
    stageCardImg.src = beat.img;
    stageCardImg.style.transform = "scale(1.06) rotate(-2deg)";
    setTimeout(() => (stageCardImg.style.transform = "scale(1) rotate(0deg)"), 220);
  }
  progressFill.style.width = `${Math.min(100, (sec / 45) * 100)}%`;
}

function startPreview() {
  if (currentScriptKey === "video" && heroVideoEl) {
    playOverlayBtn.classList.add("hidden");
    heroVideoEl.play().catch(() => {});
    togglePlayBtn.textContent = "❚❚ Pause";
    return;
  }
  playOverlayBtn.classList.add("hidden");
  togglePlayBtn.textContent = "❚❚ Pause";
  if (previewSeconds >= 45) previewSeconds = 0;
  clearInterval(previewTimer);
  previewTimer = setInterval(() => {
    previewSeconds += 0.5;
    if (previewSeconds >= 45) {
      previewSeconds = 45;
      renderVideoFrame(45);
      pausePreview(true);
      return;
    }
    renderVideoFrame(previewSeconds);
  }, 500);
}

function pausePreview(ended = false) {
  if (currentScriptKey === "video" && heroVideoEl) {
    heroVideoEl.pause();
    togglePlayBtn.textContent = "▶ Play";
    playOverlayBtn.classList.remove("hidden");
    return;
  }
  clearInterval(previewTimer);
  previewTimer = null;
  togglePlayBtn.textContent = ended ? "↻ Replay" : "▶ Play";
  if (ended) playOverlayBtn.classList.remove("hidden");
}

if (heroVideoEl) {
  heroVideoEl.addEventListener("loadedmetadata", () => {
    if (currentScriptKey === "video") renderVideoFrame(heroVideoEl.currentTime);
  });
  heroVideoEl.addEventListener("timeupdate", () => {
    if (currentScriptKey === "video") renderVideoFrame(heroVideoEl.currentTime);
  });
  heroVideoEl.addEventListener("play", () => {
    if (currentScriptKey === "video") {
      togglePlayBtn.textContent = "❚❚ Pause";
      playOverlayBtn.classList.add("hidden");
    }
  });
  heroVideoEl.addEventListener("pause", () => {
    if (currentScriptKey === "video") {
      togglePlayBtn.textContent = "▶ Play";
      playOverlayBtn.classList.remove("hidden");
    }
  });
  heroVideoEl.addEventListener("ended", () => {
    if (currentScriptKey === "video") {
      heroVideoEl.currentTime = 0;
      heroVideoEl.load();
      togglePlayBtn.textContent = "↻ Replay";
      playOverlayBtn.classList.remove("hidden");
      renderVideoFrame(0);
    }
  });
  heroVideoEl.addEventListener("click", () => {
    if (heroVideoEl.paused) startPreview();
    else pausePreview();
  });
}

if (videoMuteBtn && heroVideoEl) {
  videoMuteBtn.addEventListener("click", e => {
    e.stopPropagation();
    heroVideoEl.muted = !heroVideoEl.muted;
    if (!heroVideoEl.muted && heroVideoEl.paused) {
      heroVideoEl.play().catch(() => {});
    }
    updateMuteUi();
  });
  updateMuteUi();
}

playOverlayBtn.addEventListener("click", startPreview);
togglePlayBtn.addEventListener("click", () => {
  if (currentScriptKey === "video" && heroVideoEl) {
    heroVideoEl.paused ? startPreview() : pausePreview();
  } else {
    previewTimer ? pausePreview() : startPreview();
  }
});

document.getElementById("heroWatchBtn").addEventListener("click", () => {
  document.getElementById("heroVideoBox").scrollIntoView({ behavior: "smooth", block: "center" });
  if (currentScriptKey === "video" && heroVideoEl) {
    heroVideoEl.muted = false;
    updateMuteUi();
  }
  startPreview();
});

document.querySelectorAll(".video-mode-tabs .mode-tab").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".video-mode-tabs .mode-tab").forEach(b => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    clearInterval(previewTimer);
    previewTimer = null;
    currentScriptKey = btn.dataset.script;
    previewSeconds = 0;

    if (currentScriptKey === "video" && heroVideoEl) {
      renderVideoFrame(0);
      startPreview();
    } else {
      if (heroVideoEl) heroVideoEl.pause();
      playOverlayBtn.classList.remove("hidden");
      togglePlayBtn.textContent = "▶ Play";
      renderVideoFrame(0);
    }
  });
});

document.getElementById("videoProgressTrack").addEventListener("click", e => {
  const rect = e.currentTarget.getBoundingClientRect();
  const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  if (currentScriptKey === "video" && heroVideoEl && isFinite(heroVideoEl.duration)) {
    heroVideoEl.currentTime = ratio * heroVideoEl.duration;
    renderVideoFrame(heroVideoEl.currentTime);
    return;
  }
  previewSeconds = Math.round(ratio * 45);
  renderVideoFrame(previewSeconds);
});

renderVideoFrame(0);

/* ---------- 2. FULL SCRIPTS MODAL ---------- */
const scriptsModal = document.getElementById("scriptsModal");
const scriptModalBody = document.getElementById("scriptModalBody");

function renderScriptModal(key) {
  const s = VIDEO_SCRIPTS[key];
  scriptModalBody.innerHTML = s.beats.map(b => `
    <div class="script-beat">
      <div class="script-beat-head">00:${String(b.start).padStart(2, "0")} – 00:${String(b.end).padStart(2, "0")} · ${b.speaker}</div>
      <p style="margin:0 0 6px;"><strong>Dialogue:</strong> ${b.dialogue}</p>
      <p style="margin:0; font-size:0.85rem; color:#5A5152;"><strong>Visual / Camera:</strong> ${b.direction}</p>
    </div>
  `).join("");
}

function openScriptsModal() {
  renderScriptModal(currentScriptKey);
  document.querySelectorAll("[data-modal-script]").forEach(b => {
    b.classList.toggle("active", b.dataset.modalScript === currentScriptKey);
  });
  scriptsModal.hidden = false;
}

document.getElementById("openScriptsModalBtn").addEventListener("click", openScriptsModal);
document.getElementById("footerScriptsBtn").addEventListener("click", openScriptsModal);

document.querySelectorAll("[data-modal-script]").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-modal-script]").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderScriptModal(btn.dataset.modalScript);
  });
});

/* ---------- 3. INTERACTIVE "WOULD YOU SURVIVE A SHOW?" SIMULATOR ---------- */
const simPortfolioVal = document.getElementById("simPortfolioVal");
const simMessage = document.getElementById("simMessage");
const simIncoming = document.getElementById("simIncoming");
const simAttackImg = document.getElementById("simAttackImg");
const simActions = document.getElementById("simActions");
const simCards = () => Array.from(document.querySelectorAll("#simYourCards .sim-mini-card"));

const SHOW_ATTACKS = [
  {
    name: "IT RAID",
    img: "assets/cards/Dumri_07_it-raid.png",
    desc: "Rival on your left slams <strong>IT RAID</strong>! Your biggest card (Bitcoin ₹50L) is about to be seized.",
    damage: () => {
      const btc = simCards().find(c => c.dataset.type === "bitcoin" && !c.classList.contains("wiped"));
      if (btc) btc.classList.add("wiped");
      return 150;
    }
  },
  {
    name: "CRYPTO CRASH",
    img: "assets/cards/Dumri_08_crypto-crash.png",
    desc: "Rival smirks and plays <strong>CRYPTO CRASH</strong>! All ₹100L of your Bitcoin is about to evaporate.",
    damage: () => {
      simCards().filter(c => c.dataset.type === "bitcoin").forEach(c => c.classList.add("wiped"));
      return 100;
    }
  },
  {
    name: "OBJECTION!",
    img: "assets/cards/Dumri_06_objection.png",
    desc: "The quietest player slams <strong>OBJECTION!</strong> Your SHOW fails immediately unless you block it.",
    damage: () => 200,
    autoFail: true
  }
];

let activeAttack = null;

function resetSim() {
  simCards().forEach(c => c.classList.remove("wiped"));
  simPortfolioVal.textContent = "₹200L";
  simIncoming.hidden = true;
  simMessage.innerHTML = "You're the richest at ₹200L! Hit the button below to shout <strong>SHOW!</strong>";
  simActions.innerHTML = `<button class="btn btn-yellow btn-lg" id="simShoutBtn">⚡ SHOUT SHOW!</button>`;
  document.getElementById("simShoutBtn").addEventListener("click", triggerShow);
}

function triggerShow() {
  activeAttack = SHOW_ATTACKS[Math.floor(Math.random() * SHOW_ATTACKS.length)];
  simAttackImg.src = activeAttack.img;
  simIncoming.hidden = false;
  simMessage.innerHTML = `<strong>⚡ INCOMING ON YOUR SHOW!</strong><br>${activeAttack.desc}`;
  simActions.innerHTML = `
    <button class="btn btn-yellow" id="defReserve">🛡 Play Dumri Reserve</button>
    <button class="btn btn-cream" id="defRevenge">↩ Play Revenge</button>
    <button class="btn btn-dark" id="defTake">😬 No Defence (Take Hit)</button>
  `;
  document.getElementById("defReserve").addEventListener("click", () => resolveShow("reserve"));
  document.getElementById("defRevenge").addEventListener("click", () => resolveShow("revenge"));
  document.getElementById("defTake").addEventListener("click", () => resolveShow("take"));
}

function resolveShow(choice) {
  if (choice === "reserve") {
    simMessage.innerHTML = `🎉 <strong>BLOCKED WITH DUMRI RESERVE!</strong> Nobody is hit. You're still the richest at <strong>₹200L</strong> — <strong>YOU WIN THE TABLE!</strong>`;
  } else if (choice === "revenge") {
    const extra = activeAttack.autoFail
      ? "Objection is cancelled!"
      : `${activeAttack.name} bounces straight back at your rival!`;
    simMessage.innerHTML = `🔥 <strong>REVENGE PLAYED!</strong> ${extra} You stay richest at <strong>₹200L</strong> — <strong>YOU WIN!</strong>`;
  } else {
    const newVal = activeAttack.damage();
    simPortfolioVal.textContent = `₹${newVal}L`;
    simMessage.innerHTML = `💀 <strong>WRONG SHOW!</strong> ${activeAttack.autoFail ? "Objection killed your SHOW." : `You dropped to ₹${newVal}L (below your ₹170L rival).`} Hand your biggest money card to the poorest player — the game goes on!`;
  }
  simActions.innerHTML = `
    <button class="btn btn-yellow" id="simReplayBtn">↻ Try Another SHOW!</button>
    <button class="btn btn-cream" data-add-pack="solo">Play For Real — ₹799</button>
  `;
  document.getElementById("simReplayBtn").addEventListener("click", resetSim);
  bindOrderButtons(simActions);
}

document.getElementById("simShoutBtn").addEventListener("click", triggerShow);

/* ---------- 4. 17-CARD VAULT & ZOOM MODAL ---------- */
const vaultGrid = document.getElementById("cardsVaultGrid");
const cardModal = document.getElementById("cardModal");

function renderVault(filter = "all") {
  const list = filter === "all" ? CARDS : CARDS.filter(c => c.category === filter);
  vaultGrid.innerHTML = list.map(card => `
    <button class="vault-card" data-card-id="${card.id}" aria-label="Inspect ${card.name}">
      <img src="${card.img}" alt="${card.name} card" loading="lazy" />
      <div class="vault-card-meta">
        <span class="vault-card-name">${card.name}</span>
        <span class="vault-card-tag">${card.badge}</span>
      </div>
    </button>
  `).join("");

  vaultGrid.querySelectorAll(".vault-card").forEach(btn => {
    btn.addEventListener("click", () => {
      const card = CARDS.find(c => c.id === Number(btn.dataset.cardId));
      if (!card) return;
      document.getElementById("cardModalImg").src = card.img;
      document.getElementById("cardModalImg").alt = card.name;
      document.getElementById("cardModalCategory").textContent = card.badge;
      document.getElementById("cardModalTitle").textContent = card.name;
      document.getElementById("cardModalTarget").textContent = card.target;
      document.getElementById("cardModalRule").textContent = card.rule;
      document.getElementById("cardModalJoke").textContent = `“${card.joke}”`;
      cardModal.hidden = false;
    });
  });
}

document.querySelectorAll(".filter-pill").forEach(pill => {
  pill.addEventListener("click", () => {
    document.querySelectorAll(".filter-pill").forEach(p => p.classList.remove("active"));
    pill.classList.add("active");
    renderVault(pill.dataset.filter);
  });
});

renderVault("all");

/* ---------- 5. DIRECT-SALES CART DRAWER ---------- */
const PACKS = {
  solo: { label: "1 Deck · Solo Host", price: 799 },
  duo: { label: "2 Decks · Duo Pack", price: 1399 },
  squad: { label: "3 Decks · Squad 3-Pack", price: 1999 }
};

let selectedPack = "solo";
let packQty = 1;

const cartDrawer = document.getElementById("cartDrawer");
const navCartCount = document.getElementById("navCartCount");
const qtyValue = document.getElementById("qtyValue");
const sumSubtotal = document.getElementById("sumSubtotal");
const sumTotal = document.getElementById("sumTotal");
const upiDiscountRow = document.getElementById("upiDiscountRow");
const checkoutForm = document.getElementById("checkoutForm");
const orderConfirmed = document.getElementById("orderConfirmed");

function updateCartUI() {
  const pack = PACKS[selectedPack];
  const subtotal = pack.price * packQty;
  const isUpi = document.querySelector('input[name="payMethod"]:checked')?.value === "upi";
  const discount = isUpi ? 50 : 0;
  const total = subtotal - discount;

  qtyValue.textContent = packQty;
  navCartCount.textContent = packQty;
  sumSubtotal.textContent = `₹${subtotal.toLocaleString("en-IN")}`;
  upiDiscountRow.hidden = !isUpi;
  sumTotal.textContent = `₹${total.toLocaleString("en-IN")}`;

  document.querySelectorAll(".drawer-pack-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.selectPack === selectedPack);
  });
}

function openCart(packKey = selectedPack) {
  if (packKey && PACKS[packKey]) selectedPack = packKey;
  checkoutForm.hidden = false;
  orderConfirmed.hidden = true;
  updateCartUI();
  cartDrawer.hidden = false;
}

function bindOrderButtons(root = document) {
  root.querySelectorAll("[data-add-pack], [data-open-cart]").forEach(btn => {
    btn.addEventListener("click", () => {
      const pack = btn.dataset.addPack || btn.dataset.openCart || "solo";
      openCart(pack);
    });
  });
}

bindOrderButtons();

document.getElementById("openCartIcon").addEventListener("click", () => openCart());
document.getElementById("closeCartBtn").addEventListener("click", () => (cartDrawer.hidden = true));

cartDrawer.addEventListener("click", e => {
  if (e.target === cartDrawer) cartDrawer.hidden = true;
});

document.querySelectorAll(".drawer-pack-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    selectedPack = btn.dataset.selectPack;
    updateCartUI();
  });
});

document.getElementById("qtyMinus").addEventListener("click", () => {
  if (packQty > 1) { packQty--; updateCartUI(); }
});

document.getElementById("qtyPlus").addEventListener("click", () => {
  if (packQty < 10) { packQty++; updateCartUI(); }
});

document.querySelectorAll('input[name="payMethod"]').forEach(radio => {
  radio.addEventListener("change", updateCartUI);
});

checkoutForm.addEventListener("submit", e => {
  e.preventDefault();
  const data = new FormData(checkoutForm);
  const pack = PACKS[selectedPack];
  const method = data.get("payMethod") === "upi" ? "UPI / Online" : "Cash on Delivery (COD)";
  document.getElementById("confirmSummary").innerHTML =
    `<strong>${data.get("name")}</strong>, your order for <strong>${packQty}× ${pack.label}</strong> (${sumTotal.textContent} via ${method}) to <strong>${data.get("city")} (${data.get("pincode")})</strong> is ready!`;
  checkoutForm.hidden = true;
  orderConfirmed.hidden = false;
});

document.getElementById("resetOrderBtn").addEventListener("click", () => {
  cartDrawer.hidden = true;
  checkoutForm.reset();
});

/* ---------- 6. MODALS CLOSE + STICKY BUY BAR ---------- */
document.querySelectorAll("[data-close-modal]").forEach(btn => {
  btn.addEventListener("click", () => {
    const id = btn.dataset.closeModal;
    document.getElementById(id).hidden = true;
  });
});

[cardModal, scriptsModal].forEach(modal => {
  modal.addEventListener("click", e => {
    if (e.target === modal) modal.hidden = true;
  });
});

const stickyBuyBar = document.getElementById("stickyBuyBar");
window.addEventListener("scroll", () => {
  const show = window.scrollY > 560;
  stickyBuyBar.classList.toggle("visible", show);
  stickyBuyBar.setAttribute("aria-hidden", String(!show));
}, { passive: true });

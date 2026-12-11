
      const BG_IMAGES = {
        menu: "",
        day: "assets/bg-day.jpg",
        night:
          "assets/bg-night.jpg",
        cnas: "assets/bg-cnas.jpg",
        xmas: "assets/bg-xmas.jpg",
      };

      const ENGINEER_CURSOR_SRC =
        "assets/cursor-engineer.png";
      const ENGINEER_XMAS_SRC =
        "assets/cursor-engineer-xmas.png";

      const engineerCursorImg = new Image();
      let engineerCursorReady = false;
      engineerCursorImg.onload = () => {
        engineerCursorReady = true;
      };
      engineerCursorImg.src = ENGINEER_CURSOR_SRC;

      const engineerXmasImg = new Image();
      let engineerXmasReady = false;
      engineerXmasImg.onload = () => {
        engineerXmasReady = true;
      };
      engineerXmasImg.src = ENGINEER_XMAS_SRC;

      const BG_IMAGE_CACHE = Object.fromEntries(
        Object.entries(BG_IMAGES).map(([key, source]) => {
          if (!source.trim()) return [key, null];
          const image = new Image();
          image.addEventListener(
            "error",
            () => console.warn(`Could not load the ${key} background image.`),
            { once: true },
          );
          image.src = source;
          return [key, image];
        }),
      );
      const BG_MODE_KEYS = {
        easy: "night",
        normal: "day",
        hard: "cnas",
        christmas: "xmas",
      };
      function applyMenuBackground(image) {
        if (!image || !image.naturalWidth) return;
        const menu = document.getElementById("titleScreen");
        const imageLayer = `url("${image.src}")`;
        menu.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.12), rgba(0, 0, 0, 0.12)), ${imageLayer}`;
        menu.style.backgroundSize = "cover";
        menu.style.backgroundPosition = "center";
        menu.style.backgroundRepeat = "no-repeat";
        document.body.style.backgroundImage = imageLayer;
      }
      const menuBackgroundImage = BG_IMAGE_CACHE.day || BG_IMAGE_CACHE.menu;
      if (menuBackgroundImage) {
        if (menuBackgroundImage.complete)
          applyMenuBackground(menuBackgroundImage);
        else
          menuBackgroundImage.addEventListener(
            "load",
            () => applyMenuBackground(menuBackgroundImage),
            { once: true },
          );
      }

      const CONFIG = { gameDuration: 60 };
      const DIFFICULTIES = {
        easy: {
          fallSpeed: 1.45,
          fallSpeedVariation: 1.05,
          spawnInterval: 800,
          minimumSpawnInterval: 450,
          spawnAcceleration: 4,
          nightDrops: {
            frigarui: { firstIn: 2.5, interval: 16 },
            palinca: { minInterval: 15, maxInterval: 20 },
            prodHotfix: { firstIn: 8, interval: 18 },
          },
          nightCadenceBoost: 1.22,
          nightLighting: {
            earlyAlpha: 0.58,
            middleAlpha: 0.78,
            finalAlpha: 0.72,
            clearVisionAlpha: 0.14,
            lanternRadius: 118,
            ambientRadius: 72,
          },
          background: {
            sky: ["#061124", "#0f172a", "#020617"],
            hill: "#0f172a",
            glow: "rgba(251, 146, 60, 0.18)",
            orb: "rgba(226, 232, 240, 0.88)",
            store: "#1e293b",
            sign: "#34d399",
            stars: true,
          },
        },
        normal: {
          fallSpeed: 1.6,
          fallSpeedVariation: 1.2,
          spawnInterval: 700,
          minimumSpawnInterval: 300,
          spawnAcceleration: 5,
          shiftDrops: {
            firstIn: 1.5,
            interval: 8,
            kinds: ["greenPipeline", "chocolateCake"],
          },
          background: {
            sky: ["#1d4ed8", "#3b82f6", "#93c5fd"],
            hill: "#1e4620",
            glow: "rgba(255, 220, 96, 0.28)",
            orb: "rgba(255, 218, 91, 0.98)",
            store: "#1e293b",
            sign: "#4ade80",
            stars: false,
          },
        },
        hard: {
          fallSpeed: 2.1,
          fallSpeedVariation: 1.4,
          spawnInterval: 500,
          minimumSpawnInterval: 220,
          spawnAcceleration: 7,
          closingRush: {
            seconds: 15,
            fallSpeedMultiplier: 1.28,
            spawnIntervalMultiplier: 0.72,
            minimumSpawnInterval: 150,
          },
          background: {
            sky: ["#991b1b", "#ea580c", "#f59e0b"],
            hill: "#451a03",
            glow: "rgba(255, 160, 64, 0.34)",
            orb: "rgba(255, 214, 130, 0.96)",
            store: "#431407",
            sign: "#fde68a",
            stars: false,
          },
        },
        christmas: {
          fallSpeed: 1.85,
          fallSpeedVariation: 1.25,
          spawnInterval: 650,
          minimumSpawnInterval: 280,
          spawnAcceleration: 5,
          shiftDrops: { firstIn: 2, interval: 16, kinds: ["vinFiert"] },
          christmas: true,
          background: {
            sky: ["#7f1d1d", "#b91c1c", "#064e3b"],
            hill: "#14532d",
            glow: "rgba(255, 213, 145, 0.26)",
            orb: "rgba(255, 226, 174, 0.9)",
            store: "#113c2c",
            sign: "#fcd34d",
            stars: true,
          },
        },
      };
      let selectedDifficultyKey = "normal";
      const LANGUAGE_STORAGE_KEY = "grillOpsLanguage";
      const I18N = {
        ro: {
          langPickerAria: "Alege limba",
          fullscreenBtn: "Ecran Complet",
          fullscreenAria: "Deschide jocul pe tot ecranul",
          hudScoreLabel: "Scor:",
          mainColAria: "Setări tură",
          introSpeaker: "Grătarul sfârâie, producția rulează!",
          introBody:
            "Alege tura, prinde bunătățile și ține serverele pe verde.",
          shiftDurationLabel: "Durata turei:",
          durationTimed: "60 s",
          durationEndless: "Nelimitat",
          chooseDifficultyLegend: "Alege dificultatea",
          diffEasyTitle: "Tura de Noapte",
          diffEasyMood: "Nightly Build · ritm lejer",
          diffNormalTitle: "Tura de Zi",
          diffNormalMood: "Daily Standup · echilibrată",
          diffHardTitle: "Deploy de Vineri",
          diffHardMood: "Fără rollback · ritm alert",
          diffChristmasTitle: "Code Freeze de Crăciun",
          diffChristmasMood: "Festivă · sarmale & bere",
          modeTipLabel: "Sfat:",
          startShift: "Începe tura",
          howToSummary: "Cum se joacă",
          howToMove:
            "Mișcă mouse-ul sau degetul pentru a ghida grătarul de servere.",
          howToCatch:
            "Prinde preparatele, containerele Docker și bonusurile pentru puncte.",
          howToAvoid:
            "Evită bug-urile din producție și erorile 500: fiecare îți ia o viață și 25 de puncte.",
          howToPowerup:
            "Ai 3 vieți și 60 de secunde (sau Nelimitat). Bere ori Berea dublează punctele 5 secunde.",
          howToPause: "Apasă Pauză sau P/Escape pentru a opri ori relua tura.",
          menuCredit: "Dezvoltat cu drag de Izabella Molnar • 2026",
          sideColAria: "Ghidul GrillOps și particularitățile turei",
          legendAria: "Preparate, bonusuri și pericole",
          feastHeading: "Bunătăți & Deploy-uri",
          itemCrispyFries: "Cartofi Prăjiți",
          itemMici: "Mici cu Muștar",
          itemDockerContainer: "Docker Container",
          itemCeafaPorc: "Ceafă de Porc",
          itemSarmale: "Sarmale cu Smântână",
          bonusesHeading: "Bonusuri",
          bonusPipeline: "Green Pipeline",
          bonusChocolateCake: "Tort de Ciocolată",
          powerupEffect: "2× scor · 5 s",
          hazardsHeading: "De evitat",
          hazardProdBug: "Prod Bug",
          hazardPenalty: "-25 și o viață",
          hazardServerOutage: "Server Outage / 500",
          pauseTitle: "Tura e în pauză",
          pauseSubtitle:
            "Trage aer în piept. Grătarul și deploy-urile mai pot aștepta un minut.",
          resumeShift: "Reia tura",
          mainMenu: "Meniu principal",
          pauseHint: "Apasă P sau Esc pentru a continua.",
          goTitle: "Tura s-a încheiat",
          achievementsTitle: "Insigne de tură",
          achievementEmpty:
            "Nicio insignă deblocată în tura aceasta. Mai încearcă!",
          playAgain: "Joacă din nou",
          pauseButtonActive: "Pauză",
          pauseButtonPaused: "Reia",
          soundOn: "Sunet: pornit",
          soundOff: "Sunet: oprit",
          muteAria: "Oprește sunetul",
          unmuteAria: "Pornește sunetul",
          canvasStoreSign: "GRILLOPS",
          canvasBoxLabel: "GRILLOPS",
          floatBoxWiden: "GRĂTAR MĂRIT · 5 s",
          floatDoubleScore: "2× SCOR · 5 s",
          floatZenPace: "RITM ZEN · 4 s",
          floatClearVision: "VEDERE CLARĂ · 5 s",
          floatLifeLost: "VIAȚĂ PIERDUTĂ",
          nextUp: (label) => `Urmează: ${label}`,
          hudZen: (seconds) => `Ritm Zen · ${seconds} s`,
          hudClearVision: (seconds) => `Vedere Clară · ${seconds} s`,
          hudMultiplier: (seconds) => `2× SCOR · ${seconds} s`,
          closingRushCue: "Deploy la final de sprint · ritm accelerat",
          shiftReportSpeaker: "Raport de tură:",
          gameOverScore: (label, score, endless = false, elapsed = 0) =>
            endless
              ? `${label} · ∞ ${Math.floor(elapsed)} s · Scor: ${score}`
              : `${label} · Scor: ${score}`,
          difficulties: {
            easy: {
              label: "Tura de Noapte (Nightly Build)",
              description:
                "Noapte de mentenanță: jarul luminează grătarul, iar vizibilitatea se schimbă pe parcursul turei.",
              pace: "Lejer",
              tip: "Bonusuri de gardă: Palincă (+30) pentru un grătar mai lat. Espresso (+20) pentru vedere clară. Frigărui (+35) — prinde 3 pentru Bufnița Grătarului. Termină cu 3 vieți și 2 Hotfix-uri (+45) pentru Eroul de Gardă.",
            },
            normal: {
              label: "Tura de Zi (Daily Standup)",
              description:
                "Ritm echilibrat. O zi normală între standup, pipeline-uri verzi și un grătar cu mici și ceafă.",
              pace: "Echilibrat",
              tip: "Bonusurile programate alternează între Green Pipeline și Tort de Ciocolată la fiecare 8 secunde.",
            },
            hard: {
              label: "Deploy de Vineri",
              description:
                "Ritm alert, presiune maximă și valuri de bug-uri și erori 500 înainte de weekend.",
              pace: "Alert",
              tip: "Pregătește-te pentru ultimele 15 secunde de nebunie: Deploy la final de sprint!",
            },
            christmas: {
              label: "Code Freeze de Crăciun 🎄",
              description:
                "Nimeni nu atinge producția! Ninsoare, Sarmale cu Smântână (+40), Ceafă de Porc dublă (+50) și Bere rece.",
              pace: "Festiv · alert",
              tip: "Bonusuri de Crăciun: Vin Fiert mărește grătarul cu 50% timp de 5 s; Berea dublează punctele 5 s.",
            },
          },
          items: {
            crispyFries: "Cartofi Prăjiți",
            mici: "Mici cu Muștar",
            dockerContainer: "Docker Container",
            ceafaPorc: "Ceafă de Porc",
            greenPipeline: "Green Pipeline",
            chocolateCake: "Tort de Ciocolată",
            prodBug: "Prod Bug",
            serverOutage: "500 Error",
            bere: "Bere",
            frigarui: "Frigărui",
            palinca: "Palincă",
            prodHotfix: "Hotfix Producție",
            espresso: "Espresso",
            sarmale: "Sarmale cu Smântână",
            bere: "Bere",
            vinFiert: "Vin Fiert",
          },
          ranks: [
            {
              title: "Ucenic la Grătar",
              message:
                "Început cu emoții: un bug a scăpat în producție și s-au ars micii. Mai încearcă o tură!",
            },
            {
              title: "Inginer GrillOps",
              message:
                "Bravo! Ai ținut pipeline-ul pe verde și ai rumenit ceafa de porc ca un profesionist.",
            },
            {
              title: "Arhitect SRE & Maestru al Grătarului",
              message:
                "Magistral! Zero downtime, deploy-uri perfecte și grătar încins impecabil de la început până la final!",
            },
          ],
          christmasRank: {
            title: "Moș Crăciun al Producției",
            message:
              "Ai ținut serverele pe picioare și oala de sarmale caldă chiar și în plin Code Freeze de Crăciun!",
          },
          achievements: [
            {
              title: "Regele Grătarului",
              description: "Ai prins 10 porții de Ceafă de Porc.",
            },
            {
              title: "Dependent de Bere",
              description: "Ai prins 3 Beri într-o singură tură.",
            },
            {
              title: "Bufnița Grătarului",
              description:
                "Ai prins cel puțin 3 bucăți de Frigărui în Tura de Noapte.",
            },
            {
              title: "Eroul de Gardă (On-Call)",
              description:
                "Ai terminat Tura de Noapte cu 3 vieți și ai prins cel puțin 2 Hotfix-uri în Producție.",
            },
          ],
          hazards: {
            prodBug:
              "Un bug critic a ajuns în producție — echipa a declarat incident Sev-1!",
            serverOutage:
              "Eroare 500 în producție! Dă un rollback și bea un bere înainte de următorul deploy.",
          },
        },
        en: {
          langPickerAria: "Choose language",
          fullscreenBtn: "Fullscreen",
          fullscreenAria: "Open game in fullscreen",
          hudScoreLabel: "Score:",
          mainColAria: "Shift settings",
          introSpeaker: "The grill is hot, production is live!",
          introBody:
            "Pick your shift, catch the feast, and keep the servers green.",
          shiftDurationLabel: "Shift duration:",
          durationTimed: "60 s",
          durationEndless: "Endless",
          chooseDifficultyLegend: "Choose difficulty",
          diffEasyTitle: "Nightly Build",
          diffEasyMood: "After hours · relaxed pace",
          diffNormalTitle: "Daily Standup",
          diffNormalMood: "Bright · balanced",
          diffHardTitle: "Friday Deploy",
          diffHardMood: "No rollback · brisk pace",
          diffChristmasTitle: "Holiday Code Freeze",
          diffChristmasMood: "Festive · sarmale & beer",
          modeTipLabel: "Tip:",
          startShift: "Start shift",
          howToSummary: "How to play",
          howToMove:
            "Move your mouse or finger to steer the BBQ server-rack grill.",
          howToCatch:
            "Catch BBQ cuts, Docker containers, and DevOps bonuses for points.",
          howToAvoid:
            "Avoid Prod Bugs and 500 Errors: each costs you a life and 25 points.",
          howToPowerup:
            "You have 3 lives and 60 seconds (or Endless mode). Beer or Beer doubles your score for 5 seconds.",
          howToPause: "Press Pause or P/Escape to pause or resume the shift.",
          menuCredit:
            "Made with love by Izabella • Zero downtime, sizzling grill",
          sideColAria: "GrillOps guide and shift details",
          legendAria: "Feast items, bonuses, and hazards",
          feastHeading: "Feast & Deploys",
          itemCrispyFries: "Crispy Fries",
          itemMici: "Mici & Mustard",
          itemDockerContainer: "Docker Container",
          itemCeafaPorc: "Pork Neck (Ceafă)",
          itemSarmale: "Sarmale",
          bonusesHeading: "Bonuses",
          bonusPipeline: "Green Pipeline",
          bonusChocolateCake: "Chocolate Cake",
          powerupEffect: "2× score · 5 s",
          hazardsHeading: "Avoid",
          hazardProdBug: "Prod Bug",
          hazardPenalty: "-25 & 1 life",
          hazardServerOutage: "Server Outage / 500",
          pauseTitle: "Shift paused",
          pauseSubtitle:
            "Take a breather. The grill and deployments can wait a minute.",
          resumeShift: "Resume shift",
          mainMenu: "Main menu",
          pauseHint: "Press P or Esc to continue.",
          goTitle: "Shift complete",
          achievementsTitle: "Shift badges",
          achievementEmpty: "No badges unlocked this shift. Try again!",
          playAgain: "Play again",
          pauseButtonActive: "Pause",
          pauseButtonPaused: "Resume",
          soundOn: "Sound: on",
          soundOff: "Sound: off",
          muteAria: "Mute sound",
          unmuteAria: "Unmute sound",
          canvasStoreSign: "GRILLOPS",
          canvasBoxLabel: "GRILLOPS",
          floatBoxWiden: "WIDER GRILL · 5 s",
          floatDoubleScore: "2× SCORE · 5 s",
          floatZenPace: "ZEN PACE · 4 s",
          floatClearVision: "CLEAR VISION · 5 s",
          floatLifeLost: "LIFE LOST",
          nextUp: (label) => `Next up: ${label}`,
          hudZen: (seconds) => `Zen Pace · ${seconds} s`,
          hudClearVision: (seconds) => `Clear Vision · ${seconds} s`,
          hudMultiplier: (seconds) => `2× SCORE · ${seconds} s`,
          closingRushCue: "End-of-sprint deploy rush · faster pace",
          shiftReportSpeaker: "Shift report:",
          gameOverScore: (label, score, endless = false, elapsed = 0) =>
            endless
              ? `${label} · ∞ ${Math.floor(elapsed)} s · Score: ${score}`
              : `${label} · Score: ${score}`,
          difficulties: {
            easy: {
              label: "Nightly Build",
              description:
                "After-hours maintenance: warm embers light your grill while visibility shifts through the night.",
              pace: "Relaxed",
              tip: "Night-shift perks: Palinca (+30) widens your grill. Espresso (+20) grants clear vision. Skewer (+35) — catch 3 for Nightly Pitmaster. Finish with 3 lives and 2 Prod Hotfixes (+45) for On-Call Guardian.",
            },
            normal: {
              label: "Daily Standup",
              description:
                "Balanced pace. A smooth day of green pipelines, mici, and backyard grilling.",
              pace: "Balanced",
              tip: "Scheduled bonuses alternate between Green Pipeline and Chocolate Cake every 8 seconds.",
            },
            hard: {
              label: "Friday Deploy",
              description:
                "Fast pace and heavy waves of Prod Bugs and 500 Errors right before the weekend.",
              pace: "Brisk",
              tip: "Brace yourself for the final 15 seconds of chaos: End-of-sprint deploy rush!",
            },
            christmas: {
              label: "Holiday Code Freeze 🎄",
              description:
                "Hands off prod! Snowfall, Sarmale (+40), double Pork Neck (+50), and cold Beer.",
              pace: "Festive · brisk",
              tip: "Holiday perks: Mulled Wine widens your grill by 50% for 5 s; Beer doubles points for 5 s.",
            },
          },
          items: {
            crispyFries: "Crispy Fries",
            mici: "Mici & Mustard",
            dockerContainer: "Docker Container",
            ceafaPorc: "Pork Neck (Ceafă)",
            greenPipeline: "Green Pipeline",
            chocolateCake: "Chocolate Cake",
            prodBug: "Prod Bug",
            serverOutage: "500 Error",
            bere: "Beer",
            frigarui: "Frigarui",
            palinca: "Palinca",
            prodHotfix: "Prod Hotfix",
            espresso: "Espresso",
            sarmale: "Sarmale",
            bere: "Beer",
            vinFiert: "Mulled Wine",
          },
          ranks: [
            {
              title: "Junior Charcoal Flipper",
              message:
                "Rough deploy: a bug escaped to prod and the mici burned. Spin up another shift!",
            },
            {
              title: "Senior GrillOps Engineer",
              message:
                "Nice! You kept the CI/CD pipeline flowing and grilled the pork neck to perfection.",
            },
            {
              title: "Principal Pitmaster & SRE",
              message:
                "Legendary! Zero downtime, flawless deploys, and grill mastery from start to finish!",
            },
          ],
          christmasRank: {
            title: "Santa of Production",
            message:
              "You kept the servers humming and the sarmale steaming through the Holiday Code Freeze!",
          },
          achievements: [
            {
              title: "King of the Grill",
              description: "Caught 10 Pork Neck steaks.",
            },
            {
              title: "Beer Addict",
              description: "Caught 3 Beers in a single shift.",
            },
            {
              title: "Nightly Pitmaster",
              description:
                "Caught at least 3 Frigaruis during a Nightly Build.",
            },
            {
              title: "On-Call Guardian",
              description:
                "Finished Nightly Build with 3 lives and caught at least 2 Prod Hotfixes.",
            },
          ],
          hazards: {
            prodBug:
              "A critical bug slipped into production — the team declared a Sev-1 incident!",
            serverOutage:
              "500 Error in production! Roll back the release and grab an beer before the next deploy.",
          },
        },
      };
      function loadSavedLanguage() {
        try {
          const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
          return saved && I18N[saved] ? saved : "ro";
        } catch {
          return "ro";
        }
      }
      let currentLanguage = loadSavedLanguage();
      function getStrings() {
        return I18N[currentLanguage] || I18N.ro;
      }
      function getItemLabel(item) {
        return getStrings().items[item.kind] || item.label;
      }
      function getDifficultyText(key) {
        return getStrings().difficulties[key] || I18N.ro.difficulties[key];
      }
      function updatePauseButtonLabel() {
        const strings = getStrings();
        const label = game.paused
          ? strings.pauseButtonPaused
          : strings.pauseButtonActive;
        document.getElementById("pauseButton").innerHTML =
          `${label} <span class="key-hint">(P)</span>`;
      }
      function setLanguage(lang) {
        if (!I18N[lang]) return;
        currentLanguage = lang;
        try {
          localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
        } catch {
          // Storage is optional in restricted browsing contexts.
        }
        applyLanguage();
      }
      function applyLanguage() {
        const strings = getStrings();
        document.documentElement.lang = currentLanguage;
        document
          .querySelectorAll("#languagePicker .lang-button")
          .forEach((button) => {
            const active = button.dataset.lang === currentLanguage;
            button.classList.toggle("is-active", active);
            button.setAttribute("aria-pressed", String(active));
          });
        document.querySelectorAll("[data-i18n]").forEach((el) => {
          const value = strings[el.dataset.i18n];
          if (typeof value === "string") el.textContent = value;
        });
        document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
          const value = strings[el.dataset.i18nAriaLabel];
          if (typeof value === "string") el.setAttribute("aria-label", value);
        });
        updateMuteButtons();
        updatePauseButtonLabel();
        updateDifficultyMenu(selectedDifficultyKey);
      }
      //
      function createNightDropTimers(difficulty) {
        const schedule = difficulty.nightDrops;
        if (!schedule) return null;
        return {
          frigarui: schedule.frigarui.firstIn,
          palinca:
            schedule.palinca.minInterval +
            Math.random() *
              (schedule.palinca.maxInterval - schedule.palinca.minInterval),
          prodHotfix: schedule.prodHotfix.firstIn,
        };
      }

      let audioCtx = null,
        audioUnavailable = false,
        isMuted = false;
      let masterGain = null,
        delayNode = null,
        feedbackGain = null,
        delayWet = null,
        noiseBuffer = null;
      let backgroundMusicTimer = null,
        backgroundMusicActive = false,
        backgroundMusicStep = 0;
      let backgroundMusicKey = null,
        backgroundMusicForRound = false;
      const SOUNDTRACKS = {
        easy: {
          tempo: 88,
          cutoff: 520,
          gain: 0.018,
          roots: [45, 46, 41, 40],
          scale: [0, 1, 3, 7, 8],
          pattern: [0, 2, 3, 4, 2, 3, 1, 2],
          kick: 17,
          hat: 68,
          chord: [0, 3, 7],
        },
        normal: {
          tempo: 102,
          cutoff: 1450,
          gain: 0.021,
          roots: [48, 53, 55, 50],
          scale: [0, 2, 4, 7, 9],
          pattern: [0, 2, 4, 2, 3, 4, 2, 1],
          kick: 17,
          hat: 68,
          chord: [0, 4, 7],
        },
        hard: {
          tempo: 116,
          cutoff: 1050,
          gain: 0.019,
          roots: [45, 48, 43, 50],
          scale: [0, 2, 3, 7, 10],
          pattern: [0, 3, 4, 2, 1, 4, 3, 2],
          kick: 85,
          hat: 170,
          chord: [0, 3, 7],
        },
      };
      const CHRISTMAS_MELODY = [
        62,
        67,
        67,
        67,
        69,
        71,
        71,
        71,
        71,
        69,
        71,
        72,
        66,
        69,
        67,
        null,
        74,
        74,
        71,
        76,
        74,
        74,
        72,
        72,
        72,
        72,
        69,
        74,
        72,
        72,
        71,
        71,
      ];
      const CHRISTMAS_TEMPO = 112;
      function getAudioContext() {
        if (audioUnavailable) return null;
        try {
          if (!audioCtx) {
            const AudioContextClass =
              window.AudioContext || window.webkitAudioContext;
            if (!AudioContextClass)
              throw new Error("Web Audio is not supported in this browser.");
            audioCtx = new AudioContextClass();
            masterGain = audioCtx.createGain();
            masterGain.gain.value = isMuted ? 0 : 0.36;
            masterGain.connect(audioCtx.destination);
            delayNode = audioCtx.createDelay(1);
            delayNode.delayTime.value = 0.32;
            feedbackGain = audioCtx.createGain();
            feedbackGain.gain.value = 0.2;
            delayWet = audioCtx.createGain();
            delayWet.gain.value = 0.16;
            delayNode.connect(feedbackGain);
            feedbackGain.connect(delayNode);
            delayNode.connect(delayWet);
            delayWet.connect(masterGain);
            noiseBuffer = audioCtx.createBuffer(
              1,
              audioCtx.sampleRate * 0.2,
              audioCtx.sampleRate,
            );
            const noise = noiseBuffer.getChannelData(0);
            for (let i = 0; i < noise.length; i++)
              noise[i] = Math.random() * 2 - 1;
          }
          if (audioCtx.state === "suspended")
            audioCtx
              .resume()
              .catch((error) =>
                console.warn("Could not resume Web Audio:", error),
              );
          return audioCtx;
        } catch (error) {
          audioUnavailable = true;
          console.warn("Could not initialize Web Audio:", error);
          return null;
        }
      }
      function playPad(
        frequency,
        duration,
        cutoff,
        gain,
        pan = 0,
        attack = 0.18,
      ) {
        if (isMuted) return;
        const c = getAudioContext();
        if (!c) return;
        const now = c.currentTime,
          osc = c.createOscillator(),
          filter = c.createBiquadFilter(),
          env = c.createGain(),
          stereo = c.createStereoPanner();
        osc.type = "triangle";
        osc.frequency.value = frequency;
        filter.type = "lowpass";
        filter.frequency.setTargetAtTime(cutoff, now, 0.18);
        env.gain.setValueAtTime(0.0001, now);
        env.gain.exponentialRampToValueAtTime(gain, now + attack);
        env.gain.setTargetAtTime(0.0001, now + duration * 0.62, 0.32);
        stereo.pan.value = pan;
        osc.connect(filter).connect(env).connect(stereo);
        stereo.connect(masterGain);
        stereo.connect(delayNode);
        osc.start(now);
        osc.stop(now + duration + 1.2);
      }
      function midiHz(note) {
        return 440 * 2 ** ((note - 69) / 12);
      }
      function beep(frequency, duration = 0.12, type = "sine", volume = 0.1) {
        const c = getAudioContext();
        if (!c || isMuted) return;
        const now = c.currentTime,
          osc = c.createOscillator(),
          env = c.createGain();
        osc.type = type;
        osc.frequency.value = frequency;
        env.gain.setValueAtTime(volume, now);
        env.gain.exponentialRampToValueAtTime(0.001, now + duration);
        osc.connect(env).connect(masterGain);
        osc.start(now);
        osc.stop(now + duration);
      }
      function playKick(start = 100, gain = 0.035) {
        const c = getAudioContext();
        if (!c || isMuted) return;
        const now = c.currentTime,
          osc = c.createOscillator(),
          filter = c.createBiquadFilter(),
          env = c.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(start, now);
        osc.frequency.exponentialRampToValueAtTime(38, now + 0.16);
        filter.type = "lowpass";
        filter.frequency.value = 150;
        env.gain.setValueAtTime(gain, now);
        env.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
        osc.connect(filter).connect(env).connect(masterGain);
        osc.start(now);
        osc.stop(now + 0.27);
      }
      function playHat() {
        const c = getAudioContext();
        if (!c || isMuted) return;
        const now = c.currentTime,
          source = c.createBufferSource(),
          filter = c.createBiquadFilter(),
          env = c.createGain();
        source.buffer = noiseBuffer;
        filter.type = "highpass";
        filter.frequency.value = 6200;
        env.gain.setValueAtTime(0.0001, now);
        env.gain.exponentialRampToValueAtTime(0.008, now + 0.006);
        env.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);
        source.connect(filter).connect(env).connect(masterGain);
        source.start(now);
        source.stop(now + 0.08);
      }
      function scheduleChristmasStep() {
        if (!backgroundMusicActive || isMuted || game.paused) return;
        const beat = 60 / CHRISTMAS_TEMPO;
        const step = backgroundMusicStep % CHRISTMAS_MELODY.length;
        const note = CHRISTMAS_MELODY[step];

        // Warm music-box chime through stereo pan + delay
        if (note !== null) {
          playPad(
            midiHz(note),
            beat * 0.85,
            1900,
            0.032,
            Math.sin(backgroundMusicStep * 0.35) * 0.25,
            0.015,
          );
        }

        // Gentle sleigh-bell hi-hat on off-beats
        if (step % 2 === 1) playHat();

        // Warm G-major / C-major / D-major bass root every 4 beats
        if (step % 4 === 0) {
          const bassRoots = new Array(43, 43, 48, 50, 43, 48, 50, 43);
          const bassNote = bassRoots[Math.floor(step / 4) % bassRoots.length];
          playPad(midiHz(bassNote), beat * 3.6, 480, 0.022, -0.1, 0.08);
        }

        backgroundMusicStep++;
        backgroundMusicTimer = setTimeout(scheduleChristmasStep, beat * 1000);
      }

      function scheduleBackgroundMusicStep() {
        if (!backgroundMusicActive || isMuted || game.paused) return;
        const style = SOUNDTRACKS[backgroundMusicKey];
        if (!style)
          throw new Error(`Unknown soundtrack: ${backgroundMusicKey}`);
        const step = backgroundMusicStep % 8,
          bar = Math.floor(backgroundMusicStep / 8) % style.roots.length,
          beat = 60 / style.tempo,
          root = style.roots[bar];
        const note = root + 12 + style.scale[style.pattern[step]];
        playPad(
          midiHz(note),
          beat * 0.95,
          style.cutoff,
          style.gain,
          Math.sin(backgroundMusicStep * 0.4) * 0.28,
        );
        if (step === 0)
          for (const interval of style.chord)
            playPad(
              midiHz(root + 12 + interval),
              beat * 7.5,
              style.cutoff * 0.8,
              style.gain * 0.42,
              -0.12,
            );
        if (style.kick & (1 << step)) playKick();
        if (style.hat & (1 << step)) playHat();
        backgroundMusicStep++;
        backgroundMusicTimer = setTimeout(
          scheduleBackgroundMusicStep,
          beat * 500,
        );
      }
      function stopBackgroundMusic() {
        if (backgroundMusicTimer !== null) clearTimeout(backgroundMusicTimer);
        backgroundMusicTimer = null;
        backgroundMusicActive = false;
        backgroundMusicStep = 0;
        backgroundMusicKey = null;
      }
      function startBackgroundMusic() {
        if (isMuted || game.paused || !backgroundMusicForRound) return;
        if (
          backgroundMusicActive &&
          backgroundMusicKey === selectedDifficultyKey
        )
          return;
        stopBackgroundMusic();
        if (!getAudioContext()) return;
        backgroundMusicKey = selectedDifficultyKey;
        backgroundMusicActive = true;
        if (backgroundMusicKey === "christmas") scheduleChristmasStep();
        else scheduleBackgroundMusicStep();
      }
      function playChime(steps) {
        steps.forEach(([freq, dur, vol, delay]) => {
          if (delay) setTimeout(() => beep(freq, dur, "sine", vol), delay);
          else beep(freq, dur, "sine", vol);
        });
      }
      function playCatchSound() {
        // Crisp two-tone sizzle pop + subtle harmonic sparkle
        const base = 740 + Math.random() * 140;
        beep(base, 0.065, "triangle", 0.075);
        setTimeout(() => beep(base * 1.5, 0.09, "sine", 0.055), 35);
      }

      function playPowerUpSound() {
        // Warm ascending major-9th arpeggio chime for Beer / Craft Beer / Bonuses
        const notes = new Array(
          new Array(587.33, 0.09, 0.085, 0),
          new Array(739.99, 0.09, 0.085, 65),
          new Array(880.0, 0.11, 0.09, 130),
          new Array(1174.66, 0.18, 0.08, 195),
        );
        playChime(notes);
      }

      function playBroccoliAlert() {
        // Punchy two-step grill rejection "denied" buzz
        const c = getAudioContext();
        if (!c || isMuted) return;
        const now = c.currentTime;
        const tones = new Array(330, 235);

        tones.forEach((freq, idx) => {
          const start = now + idx * 0.11;
          const osc = c.createOscillator();
          const filter = c.createBiquadFilter();
          const env = c.createGain();

          osc.type = "sawtooth";
          osc.frequency.setValueAtTime(freq, start);
          osc.frequency.exponentialRampToValueAtTime(freq * 0.88, start + 0.1);

          filter.type = "lowpass";
          filter.frequency.value = 950;

          env.gain.setValueAtTime(0.0001, start);
          env.gain.exponentialRampToValueAtTime(0.11, start + 0.012);
          env.gain.exponentialRampToValueAtTime(0.0001, start + 0.11);

          osc.connect(filter).connect(env).connect(masterGain);
          osc.start(start);
          osc.stop(start + 0.12);
        });
      }
      function playScheduledBonusCue() {
        // Gentle kitchen/deploy bell ping (E5 -> B5)
        playChime(
          new Array(
            new Array(659.25, 0.12, 0.05, 0),
            new Array(987.77, 0.18, 0.045, 90),
          ),
        );
      }

      function playClosingRushCue() {
        // Urgent three-pulse sprint-rush fanfare (C5 -> E5 -> G5 -> C6)
        playChime(
          new Array(
            new Array(523.25, 0.1, 0.065, 0),
            new Array(659.25, 0.1, 0.065, 85),
            new Array(783.99, 0.1, 0.065, 170),
            new Array(1046.5, 0.22, 0.075, 255),
          ),
        );
      }

      function playWarmCiderChime() {
        // Soothing, warm spiced cider harp chord (C5 -> G5 -> B5 -> D6)
        playChime(
          new Array(
            new Array(523.25, 0.28, 0.045, 0),
            new Array(783.99, 0.3, 0.04, 110),
            new Array(987.77, 0.32, 0.04, 220),
            new Array(1174.66, 0.38, 0.035, 330),
          ),
        );
      }

      function playNightWindowBell() {
        // Crisp brass pager/hotfix alert ding-dong (E6 -> B5)
        playChime(
          new Array(
            new Array(1318.51, 0.16, 0.07, 0),
            new Array(987.77, 0.28, 0.06, 130),
          ),
        );
      }

      function playHotfixCatchChime() {
        // Bright hero-rescue triad (G5 -> B5 -> D6 -> G6)
        playChime(
          new Array(
            new Array(783.99, 0.09, 0.065, 0),
            new Array(987.77, 0.09, 0.065, 65),
            new Array(1174.66, 0.09, 0.065, 130),
            new Array(1567.98, 0.2, 0.07, 195),
          ),
        );
      }

      function playNitroColdBrewArpeggio() {
        // Super-fast caffeinated 5-note zipper arpeggio (G4 -> B4 -> D5 -> G5 -> B5)
        playChime(
          new Array(
            new Array(392.0, 0.07, 0.06, 0),
            new Array(493.88, 0.07, 0.06, 50),
            new Array(587.33, 0.07, 0.065, 100),
            new Array(783.99, 0.08, 0.07, 150),
            new Array(987.77, 0.16, 0.075, 200),
          ),
        );
      }

      function playHolidayChime() {
        // Sparkling sleigh-bell holiday chord (E5 -> G#5 -> B5 -> E6)
        playChime(
          new Array(
            new Array(659.25, 0.12, 0.085, 0),
            new Array(830.61, 0.12, 0.085, 75),
            new Array(987.77, 0.14, 0.09, 150),
            new Array(1318.51, 0.26, 0.09, 225),
          ),
        );
      }

      function playGameOverSound() {
        // Classic retro "shift closed" descending cadence (G4 -> F4 -> E4 -> D4 -> C4)
        playChime(
          new Array(
            new Array(392.0, 0.14, 0.075, 0),
            new Array(349.23, 0.14, 0.075, 130),
            new Array(329.63, 0.14, 0.075, 260),
            new Array(293.66, 0.16, 0.075, 390),
            new Array(261.63, 0.36, 0.085, 520),
          ),
        );
      }

      function primeAudioContext() {
        getAudioContext();
      }
      document.addEventListener("pointerdown", primeAudioContext, {
        once: true,
      });
      document.addEventListener("keydown", primeAudioContext, { once: true });
      function updateMuteButtons() {
        const strings = getStrings();
        document.querySelectorAll("[data-mute-toggle]").forEach((button) => {
          const label = isMuted ? strings.soundOff : strings.soundOn;
          if (button.dataset.compact === "true") {
            button.textContent = isMuted ? "🔇" : "🔊";
          } else {
            const labelElement = button.querySelector(".mute-label");
            if (labelElement) labelElement.textContent = label;
            else button.textContent = label;
          }
          const aria = isMuted ? strings.unmuteAria : strings.muteAria;
          button.setAttribute("aria-label", aria);
          button.setAttribute("aria-pressed", String(isMuted));
          button.title = aria;
        });
      }
      // Optional: remember mute state across reloads
      isMuted = localStorage.getItem("grillOpsMuted") === "true";

      function toggleMute() {
        isMuted = !isMuted;
        localStorage.setItem("grillOpsMuted", String(isMuted));
        if (masterGain && audioCtx) {
          masterGain.gain.setTargetAtTime(
            isMuted ? 0 : 0.36,
            audioCtx.currentTime,
            0.04,
          );
        }
        if (isMuted) stopBackgroundMusic();
        else startBackgroundMusic();
        updateMuteButtons();
      }

      function isTouchDevice() {
        return navigator.maxTouchPoints > 0 || "ontouchstart" in window;
      }
      function requestGameFullscreen() {
        try {
          if (document.fullscreenElement) {
            if (typeof document.exitFullscreen === "function") {
              const exitReq = document.exitFullscreen();
              if (exitReq && typeof exitReq.catch === "function")
                exitReq.catch(() => {});
            }
            return;
          }
          if (typeof document.documentElement.requestFullscreen !== "function")
            return;
          const request = document.documentElement.requestFullscreen();
          if (request && typeof request.catch === "function")
            request.catch(() => {});
        } catch {
          // Fullscreen is optional and browsers may deny the request.
        }
      }

      const canvas = document.getElementById("canvas");
      const ctx = canvas.getContext("2d");
      const BASE_CANVAS_WIDTH = canvas.width;
      const BASE_CANVAS_HEIGHT = canvas.height;
      let W = canvas.width,
        H = canvas.height;

      // ===== Background: themed scenery, petals, snow, and stars =====
      const bgCanvas = document.getElementById("bgCanvas");
      const bgCtx = bgCanvas.getContext("2d");
      const gameElement = document.getElementById("game");
      const lightingCanvas = document.createElement("canvas");
      const lightingCtx = lightingCanvas.getContext("2d");
      function resizeLightingCanvas() {
        lightingCanvas.width = Math.max(1, Math.round(W * 0.5));
        lightingCanvas.height = Math.max(1, Math.round(H * 0.5));
        lightingCtx.setTransform(
          lightingCanvas.width / W,
          0,
          0,
          lightingCanvas.height / H,
          0,
          0,
        );
      }
      function isMobilePortraitViewport() {
        return (
          window.innerWidth <= 768 && window.innerHeight > window.innerWidth
        );
      }
      function resizeCanvasForViewport() {
        const width = isMobilePortraitViewport()
          ? window.innerWidth
          : BASE_CANVAS_WIDTH;
        const height = isMobilePortraitViewport()
          ? window.innerHeight
          : BASE_CANVAS_HEIGHT;
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
        const backingWidth = Math.max(
          1,
          Math.round((gameElement.clientWidth || width) * pixelRatio),
        );
        const backingHeight = Math.max(
          1,
          Math.round((gameElement.clientHeight || height) * pixelRatio),
        );
        const changed =
          W !== width ||
          H !== height ||
          canvas.width !== backingWidth ||
          canvas.height !== backingHeight ||
          bgCanvas.width !== backingWidth ||
          bgCanvas.height !== backingHeight;

        W = width;
        H = height;
        if (canvas.width !== backingWidth) canvas.width = backingWidth;
        if (canvas.height !== backingHeight) canvas.height = backingHeight;
        if (bgCanvas.width !== backingWidth) bgCanvas.width = backingWidth;
        if (bgCanvas.height !== backingHeight) bgCanvas.height = backingHeight;
        ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
        bgCtx.setTransform(bgCanvas.width / W, 0, 0, bgCanvas.height / H, 0, 0);
        if (changed) resizeLightingCanvas();
        return changed;
      }
      resizeCanvasForViewport();
      const embers = [];
      const stars = [];
      const snowflakes = [];

      for (let i = 0; i < 40; i++) {
        embers.push({
          x: Math.random() * W,
          y: Math.random() * H,
          r: 1.8 + Math.random() * 2.8,
          vy: -(0.35 + Math.random() * 0.65),
          vx: -0.25 + Math.random() * 0.5,
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.03,
          color: `rgba(255, ${115 + Math.floor(Math.random() * 95)}, ${25 + Math.floor(Math.random() * 45)}, ${0.35 + Math.random() * 0.45})`,
        });
      }
      for (let i = 0; i < 60; i++) {
        stars.push({
          x: Math.random() * W,
          y: Math.random() * H * 0.7,
          r: 0.5 + Math.random() * 1.5,
          tw: Math.random() * Math.PI * 2,
          speed: 0.02 + Math.random() * 0.03,
        });
      }
      for (let i = 0; i < 75; i++) {
        const depth = 0.45 + Math.random() * 0.95;
        snowflakes.push({
          x: Math.random() * W,
          y: Math.random() * H,
          r: (0.9 + Math.random() * 1.8) * depth,
          vx: (-0.2 + Math.random() * 0.4) * depth,
          vy: (0.4 + Math.random() * 0.65) * depth,
          alpha: Math.min(0.9, (0.3 + Math.random() * 0.45) * depth),
          swayPhase: Math.random() * Math.PI * 2,
          swaySpeed: 0.015 + Math.random() * 0.02,
        });
      }

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      let fogOffset = 0;
      const CHRISTMAS_LIGHT_COLORS = [
        "#ff4d5a",
        "#ffd166",
        "#4ade80",
        "#60a5fa",
      ];

      function drawSnow() {
        for (let i = 0; i < snowflakes.length; i++) {
          const flake = snowflakes[i];
          if (!prefersReducedMotion) {
            flake.x += flake.vx + Math.sin(flake.y * 0.015) * 0.18;
            flake.y += flake.vy;
            if (flake.y > H + 4) {
              flake.y = -4;
              flake.x = Math.random() * W;
            }
            if (flake.x < -4) flake.x = W + 4;
            if (flake.x > W + 4) flake.x = -4;
          }
          bgCtx.beginPath();
          bgCtx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
          bgCtx.globalAlpha = flake.alpha;
          bgCtx.fillStyle = "#fff";
          bgCtx.fill();
        }
        bgCtx.globalAlpha = 1;
      }

      function drawBackground() {
        const theme = DIFFICULTIES[selectedDifficultyKey].background;
        bgCtx.clearRect(0, 0, W, H);
        const imageKey = BG_MODE_KEYS[selectedDifficultyKey];
        const image = BG_IMAGE_CACHE[imageKey];
        if (image && image.complete && image.naturalWidth > 0) {
          const scale = Math.max(
            W / image.naturalWidth,
            H / image.naturalHeight,
          );
          const drawWidth = image.naturalWidth * scale;
          const drawHeight = image.naturalHeight * scale;
          bgCtx.drawImage(
            image,
            (W - drawWidth) / 2,
            (H - drawHeight) / 2,
            drawWidth,
            drawHeight,
          );
          bgCtx.fillStyle = "rgba(0, 0, 0, 0.32)";
          bgCtx.fillRect(0, 0, W, H);
          if (selectedDifficultyKey === "christmas") drawSnow();
          return;
        }

        // Sky gradient
        const sky = bgCtx.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, theme.sky[0]);
        sky.addColorStop(0.55, theme.sky[1]);
        sky.addColorStop(1, theme.sky[2]);
        bgCtx.fillStyle = sky;
        bgCtx.fillRect(0, 0, W, H);
        // === GrillOps district horizon ===
        bgCtx.save();
        bgCtx.fillStyle = theme.hill;
        bgCtx.beginPath();
        bgCtx.moveTo(0, H * 0.75);
        bgCtx.quadraticCurveTo(W * 0.25, H * 0.62, W * 0.5, H * 0.72);
        bgCtx.quadraticCurveTo(W * 0.75, H * 0.82, W, H * 0.7);
        bgCtx.lineTo(W, H);
        bgCtx.lineTo(0, H);
        bgCtx.closePath();
        bgCtx.fill();
        if (selectedDifficultyKey === "christmas") {
          bgCtx.globalAlpha = 0.92;
          bgCtx.fillStyle = "#f8fafc";
          bgCtx.beginPath();
          bgCtx.moveTo(0, H * 0.75);
          bgCtx.quadraticCurveTo(W * 0.25, H * 0.62, W * 0.5, H * 0.72);
          bgCtx.quadraticCurveTo(W * 0.75, H * 0.82, W, H * 0.7);
          bgCtx.lineTo(W, H * 0.73);
          bgCtx.quadraticCurveTo(W * 0.75, H * 0.85, W * 0.5, H * 0.76);
          bgCtx.quadraticCurveTo(W * 0.25, H * 0.66, 0, H * 0.78);
          bgCtx.closePath();
          bgCtx.fill();
          bgCtx.globalAlpha = 1;
        }
        bgCtx.restore();

        // === Sun or moon glow ===
        const orbX = W * 0.8,
          orbY = H * 0.18;
        const orbGrad = bgCtx.createRadialGradient(
          orbX,
          orbY,
          10,
          orbX,
          orbY,
          220,
        );
        orbGrad.addColorStop(0, theme.glow);
        orbGrad.addColorStop(1, "rgba(255, 240, 200, 0)");
        bgCtx.fillStyle = orbGrad;
        bgCtx.fillRect(0, 0, W, H);
        bgCtx.beginPath();
        bgCtx.arc(orbX, orbY, 50, 0, Math.PI * 2);
        bgCtx.fillStyle = theme.orb;
        bgCtx.shadowColor = theme.glow;
        bgCtx.shadowBlur = 50;
        bgCtx.fill();
        bgCtx.shadowBlur = 0;

        // === Stars ===
        if (theme.stars) {
          for (let i = 0; i < stars.length; i++) {
            const s = stars[i];
            if (!prefersReducedMotion) s.tw += s.speed;
            const a = prefersReducedMotion ? 0.6 : 0.4 + Math.sin(s.tw) * 0.4;
            bgCtx.beginPath();
            bgCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            bgCtx.globalAlpha = a;
            bgCtx.fillStyle = "#fff";
            bgCtx.fill();
          }
          bgCtx.globalAlpha = 1;
        }

        // === GrillOps Smokehouse & Server Shack ===
        bgCtx.save();
        bgCtx.globalAlpha = 0.58;
        const storeX = W * 0.15,
          storeY = H * 0.55,
          storeW = 128,
          storeH = 180;
        // Smoker chimney on the roof
        bgCtx.fillStyle = "#1e293b";
        bgCtx.fillRect(storeX + 30, storeY - 38, 16, 30);
        bgCtx.fillRect(storeX + 26, storeY - 42, 24, 6);
        // Gentle chimney smoke puffs
        const smokePhase = prefersReducedMotion
          ? 0
          : performance.now() * 0.0012;
        for (let sIdx = 0; sIdx < 3; sIdx++) {
          const sy = storeY - 50 - ((smokePhase * 18 + sIdx * 16) % 44);
          const sx = storeX + 38 + Math.sin(smokePhase + sIdx * 1.4) * 6;
          bgCtx.beginPath();
          bgCtx.arc(sx, sy, 6 + sIdx * 3, 0, Math.PI * 2);
          bgCtx.fillStyle = "rgba(226, 232, 240, 0.16)";
          bgCtx.fill();
        }
        // Main shack body & awning roof
        bgCtx.fillStyle = theme.store;
        bgCtx.fillRect(storeX - storeW / 2, storeY, storeW, storeH);
        bgCtx.fillRect(storeX - storeW / 2 - 10, storeY - 10, storeW + 20, 18);
        // Server rack window (left) with blinking LEDs + BBQ fire window (right)
        bgCtx.fillStyle = "rgba(15, 23, 42, 0.72)";
        bgCtx.fillRect(storeX - 48, storeY + 82, 38, 48);
        const ledPulse = prefersReducedMotion
          ? 1
          : Math.sin(performance.now() * 0.006);
        for (let row = 0; row < 4; row++) {
          bgCtx.fillStyle = row === 2 && ledPulse < 0 ? "#fbbf24" : "#22c55e";
          bgCtx.fillRect(storeX - 42, storeY + 89 + row * 10, 4, 4);
          bgCtx.fillStyle = "rgba(148, 163, 184, 0.45)";
          bgCtx.fillRect(storeX - 34, storeY + 90 + row * 10, 18, 2);
        }
        bgCtx.fillStyle = "rgba(251, 146, 60, 0.28)";
        bgCtx.fillRect(storeX + 10, storeY + 82, 38, 48);
        bgCtx.fillStyle = "rgba(249, 115, 22, 0.55)";
        bgCtx.fillRect(storeX + 16, storeY + 114, 26, 10);
        // Door
        bgCtx.fillStyle = "rgba(255, 220, 170, 0.18)";
        bgCtx.fillRect(storeX - 9, storeY + 138, 18, 42);
        // Glowing sign ("GRILLOPS") + terminal/flame badge
        bgCtx.globalAlpha = 0.92;
        bgCtx.fillStyle = theme.sign;
        bgCtx.shadowColor = theme.sign;
        bgCtx.shadowBlur = 14;
        bgCtx.font = "bold 14px monospace";
        bgCtx.textAlign = "center";
        bgCtx.fillText("</>", storeX, storeY + 34);
        bgCtx.shadowBlur = 0;
        bgCtx.font = "bold 11px Georgia";
        bgCtx.fillText(getStrings().canvasStoreSign, storeX, storeY + 62);
        if (selectedDifficultyKey === "christmas") {
          bgCtx.beginPath();
          bgCtx.moveTo(storeX - 58, storeY + 3);
          bgCtx.quadraticCurveTo(storeX, storeY + 19, storeX + 58, storeY + 3);
          bgCtx.strokeStyle = "rgba(255, 247, 237, 0.8)";
          bgCtx.lineWidth = 2;
          bgCtx.stroke();
          for (let i = 0; i < CHRISTMAS_LIGHT_COLORS.length; i++) {
            const color = CHRISTMAS_LIGHT_COLORS[i];
            const x = storeX - 45 + i * 30;
            const y =
              storeY +
              7 +
              Math.sin((i / (CHRISTMAS_LIGHT_COLORS.length - 1)) * Math.PI) * 7;
            bgCtx.beginPath();
            bgCtx.arc(x, y, 3.5, 0, Math.PI * 2);
            bgCtx.fillStyle = color;
            bgCtx.shadowColor = color;
            bgCtx.shadowBlur = 9;
            bgCtx.fill();
          }
          bgCtx.shadowBlur = 0;
        }
        bgCtx.restore();

        // === Drifting BBQ smoke ===
        if (!prefersReducedMotion) fogOffset += 0.15;
        for (let i = 0; i < 3; i++) {
          const fx = ((fogOffset + i * 400) % (W + 400)) - 200;
          const fy = H * 0.6 + i * 40;
          const fog = bgCtx.createRadialGradient(fx, fy, 20, fx, fy, 260);
          fog.addColorStop(0, "rgba(220, 170, 130, 0.08)");
          fog.addColorStop(1, "rgba(220, 170, 130, 0)");
          bgCtx.fillStyle = fog;
          bgCtx.beginPath();
          bgCtx.arc(fx, fy, 260, 0, Math.PI * 2);
          bgCtx.fill();
        }

        if (selectedDifficultyKey === "christmas") {
          drawSnow();
        } else {
          for (let i = 0; i < embers.length; i++) {
            const p = embers[i];
            if (!prefersReducedMotion) {
              p.x += p.vx + Math.sin(p.y * 0.02) * 0.18;
              p.y += p.vy;
              p.rot += p.rotSpeed;
              if (p.y < -10) {
                p.y = H + 10;
                p.x = Math.random() * W;
              }
              if (p.x < -10) p.x = W + 10;
              if (p.x > W + 10) p.x = -10;
            }

            bgCtx.save();
            bgCtx.translate(p.x, p.y);
            bgCtx.beginPath();
            bgCtx.arc(0, 0, p.r, 0, Math.PI * 2);
            bgCtx.fillStyle = p.color;
            bgCtx.shadowColor = p.color;
            bgCtx.shadowBlur = 6;
            bgCtx.fill();
            bgCtx.restore();
          }
        }
      }

      // Game state
      let game = {
        running: false,
        endless: false,
        score: 0,
        lives: 3,
        timeLeft: CONFIG.gameDuration,
        elapsedTime: 0,
        multiplierTime: 0,
        boxWidenTime: 0,
        zenTime: 0,
        clearVisionTime: 0,
        currentDimAlpha: DIFFICULTIES.easy.nightLighting.earlyAlpha,
        dimTargetAlpha: DIFFICULTIES.easy.nightLighting.earlyAlpha,
        dimStartAlpha: DIFFICULTIES.easy.nightLighting.earlyAlpha,
        dimTransitionElapsed: 0,
        dimTransitionDuration: 0.3,
        nightDropTimers: null,
        shiftDropTimer: 0,
        shiftDropIndex: 0,
        bonusCuePlayed: false,
        closingRushActive: false,
        minimumSpawnInterval:
          DIFFICULTIES.normal.minimumSpawnInterval / 1000,
        achievementStats: {
          donutsCaught: 0,
          espressosCaught: 0,
          brisketCaught: 0,
          hotfixCaught: 0,
          timerCompleted: false,
          livesAtEnd: 3,
        },
        difficulty: DIFFICULTIES.normal,
        objects: [],
        lastSpawn: 0,
        lastTime: 0,
        spawnRate: DIFFICULTIES.normal.spawnInterval / 1000,
      };
      let rafId = null;
      let pausedForVisibility = false;
      // ===== Shapes =====
      const SHAPES = {
        crispyFries: (r) => {
          const s = r / 26;
          const p = new Path2D();
          p.roundRect(-14 * s, -18 * s, 28 * s, 36 * s, 5 * s);
          return p;
        },
        mici: (r) => {
          const s = r / 26;
          const p = new Path2D();
          p.roundRect(-19 * s, -12 * s, 38 * s, 24 * s, 8 * s);
          return p;
        },
        dockerContainer: (r) => {
          const s = r / 26;
          const p = new Path2D();
          p.roundRect(-20 * s, -14 * s, 40 * s, 28 * s, 4 * s);
          return p;
        },
        ceafaPorc: (r) => {
          const s = r / 26;
          const p = new Path2D();
          p.ellipse(0, 0, 20 * s, 13.5 * s, -0.15, 0, Math.PI * 2);
          return p;
        },
        sarmale: (r) => {
          const s = r / 26;
          const p = new Path2D();
          p.roundRect(-19 * s, -12 * s, 38 * s, 24 * s, 8 * s);
          return p;
        },
        frigarui: (r) => {
          const s = r / 26;
          const p = new Path2D();
          p.roundRect(-19 * s, -11 * s, 38 * s, 22 * s, 7 * s);
          return p;
        },
        greenPipeline: (r) => {
          const s = r / 26;
          const p = new Path2D();
          p.roundRect(-18 * s, -16 * s, 36 * s, 32 * s, 5 * s);
          return p;
        },
        prodHotfix: (r) => {
          const s = r / 26;
          const p = new Path2D();
          p.roundRect(-15 * s, -20 * s, 30 * s, 40 * s, 3.5 * s);
          return p;
        },
        chocolateCake: (r) => {
          const s = r / 26;
          const p = new Path2D();
          p.moveTo(-18 * s, 3 * s);
          p.lineTo(14 * s, -13 * s);
          p.lineTo(18 * s, 2 * s);
          p.lineTo(18 * s, 13 * s);
          p.lineTo(-18 * s, 13 * s);
          p.closePath();
          return p;
        },
        espresso: (r) => {
          const s = r / 26;
          const p = new Path2D();
          p.roundRect(-11 * s, -16 * s, 22 * s, 32 * s, 3.5 * s);
          return p;
        },
        palinca: (r) => {
          const s = r / 26;
          const p = new Path2D();
          p.moveTo(-14 * s, -10 * s);
          p.lineTo(14 * s, -10 * s);
          p.lineTo(10 * s, 15 * s);
          p.quadraticCurveTo(0, 21 * s, -10 * s, 15 * s);
          p.closePath();
          return p;
        },
        bere: (r) => {
          const s = r / 26;
          const p = new Path2D();
          p.roundRect(-12 * s, -11 * s, 24 * s, 28 * s, 3.5 * s);
          return p;
        },
        vinFiert: (r) => {
          const s = r / 26;
          const p = new Path2D();
          p.moveTo(-14 * s, -10 * s);
          p.lineTo(14 * s, -10 * s);
          p.lineTo(10 * s, 15 * s);
          p.quadraticCurveTo(0, 21 * s, -10 * s, 15 * s);
          p.closePath();
          return p;
        },
        vinFiert: (r) => SHAPES.bere(r),
        serverOutage: (r) => {
          const s = r / 26;
          const p = new Path2D();
          p.roundRect(-17 * s, -14 * s, 34 * s, 26 * s, 3.5 * s);
          return p;
        },
        prodBug: (r) => {
          const s = r / 26;
          const p = new Path2D();
          p.ellipse(0, 3.5 * s, 11.5 * s, 13.5 * s, 0, 0, Math.PI * 2);
          return p;
        },
      };

      const SHAPE_CACHE = new Map();
      function getShapePath(kind, radius) {
        let pathsByRadius = SHAPE_CACHE.get(kind);
        if (!pathsByRadius) {
          pathsByRadius = new Map();
          SHAPE_CACHE.set(kind, pathsByRadius);
        }
        let path = pathsByRadius.get(radius);
        if (!path) {
          const createPath = SHAPES[kind];
          if (!createPath) throw new Error(`Unknown object shape: ${kind}`);
          path = createPath(radius);
          pathsByRadius.set(radius, path);
        }
        return path;
      }

      const TYPES = [
        {
          kind: "crispyFries",
          good: true,
          color: "#dc2626",
          glow: "#fde047",
          points: 10,
          weight: 25,
        },
        {
          kind: "mici",
          good: true,
          color: "#7c2d12",
          glow: "#fde68a",
          points: 15,
          weight: 22,
        },
        {
          kind: "dockerContainer",
          good: true,
          color: "#0ea5e9",
          glow: "#bae6fd",
          points: 20,
          weight: 15,
        },
        {
          kind: "ceafaPorc",
          good: true,
          color: "#991b1b",
          glow: "#fdba74",
          points: 25,
          weight: 12,
        },
        {
          kind: "greenPipeline",
          good: true,
          color: "#22c55e",
          glow: "#a7f3d0",
          points: 40,
          weight: 5,
        },
        {
          kind: "chocolateCake",
          good: true,
          color: "#5c2d16",
          glow: "#f59e0b",
          points: 35,
          weight: 5,
        },
        {
          kind: "prodBug",
          good: false,
          color: "#dc2626",
          glow: "#ff5360",
          points: -25,
          weight: 11,
        },
        {
          kind: "serverOutage",
          good: false,
          color: "#ed3434",
          glow: "#ff7777",
          points: -25,
          weight: 11,
        },
        {
          kind: "bere",
          good: true,
          powerUp: true,
          color: "#efe2c6",
          glow: "#e9c579",
          points: 0,
          weight: 3,
        },
      ];
      const NIGHT_TYPES = TYPES.concat([
        {
          kind: "frigarui",
          good: true,
          color: "#7c2d12",
          glow: "#fdba74",
          points: 35,
          weight: 2,
          fallSpeedMultiplier: 0.55,
        },
        {
          kind: "palinca",
          good: true,
          color: "#d97706",
          glow: "#ffe0a0",
          points: 30,
          weight: 0,
          fallSpeedMultiplier: 0.85,
          driftAmplitude: 22,
          driftSpeed: 2.6,
        },
        {
          kind: "prodHotfix",
          good: true,
          color: "#38bdf8",
          glow: "#ffb347",
          points: 45,
          weight: 0,
          fallSpeedMultiplier: 1.35,
        },
        {
          kind: "espresso",
          good: true,
          color: "#0f172a",
          glow: "#fff0cc",
          points: 20,
          weight: 3,
          fallSpeedMultiplier: 1,
        },
      ]);
      const HARD_TYPES = TYPES.map((type) =>
        type.kind === "prodBug" || type.kind === "serverOutage"
          ? { ...type, weight: 15 }
          : type,
      );
      const CHRISTMAS_TYPES = TYPES.filter((type) => type.kind !== "bere")
        .map((type) =>
          type.kind === "ceafaPorc"
            ? { ...type, points: type.points * 2, holidayBonus: true }
            : type,
        )
        .concat([
          {
            kind: "sarmale",
            good: true,
            color: "#65a30d",
            glow: "#fde68a",
            points: 40,
            weight: 12,
            holidayBonus: true,
          },
          {
            kind: "bere",
            good: true,
            powerUp: true,
            color: "#f59e0b",
            glow: "#fef08a",
            points: 0,
            weight: 3,
          },
          {
            kind: "vinFiert",
            good: true,
            boxWiden: true,
            color: "#b91c1c",
            glow: "#ffe2a1",
            points: 0,
            weight: 3,
          },
        ]);
      const TYPE_TABLES = {
        standard: {
          types: TYPES,
          totalWeight: TYPES.reduce((total, type) => total + type.weight, 0),
        },
        easy: {
          types: NIGHT_TYPES,
          totalWeight: NIGHT_TYPES.reduce(
            (total, type) => total + type.weight,
            0,
          ),
        },
        hard: {
          types: HARD_TYPES,
          totalWeight: HARD_TYPES.reduce(
            (total, type) => total + type.weight,
            0,
          ),
        },
        christmas: {
          types: CHRISTMAS_TYPES,
          totalWeight: CHRISTMAS_TYPES.reduce(
            (total, type) => total + type.weight,
            0,
          ),
        },
      };

      const OBJECT_SIZES = {
        crispyFries: 36,
        mici: 38,
        dockerContainer: 38,
        ceafaPorc: 38,
        greenPipeline: 40,
        chocolateCake: 38,
        prodBug: 36,
        serverOutage: 38,
        bere: 34,
        sarmale: 40,
        bere: 35,
        frigarui: 38,
        vinFiert: 34,
        palinca: 35,
        prodHotfix: 40,
        bere: 33,
      };

      const NIGHT_DROP_PRIORITY = ["prodHotfix", "palinca", "frigarui"];
      function pickType() {
        const table = TYPE_TABLES[game.difficultyKey] || TYPE_TABLES.standard;
        if (game.nightDropTimers) {
          for (let i = 0; i < NIGHT_DROP_PRIORITY.length; i++) {
            const kind = NIGHT_DROP_PRIORITY[i];
            if (game.nightDropTimers[kind] > 0) continue;
            const type = table.types.find((item) => item.kind === kind);
            if (!type) throw new Error(`Unknown scheduled night item: ${kind}`);
            const schedule = game.difficulty.nightDrops[kind];
            game.nightDropTimers[kind] =
              schedule.interval ??
              schedule.minInterval +
                Math.random() * (schedule.maxInterval - schedule.minInterval);
            return type;
          }
        }
        if (game.difficulty.shiftDrops && game.shiftDropTimer <= 0) {
          const { kinds, interval } = game.difficulty.shiftDrops;
          const kind = kinds[game.shiftDropIndex % kinds.length];
          const type = table.types.find((item) => item.kind === kind);
          if (!type) throw new Error(`Unknown scheduled shift item: ${kind}`);
          game.shiftDropIndex += 1;
          game.shiftDropTimer = interval;
          game.bonusCuePlayed = false;
          if (game.difficultyKey === "normal")
            roundCueElement.classList.add("hidden");
          return type;
        }
        let coldBrewWeightMultiplier = 1;
        let totalWeight = table.totalWeight;
        if (game.difficultyKey === "easy") {
          const elapsed = game.endless
            ? game.elapsedTime % CONFIG.gameDuration
            : CONFIG.gameDuration - game.timeLeft;
          coldBrewWeightMultiplier = elapsed >= 15 && elapsed < 45 ? 2.4 : 0.65;
          const coldBrew = table.types.find((type) => type.kind === "espresso");
          if (!coldBrew)
            throw new Error("The night shift has no espresso item.");
          totalWeight += coldBrew.weight * (coldBrewWeightMultiplier - 1);
        }
        let weight = Math.random() * totalWeight;
        for (let i = 0; i < table.types.length; i++) {
          const type = table.types[i];
          weight -=
            type.weight * (type.kind === "bere" ? coldBrewWeightMultiplier : 1);
          if (weight <= 0) return type;
        }
        return table.types[0];
      }

      const RANK_THRESHOLDS = [49, 149, Infinity];

      const ACHIEVEMENTS = [
        { isUnlocked: (stats) => stats.donutsCaught >= 10 },
        { isUnlocked: (stats) => stats.espressosCaught >= 3 },
        { nightOnly: true, isUnlocked: (stats) => stats.brisketCaught >= 3 },
        {
          nightOnly: true,
          isUnlocked: (stats) =>
            stats.timerCompleted &&
            stats.livesAtEnd === 3 &&
            stats.hotfixCaught >= 2,
        },
      ];

      function getRank(score) {
        const strings = getStrings();
        if (game.difficulty.christmas && score > 150) {
          return strings.christmasRank;
        }
        const index = RANK_THRESHOLDS.findIndex(
          (maxScore) => score <= maxScore,
        );
        if (index === -1)
          throw new Error(`No GrillOps rank exists for score ${score}.`);
        return strings.ranks[index];
      }
      // ===== Cursor (BBQ grill / server rack plate) tracking =====
      let cursorX = W / 2,
        cursorY = H / 2;
      let cursorBox = { w: 110, h: 70 }; // grill size
      let cursorHatSway = 0,
        cursorHatBob = 0;

      function setCursorPosition(x, y) {
        const sensitivity =
          game.running &&
          game.difficultyKey === "easy" &&
          game.clearVisionTime > 0
            ? 1.15
            : 1;
        if (sensitivity > 1) {
          x = Math.max(0, Math.min(W, W / 2 + (x - W / 2) * sensitivity));
          y = Math.max(0, Math.min(H, H / 2 + (y - H / 2) * sensitivity));
        }
        const dx = x - cursorX,
          dy = y - cursorY;
        cursorHatSway = Math.max(-1, Math.min(1, dx / 32));
        cursorHatBob = Math.min(1, Math.hypot(dx, dy) / 32);
        cursorX = x;
        cursorY = y;
      }

      canvas.addEventListener("mousemove", (e) => {
        const r = canvas.getBoundingClientRect();
        setCursorPosition(
          (e.clientX - r.left) * (W / r.width),
          (e.clientY - r.top) * (H / r.height),
        );
      });
      function moveCursorToTouch(e) {
        e.preventDefault();
        const t = e.touches[0] || e.changedTouches[0];
        if (!t) return;
        const r = canvas.getBoundingClientRect();
        setCursorPosition(
          Math.max(0, Math.min(W, (t.clientX - r.left) * (W / r.width))),
          Math.max(0, Math.min(H, (t.clientY - r.top) * (H / r.height))),
        );
      }
      canvas.addEventListener("touchstart", moveCursorToTouch, {
        passive: false,
      });
      canvas.addEventListener("touchmove", moveCursorToTouch, {
        passive: false,
      });

      window.addEventListener("resize", () => {
        const oldW = W,
          oldH = H;
        if (!resizeCanvasForViewport()) return;
        const scaleX = W / oldW,
          scaleY = H / oldH;
        [embers, stars, snowflakes].forEach((particles) => {
          particles.forEach((particle) => {
            particle.x *= scaleX;
            particle.y *= scaleY;
          });
        });
        if (game.running) {
          game.objects.forEach((object) => {
            object.x *= scaleX;
            object.y *= scaleY;
          });
        }
        cursorX = W / 2;
        cursorY = H * 0.88;
      });

      // Check if object is inside cursor box
      function getBoxWidthMultiplier() {
        return (
          (game.boxWidenTime > 0 ? 1.5 : 1) *
          (game.difficultyKey === "easy" && game.zenTime > 0 ? 1.25 : 1)
        );
      }

      function objectInBox(o) {
        const boxWidth = cursorBox.w * getBoxWidthMultiplier();
        return (
          Math.abs(o.x - cursorX) < boxWidth / 2 + o.r * 0.3 &&
          Math.abs(o.y - cursorY) < cursorBox.h / 2 + o.r * 0.3
        );
      }

      function collectObject(o) {
        if (o.dead) return;
        o.dead = true;
        const strings = getStrings();
        if (o.boxWiden) {
          game.boxWidenTime = 5;
          playHolidayChime();
          showFloatingText(o.x, o.y, strings.floatBoxWiden, o.glow);
          collectBurst(o.x, o.y, o.glow);
          return;
        }
        if (o.powerUp) {
          if (o.kind === "bere") game.achievementStats.espressosCaught += 1;
          game.multiplierTime = 5;
          updateMultiplierHud();
          if (game.difficulty.christmas) playHolidayChime();
          else playPowerUpSound();
          showFloatingText(o.x, o.y, strings.floatDoubleScore, o.glow);
          collectBurst(o.x, o.y, o.glow);
          return;
        }
        if (o.good) {
          if (o.kind === "ceafaPorc") game.achievementStats.donutsCaught += 1;
          if (game.difficultyKey === "easy") {
            if (o.kind === "frigarui") game.achievementStats.brisketCaught += 1;
            if (o.kind === "prodHotfix")
              game.achievementStats.hotfixCaught += 1;
            if (o.kind === "palinca") {
              game.zenTime = 4;
              showFloatingText(o.x, o.y - 20, strings.floatZenPace, "#ffe0a0");
            }
            if (o.kind === "espresso") {
              game.clearVisionTime = 5;
              showFloatingText(
                o.x,
                o.y - 20,
                strings.floatClearVision,
                "#fff0cc",
              );
            }
          }
          const points = o.points * (game.multiplierTime > 0 ? 2 : 1);
          game.score += points;
          if (o.kind === "palinca") {
            playWarmCiderChime();
          } else if (o.kind === "prodHotfix") {
            playHotfixCatchChime();
          } else if (o.kind === "espresso") {
            playNitroColdBrewArpeggio();
          } else if (
            game.difficulty.christmas &&
            (o.holidayBonus ||
              o.kind === "greenPipeline" ||
              o.kind === "chocolateCake")
          ) {
            playHolidayChime();
          } else {
            playCatchSound();
          }
          updateScore();
          showFloatingText(o.x, o.y, `+${points}`, o.glow);
          collectBurst(o.x, o.y, o.glow || o.color);
        } else {
          game.score = Math.max(0, game.score + o.points);
          game.lives -= 1;
          updateLives();
          if (o.kind === "prodBug") playBroccoliAlert();
          else beep(140, 0.22, "sawtooth", 0.2);
          updateScore();
          showFloatingText(o.x, o.y, strings.floatLifeLost, "#ff8878");
          if (game.lives <= 0) {
            endGame(o.kind);
            return;
          }
          collectBurst(o.x, o.y, o.glow || o.color);
        }
      }

      function showFloatingText(x, y, text, color) {
        const label = document.createElement("span");
        label.className = "floating-text";
        label.textContent = text;
        label.style.left = `${x}px`;
        label.style.top = `${y}px`;
        label.style.color = color;
        document.getElementById("game").appendChild(label);
        setTimeout(() => label.remove(), 800);
      }

      function collectBurst(x, y, color) {
        for (let i = 0; i < 8; i++) {
          const p = document.createElement("div");
          const angle = (i / 8) * Math.PI * 2;
          const dist = 30 + Math.random() * 30;
          p.style.cssText = `
                position:absolute; left:${x}px; top:${y}px;
                width:6px; height:6px; border-radius:50%;
                background:${color}; box-shadow:0 0 10px ${color};
                pointer-events:none; z-index:4;
                transition: transform 0.4s ease-out, opacity 0.4s;
              `;
          p.className = "burst";
          document.getElementById("game").appendChild(p);
          requestAnimationFrame(() => {
            p.style.transform = `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist}px)`;
            p.style.opacity = "0";
          });
          setTimeout(() => p.remove(), 400);
        }
      }

      function updateScore() {
        document.getElementById("score").textContent = game.score;
      }

      function updateLives() {
        const container = document.getElementById("lives");
        const hearts = [];
        for (let i = 0; i < 3; i++) {
          const active = i < game.lives;
          const shine = active
            ? '<path class="heart-shine" d="M6.2 7.2c-1.1.5-1.8 1.6-1.7 2.8" fill="none"/>'
            : "";
          hearts.push(
            `<svg class="hud-heart ${active ? "is-active" : "is-lost"}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.7-9.6-9.1C.8 8.1 2.7 4.5 6.3 4.5c2.1 0 3.9 1.1 5.7 3.1 1.8-2 3.6-3.1 5.7-3.1 3.6 0 5.5 3.6 3.9 6.9-2.1 4.4-9.6 9.1-9.6 9.1z"/>${shine}</svg>`,
          );
        }
        container.innerHTML = hearts.join("");
        container.setAttribute("aria-label", `${Math.max(0, game.lives)} / 3`);
      }

      const timerElement = document.getElementById("timer");
      const roundCueElement = document.getElementById("roundCue");
      const multiplierElement = document.getElementById("multiplier");
      const nightEffectsElement = document.getElementById("nightEffects");
      const zenTimerElement = document.getElementById("zenTimer");
      const clearVisionTimerElement =
        document.getElementById("clearVisionTimer");
      let lastDisplayedSeconds = null;
      let lastDisplayedMultiplierSeconds = null;
      let lastZenSeconds = -1;
      let lastClearVisionSeconds = -1;

      function updateTimer() {
        if (game.endless) {
          const seconds = Math.max(0, Math.floor(game.elapsedTime));
          if (seconds === lastDisplayedSeconds) return;
          lastDisplayedSeconds = seconds;
          timerElement.textContent = `∞ ${seconds} s`;
          timerElement.classList.remove("urgent");
          return;
        }
        const seconds = Math.max(0, Math.ceil(game.timeLeft));
        if (seconds === lastDisplayedSeconds) return;
        lastDisplayedSeconds = seconds;
        timerElement.textContent = `${seconds} s`;
        timerElement.classList.toggle("urgent", seconds <= 10);
      }

      function updateScheduledBonusCue() {
        if (
          game.difficultyKey !== "normal" ||
          game.bonusCuePlayed ||
          game.shiftDropTimer > 1.2
        )
          return;
        const { kinds } = game.difficulty.shiftDrops;
        const kind = kinds[game.shiftDropIndex % kinds.length];
        const item = TYPE_TABLES.standard.types.find(
          (type) => type.kind === kind,
        );
        if (!item) throw new Error(`Unknown scheduled bonus cue: ${kind}`);
        game.bonusCuePlayed = true;
        roundCueElement.textContent = getStrings().nextUp(getItemLabel(item));
        roundCueElement.classList.remove("hidden", "is-closing");
        playScheduledBonusCue();
      }

      function updateNightEffectsHud() {
        if (game.difficultyKey !== "easy") {
          nightEffectsElement.classList.add("hidden");
          return;
        }
        const strings = getStrings();
        const zenSeconds = Math.ceil(game.zenTime);
        const visionSeconds = Math.ceil(game.clearVisionTime);
        nightEffectsElement.classList.toggle(
          "hidden",
          zenSeconds <= 0 && visionSeconds <= 0,
        );
        if (zenSeconds !== lastZenSeconds) {
          lastZenSeconds = zenSeconds;
          zenTimerElement.classList.toggle("hidden", zenSeconds <= 0);
          if (zenSeconds > 0)
            zenTimerElement.textContent = strings.hudZen(zenSeconds);
        }
        if (visionSeconds !== lastClearVisionSeconds) {
          lastClearVisionSeconds = visionSeconds;
          clearVisionTimerElement.classList.toggle(
            "hidden",
            visionSeconds <= 0,
          );
          if (visionSeconds > 0)
            clearVisionTimerElement.textContent =
              strings.hudClearVision(visionSeconds);
        }
      }

      function getNightDimTarget() {
        const lighting = game.difficulty.nightLighting;
        if (game.clearVisionTime > 0) return lighting.clearVisionAlpha;
        const elapsed = game.endless
          ? game.elapsedTime % CONFIG.gameDuration
          : CONFIG.gameDuration - game.timeLeft;
        if (elapsed < CONFIG.gameDuration * 0.25) return lighting.earlyAlpha;
        if (elapsed < CONFIG.gameDuration * 0.75) return lighting.middleAlpha;
        return lighting.finalAlpha;
      }

      function updateNightDimming(dt) {
        if (game.difficultyKey !== "easy") return;
        const target = getNightDimTarget();
        if (target !== game.dimTargetAlpha) {
          const wasClearVision =
            game.dimTargetAlpha ===
            game.difficulty.nightLighting.clearVisionAlpha;
          game.dimStartAlpha = game.currentDimAlpha;
          game.dimTargetAlpha = target;
          game.dimTransitionElapsed = 0;
          game.dimTransitionDuration =
            target === game.difficulty.nightLighting.clearVisionAlpha
              ? 0.3
              : wasClearVision
                ? 0.6
                : 0.8;
        }
        if (game.dimTransitionElapsed >= game.dimTransitionDuration) return;
        game.dimTransitionElapsed = Math.min(
          game.dimTransitionDuration,
          game.dimTransitionElapsed + dt,
        );
        const progress = game.dimTransitionElapsed / game.dimTransitionDuration;
        const eased = progress * progress * (3 - 2 * progress);
        game.currentDimAlpha =
          game.dimStartAlpha +
          (game.dimTargetAlpha - game.dimStartAlpha) * eased;
      }

      function activateClosingRush() {
        const rush = game.difficulty.closingRush;
        game.closingRushActive = true;
        game.minimumSpawnInterval = rush.minimumSpawnInterval / 1000;
        game.spawnRate = Math.max(
          game.minimumSpawnInterval,
          game.spawnRate * rush.spawnIntervalMultiplier,
        );
        for (let i = 0; i < game.objects.length; i++) {
          game.objects[i].vy *= rush.fallSpeedMultiplier;
        }
        roundCueElement.textContent = getStrings().closingRushCue;
        roundCueElement.classList.remove("hidden");
        roundCueElement.classList.add("is-closing");
        timerElement.classList.add("closing-rush");
        playClosingRushCue();
      }

      function updateMultiplierHud() {
        if (game.multiplierTime <= 0) {
          if (!multiplierElement.classList.contains("hidden"))
            multiplierElement.classList.add("hidden");
          lastDisplayedMultiplierSeconds = null;
          return;
        }
        const seconds = Math.ceil(game.multiplierTime);
        if (multiplierElement.classList.contains("hidden"))
          multiplierElement.classList.remove("hidden");
        if (seconds !== lastDisplayedMultiplierSeconds) {
          lastDisplayedMultiplierSeconds = seconds;
          multiplierElement.textContent = getStrings().hudMultiplier(seconds);
        }
      }

      function updateDifficultyMenu(difficultyKey) {
        const difficulty = DIFFICULTIES[difficultyKey];
        if (!difficulty)
          throw new Error(`Unknown difficulty: ${difficultyKey}`);
        const difficultyText = getDifficultyText(difficultyKey);
        const strings = getStrings();
        const isXmas = Boolean(difficulty.christmas);
        selectedDifficultyKey = difficultyKey;
        backgroundMusicForRound = false;
        stopBackgroundMusic();
        document.getElementById("modePace").textContent = difficultyText.pace;
        document.getElementById("difficultyHint").textContent =
          difficultyText.description;
        document.getElementById("modeTip").textContent = difficultyText.tip;
        document.querySelectorAll(".difficulty-card").forEach((card) => {
          card.classList.toggle(
            "is-selected",
            card.querySelector('input[name="difficulty"]').checked,
          );
        });
        document.getElementById("ceafaLegendPoints").textContent = isXmas
          ? "+50"
          : "+25";
        const greenPipelineName = document.getElementById(
          "greenPipelineLegendName",
        );
        const greenPipelinePoints = document.getElementById(
          "greenPipelineLegendPoints",
        );
        const bonusHealthName = document.getElementById(
          "bonusHealthLegendName",
        );
        const bonusHealthPoints = document.getElementById(
          "bonusHealthLegendPoints",
        );
        const powerUpName = document.getElementById("powerUpLegendName");
        const powerUpIcon = document.getElementById("powerUpLegendIcon");
        const greenPipelineIcon = document.getElementById(
          "greenPipelineLegendIcon",
        );
        const bonusHealthIcon = document.getElementById(
          "bonusHealthLegendIcon",
        );
        const icons = {
          greenPipeline:
            '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="3.2" width="19" height="17.6" rx="3.2" fill="#bbf7d0" stroke="#15803d" stroke-width="1.2"/><path d="M6.5 12h11" stroke="#16a34a" stroke-width="1.8" stroke-linecap="round"/><circle cx="6.5" cy="12" r="2.3" fill="#15803d"/><circle cx="12" cy="12" r="2.3" fill="#16a34a"/><circle cx="17.5" cy="12" r="2.3" fill="#22c55e"/></svg>',
          chocolateCake:
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18.5L19.5 11.5L21 18.5H3z" fill="#4a1e09"/><path d="M5.2 15.6L19.9 10.6L20.3 12.2L4.2 17.2z" fill="#f59e0b"/><path d="M3 15.2L19.2 8.2L21 10.5L16.2 12.5V14.7L4.4 17.3z" fill="#5c2d16"/><path d="M5.5 14.5L18.6 8.8" fill="none" stroke="#b46936" stroke-width="1.1"/></svg>',
          palinca:
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 8h13v10a3 3 0 0 1-3 3H7.5a3 3 0 0 1-3-3z" fill="#d97706" stroke="#92400e" stroke-width="1.2"/><path d="M17.5 10h2a2.3 2.3 0 0 1 0 5h-2" fill="none" stroke="#92400e" stroke-width="1.8"/><path d="M5 8c0-2 1.5-3 3-2.7.8-1.2 3-1.2 3.8 0 1.5-.3 3.1.7 3.1 2.7z" fill="#fffbeb"/></svg>',
          frigarui:
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18L19 4" stroke="#451a03" stroke-width="1.4" stroke-linecap="round"/><rect x="7" y="9" width="10" height="5" rx="2.2" transform="rotate(-45 12 11.5)" fill="#7c2d12" stroke="#451a03" stroke-width="1"/><circle cx="16.5" cy="6.5" r="1.2" fill="#fdba74"/></svg>',
          vinFiert:
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10l-1.5 7.5a3.5 3.5 0 0 1-7 0z" fill="#8b1e1e" stroke="#5f1212" stroke-width="1.2"/><path d="M12 14v5M8.5 21h7" fill="none" stroke="#5f1212" stroke-width="1.3" stroke-linecap="round"/></svg>',
          sarmale:
            '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="14" height="7" rx="3" fill="#65a30d" stroke="#365314" stroke-width="1"/><rect x="8" y="10" width="14" height="7" rx="3" fill="#84cc16" stroke="#365314" stroke-width="1"/><ellipse cx="12.5" cy="11" rx="4" ry="2" fill="#fffbeb"/></svg>',
        };

        if (difficultyKey === "easy") {
          greenPipelineName.textContent = strings.items.palinca;
          greenPipelinePoints.textContent = "+30";
          greenPipelineIcon.innerHTML = icons.palinca;
          bonusHealthName.textContent = strings.items.frigarui;
          bonusHealthPoints.textContent = "+35";
          bonusHealthIcon.innerHTML = icons.frigarui;
          powerUpName.textContent = strings.items.espresso;
          powerUpIcon.className = "bonus-icon is-espresso";
        } else if (difficultyKey === "christmas") {
          greenPipelineName.textContent = strings.items.vinFiert;
          greenPipelinePoints.textContent = "+0";
          greenPipelineIcon.innerHTML = icons.vinFiert;
          bonusHealthName.textContent = strings.items.sarmale;
          bonusHealthPoints.textContent = "+40";
          bonusHealthIcon.innerHTML = icons.sarmale;
          powerUpName.textContent = strings.items.bere;
          powerUpIcon.className = "bonus-icon is-wine";
        } else {
          greenPipelineName.textContent = strings.items.greenPipeline;
          greenPipelinePoints.textContent = "+40";
          greenPipelineIcon.innerHTML = icons.greenPipeline;
          bonusHealthName.textContent = strings.items.chocolateCake;
          bonusHealthPoints.textContent = "+35";
          bonusHealthIcon.innerHTML = icons.chocolateCake;
          powerUpName.textContent = strings.items.bere;
          powerUpIcon.className = "bonus-icon is-beer";
        }
        const bgKey = BG_MODE_KEYS?.[difficultyKey] || "day";
        const menuEl = document.getElementById("titleScreen");
        const nextImg = BG_IMAGE_CACHE?.[bgKey];

        if (menuEl && nextImg && nextImg.src) {
          menuEl.style.backgroundImage = `url("${nextImg.src}")`;
        }
      }
      document
        .getElementById("difficultyOptions")
        .addEventListener("change", (event) => {
          const input = event.target;
          if (
            !(input instanceof HTMLInputElement) ||
            input.name !== "difficulty"
          )
            return;
          updateDifficultyMenu(input.value);
        });
      document
        .getElementById("durationOptions")
        .addEventListener("change", (event) => {
          const input = event.target;
          if (!(input instanceof HTMLInputElement) || input.name !== "duration")
            return;
          document.querySelectorAll(".duration-option").forEach((option) => {
            option.classList.toggle(
              "is-selected",
              option.querySelector('input[name="duration"]').checked,
            );
          });
        });
      applyLanguage();
      document.getElementById("startButton").focus();

      function spawnObject() {
        const type = pickType();
        const x = 80 + Math.random() * (W - 160);
        const hasDrift = Boolean(type.driftAmplitude);
        const endlessSpeedMultiplier = game.endless
          ? 1 + Math.min(0.65, Math.max(0, game.elapsedTime - 60) * 0.006)
          : 1;
        game.objects.push({
          x,
          originX: x,
          y: -60,
          vy:
            (game.difficulty.fallSpeed +
              Math.random() * game.difficulty.fallSpeedVariation) *
            (type.fallSpeedMultiplier || 1) *
            (game.closingRushActive
              ? game.difficulty.closingRush.fallSpeedMultiplier
              : 1) *
            endlessSpeedMultiplier,
          vx:
            hasDrift || type.kind === "prodHotfix"
              ? 0
              : (Math.random() - 0.5) * 1.2,
          driftPhase: hasDrift ? Math.random() * Math.PI * 2 : 0,
          driftSpeed: type.driftSpeed || 0,
          r: OBJECT_SIZES[type.kind] || 40,
          ...type,
          dead: false,
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.04,
          wobble: Math.random() * Math.PI * 2,
          wobbleSpeed: 0.02 + Math.random() * 0.03,
        });
        if (type.kind === "prodHotfix" && game.difficultyKey === "easy")
          playNightWindowBell();
      }

      function startGame() {
        const selectedDifficulty = document.querySelector(
          'input[name="difficulty"]:checked',
        )?.value;
        const difficulty = DIFFICULTIES[selectedDifficulty];
        if (!selectedDifficulty || !difficulty)
          throw new Error("Choose a valid difficulty before starting.");
        if (isTouchDevice()) requestGameFullscreen();
        const selectedDuration =
          document.querySelector('input[name="duration"]:checked')?.value ||
          "timed";
        const isEndless = selectedDuration === "endless";
        selectedDifficultyKey = selectedDifficulty;
        pausedForVisibility = false;
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        document.querySelectorAll("#game .burst").forEach((el) => el.remove());

        document.getElementById("titleScreen").classList.add("hidden");
        document.getElementById("gameOver").classList.add("hidden");
        document.getElementById("pauseScreen").classList.add("hidden");
        document.getElementById("hud").classList.remove("hidden");
        canvas.classList.remove("hidden");

        game = {
          running: true,
          paused: false,
          endless: isEndless,
          score: 0,
          lives: 3,
          timeLeft: CONFIG.gameDuration,
          elapsedTime: 0,
          multiplierTime: 0,
          boxWidenTime: 0,
          zenTime: 0,
          clearVisionTime: 0,
          currentDimAlpha: difficulty.nightLighting?.earlyAlpha || 0.3,
          dimTargetAlpha: difficulty.nightLighting?.earlyAlpha || 0.3,
          dimStartAlpha: difficulty.nightLighting?.earlyAlpha || 0.3,
          dimTransitionElapsed: 0,
          dimTransitionDuration: 0.3,
          nightDropTimers: createNightDropTimers(difficulty),
          shiftDropTimer: difficulty.shiftDrops?.firstIn || 0,
          shiftDropIndex: 0,
          bonusCuePlayed: false,
          closingRushActive: false,
          minimumSpawnInterval: difficulty.minimumSpawnInterval / 1000,
          difficultyKey: selectedDifficulty,
          achievementStats: {
            donutsCaught: 0,
            espressosCaught: 0,
            brisketCaught: 0,
            hotfixCaught: 0,
            timerCompleted: false,
            livesAtEnd: 3,
          },
          difficulty,
          objects: [],
          lastSpawn: 0,
          lastTime: performance.now(),
          spawnRate: difficulty.spawnInterval / 1000,
        };
        backgroundMusicForRound = true;
        cursorX = W / 2;
        cursorY = H * (isMobilePortraitViewport() ? 0.88 : 0.8);
        cursorHatSway = 0;
        cursorHatBob = 0;
        lastZenSeconds = -1;
        lastClearVisionSeconds = -1;
        lastDisplayedSeconds = null;
        roundCueElement.classList.add("hidden");
        roundCueElement.classList.remove("is-closing");
        timerElement.classList.remove("closing-rush");
        updateScore();
        updateLives();
        updateTimer();
        updateMultiplierHud();
        updateNightEffectsHud();
        updatePauseButtonLabel();
        startBackgroundMusic();
        rafId = requestAnimationFrame(loop);
      }

      function togglePause(focus = true) {
        if (!game.running) return;
        game.paused = !game.paused;
        const pauseScreen = document.getElementById("pauseScreen");
        pauseScreen.classList.toggle("hidden", !game.paused);
        updatePauseButtonLabel();

        if (game.paused) {
          if (rafId) cancelAnimationFrame(rafId);
          rafId = null;
          stopBackgroundMusic();
          if (focus) document.getElementById("resumeButton").focus();
          return;
        }

        game.lastTime = performance.now();
        startBackgroundMusic();
        rafId = requestAnimationFrame(loop);
        if (focus) document.getElementById("pauseButton").focus();
      }

      document.addEventListener("keydown", (event) => {
        if (
          (event.code === "KeyP" || event.code === "Escape") &&
          game.running
        ) {
          event.preventDefault();
          togglePause();
        }
      });

      document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
          if (game.running && !game.paused) {
            pausedForVisibility = true;
            togglePause(false);
          }
          return;
        }
        if (!pausedForVisibility) return;
        pausedForVisibility = false;
        if (game.running && game.paused) togglePause(false);
      });

      function endGame(hazardKind = null) {
        game.running = false;
        game.paused = false;
        pausedForVisibility = false;
        game.achievementStats.livesAtEnd = game.lives;
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        playGameOverSound();
        document.getElementById("pauseScreen").classList.add("hidden");
        const strings = getStrings();
        const rank = getRank(game.score);
        const difficultyText = getDifficultyText(game.difficultyKey);
        document.getElementById("goRank").textContent = rank.title;
        document.getElementById("goScore").textContent = strings.gameOverScore(
          difficultyText.label,
          game.score,
          game.endless,
          game.elapsedTime,
        );
        renderAchievements();
        const gameOverMessage = strings.hazards[hazardKind] || rank.message;
        document.getElementById("goDialogue").innerHTML =
          `<span class="speaker">${strings.shiftReportSpeaker}</span> "${gameOverMessage}"`;
        document.getElementById("gameOver").classList.remove("hidden");
        document.getElementById("playAgainButton").focus();
        document.getElementById("hud").classList.add("hidden");
      }
      function renderAchievements() {
        const list = document.getElementById("achievementList");
        const strings = getStrings();
        const unlocked = ACHIEVEMENTS.map((achievement, index) => ({
          ...achievement,
          ...strings.achievements[index],
        })).filter(
          (achievement) =>
            (!achievement.nightOnly || game.difficultyKey === "easy") &&
            achievement.isUnlocked(game.achievementStats),
        );
        list.replaceChildren();
        document
          .getElementById("achievementEmpty")
          .classList.toggle("hidden", unlocked.length > 0);
        unlocked.forEach((achievement) => {
          const badge = document.createElement("li");
          badge.className = "achievement-badge";
          const title = document.createElement("strong");
          title.textContent = `🏅 ${achievement.title}`;
          const description = document.createElement("span");
          description.textContent = achievement.description;
          badge.append(title, description);
          list.append(badge);
        });
      }

      function showMenu() {
        backgroundMusicForRound = false;
        stopBackgroundMusic();
        pausedForVisibility = false;
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        game.running = false;
        game.paused = false;
        updatePauseButtonLabel();
        document.getElementById("pauseScreen").classList.add("hidden");
        document.getElementById("gameOver").classList.add("hidden");
        document.getElementById("hud").classList.add("hidden");
        canvas.classList.add("hidden");
        document.getElementById("titleScreen").classList.remove("hidden");
        document.getElementById("startButton").focus();
      }

      function loop(now) {
        if (!game.running || game.paused) return;
        const dt = Math.min((now - game.lastTime) / 1000, 0.05);
        const frameScale = dt * 60;
        game.lastTime = now;
        game.elapsedTime += dt;

        if (!game.endless) {
          game.timeLeft -= dt;
          if (game.timeLeft <= 0) {
            game.timeLeft = 0;
            game.achievementStats.timerCompleted = true;
            endGame();
            return;
          }
          if (
            game.difficulty.closingRush &&
            !game.closingRushActive &&
            game.timeLeft <= game.difficulty.closingRush.seconds
          ) {
            activateClosingRush();
          }
        } else if (
          game.difficulty.closingRush &&
          !game.closingRushActive &&
          game.elapsedTime >=
            CONFIG.gameDuration - game.difficulty.closingRush.seconds
        ) {
          activateClosingRush();
        }
        game.multiplierTime = Math.max(0, game.multiplierTime - dt);
        game.boxWidenTime = Math.max(0, game.boxWidenTime - dt);
        game.zenTime = Math.max(0, game.zenTime - dt);
        game.clearVisionTime = Math.max(0, game.clearVisionTime - dt);
        game.shiftDropTimer = Math.max(0, game.shiftDropTimer - dt);
        if (game.nightDropTimers) {
          for (let i = 0; i < NIGHT_DROP_PRIORITY.length; i++) {
            const kind = NIGHT_DROP_PRIORITY[i];
            game.nightDropTimers[kind] = Math.max(
              0,
              game.nightDropTimers[kind] - dt,
            );
          }
        }
        updateNightDimming(dt);
        updateScheduledBonusCue();
        updateMultiplierHud();
        updateNightEffectsHud();
        updateTimer();

        game.lastSpawn += dt;
        const nightCycleElapsed = game.endless
          ? game.elapsedTime % CONFIG.gameDuration
          : CONFIG.gameDuration - game.timeLeft;
        const nightCadenceBoost =
          game.difficultyKey === "easy" &&
          nightCycleElapsed >= CONFIG.gameDuration * 0.75
            ? game.difficulty.nightCadenceBoost
            : 1;
        if (game.lastSpawn > game.spawnRate / nightCadenceBoost) {
          game.lastSpawn = 0;
          spawnObject();
          game.spawnRate = Math.max(
            game.minimumSpawnInterval,
            game.spawnRate - game.difficulty.spawnAcceleration / 1000,
          );
        }

        for (let i = 0; i < game.objects.length; i++) {
          const o = game.objects[i];
          if (o.driftAmplitude) {
            o.driftPhase += dt * o.driftSpeed;
            o.x = o.originX + Math.sin(o.driftPhase) * o.driftAmplitude;
          } else {
            o.x += o.vx * frameScale;
          }
          o.y += o.vy * frameScale;
          o.rot += o.rotSpeed * frameScale;

          if (o.y > H + 60) o.dead = true;
        }

        for (let i = 0; i < game.objects.length; i++) {
          const o = game.objects[i];
          if (!game.running) break;
          if (!o.dead && objectInBox(o)) collectObject(o);
        }

        let remainingObjects = 0;
        for (let i = 0; i < game.objects.length; i++) {
          const object = game.objects[i];
          if (!object.dead) game.objects[remainingObjects++] = object;
        }
        game.objects.length = remainingObjects;

        if (game.running) {
          draw();
          rafId = requestAnimationFrame(loop);
        }
      }

      // Start background animation immediately so the menu has a live scene
      let lastBgTime = performance.now();
      function bgLoop(now) {
        if (now - lastBgTime >= 1000 / 60 - 1) {
          lastBgTime = now;
          drawBackground();
        }
        requestAnimationFrame(bgLoop);
      }
      requestAnimationFrame(bgLoop);

      function traceCursorBox(width, height) {
        const radius = 12;
        ctx.beginPath();
        ctx.moveTo(-width / 2 + radius, -height / 2);
        ctx.lineTo(width / 2 - radius, -height / 2);
        ctx.quadraticCurveTo(
          width / 2,
          -height / 2,
          width / 2,
          -height / 2 + radius,
        );
        ctx.lineTo(width / 2, height / 2 - radius);
        ctx.quadraticCurveTo(
          width / 2,
          height / 2,
          width / 2 - radius,
          height / 2,
        );
        ctx.lineTo(-width / 2 + radius, height / 2);
        ctx.quadraticCurveTo(
          -width / 2,
          height / 2,
          -width / 2,
          height / 2 - radius,
        );
        ctx.lineTo(-width / 2, -height / 2 + radius);
        ctx.quadraticCurveTo(
          -width / 2,
          -height / 2,
          -width / 2 + radius,
          -height / 2,
        );
        ctx.closePath();
      }

      function drawGrillStatusLed(x, y, color, glowColor) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(x, y, 2.8, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.shadowColor = glowColor;
        ctx.shadowBlur = 7;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.arc(x - 0.8, y - 0.8, 0.9, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
        ctx.fill();
        ctx.restore();
      }

      function drawNightLighting() {
        const scale = Math.min(W / BASE_CANVAS_WIDTH, H / BASE_CANVAS_HEIGHT);
        const lanternRadius =
          game.difficulty.nightLighting.lanternRadius *
          scale *
          (game.zenTime > 0 ? 1.25 : 1);
        lightingCtx.clearRect(0, 0, W, H);
        lightingCtx.globalCompositeOperation = "source-over";
        lightingCtx.fillStyle = `rgba(8, 13, 30, ${game.currentDimAlpha})`;
        lightingCtx.fillRect(0, 0, W, H);
        lightingCtx.globalCompositeOperation = "destination-out";

        const lantern = lightingCtx.createRadialGradient(
          cursorX,
          cursorY,
          0,
          cursorX,
          cursorY,
          lanternRadius,
        );
        lantern.addColorStop(0, "rgba(0, 0, 0, 0.98)");
        lantern.addColorStop(0.58, "rgba(0, 0, 0, 0.72)");
        lantern.addColorStop(1, "rgba(0, 0, 0, 0)");
        lightingCtx.fillStyle = lantern;
        lightingCtx.beginPath();
        lightingCtx.arc(cursorX, cursorY, lanternRadius, 0, Math.PI * 2);
        lightingCtx.fill();

        const ambientX = W * 0.16,
          ambientY = H * 0.24;
        const ambientRadius =
          game.difficulty.nightLighting.ambientRadius * scale;
        const ambient = lightingCtx.createRadialGradient(
          ambientX,
          ambientY,
          0,
          ambientX,
          ambientY,
          ambientRadius,
        );
        ambient.addColorStop(0, "rgba(0, 0, 0, 0.68)");
        ambient.addColorStop(0.65, "rgba(0, 0, 0, 0.34)");
        ambient.addColorStop(1, "rgba(0, 0, 0, 0)");
        lightingCtx.fillStyle = ambient;
        lightingCtx.beginPath();
        lightingCtx.arc(ambientX, ambientY, ambientRadius, 0, Math.PI * 2);
        lightingCtx.fill();

        // Warm grill ember glow tint inside the cursor light pocket
        lightingCtx.globalCompositeOperation = "source-over";
        const warmTint = lightingCtx.createRadialGradient(
          cursorX,
          cursorY,
          0,
          cursorX,
          cursorY,
          lanternRadius * 0.85,
        );
        warmTint.addColorStop(0, "rgba(255, 218, 140, 0.14)");
        warmTint.addColorStop(0.6, "rgba(255, 196, 105, 0.05)");
        warmTint.addColorStop(1, "rgba(255, 196, 105, 0)");
        lightingCtx.fillStyle = warmTint;
        lightingCtx.beginPath();
        lightingCtx.arc(cursorX, cursorY, lanternRadius * 0.85, 0, Math.PI * 2);
        lightingCtx.fill();
      }

      function isNightLightPocket(x, y) {
        const scale = Math.min(W / BASE_CANVAS_WIDTH, H / BASE_CANVAS_HEIGHT);
        const lanternRadius =
          game.difficulty.nightLighting.lanternRadius *
          scale *
          (game.zenTime > 0 ? 1.25 : 1);
        const lanternX = x - cursorX,
          lanternY = y - cursorY;
        if (
          lanternX * lanternX + lanternY * lanternY <
          lanternRadius * lanternRadius * 0.58
        )
          return true;
        const ambientX = x - W * 0.16,
          ambientY = y - H * 0.24;
        const ambientRadius =
          game.difficulty.nightLighting.ambientRadius * scale * 0.72;
        return (
          ambientX * ambientX + ambientY * ambientY <
          ambientRadius * ambientRadius
        );
      }

      function drawNightGlowRims() {
        const pulse = 0.65 + 0.35 * Math.sin(game.elapsedTime * 7);
        if (game.zenTime > 0) {
          ctx.save();
          ctx.translate(cursorX, cursorY);
          traceCursorBox(cursorBox.w * getBoxWidthMultiplier(), cursorBox.h);
          ctx.strokeStyle = `rgba(255, 207, 111, ${0.72 + pulse * 0.25})`;
          ctx.lineWidth = 3;
          ctx.shadowColor = "#ffc75e";
          ctx.shadowBlur = 18;
          ctx.stroke();
          ctx.restore();
        }
        for (let i = 0; i < game.objects.length; i++) {
          const o = game.objects[i];
          if (o.dead) continue;
          let rimColor = null;
          if (o.kind === "prodBug" || o.kind === "serverOutage")
            rimColor = "#ff5b43";
          else if (o.kind === "prodHotfix") rimColor = "#38bdf8";
          else if (o.kind === "frigarui") rimColor = "#fb923c";
          else if (o.kind === "palinca") rimColor = "#ffe0a0";
          else if (o.kind === "espresso") rimColor = "#7dd3fc";
          if (!rimColor) continue;
          ctx.save();
          ctx.globalAlpha = 0.72 + pulse * 0.25;
          ctx.strokeStyle = rimColor;
          ctx.lineWidth = o.kind === "prodHotfix" ? 2.5 : 2;
          ctx.shadowColor = rimColor;
          ctx.shadowBlur = o.kind === "prodHotfix" ? 14 + pulse * 8 : 10;
          ctx.beginPath();
          ctx.arc(
            o.x,
            o.y,
            o.r + (o.kind === "prodHotfix" ? 8 + pulse * 3 : 6),
            0,
            Math.PI * 2,
          );
          ctx.stroke();
          ctx.restore();
        }
      }

      function drawItemLabels() {
        for (let i = 0; i < game.objects.length; i++) {
          const o = game.objects[i];
          if (o.dead) continue;
          const labelX = o.x;
          const labelY = o.y + o.r + 14;
          const visibleAtNight =
            game.difficultyKey !== "easy" ||
            game.clearVisionTime > 0 ||
            labelY <= H * 0.35 ||
            isNightLightPocket(labelX, labelY);
          if (!visibleAtNight) continue;

          const text = getItemLabel(o);
          ctx.save();
          ctx.globalAlpha = game.difficultyKey === "easy" ? 0.85 : 1;
          ctx.font = "bold 10px Georgia";
          ctx.textAlign = "center";

          // Subtle, airy translucent backdrop
          const textW = Math.min(ctx.measureText(text).width, 115);
          const padX = 6;
          const boxW = textW + padX * 2;
          const boxH = 14;
          ctx.fillStyle = "rgba(38, 24, 15, 0.28)";
          ctx.beginPath();
          ctx.roundRect(labelX - boxW / 2, labelY - 10.5, boxW, boxH, 7);
          ctx.fill();

          // Color-coded text with soft shadow
          const isHazard =
            o.good === false ||
            o.kind === "prodBug" ||
            o.kind === "serverOutage";
          const isSpecial =
            o.kind === "bere" ||
            o.kind === "espresso" ||
            o.kind === "vinFiert" ||
            o.kind === "palinca" ||
            o.kind === "bere" ||
            o.kind === "chocolateCake" ||
            o.kind === "greenPipeline" ||
            o.kind === "prodHotfix";

          ctx.shadowColor = "rgba(16, 10, 6, 0.8)";
          ctx.shadowBlur = 3.5;
          ctx.fillStyle = isHazard
            ? "#fca5a5"
            : isSpecial
              ? "#fde68a"
              : "#fff7e8";
          ctx.fillText(text, labelX, labelY, 115);
          ctx.restore();
        }
      }

      function drawTimerBar() {
        const barW = W - 40;
        const barH = 7;
        const progress = game.endless
          ? 1
          : Math.max(0, Math.min(1, game.timeLeft / CONFIG.gameDuration));
        const isLowTime = !game.endless && game.timeLeft <= 10;

        ctx.save();
        // Dark recessed track
        ctx.fillStyle = "rgba(18, 12, 8, 0.55)";
        ctx.beginPath();
        ctx.roundRect(20, 50, barW, barH, 3.5);
        ctx.fill();

        // Active timer fill (emerald-gold in Endless, gold->crimson countdown in Timed)
        if (progress > 0) {
          const fillGrad = ctx.createLinearGradient(
            20,
            50,
            20 + barW * progress,
            50,
          );
          if (game.endless) {
            fillGrad.addColorStop(0, "#10b981");
            fillGrad.addColorStop(0.5, "#f6d365");
            fillGrad.addColorStop(1, "#34d399");
          } else if (isLowTime) {
            fillGrad.addColorStop(0, "#ef4444");
            fillGrad.addColorStop(1, "#f97316");
            ctx.shadowColor = "rgba(239, 68, 68, 0.65)";
            ctx.shadowBlur = 8;
          } else {
            fillGrad.addColorStop(0, "#b88924");
            fillGrad.addColorStop(1, "#f6d365");
          }
          ctx.fillStyle = fillGrad;
          ctx.beginPath();
          ctx.roundRect(20, 50, barW * progress, barH, 3.5);
          ctx.fill();
          ctx.shadowBlur = 0;
        }

        // Thin antique brass border
        ctx.strokeStyle = "rgba(232, 200, 122, 0.45)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(20, 50, barW, barH, 3.5);
        ctx.stroke();
        ctx.restore();
      }

      const MUG_LIQUID_COLORS = {
        palinca: "#d97706",
        vinFiert: "#8b1e1e",
      };

      function draw() {
        ctx.clearRect(0, 0, W, H);
        ctx.drawImage(bgCanvas, 0, 0, W, H);

        // Objects
        for (let i = 0; i < game.objects.length; i++) {
          const o = game.objects[i];
          ctx.save();
          ctx.translate(o.x, o.y);
          ctx.rotate(o.rot);

          o.wobble += o.wobbleSpeed;
          ctx.translate(Math.sin(o.wobble) * 3, 0);

          const path = getShapePath(o.kind, o.r);

          if (
            o.kind !== "crispyFries" &&
            o.kind !== "mici" &&
            o.kind !== "sarmale" &&
            o.kind !== "prodBug"
          ) {
            const hotfixPulse =
              o.kind === "prodHotfix"
                ? 0.5 + 0.5 * Math.sin(game.elapsedTime * 7)
                : 0;
            ctx.shadowColor =
              o.kind === "prodHotfix" ||
              o.kind === "palinca" ||
              o.kind === "espresso" ||
              o.kind === "bere" ||
              o.kind === "vinFiert"
                ? o.glow
                : "rgba(0, 0, 0, 0.48)";
            ctx.shadowBlur =
              o.kind === "prodHotfix"
                ? 12 + hotfixPulse * 12
                : o.kind === "palinca"
                  ? 12
                  : o.kind === "bere"
                    ? 9
                    : 7;
            ctx.shadowOffsetY = 3;
            ctx.fillStyle = o.color;
            ctx.fill(path);

            ctx.shadowBlur = 0;
            ctx.shadowOffsetY = 0;
            ctx.save();
            ctx.clip(path);
            const surfaceShade = ctx.createLinearGradient(0, -o.r, 0, o.r);
            surfaceShade.addColorStop(0, "rgba(255, 255, 255, 0.46)");
            surfaceShade.addColorStop(0.28, "rgba(255, 255, 255, 0.1)");
            surfaceShade.addColorStop(1, "rgba(0, 0, 0, 0.34)");
            ctx.fillStyle = surfaceShade;
            ctx.fillRect(-o.r, -o.r, o.r * 2, o.r * 2);
            ctx.restore();

            ctx.strokeStyle = "rgba(20, 17, 26, 0.58)";
            ctx.lineWidth = 2;
            ctx.stroke(path);
            ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
            ctx.lineWidth = 1;
            ctx.stroke(path);
          } else {
            ctx.shadowColor = "rgba(0, 0, 0, 0.48)";
            ctx.shadowBlur = 8;
            ctx.shadowOffsetY = 3;
          }

          const s = o.r / 26;

          if (o.kind === "crispyFries") {
            ctx.save();

            // Soft ground/drop shadow so the fries pop off the snow/background
            ctx.fillStyle = "rgba(0, 0, 0, 0.25)";
            ctx.beginPath();
            ctx.ellipse(0, 18 * s, 12 * s, 3.5 * s, 0, 0, Math.PI * 2);
            ctx.fill();

            // Golden crinkle/cut fries sticking out
            const fries = [
              [-10, -18, 4.2, 16, "#fde047", "#ca8a04"],
              [-4.5, -21, 4.4, 19, "#fef08a", "#ca8a04"],
              [1, -20, 4.4, 18, "#fde047", "#ca8a04"],
              [6.5, -17, 4.2, 15, "#fef08a", "#ca8a04"],
            ];

            fries.forEach(([fx, fy, fw, fh, fillCol, strokeCol]) => {
              ctx.fillStyle = fillCol;
              ctx.strokeStyle = strokeCol;
              ctx.lineWidth = 1.1 * s;
              ctx.beginPath();
              ctx.roundRect(fx * s, fy * s, fw * s, fh * s, 1.4 * s);
              ctx.fill();
              ctx.stroke();

              // Crisp highlight line on each fry
              ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
              ctx.lineWidth = 0.8 * s;
              ctx.beginPath();
              ctx.moveTo((fx + 1.1) * s, (fy + 2.5) * s);
              ctx.lineTo((fx + 1.1) * s, (fy + fh - 3) * s);
              ctx.stroke();
            });

            // Warm kraft paper cup / sleeve (no red "hazard" look)
            const cupGrad = ctx.createLinearGradient(
              -13 * s,
              -4 * s,
              13 * s,
              18 * s,
            );
            cupGrad.addColorStop(0, "#d6a87c");
            cupGrad.addColorStop(0.55, "#c28e5e");
            cupGrad.addColorStop(1, "#9c6b3f");

            ctx.fillStyle = cupGrad;
            ctx.strokeStyle = "#5c3a1e";
            ctx.lineWidth = 1.4 * s;
            ctx.beginPath();
            ctx.moveTo(-13 * s, -4 * s);
            ctx.quadraticCurveTo(0, -1 * s, 13 * s, -4 * s);
            ctx.lineTo(9.5 * s, 17.5 * s);
            ctx.lineTo(-9.5 * s, 17.5 * s);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Rolled top rim on the kraft sleeve
            ctx.strokeStyle = "#e6be96";
            ctx.lineWidth = 1.5 * s;
            ctx.beginPath();
            ctx.moveTo(-12.2 * s, -3.2 * s);
            ctx.quadraticCurveTo(0, -0.4 * s, 12.2 * s, -3.2 * s);
            ctx.stroke();

            // Subtle folded seam / stamp detail in center
            ctx.strokeStyle = "rgba(92, 58, 30, 0.45)";
            ctx.lineWidth = 1.1 * s;
            ctx.beginPath();
            ctx.moveTo(0, 1.5 * s);
            ctx.lineTo(0, 15.5 * s);
            ctx.stroke();

            // Tiny salt/pepper/herb speckles on the fries
            const specks = [
              [-8, -10, "#ffffff"],
              [-2.5, -13, "#fef9c3"],
              [3, -11, "#ffffff"],
              [8, -8, "#4d7c0f"],
            ];
            specks.forEach(([px, py, pcol]) => {
              ctx.fillStyle = pcol;
              ctx.beginPath();
              ctx.arc(px * s, py * s, 0.9 * s, 0, Math.PI * 2);
              ctx.fill();
            });

            ctx.restore();
          }

          if (o.kind === "mici") {
            ctx.save();

            const sausages = [
              { x: -19, y: -10.5, w: 26, h: 8.8, rot: -0.06, bend: -1.4 },
              { x: -17, y: 0.8, w: 26.5, h: 9.0, rot: 0.05, bend: 1.2 },
            ];

            sausages.forEach((m) => {
              ctx.save();
              ctx.translate((m.x + m.w * 0.5) * s, (m.y + m.h * 0.5) * s);
              ctx.rotate(m.rot);

              const hw = m.w * 0.5 * s;
              const hh = m.h * 0.5 * s;
              const b = m.bend * s;

              // Organic curved sausage path (no rigid rectangle)
              ctx.beginPath();
              ctx.moveTo(-hw + hh * 0.6, -hh);
              ctx.quadraticCurveTo(0, -hh + b, hw - hh * 0.6, -hh);
              ctx.bezierCurveTo(
                hw + 1.2 * s,
                -hh,
                hw + 1.2 * s,
                hh,
                hw - hh * 0.6,
                hh,
              );
              ctx.quadraticCurveTo(0, hh + b, -hw + hh * 0.6, hh);
              ctx.bezierCurveTo(
                -hw - 1.2 * s,
                hh,
                -hw - 1.2 * s,
                -hh,
                -hw + hh * 0.6,
                -hh,
              );
              ctx.closePath();

              // Rich roasted meat shading
              const meatGrad = ctx.createLinearGradient(0, -hh, 0, hh);
              meatGrad.addColorStop(0, "#6e2b16");
              meatGrad.addColorStop(0.28, "#8f3b1e");
              meatGrad.addColorStop(0.7, "#5e200e");
              meatGrad.addColorStop(1, "#381106");
              ctx.fillStyle = meatGrad;
              ctx.fill();

              // Clip inside sausage for realistic sear marks, texture & oil sheen
              ctx.save();
              ctx.clip();

              // Soft Maillard sear bands (blurred look instead of hard black lines)
              ctx.strokeStyle = "rgba(28, 7, 3, 0.72)";
              ctx.lineWidth = 2.1 * s;
              ctx.lineCap = "round";
              for (let gx = -hw + 5 * s; gx <= hw - 4 * s; gx += 5.4 * s) {
                ctx.beginPath();
                ctx.moveTo(gx, -hh);
                ctx.quadraticCurveTo(gx + 1.2 * s, b, gx + 1.8 * s, hh);
                ctx.stroke();
              }

              // Subtle minced-meat & herb/pepper texture flecks
              const flecks = [
                [-8, -1.5, "rgba(217, 130, 88, 0.35)"],
                [-3, 1.8, "rgba(35, 10, 4, 0.45)"],
                [2, -1.2, "rgba(235, 165, 120, 0.3)"],
                [7, 1.4, "rgba(35, 10, 4, 0.45)"],
                [-5, 0.5, "rgba(235, 165, 120, 0.25)"],
                [5, -0.8, "rgba(35, 10, 4, 0.4)"],
              ];
              flecks.forEach(([fx, fy, col]) => {
                ctx.fillStyle = col;
                ctx.beginPath();
                ctx.arc(fx * s, fy * s + b * 0.5, 0.95 * s, 0, Math.PI * 2);
                ctx.fill();
              });

              // Warm sizzle/oil sheen along the upper ridge
              const sheenGrad = ctx.createLinearGradient(0, -hh, 0, 0);
              sheenGrad.addColorStop(0, "rgba(255, 215, 175, 0.32)");
              sheenGrad.addColorStop(1, "rgba(255, 215, 175, 0)");
              ctx.fillStyle = sheenGrad;
              ctx.fillRect(-hw, -hh + 0.8 * s, m.w * s, hh * 0.85);

              ctx.restore();
              ctx.restore();
            });

            // Realistic golden-ochre Romanian mustard dollop (no cartoon outline)
            const mx = 14.5 * s;
            const my = 3.5 * s;

            const mustGrad = ctx.createRadialGradient(
              mx - 1.8 * s,
              my - 2.0 * s,
              0.8 * s,
              mx,
              my,
              7.2 * s,
            );
            mustGrad.addColorStop(0, "#ebd060");
            mustGrad.addColorStop(0.55, "#cfa229");
            mustGrad.addColorStop(0.9, "#9e7414");
            mustGrad.addColorStop(1, "#7d590c");

            ctx.fillStyle = mustGrad;
            ctx.beginPath();
            ctx.moveTo(mx - 6.2 * s, my + 1.5 * s);
            ctx.bezierCurveTo(
              mx - 6.8 * s,
              my - 3.5 * s,
              mx - 2.2 * s,
              my - 6.2 * s,
              mx + 1.2 * s,
              my - 6.8 * s,
            );
            ctx.bezierCurveTo(
              mx + 2.5 * s,
              my - 4.2 * s,
              mx + 6.8 * s,
              my - 2.5 * s,
              mx + 6.4 * s,
              my + 2.0 * s,
            );
            ctx.bezierCurveTo(
              mx + 5.8 * s,
              my + 6.2 * s,
              mx - 5.5 * s,
              my + 6.2 * s,
              mx - 6.2 * s,
              my + 1.5 * s,
            );
            ctx.closePath();
            ctx.fill();

            // Soft creamy swirl crease inside the mustard
            ctx.strokeStyle = "rgba(125, 89, 12, 0.45)";
            ctx.lineWidth = 1.1 * s;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.arc(mx - 0.3 * s, my + 0.4 * s, 3.2 * s, 0.3, Math.PI * 1.45);
            ctx.stroke();

            // Natural creamy gloss highlight
            ctx.fillStyle = "rgba(255, 248, 214, 0.55)";
            ctx.beginPath();
            ctx.ellipse(
              mx - 2.0 * s,
              my - 1.8 * s,
              1.8 * s,
              1.0 * s,
              -0.4,
              0,
              Math.PI * 2,
            );
            ctx.fill();

            ctx.restore();
          }

          if (o.kind === "dockerContainer") {
            ctx.save();
            ctx.clip(path);

            // Deep industrial marine-blue painted steel base
            const bodyGrad = ctx.createLinearGradient(0, -16 * s, 0, 16 * s);
            bodyGrad.addColorStop(0, "#1d6fa5");
            bodyGrad.addColorStop(0.45, "#0e5282");
            bodyGrad.addColorStop(0.85, "#093a5e");
            bodyGrad.addColorStop(1, "#062842");
            ctx.fillStyle = bodyGrad;
            ctx.fillRect(-24 * s, -24 * s, 48 * s, 48 * s);

            // Corrugated steel vertical ribs (light + shadow bevel per rib)
            for (let rx = -17; rx <= 17; rx += 4.2) {
              // Sunlit side of rib
              ctx.fillStyle = "rgba(125, 211, 252, 0.16)";
              ctx.fillRect(rx * s, -15 * s, 1.5 * s, 30 * s);

              // Shaded groove of rib
              ctx.fillStyle = "rgba(3, 21, 38, 0.42)";
              ctx.fillRect((rx + 1.5) * s, -15 * s, 1.6 * s, 30 * s);
            }

            // Heavy top & bottom structural steel header rails
            const topRailGrad = ctx.createLinearGradient(
              0,
              -17 * s,
              0,
              -11.5 * s,
            );
            topRailGrad.addColorStop(0, "#38bdf8");
            topRailGrad.addColorStop(0.35, "#0284c7");
            topRailGrad.addColorStop(1, "#07395c");
            ctx.fillStyle = topRailGrad;
            ctx.fillRect(-22 * s, -17 * s, 44 * s, 5.2 * s);

            const botRailGrad = ctx.createLinearGradient(
              0,
              10.5 * s,
              0,
              17 * s,
            );
            botRailGrad.addColorStop(0, "#0c4a6e");
            botRailGrad.addColorStop(0.3, "#073654");
            botRailGrad.addColorStop(1, "#031b2c");
            ctx.fillStyle = botRailGrad;
            ctx.fillRect(-22 * s, 10.5 * s, 44 * s, 6.5 * s);

            // Subtle horizontal seam lines along the rails
            ctx.strokeStyle = "rgba(2, 18, 33, 0.55)";
            ctx.lineWidth = 0.9 * s;
            ctx.beginPath();
            ctx.moveTo(-22 * s, -11.8 * s);
            ctx.lineTo(22 * s, -11.8 * s);
            ctx.moveTo(-22 * s, 10.5 * s);
            ctx.lineTo(22 * s, 10.5 * s);
            ctx.stroke();

            // Industrial corner castings & subtle rust/wear flecks
            const corners = [
              [-16.5, -15.5],
              [12.5, -15.5],
              [-16.5, 11.5],
              [12.5, 11.5],
            ];
            corners.forEach(([cx, cy]) => {
              ctx.fillStyle = "#082f49";
              ctx.fillRect(cx * s, cy * s, 4 * s, 4 * s);
              ctx.fillStyle = "rgba(180, 83, 9, 0.28)"; // subtle weathered rust tint
              ctx.fillRect((cx + 0.6) * s, (cy + 0.6) * s, 2.8 * s, 2.8 * s);
            });

            // Stenciled white container stack + whale hull emblem (slightly faded paint)
            ctx.save();
            ctx.translate(0, 0.5 * s);

            // Mini stacked container blocks
            const blocks = [
              [-7.5, -6.5],
              [-3.2, -6.5],
              [1.1, -6.5],
              [-3.2, -10.3],
              [1.1, -10.3],
            ];
            blocks.forEach(([bx, by]) => {
              ctx.fillStyle = "rgba(241, 245, 249, 0.88)";
              ctx.fillRect(bx * s, by * s, 3.6 * s, 3.1 * s);
            });

            // Curved whale silhouette underneath the stack
            ctx.fillStyle = "rgba(241, 245, 249, 0.9)";
            ctx.beginPath();
            ctx.moveTo(-9.5 * s, -2.5 * s);
            ctx.lineTo(6.5 * s, -2.5 * s);
            // Tail fin
            ctx.quadraticCurveTo(9.2 * s, -2.8 * s, 10.8 * s, -5.8 * s);
            ctx.quadraticCurveTo(11.6 * s, -3.5 * s, 10.2 * s, -1.6 * s);
            ctx.quadraticCurveTo(12.2 * s, -1.5 * s, 12.6 * s, -0.3 * s);
            ctx.quadraticCurveTo(10.2 * s, 0.6 * s, 8.6 * s, -0.2 * s);
            // Belly curve
            ctx.quadraticCurveTo(5.5 * s, 5.2 * s, -2.5 * s, 5.2 * s);
            ctx.quadraticCurveTo(-8.8 * s, 5.0 * s, -9.5 * s, -2.5 * s);
            ctx.closePath();
            ctx.fill();

            // Tiny stenciled eye & belly groove on the whale
            ctx.fillStyle = "#0e5282";
            ctx.beginPath();
            ctx.arc(-5.6 * s, 1.2 * s, 0.75 * s, 0, Math.PI * 2);
            ctx.fill();

            // Serial stencil code in top-right corner ("DCKR-01")
            ctx.fillStyle = "rgba(226, 232, 240, 0.65)";
            ctx.fillRect(8.5 * s, -9.5 * s, 6 * s, 0.9 * s);
            ctx.fillRect(10.5 * s, -7.8 * s, 4 * s, 0.9 * s);

            ctx.restore();

            // Soft top-left metallic sheen across the whole container
            const glossGrad = ctx.createLinearGradient(
              -18 * s,
              -16 * s,
              14 * s,
              14 * s,
            );
            glossGrad.addColorStop(0, "rgba(255, 255, 255, 0.16)");
            glossGrad.addColorStop(0.5, "rgba(255, 255, 255, 0.03)");
            glossGrad.addColorStop(1, "rgba(0, 0, 0, 0.22)");
            ctx.fillStyle = glossGrad;
            ctx.fillRect(-24 * s, -24 * s, 48 * s, 48 * s);

            ctx.restore();
          }

          if (o.kind === "ceafaPorc") {
            ctx.save();

            const thick = 6.5 * s;

            const traceSteakContour = (offsetY = 0) => {
              ctx.beginPath();
              ctx.moveTo(-17 * s, (-6 + offsetY) * s);
              ctx.bezierCurveTo(
                -15 * s,
                (-14 + offsetY) * s,
                -2 * s,
                (-14 + offsetY) * s,
                6 * s,
                (-11 + offsetY) * s,
              );
              ctx.bezierCurveTo(
                15 * s,
                (-8 + offsetY) * s,
                18 * s,
                (-1 + offsetY) * s,
                15 * s,
                (5 + offsetY) * s,
              );
              ctx.bezierCurveTo(
                11 * s,
                (10 + offsetY) * s,
                1 * s,
                (7 + offsetY) * s,
                -4 * s,
                (4 + offsetY) * s,
              );
              ctx.bezierCurveTo(
                -10 * s,
                (1 + offsetY) * s,
                -19 * s,
                (1 + offsetY) * s,
                -17 * s,
                (-6 + offsetY) * s,
              );
              ctx.closePath();
            };

            // Helper for a ruffled green lettuce leaf
            const drawSaladLeaf = (lx, ly, rx, ry, rot, ruffles = 7) => {
              ctx.save();
              ctx.translate(lx * s, ly * s);
              ctx.rotate(rot);

              const grad = ctx.createRadialGradient(
                -rx * 0.2 * s,
                -ry * 0.3 * s,
                1 * s,
                0,
                0,
                Math.max(rx, ry) * 1.2 * s,
              );
              grad.addColorStop(0, "#86efac");
              grad.addColorStop(0.55, "#22c55e");
              grad.addColorStop(1, "#15803d");

              ctx.fillStyle = grad;
              ctx.beginPath();
              const steps = ruffles * 2;
              for (let i = 0; i <= steps; i++) {
                const a = (i / steps) * Math.PI * 2;
                const wave = i % 2 === 0 ? 1.06 : 0.88;
                const px = Math.cos(a) * rx * wave * s;
                const py = Math.sin(a) * ry * wave * s;
                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
              }
              ctx.closePath();
              ctx.fill();

              // Central leaf rib
              ctx.strokeStyle = "rgba(220, 252, 231, 0.72)";
              ctx.lineWidth = 1.1 * s;
              ctx.lineCap = "round";
              ctx.beginPath();
              ctx.moveTo(-rx * 0.72 * s, 0);
              ctx.lineTo(rx * 0.75 * s, 0);
              ctx.stroke();

              ctx.restore();
            };

            // 1. Lush bed of green salad leaves underneath the pork slice
            drawSaladLeaf(-9, 5.5, 11.5, 7.5, -0.35, 7);
            drawSaladLeaf(8.5, 5.0, 11.5, 7.5, 0.35, 7);
            drawSaladLeaf(0, 8.5, 13.0, 7.2, 0.04, 8);
            drawSaladLeaf(-11, -3.5, 9.5, 6.5, -0.55, 6);
            drawSaladLeaf(11.5, -2.5, 9.5, 6.5, 0.5, 6);

            // 2. Thick 3D roasted brown side wall
            const sideGrad = ctx.createLinearGradient(0, -4 * s, 0, 12 * s);
            sideGrad.addColorStop(0, "#6b3818");
            sideGrad.addColorStop(0.5, "#4d260f");
            sideGrad.addColorStop(1, "#2e1507");

            ctx.fillStyle = sideGrad;
            ctx.beginPath();
            ctx.moveTo(-17 * s, -6 * s);
            ctx.bezierCurveTo(-19 * s, 1 * s, -10 * s, 1 * s, -4 * s, 4 * s);
            ctx.bezierCurveTo(1 * s, 7 * s, 11 * s, 10 * s, 15 * s, 5 * s);
            ctx.lineTo(15 * s, 5 * s + thick);
            ctx.bezierCurveTo(
              11 * s,
              10 * s + thick,
              1 * s,
              7 * s + thick,
              -4 * s,
              4 * s + thick,
            );
            ctx.bezierCurveTo(
              -10 * s,
              1 * s + thick,
              -19 * s,
              1 * s + thick,
              -17 * s,
              -6 * s + thick,
            );
            ctx.closePath();
            ctx.fill();

            // 3. Warm light fat/rim edge around the top of the meat
            traceSteakContour(0);
            ctx.fillStyle = "#f2d5b3";
            ctx.fill();

            // 4. Roasted brown top surface
            ctx.save();
            ctx.translate(0, -0.6 * s);
            ctx.scale(0.95, 0.92);
            traceSteakContour(0);

            const topGrad = ctx.createLinearGradient(
              -15 * s,
              -12 * s,
              15 * s,
              8 * s,
            );
            topGrad.addColorStop(0, "#9c5221");
            topGrad.addColorStop(0.55, "#7c3d15");
            topGrad.addColorStop(1, "#59290c");
            ctx.fillStyle = topGrad;
            ctx.fill();

            ctx.save();
            ctx.clip();

            // Dark roasted grill stripes
            ctx.strokeStyle = "rgba(33, 13, 4, 0.78)";
            ctx.lineWidth = 2.4 * s;
            ctx.lineCap = "round";
            [-11, -5, 1, 7, 13].forEach((gx) => {
              ctx.beginPath();
              ctx.moveTo((gx - 4) * s, -14 * s);
              ctx.lineTo((gx + 5) * s, 10 * s);
              ctx.stroke();
            });

            // Melting butter pat on top
            ctx.fillStyle = "#fde68a";
            ctx.beginPath();
            ctx.ellipse(-6 * s, -4 * s, 2.8 * s, 1.7 * s, -0.2, 0, Math.PI * 2);
            ctx.fill();

            // Subtle top sheen
            const sheen = ctx.createLinearGradient(0, -13 * s, 0, 4 * s);
            sheen.addColorStop(0, "rgba(255, 243, 224, 0.22)");
            sheen.addColorStop(1, "rgba(255, 243, 224, 0)");
            ctx.fillStyle = sheen;
            ctx.fillRect(-20 * s, -15 * s, 40 * s, 20 * s);

            ctx.restore();
            ctx.restore();

            ctx.restore();
          }

          if (o.kind === "sarmale") {
            ctx.save();

            // 1. Light ceramic plate with a subtle vintage border ring
            const plateGrad = ctx.createRadialGradient(
              0,
              2 * s,
              2 * s,
              0,
              5 * s,
              23 * s,
            );
            plateGrad.addColorStop(0, "#f8fafc");
            plateGrad.addColorStop(0.75, "#f1f5f9");
            plateGrad.addColorStop(1, "#cbd5e1");

            ctx.fillStyle = plateGrad;
            ctx.beginPath();
            ctx.ellipse(0, 5.5 * s, 21.5 * s, 9.2 * s, 0, 0, Math.PI * 2);
            ctx.fill();

            // Subtle decorative rim ring
            ctx.strokeStyle = "rgba(100, 116, 139, 0.35)";
            ctx.lineWidth = 1.0 * s;
            ctx.beginPath();
            ctx.ellipse(0, 5.5 * s, 18.2 * s, 7.2 * s, 0, 0, Math.PI * 2);
            ctx.stroke();

            // 2. Braised shredded cabbage bed (varză călită) underneath
            const shreds = [
              [-13, 3.5, 9, 2.6, 0.25, "#eab308"],
              [-6, 6.2, 11, 2.8, -0.15, "#f59e0b"],
              [3, 6.8, 12, 2.8, 0.12, "#d97706"],
              [11, 4.2, 9.5, 2.6, -0.3, "#eab308"],
              [-9, 1.5, 10, 2.4, -0.2, "#f59e0b"],
              [6, 1.8, 10.5, 2.4, 0.22, "#d97706"],
            ];
            shreds.forEach(([sx, sy, sw, sh, rot, col]) => {
              ctx.save();
              ctx.translate(sx * s, sy * s);
              ctx.rotate(rot);
              ctx.fillStyle = col;
              ctx.beginPath();
              ctx.ellipse(0, 0, sw * 0.5 * s, sh * 0.5 * s, 0, 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();
            });

            // Helper for a warm golden-amber braised sarma roll
            const drawSarma = (cx, cy, w, h, rot, variant = 0) => {
              ctx.save();
              ctx.translate(cx * s, cy * s);
              ctx.rotate(rot);

              const hw = w * 0.5 * s;
              const hh = h * 0.5 * s;

              const grad = ctx.createLinearGradient(0, -hh, 0, hh);
              if (variant === 0) {
                grad.addColorStop(0, "#e5a952");
                grad.addColorStop(0.55, "#c47d2b");
                grad.addColorStop(1, "#8c5115");
              } else if (variant === 1) {
                grad.addColorStop(0, "#ebb665");
                grad.addColorStop(0.55, "#cf8834");
                grad.addColorStop(1, "#965819");
              } else {
                grad.addColorStop(0, "#d49342");
                grad.addColorStop(0.55, "#b36c22");
                grad.addColorStop(1, "#7d4510");
              }

              ctx.fillStyle = grad;
              ctx.beginPath();
              ctx.roundRect(-hw, -hh, w * s, h * s, hh);
              ctx.fill();

              ctx.save();
              ctx.clip();

              // Glossy braised highlight along top edge
              ctx.fillStyle = "rgba(255, 243, 205, 0.32)";
              ctx.beginPath();
              ctx.ellipse(
                0,
                -hh * 0.55,
                hw * 0.75,
                hh * 0.26,
                0,
                0,
                Math.PI * 2,
              );
              ctx.fill();

              // Soft underside shadow
              ctx.fillStyle = "rgba(58, 28, 5, 0.28)";
              ctx.fillRect(-hw, hh * 0.5, w * s, hh * 0.6);

              // Subtle cabbage leaf folds & veins
              ctx.strokeStyle = "rgba(92, 46, 10, 0.36)";
              ctx.lineWidth = 0.95 * s;
              ctx.beginPath();
              ctx.moveTo(-hw * 0.3, -hh);
              ctx.quadraticCurveTo(-hw * 0.12, 0, -hw * 0.38, hh);
              ctx.moveTo(hw * 0.28, -hh);
              ctx.quadraticCurveTo(hw * 0.45, 0, hw * 0.2, hh);
              ctx.stroke();

              ctx.restore();
              ctx.restore();
            };

            // 3. Arranged sarmale rolls
            drawSarma(-12.5, 2.2, 11.5, 6.6, -0.55, 2);
            drawSarma(-7.5, -1.8, 12.0, 6.8, -0.45, 1);
            drawSarma(-1.5, -4.5, 12.5, 7.0, -0.35, 0);
            drawSarma(4.5, -1.2, 12.2, 6.8, -0.38, 1);
            drawSarma(10.5, -4.2, 13.0, 7.0, -0.32, 0);
            drawSarma(-4.5, 3.8, 12.0, 6.8, -0.42, 0);
            drawSarma(2.5, 3.2, 11.8, 6.6, -0.35, 2);

            // 4. Small dollop of sour cream (smântână) tucked off to the right side of the rolls
            const smX = 11.5 * s;
            const smY = 2.8 * s;

            const creamGrad = ctx.createRadialGradient(
              smX - 1.2 * s,
              smY - 1.2 * s,
              0.4 * s,
              smX,
              smY,
              4.6 * s,
            );
            creamGrad.addColorStop(0, "#ffffff");
            creamGrad.addColorStop(0.65, "#f8fafc");
            creamGrad.addColorStop(1, "#cbd5e1");

            ctx.fillStyle = creamGrad;
            ctx.beginPath();
            ctx.ellipse(smX, smY, 4.2 * s, 2.4 * s, 0.15, 0, Math.PI * 2);
            ctx.fill();

            // Subtle highlight on the small sour cream dollop
            ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
            ctx.beginPath();
            ctx.ellipse(
              smX - 1.1 * s,
              smY - 0.7 * s,
              1.5 * s,
              0.7 * s,
              -0.2,
              0,
              Math.PI * 2,
            );
            ctx.fill();

            // 5. Sprinkled green herb / thyme flecks over the rolls
            const herbs = [
              [-11.5, 2.2, 0.4],
              [-8.2, -1.2, -0.5],
              [-5.5, 1.5, 0.8],
              [-2.5, -2.8, -0.3],
              [0.2, -0.8, 0.6],
              [2.8, -2.2, -0.7],
              [5.5, -1.5, 0.3],
              [8.2, -3.5, 0.5],
              [10.2, -2.6, -0.4],
              [-3.5, 2.8, 0.2],
            ];
            herbs.forEach(([hx, hy, rot]) => {
              ctx.save();
              ctx.translate(hx * s, hy * s);
              ctx.rotate(rot);
              ctx.fillStyle = "#3f6212";
              ctx.beginPath();
              ctx.ellipse(0, 0, 1.3 * s, 0.55 * s, 0, 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();
            });

            ctx.restore();
          }

          if (o.kind === "greenPipeline") {
            ctx.save();

            const w = 36 * s;
            const h = 32 * s;
            const r = 6 * s;
            const x = -w * 0.5;
            const y = -h * 0.5;

            // Rounded badge path (no harsh outer outline)
            ctx.beginPath();
            ctx.roundRect(x, y, w, h, r);

            // Rich emerald-jade surface gradient
            const cardGrad = ctx.createLinearGradient(x, y, x + w * 0.4, y + h);
            cardGrad.addColorStop(0, "#10b981");
            cardGrad.addColorStop(0.45, "#059669");
            cardGrad.addColorStop(1, "#064e3b");
            ctx.fillStyle = cardGrad;
            ctx.fill();

            // Clip inside badge for depth, pipeline graph & glass sheen
            ctx.save();
            ctx.clip();

            // Subtle recessed dark-green inner panel
            const panelGrad = ctx.createLinearGradient(
              0,
              y + 4 * s,
              0,
              y + h - 4 * s,
            );
            panelGrad.addColorStop(0, "rgba(6, 78, 59, 0.35)");
            panelGrad.addColorStop(1, "rgba(2, 44, 34, 0.55)");
            ctx.fillStyle = panelGrad;
            ctx.beginPath();
            ctx.roundRect(
              x + 2.5 * s,
              y + 2.5 * s,
              w - 5 * s,
              h - 5 * s,
              4.2 * s,
            );
            ctx.fill();

            // Subtle top-left highlight & bottom-right edge shade (replaces harsh border)
            ctx.strokeStyle = "rgba(167, 243, 208, 0.45)";
            ctx.lineWidth = 1.2 * s;
            ctx.beginPath();
            ctx.roundRect(
              x + 0.8 * s,
              y + 0.8 * s,
              w - 1.6 * s,
              h - 1.6 * s,
              5.2 * s,
            );
            ctx.stroke();

            // Pipeline connecting track
            const trackY = -4.5 * s;
            const trackGrad = ctx.createLinearGradient(
              -11 * s,
              trackY,
              11 * s,
              trackY,
            );
            trackGrad.addColorStop(0, "#6ee7b7");
            trackGrad.addColorStop(0.5, "#34d399");
            trackGrad.addColorStop(1, "#a7f3d0");

            ctx.strokeStyle = trackGrad;
            ctx.lineWidth = 2.4 * s;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(-10.5 * s, trackY);
            ctx.lineTo(10.5 * s, trackY);
            ctx.stroke();

            // Pipeline stage nodes (build, test, deploy)
            const nodes = [-10.5, 0, 10.5];
            nodes.forEach((nx, idx) => {
              const px = nx * s;

              // Soft glow around each passing node
              ctx.fillStyle =
                idx === 2
                  ? "rgba(167, 243, 208, 0.32)"
                  : "rgba(110, 231, 183, 0.22)";
              ctx.beginPath();
              ctx.arc(px, trackY, 5.2 * s, 0, Math.PI * 2);
              ctx.fill();

              // Node core
              const nodeGrad = ctx.createRadialGradient(
                px - 1 * s,
                trackY - 1 * s,
                0.5 * s,
                px,
                trackY,
                3.6 * s,
              );
              nodeGrad.addColorStop(0, "#ecfdf5");
              nodeGrad.addColorStop(0.45, "#34d399");
              nodeGrad.addColorStop(1, "#047857");

              ctx.fillStyle = nodeGrad;
              ctx.beginPath();
              ctx.arc(px, trackY, 3.3 * s, 0, Math.PI * 2);
              ctx.fill();

              // Crisp inner ring
              ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
              ctx.lineWidth = 0.9 * s;
              ctx.stroke();
            });

            // Soft oval badge backing for the passing checkmark
            ctx.fillStyle = "rgba(236, 253, 245, 0.16)";
            ctx.beginPath();
            ctx.roundRect(-10 * s, 2.2 * s, 20 * s, 10.5 * s, 5 * s);
            ctx.fill();

            // Checkmark stroke
            ctx.strokeStyle = "#ecfdf5";
            ctx.lineWidth = 2.6 * s;
            ctx.lineCap = "round";
            ctx.lineJoin = "round";
            ctx.beginPath();
            ctx.moveTo(-5.2 * s, 7.4 * s);
            ctx.lineTo(-1.2 * s, 11.0 * s);
            ctx.lineTo(6.2 * s, 4.0 * s);
            ctx.stroke();

            // Glossy top glass reflection across the upper half
            const glassGrad = ctx.createLinearGradient(0, y, 0, y + h * 0.55);
            glassGrad.addColorStop(0, "rgba(255, 255, 255, 0.26)");
            glassGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
            ctx.fillStyle = glassGrad;
            ctx.fillRect(x, y, w, h * 0.55);

            ctx.restore();
            ctx.restore();
          }

          if (o.kind === "chocolateCake") {
            ctx.save();

            // Helper for the full cake wedge contour
            const traceCakeWedge = () => {
              ctx.beginPath();
              ctx.moveTo(-17.5 * s, 2.5 * s);
              ctx.lineTo(13.5 * s, -12.5 * s);
              ctx.quadraticCurveTo(16.5 * s, -13 * s, 17.5 * s, -9.5 * s);
              ctx.lineTo(17.5 * s, 11.5 * s);
              ctx.quadraticCurveTo(17.5 * s, 13.5 * s, 15.5 * s, 13.5 * s);
              ctx.lineTo(-15.5 * s, 13.5 * s);
              ctx.quadraticCurveTo(-17.5 * s, 13.5 * s, -17.5 * s, 11.5 * s);
              ctx.closePath();
            };

            // 1. Main cocoa sponge body
            traceCakeWedge();
            const cakeGrad = ctx.createLinearGradient(
              -18 * s,
              -12 * s,
              18 * s,
              14 * s,
            );
            cakeGrad.addColorStop(0, "#7c3f1d");
            cakeGrad.addColorStop(0.55, "#5c2c12");
            cakeGrad.addColorStop(1, "#3b1908");
            ctx.fillStyle = cakeGrad;
            ctx.fill();

            // 2. Warm caramel / praline filling band (drawn cleanly inside the sponge)
            const fillGrad = ctx.createLinearGradient(0, 7 * s, 0, 10.5 * s);
            fillGrad.addColorStop(0, "#fbbf24");
            fillGrad.addColorStop(0.55, "#d97706");
            fillGrad.addColorStop(1, "#92400e");

            ctx.fillStyle = fillGrad;
            ctx.beginPath();
            ctx.moveTo(-16.5 * s, 7.6 * s);
            ctx.quadraticCurveTo(0, 8.6 * s, 16.5 * s, 7.4 * s);
            ctx.lineTo(16.5 * s, 10.0 * s);
            ctx.quadraticCurveTo(0, 11.0 * s, -16.5 * s, 9.8 * s);
            ctx.closePath();
            ctx.fill();

            // 3. Subtle cocoa crumb speckles
            const crumbs = [
              [-11, 5.2, "rgba(255, 228, 196, 0.14)"],
              [-5, 6.0, "rgba(28, 10, 3, 0.35)"],
              [3, 5.0, "rgba(255, 228, 196, 0.12)"],
              [9, 5.8, "rgba(28, 10, 3, 0.35)"],
              [-9, 12.0, "rgba(28, 10, 3, 0.35)"],
              [5, 12.1, "rgba(255, 228, 196, 0.12)"],
              [12, 11.8, "rgba(28, 10, 3, 0.35)"],
            ];
            crumbs.forEach(([cx, cy, ccol]) => {
              ctx.fillStyle = ccol;
              ctx.beginPath();
              ctx.arc(cx * s, cy * s, 0.8 * s, 0, Math.PI * 2);
              ctx.fill();
            });

            // 4. Dark-chocolate ganache top + soft drips (no clip fringe)
            const ganacheGrad = ctx.createLinearGradient(
              -16 * s,
              -13 * s,
              14 * s,
              6 * s,
            );
            ganacheGrad.addColorStop(0, "#4a1e0b");
            ganacheGrad.addColorStop(0.55, "#331205");
            ganacheGrad.addColorStop(1, "#210a02");

            ctx.fillStyle = ganacheGrad;
            ctx.beginPath();
            ctx.moveTo(-17.2 * s, 2.4 * s);
            ctx.lineTo(13.5 * s, -12.5 * s);
            ctx.quadraticCurveTo(16.2 * s, -12.8 * s, 17.2 * s, -9.8 * s);
            ctx.lineTo(17.2 * s, -3.8 * s);
            // Ganache drip #1
            ctx.quadraticCurveTo(15.0 * s, -3.5 * s, 14.5 * s, 1.2 * s);
            ctx.quadraticCurveTo(14.0 * s, 3.4 * s, 12.2 * s, 1.8 * s);
            // Ganache drip #2
            ctx.quadraticCurveTo(10.0 * s, -1.6 * s, 7.8 * s, 0.8 * s);
            ctx.quadraticCurveTo(6.2 * s, 2.8 * s, 4.2 * s, 0.2 * s);
            // Back along top edge to left corner
            ctx.quadraticCurveTo(-5 * s, 2.5 * s, -17.2 * s, 4.8 * s);
            ctx.closePath();
            ctx.fill();

            // Soft highlight along top ganache ridge
            ctx.strokeStyle = "rgba(255, 237, 213, 0.22)";
            ctx.lineWidth = 1.1 * s;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(-13 * s, 1.8 * s);
            ctx.lineTo(12.5 * s, -10.5 * s);
            ctx.stroke();

            // 5. Glossy cherry on top
            const chX = 9.5 * s;
            const chY = -11.8 * s;
            const chR = 4.2 * s;

            ctx.strokeStyle = "#3f6212";
            ctx.lineWidth = 1.3 * s;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(chX + 0.5 * s, chY - chR + 0.6 * s);
            ctx.quadraticCurveTo(
              chX + 3.2 * s,
              chY - chR - 3.6 * s,
              chX + 5.5 * s,
              chY - chR - 3.2 * s,
            );
            ctx.stroke();

            const cherryGrad = ctx.createRadialGradient(
              chX - 1.3 * s,
              chY - 1.5 * s,
              0.6 * s,
              chX,
              chY,
              chR * 1.15,
            );
            cherryGrad.addColorStop(0, "#f87171");
            cherryGrad.addColorStop(0.45, "#dc2626");
            cherryGrad.addColorStop(1, "#7f1d1d");

            ctx.fillStyle = cherryGrad;
            ctx.beginPath();
            ctx.arc(chX, chY, chR, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
            ctx.beginPath();
            ctx.ellipse(
              chX - 1.4 * s,
              chY - 1.5 * s,
              1.4 * s,
              0.85 * s,
              -0.5,
              0,
              Math.PI * 2,
            );
            ctx.fill();

            ctx.restore();
          }

          if (o.kind === "prodHotfix") {
            ctx.save();

            const w = 30 * s;
            const h = 40 * s;
            const r = 3.5 * s;
            const x = -w * 0.5;
            const y = -h * 0.5;
            const fold = 7.5 * s;

            // 1. Main document sheet with folded top-right corner (no harsh outer ink outline)
            const docGrad = ctx.createLinearGradient(x, y, x + w, y + h);
            docGrad.addColorStop(0, "#f8fafc");
            docGrad.addColorStop(0.55, "#e2e8f0");
            docGrad.addColorStop(1, "#cbd5e1");

            ctx.fillStyle = docGrad;
            ctx.beginPath();
            ctx.moveTo(x + r, y);
            ctx.lineTo(x + w - fold, y);
            ctx.lineTo(x + w, y + fold);
            ctx.lineTo(x + w, y + h - r);
            ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
            ctx.lineTo(x + r, y + h);
            ctx.quadraticCurveTo(x, y + h, x, y + h - r);
            ctx.lineTo(x, y + r);
            ctx.quadraticCurveTo(x, y, x + r, y);
            ctx.closePath();
            ctx.fill();

            // Subtle inner edge bevel (top-left light, bottom-right shade)
            ctx.strokeStyle = "rgba(255, 255, 255, 0.75)";
            ctx.lineWidth = 1.0 * s;
            ctx.beginPath();
            ctx.moveTo(x + 1.2 * s, y + h - 2 * s);
            ctx.lineTo(x + 1.2 * s, y + 1.2 * s);
            ctx.lineTo(x + w - fold - 0.5 * s, y + 1.2 * s);
            ctx.stroke();

            // Folded corner flap triangle
            const flapGrad = ctx.createLinearGradient(
              x + w - fold,
              y,
              x + w,
              y + fold,
            );
            flapGrad.addColorStop(0, "#94a3b8");
            flapGrad.addColorStop(1, "#64748b");

            ctx.fillStyle = flapGrad;
            ctx.beginPath();
            ctx.moveTo(x + w - fold, y);
            ctx.lineTo(x + w - fold, y + fold);
            ctx.lineTo(x + w, y + fold);
            ctx.closePath();
            ctx.fill();

            // Subtle faint log/diff lines on the sheet for realism
            ctx.strokeStyle = "rgba(71, 85, 105, 0.22)";
            ctx.lineWidth = 1.1 * s;
            ctx.lineCap = "round";
            const lines = [
              [-10.5, -13.5, -2.5],
              [-10.5, -10.5, 3.0],
              [-10.5, -7.5, -4.0],
              [-10.5, 9.5, 8.5],
            ];
            lines.forEach(([lx1, ly, lx2]) => {
              ctx.beginPath();
              ctx.moveTo(lx1 * s, ly * s);
              ctx.lineTo(lx2 * s, ly * s);
              ctx.stroke();
            });

            // 2. Soft warm glow behind the hotfix lightning bolt
            const glowGrad = ctx.createRadialGradient(
              0.5 * s,
              -0.5 * s,
              1 * s,
              0.5 * s,
              -0.5 * s,
              13 * s,
            );
            glowGrad.addColorStop(0, "rgba(251, 191, 36, 0.42)");
            glowGrad.addColorStop(1, "rgba(251, 191, 36, 0)");
            ctx.fillStyle = glowGrad;
            ctx.beginPath();
            ctx.arc(0.5 * s, -0.5 * s, 13 * s, 0, Math.PI * 2);
            ctx.fill();

            // 3. Hotfix lightning bolt (warm amber-gold gradient, no heavy cartoon border)
            const boltGrad = ctx.createLinearGradient(
              -4 * s,
              -9.5 * s,
              5 * s,
              10.5 * s,
            );
            boltGrad.addColorStop(0, "#fef08a");
            boltGrad.addColorStop(0.45, "#f59e0b");
            boltGrad.addColorStop(1, "#c2410c");

            ctx.fillStyle = boltGrad;
            ctx.beginPath();
            ctx.moveTo(2.2 * s, -9.5 * s);
            ctx.lineTo(-6.2 * s, 0.8 * s);
            ctx.lineTo(-0.2 * s, 0.8 * s);
            ctx.lineTo(-3.2 * s, 10.5 * s);
            ctx.lineTo(6.8 * s, -0.8 * s);
            ctx.lineTo(0.8 * s, -0.8 * s);
            ctx.closePath();
            ctx.fill();

            // Crisp highlight edge along the upper-left of the bolt
            ctx.strokeStyle = "rgba(255, 255, 255, 0.65)";
            ctx.lineWidth = 0.9 * s;
            ctx.lineJoin = "round";
            ctx.beginPath();
            ctx.moveTo(1.8 * s, -8.2 * s);
            ctx.lineTo(-5.2 * s, 0.2 * s);
            ctx.lineTo(-0.8 * s, 0.2 * s);
            ctx.stroke();

            // 4. Clean status tag bar at the bottom ("FIX")
            ctx.fillStyle = "#0f172a";
            ctx.beginPath();
            ctx.roundRect(-10.5 * s, 12.2 * s, 21 * s, 6.2 * s, 2 * s);
            ctx.fill();

            ctx.fillStyle = "#fde68a";
            ctx.font = `bold ${5.2 * s}px monospace`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText("FIX", 0, 15.4 * s);

            ctx.restore();
          }

          if (o.kind === "espresso") {
            ctx.save();

            // 1. Small ceramic saucer beneath the espresso cup
            const saucerGrad = ctx.createLinearGradient(
              -15 * s,
              9 * s,
              15 * s,
              15 * s,
            );
            saucerGrad.addColorStop(0, "#f1f5f9");
            saucerGrad.addColorStop(0.55, "#e2e8f0");
            saucerGrad.addColorStop(1, "#94a3b8");

            ctx.fillStyle = saucerGrad;
            ctx.beginPath();
            ctx.ellipse(0, 12.2 * s, 14.5 * s, 3.6 * s, 0, 0, Math.PI * 2);
            ctx.fill();

            // Subtle saucer inner lip
            ctx.strokeStyle = "rgba(100, 116, 139, 0.35)";
            ctx.lineWidth = 0.85 * s;
            ctx.beginPath();
            ctx.ellipse(0, 11.8 * s, 10.5 * s, 2.0 * s, 0, 0, Math.PI * 2);
            ctx.stroke();

            // 2. Curved cup handle on the right side
            ctx.strokeStyle = "#cbd5e1";
            ctx.lineWidth = 3.2 * s;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(9.5 * s, -6.5 * s);
            ctx.bezierCurveTo(
              15.5 * s,
              -6.5 * s,
              15.5 * s,
              4.5 * s,
              9.2 * s,
              5.2 * s,
            );
            ctx.stroke();

            // Inner highlight along the handle
            ctx.strokeStyle = "rgba(255, 255, 255, 0.75)";
            ctx.lineWidth = 1.0 * s;
            ctx.beginPath();
            ctx.moveTo(10.0 * s, -5.2 * s);
            ctx.bezierCurveTo(
              14.0 * s,
              -5.2 * s,
              14.0 * s,
              3.2 * s,
              9.5 * s,
              3.8 * s,
            );
            ctx.stroke();

            // 3. Espresso cup body (warm porcelain / cream-ivory ceramic, no harsh outer outline)
            const cupGrad = ctx.createLinearGradient(
              -11 * s,
              -10 * s,
              11 * s,
              11 * s,
            );
            cupGrad.addColorStop(0, "#fffbeb");
            cupGrad.addColorStop(0.55, "#f5f0e6");
            cupGrad.addColorStop(1, "#cbd5e1");

            ctx.fillStyle = cupGrad;
            ctx.beginPath();
            ctx.moveTo(-11.5 * s, -9.5 * s);
            ctx.lineTo(11.5 * s, -9.5 * s);
            ctx.bezierCurveTo(
              11.2 * s,
              2.5 * s,
              8.8 * s,
              9.8 * s,
              5.2 * s,
              10.6 * s,
            );
            ctx.lineTo(-5.2 * s, 10.6 * s);
            ctx.bezierCurveTo(
              -8.8 * s,
              9.8 * s,
              -11.2 * s,
              2.5 * s,
              -11.5 * s,
              -9.5 * s,
            );
            ctx.closePath();
            ctx.fill();

            // Soft shading along the lower/right side of the cup
            ctx.fillStyle = "rgba(71, 85, 105, 0.16)";
            ctx.beginPath();
            ctx.moveTo(2.5 * s, -9.5 * s);
            ctx.lineTo(11.5 * s, -9.5 * s);
            ctx.bezierCurveTo(
              11.2 * s,
              2.5 * s,
              8.8 * s,
              9.8 * s,
              5.2 * s,
              10.6 * s,
            );
            ctx.lineTo(1.5 * s, 10.6 * s);
            ctx.closePath();
            ctx.fill();

            // Top-left rim highlight on the cup
            ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
            ctx.lineWidth = 1.1 * s;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(-10.5 * s, -8.5 * s);
            ctx.lineTo(-2.0 * s, -8.5 * s);
            ctx.stroke();

            // 4. Top opening & golden-caramel crema foam
            ctx.fillStyle = "#451a03";
            ctx.beginPath();
            ctx.ellipse(0, -9.5 * s, 10.4 * s, 3.6 * s, 0, 0, Math.PI * 2);
            ctx.fill();

            const cremaGrad = ctx.createRadialGradient(
              -1.8 * s,
              -10.2 * s,
              1.0 * s,
              0,
              -9.5 * s,
              9.8 * s,
            );
            cremaGrad.addColorStop(0, "#f5d08a");
            cremaGrad.addColorStop(0.65, "#d99b43");
            cremaGrad.addColorStop(1, "#8c4a14");

            ctx.fillStyle = cremaGrad;
            ctx.beginPath();
            ctx.ellipse(0, -9.3 * s, 9.2 * s, 2.8 * s, 0, 0, Math.PI * 2);
            ctx.fill();

            // Subtle crema tiger-stripe swirl
            ctx.strokeStyle = "rgba(120, 53, 15, 0.42)";
            ctx.lineWidth = 0.9 * s;
            ctx.beginPath();
            ctx.ellipse(
              0.5 * s,
              -9.3 * s,
              5.8 * s,
              1.5 * s,
              0.06,
              0.2,
              Math.PI * 1.7,
            );
            ctx.stroke();

            // Warm highlight on the crema
            ctx.fillStyle = "rgba(255, 251, 235, 0.45)";
            ctx.beginPath();
            ctx.ellipse(
              -2.5 * s,
              -9.8 * s,
              3.2 * s,
              0.8 * s,
              -0.15,
              0,
              Math.PI * 2,
            );
            ctx.fill();

            ctx.restore();
          }

          if (o.kind === "vinFiert") {
            ctx.save();
            const k = s * 1.18;

            // Helper for a toothed green leaf cluster on the left side of the mug
            const drawLeaf = (lx, ly, scX, scY, rot) => {
              ctx.save();
              ctx.translate(lx * k, ly * k);
              ctx.rotate(rot);
              ctx.scale(scX * k, scY * k);

              const lg = ctx.createLinearGradient(-8, -8, 8, 8);
              lg.addColorStop(0, "#84cc16");
              lg.addColorStop(0.55, "#4d7c0f");
              lg.addColorStop(1, "#2f4f08");

              ctx.fillStyle = lg;
              ctx.beginPath();
              ctx.moveTo(0, -8);
              ctx.lineTo(2.6, -4.5);
              ctx.lineTo(6.2, -5.2);
              ctx.lineTo(4.2, -1.2);
              ctx.lineTo(7.4, 0.8);
              ctx.lineTo(3.8, 3.2);
              ctx.lineTo(5.2, 6.8);
              ctx.lineTo(0, 5.2);
              ctx.lineTo(-5.2, 6.8);
              ctx.lineTo(-3.8, 3.2);
              ctx.lineTo(-7.4, 0.8);
              ctx.lineTo(-4.2, -1.2);
              ctx.lineTo(-6.2, -5.2);
              ctx.lineTo(-2.6, -4.5);
              ctx.closePath();
              ctx.fill();

              ctx.strokeStyle = "rgba(236, 252, 203, 0.45)";
              ctx.lineWidth = 0.85;
              ctx.beginPath();
              ctx.moveTo(0, -6);
              ctx.lineTo(0, 5);
              ctx.stroke();

              ctx.restore();
            };

            // 1. Back garnishes: cinnamon stick (left) & golden star pick (right)
            ctx.save();
            ctx.translate(-7.2 * k, -12.5 * k);
            ctx.rotate(-0.48);
            const cinGrad = ctx.createLinearGradient(-2.5 * k, 0, 2.5 * k, 0);
            cinGrad.addColorStop(0, "#5c2b12");
            cinGrad.addColorStop(0.5, "#9a4e23");
            cinGrad.addColorStop(1, "#4a200b");
            ctx.fillStyle = cinGrad;
            ctx.beginPath();
            ctx.roundRect(-2.4 * k, -7.5 * k, 4.8 * k, 14 * k, 1.8 * k);
            ctx.fill();
            ctx.fillStyle = "#d99b66";
            ctx.beginPath();
            ctx.ellipse(0, -7.5 * k, 2.2 * k, 1.1 * k, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();

            const stX = 8.2 * k;
            const stY = -12.2 * k;
            ctx.strokeStyle = "#d97706";
            ctx.lineWidth = 1.2 * k;
            ctx.beginPath();
            ctx.moveTo(stX - 1.5 * k, stY + 4 * k);
            ctx.lineTo(stX + 1.5 * k, stY - 5.5 * k);
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(stX + 2.2 * k, stY - 7.2 * k, 1.8 * k, 0, Math.PI * 2);
            ctx.stroke();

            const starGrad = ctx.createRadialGradient(
              stX - 1 * k,
              stY - 1 * k,
              0.5 * k,
              stX,
              stY,
              5.5 * k,
            );
            starGrad.addColorStop(0, "#fde68a");
            starGrad.addColorStop(0.6, "#f59e0b");
            starGrad.addColorStop(1, "#b45309");
            ctx.fillStyle = starGrad;
            ctx.beginPath();
            for (let i = 0; i < 10; i++) {
              const rad = i % 2 === 0 ? 5.2 * k : 2.3 * k;
              const ang = -Math.PI / 2 + (i * Math.PI) / 5;
              const px = stX + Math.cos(ang) * rad;
              const py = stY + Math.sin(ang) * rad;
              if (i === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fill();

            // 2. Curved green mug handle on the right
            const handleGrad = ctx.createLinearGradient(
              10 * k,
              -7 * k,
              18 * k,
              6 * k,
            );
            handleGrad.addColorStop(0, "#22c55e");
            handleGrad.addColorStop(0.55, "#15803d");
            handleGrad.addColorStop(1, "#0f4c25");

            ctx.strokeStyle = handleGrad;
            ctx.lineWidth = 4.2 * k;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(10.2 * k, -6.2 * k);
            ctx.bezierCurveTo(
              17.8 * k,
              -6.5 * k,
              17.8 * k,
              5.5 * k,
              9.6 * k,
              6.2 * k,
            );
            ctx.stroke();

            ctx.strokeStyle = "rgba(187, 247, 208, 0.55)";
            ctx.lineWidth = 1.1 * k;
            ctx.beginPath();
            ctx.moveTo(10.8 * k, -4.8 * k);
            ctx.bezierCurveTo(
              15.6 * k,
              -5.0 * k,
              15.6 * k,
              4.0 * k,
              10.2 * k,
              4.6 * k,
            );
            ctx.stroke();

            // 3. Green ceramic mug body
            const mugGrad = ctx.createLinearGradient(
              -12 * k,
              -9 * k,
              12 * k,
              12 * k,
            );
            mugGrad.addColorStop(0, "#22c55e");
            mugGrad.addColorStop(0.45, "#16a34a");
            mugGrad.addColorStop(1, "#14532d");

            ctx.fillStyle = mugGrad;
            ctx.beginPath();
            ctx.moveTo(-11.8 * k, -8.5 * k);
            ctx.lineTo(11.8 * k, -8.5 * k);
            ctx.bezierCurveTo(
              11.8 * k,
              3.5 * k,
              9.8 * k,
              11.2 * k,
              5.2 * k,
              12.0 * k,
            );
            ctx.lineTo(-5.2 * k, 12.0 * k);
            ctx.bezierCurveTo(
              -9.8 * k,
              11.2 * k,
              -11.8 * k,
              3.5 * k,
              -11.8 * k,
              -8.5 * k,
            );
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = "rgba(220, 252, 231, 0.24)";
            ctx.beginPath();
            ctx.roundRect(-8.8 * k, -5.5 * k, 2.6 * k, 11.5 * k, 1.3 * k);
            ctx.fill();

            // 4. Cream ceramic rim & dark spiced drink surface
            ctx.fillStyle = "#f5ebd6";
            ctx.beginPath();
            ctx.ellipse(0, -8.5 * k, 11.8 * k, 4.2 * k, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "#3b180c";
            ctx.beginPath();
            ctx.ellipse(0, -8.3 * k, 10.2 * k, 3.2 * k, 0, 0, Math.PI * 2);
            ctx.fill();

            // Citrus / orange wheel floating on top
            ctx.save();
            ctx.translate(1.5 * k, -8.2 * k);
            ctx.fillStyle = "#f59e0b";
            ctx.beginPath();
            ctx.ellipse(0, 0, 5.4 * k, 1.8 * k, -0.1, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "#fde68a";
            ctx.beginPath();
            ctx.ellipse(0, 0, 4.2 * k, 1.2 * k, -0.1, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = "rgba(217, 119, 6, 0.55)";
            ctx.lineWidth = 0.7 * k;
            for (let a = 0; a < Math.PI; a += Math.PI / 3) {
              ctx.beginPath();
              ctx.moveTo(Math.cos(a) * -4 * k, Math.sin(a) * -1.1 * k);
              ctx.lineTo(Math.cos(a) * 4 * k, Math.sin(a) * 1.1 * k);
              ctx.stroke();
            }
            ctx.restore();

            // Star anise pod on the drink surface
            const anX = -3.8 * k;
            const anY = -7.6 * k;
            ctx.fillStyle = "#7c2d12";
            for (let i = 0; i < 6; i++) {
              const ang = (i * Math.PI) / 3;
              ctx.beginPath();
              ctx.ellipse(
                anX + Math.cos(ang) * 1.6 * k,
                anY + Math.sin(ang) * 0.65 * k,
                1.5 * k,
                0.65 * k,
                ang * 0.4,
                0,
                Math.PI * 2,
              );
              ctx.fill();
            }

            // 5. Green leaves tucked along the lower-left edge of the mug
            drawLeaf(-11.5, 4.5, 0.82, 0.82, -0.55);
            drawLeaf(-9.5, 9.2, 0.68, 0.68, -0.95);

            // 6. Gentle rising steam wisps
            ctx.strokeStyle = "rgba(255, 251, 235, 0.65)";
            ctx.lineWidth = 1.2 * k;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(-3.5 * k, -14.5 * k);
            ctx.quadraticCurveTo(-6.5 * k, -18.5 * k, -3.5 * k, -22.5 * k);
            ctx.moveTo(4.0 * k, -14.5 * k);
            ctx.quadraticCurveTo(1.5 * k, -18.5 * k, 4.0 * k, -22.5 * k);
            ctx.stroke();

            ctx.restore();
          }

          if (o.kind === "palinca") {
            ctx.save();
            const k = s * 1.18;

            // 1. Spiky golden-yellow energy burst behind the upright shot glass
            const burstGrad = ctx.createRadialGradient(
              0,
              -4 * k,
              2 * k,
              0,
              -3 * k,
              22 * k,
            );
            burstGrad.addColorStop(0, "#fef9c3");
            burstGrad.addColorStop(0.55, "#facc15");
            burstGrad.addColorStop(1, "#eab308");

            ctx.fillStyle = burstGrad;
            ctx.beginPath();
            const spikes = [
              [-18.5, -8.5],
              [-10.5, -7.0],
              [-14.5, -15.5],
              [-6.8, -10.0],
              [-8.5, -19.5],
              [-2.5, -11.0],
              [0.5, -23.5],
              [3.5, -11.0],
              [12.5, -17.5],
              [8.2, -8.0],
              [19.0, -10.5],
              [10.8, -3.5],
              [16.0, 1.5],
              [9.2, 3.5],
              [-10.2, 3.0],
              [-16.0, 1.0],
            ];
            spikes.forEach(([px, py], idx) => {
              if (idx === 0) ctx.moveTo(px * k, py * k);
              else ctx.lineTo(px * k, py * k);
            });
            ctx.closePath();
            ctx.fill();

            // Floating golden energy droplets
            const droplets = [
              [-16.0, -10.5, 1.5],
              [7.2, -19.8, 1.5],
              [12.0, -14.0, 1.7],
              [14.5, 4.8, 1.3],
              [12.5, 7.5, 1.1],
            ];
            droplets.forEach(([dx, dy, dr]) => {
              ctx.fillStyle = "#facc15";
              ctx.beginPath();
              ctx.arc(dx * k, dy * k, dr * k, 0, Math.PI * 2);
              ctx.fill();
            });

            // 2. Upright tapered shot glass body
            const glassGrad = ctx.createLinearGradient(
              -10 * k,
              -8 * k,
              10 * k,
              14 * k,
            );
            glassGrad.addColorStop(0, "rgba(241, 245, 249, 0.9)");
            glassGrad.addColorStop(0.5, "rgba(203, 213, 225, 0.72)");
            glassGrad.addColorStop(1, "rgba(148, 163, 184, 0.85)");

            ctx.fillStyle = glassGrad;
            ctx.beginPath();
            ctx.moveTo(-10.5 * k, -8.5 * k);
            ctx.lineTo(10.5 * k, -8.5 * k);
            ctx.lineTo(7.4 * k, 12.2 * k);
            ctx.quadraticCurveTo(7.1 * k, 14.2 * k, 5.0 * k, 14.2 * k);
            ctx.lineTo(-5.0 * k, 14.2 * k);
            ctx.quadraticCurveTo(-7.1 * k, 14.2 * k, -7.4 * k, 12.2 * k);
            ctx.closePath();
            ctx.fill();

            // 3. Golden-amber pălincă liquid inside the glass
            const liqGrad = ctx.createLinearGradient(0, -2.5 * k, 0, 10.5 * k);
            liqGrad.addColorStop(0, "#fde047");
            liqGrad.addColorStop(0.55, "#f59e0b");
            liqGrad.addColorStop(1, "#d97706");

            ctx.fillStyle = liqGrad;
            ctx.beginPath();
            ctx.moveTo(-8.8 * k, -2.2 * k);
            ctx.lineTo(8.8 * k, -2.2 * k);
            ctx.lineTo(6.4 * k, 9.8 * k);
            ctx.quadraticCurveTo(6.1 * k, 11.2 * k, 4.4 * k, 11.2 * k);
            ctx.lineTo(-4.4 * k, 11.2 * k);
            ctx.quadraticCurveTo(-6.1 * k, 11.2 * k, -6.4 * k, 9.8 * k);
            ctx.closePath();
            ctx.fill();

            // Liquid top meniscus
            ctx.fillStyle = "#fef08a";
            ctx.beginPath();
            ctx.ellipse(0, -2.2 * k, 8.8 * k, 1.6 * k, 0, 0, Math.PI * 2);
            ctx.fill();

            // Subtle amber shimmer & bubbles
            ctx.fillStyle = "rgba(255, 255, 255, 0.42)";
            ctx.beginPath();
            ctx.roundRect(-6.8 * k, -1.0 * k, 2.2 * k, 9.5 * k, 1.1 * k);
            ctx.fill();

            const bubbles = [
              [-2.2, 2.5, 0.75],
              [1.8, 4.8, 0.65],
              [-0.6, 7.2, 0.8],
              [3.5, 1.5, 0.6],
            ];
            bubbles.forEach(([bx, by, br]) => {
              ctx.fillStyle = "rgba(255, 251, 235, 0.55)";
              ctx.beginPath();
              ctx.arc(bx * k, by * k, br * k, 0, Math.PI * 2);
              ctx.fill();
            });

            // 4. Thick glass base & highlight reflections
            ctx.fillStyle = "rgba(226, 232, 240, 0.82)";
            ctx.beginPath();
            ctx.roundRect(-6.8 * k, 10.8 * k, 13.6 * k, 3.0 * k, 1.2 * k);
            ctx.fill();

            ctx.strokeStyle = "rgba(255, 255, 255, 0.78)";
            ctx.lineWidth = 1.2 * k;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(-9.2 * k, -7.2 * k);
            ctx.lineTo(-6.8 * k, 11.5 * k);
            ctx.moveTo(8.8 * k, -7.2 * k);
            ctx.lineTo(6.6 * k, 10.5 * k);
            ctx.stroke();

            ctx.restore();
          }

          if (o.kind === "frigarui") {
            ctx.save();
            // Diagonal angle matching the reference skewers
            ctx.rotate(-0.62);

            // Helper to draw one colorful loaded skewer at vertical offset `oy` and horizontal shift `ox`
            const drawSkewer = (ox, oy, items) => {
              ctx.save();
              ctx.translate(ox, oy);

              // 1. Tapered wooden bamboo skewer rod
              const stickGrad = ctx.createLinearGradient(-23 * s, 0, 24 * s, 0);
              stickGrad.addColorStop(0, "#fef3c7");
              stickGrad.addColorStop(0.55, "#d6b07a");
              stickGrad.addColorStop(1, "#92400e");

              ctx.fillStyle = stickGrad;
              ctx.beginPath();
              ctx.moveTo(-23.5 * s, 0); // pointed tail tip
              ctx.lineTo(-19.5 * s, -1.05 * s);
              ctx.lineTo(19.5 * s, -1.15 * s);
              ctx.lineTo(24.0 * s, 0); // pointed front tip
              ctx.lineTo(19.5 * s, 1.15 * s);
              ctx.lineTo(-19.5 * s, 1.05 * s);
              ctx.closePath();
              ctx.fill();

              // 2. Render each ingredient chunk tightly packed along the rod
              items.forEach(({ x, rx, ry, cLight, cMid, cDark, isMeat }) => {
                const grad = ctx.createRadialGradient(
                  x - rx * 0.35,
                  -ry * 0.4,
                  rx * 0.12,
                  x,
                  0,
                  Math.max(rx, ry) * 1.18,
                );
                grad.addColorStop(0, cLight);
                grad.addColorStop(0.58, cMid);
                grad.addColorStop(1, cDark);

                ctx.fillStyle = grad;
                ctx.beginPath();
                ctx.roundRect(
                  x - rx,
                  -ry,
                  rx * 2,
                  ry * 2,
                  Math.min(rx, ry) * 0.78,
                );
                ctx.fill();

                ctx.save();
                ctx.beginPath();
                ctx.roundRect(
                  x - rx,
                  -ry,
                  rx * 2,
                  ry * 2,
                  Math.min(rx, ry) * 0.78,
                );
                ctx.clip();

                if (isMeat) {
                  // Subtle seared grill marks on meat chunks
                  ctx.strokeStyle = "rgba(38, 16, 8, 0.38)";
                  ctx.lineWidth = 1.15 * s;
                  ctx.lineCap = "round";
                  ctx.beginPath();
                  ctx.moveTo(x - rx * 0.45, -ry * 0.9);
                  ctx.lineTo(x - rx * 0.05, ry * 0.9);
                  ctx.moveTo(x + rx * 0.15, -ry * 0.9);
                  ctx.lineTo(x + rx * 0.55, ry * 0.9);
                  ctx.stroke();
                } else {
                  // Crisp glossy vegetable highlight across top edge
                  ctx.fillStyle = "rgba(255, 255, 255, 0.32)";
                  ctx.beginPath();
                  ctx.ellipse(
                    x - rx * 0.12,
                    -ry * 0.48,
                    rx * 0.65,
                    ry * 0.24,
                    0,
                    0,
                    Math.PI * 2,
                  );
                  ctx.fill();
                }

                // Soft contact shading on right edge between adjacent chunks
                ctx.fillStyle = "rgba(28, 19, 13, 0.22)";
                ctx.fillRect(x + rx * 0.62, -ry, rx * 0.42, ry * 2);

                ctx.restore();
              });

              ctx.restore();
            };

            // Back/upper skewer: meat -> emerald green pepper -> meat -> sunny yellow pepper -> tangerine pepper -> golden onion
            drawSkewer(-1.5 * s, -5.8 * s, [
              {
                x: -14.2 * s,
                rx: 3.6 * s,
                ry: 4.8 * s,
                cLight: "#b86b3d",
                cMid: "#7c3f1d",
                cDark: "#431e0d",
                isMeat: true,
              },
              {
                x: -8.6 * s,
                rx: 2.3 * s,
                ry: 5.2 * s,
                cLight: "#86efac",
                cMid: "#22c55e",
                cDark: "#15803d",
                isMeat: false,
              },
              {
                x: -2.8 * s,
                rx: 3.8 * s,
                ry: 5.0 * s,
                cLight: "#c27849",
                cMid: "#854522",
                cDark: "#451a03",
                isMeat: true,
              },
              {
                x: 3.0 * s,
                rx: 2.3 * s,
                ry: 5.2 * s,
                cLight: "#fef08a",
                cMid: "#eab308",
                cDark: "#a16207",
                isMeat: false,
              },
              {
                x: 8.2 * s,
                rx: 2.6 * s,
                ry: 5.0 * s,
                cLight: "#fdba74",
                cMid: "#f97316",
                cDark: "#c2410c",
                isMeat: false,
              },
              {
                x: 13.6 * s,
                rx: 2.8 * s,
                ry: 4.6 * s,
                cLight: "#fef3c7",
                cMid: "#f59e0b",
                cDark: "#b45309",
                isMeat: false,
              },
            ]);

            // Front/lower skewer: tangerine pepper -> meat -> emerald green pepper -> meat -> sunny yellow pepper -> golden onion
            drawSkewer(1.5 * s, 5.8 * s, [
              {
                x: -14.5 * s,
                rx: 2.8 * s,
                ry: 4.9 * s,
                cLight: "#fdba74",
                cMid: "#f97316",
                cDark: "#c2410c",
                isMeat: false,
              },
              {
                x: -8.8 * s,
                rx: 3.7 * s,
                ry: 5.1 * s,
                cLight: "#c27849",
                cMid: "#854522",
                cDark: "#451a03",
                isMeat: true,
              },
              {
                x: -3.0 * s,
                rx: 2.4 * s,
                ry: 5.3 * s,
                cLight: "#86efac",
                cMid: "#16a34a",
                cDark: "#14532d",
                isMeat: false,
              },
              {
                x: 2.8 * s,
                rx: 3.8 * s,
                ry: 5.0 * s,
                cLight: "#b86b3d",
                cMid: "#7c3f1d",
                cDark: "#431e0d",
                isMeat: true,
              },
              {
                x: 8.6 * s,
                rx: 2.4 * s,
                ry: 5.2 * s,
                cLight: "#fef08a",
                cMid: "#eab308",
                cDark: "#a16207",
                isMeat: false,
              },
              {
                x: 14.0 * s,
                rx: 2.8 * s,
                ry: 4.6 * s,
                cLight: "#fde68a",
                cMid: "#d97706",
                cDark: "#92400e",
                isMeat: false,
              },
            ]);

            ctx.restore();
          }

          if (o.kind === "bere") {
            ctx.save();

            // 1. Sturdy curved glass mug handle on the right (no harsh dark outline)
            const handleGrad = ctx.createLinearGradient(
              11 * s,
              -7 * s,
              21 * s,
              10 * s,
            );
            handleGrad.addColorStop(0, "rgba(255, 251, 235, 0.88)");
            handleGrad.addColorStop(0.5, "rgba(253, 224, 71, 0.55)");
            handleGrad.addColorStop(1, "rgba(202, 138, 4, 0.75)");

            ctx.strokeStyle = handleGrad;
            ctx.lineWidth = 4.4 * s;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(11.5 * s, -6.5 * s);
            ctx.bezierCurveTo(
              21.2 * s,
              -7.2 * s,
              21.2 * s,
              10.5 * s,
              11.2 * s,
              11.2 * s,
            );
            ctx.stroke();

            // Inner handle bevel & highlight
            ctx.strokeStyle = "rgba(255, 255, 255, 0.72)";
            ctx.lineWidth = 1.1 * s;
            ctx.beginPath();
            ctx.moveTo(12.2 * s, -4.8 * s);
            ctx.bezierCurveTo(
              18.5 * s,
              -5.2 * s,
              18.5 * s,
              8.5 * s,
              12.0 * s,
              9.2 * s,
            );
            ctx.stroke();

            // 2. Golden lager mug body
            const x = -12 * s;
            const y = -10.5 * s;
            const w = 24 * s;
            const h = 27.5 * s;
            const r = 4.2 * s;

            const beerGrad = ctx.createLinearGradient(x, y, x + w, y + h);
            beerGrad.addColorStop(0, "#fde047");
            beerGrad.addColorStop(0.38, "#f59e0b");
            beerGrad.addColorStop(0.82, "#d97706");
            beerGrad.addColorStop(1, "#a16207");

            ctx.fillStyle = beerGrad;
            ctx.beginPath();
            ctx.roundRect(x, y, w, h, r);
            ctx.fill();

            // Clip inside mug for carbonation bubbles, glass sheen & base weight
            ctx.save();
            ctx.clip();

            // Subtle darker golden depth along right & bottom edges
            const sideShade = ctx.createLinearGradient(x, 0, x + w, 0);
            sideShade.addColorStop(0, "rgba(255, 251, 235, 0.14)");
            sideShade.addColorStop(0.75, "rgba(161, 98, 7, 0)");
            sideShade.addColorStop(1, "rgba(120, 53, 15, 0.34)");
            ctx.fillStyle = sideShade;
            ctx.fillRect(x, y, w, h);

            // Rising carbonation bubbles inside the lager
            const bubbles = [
              [-7.5, 11.5, 0.85, 0.45],
              [-6.2, 6.2, 1.05, 0.52],
              [-8.2, 1.0, 0.75, 0.4],
              [-2.5, 13.0, 0.95, 0.48],
              [-1.4, 7.8, 0.7, 0.38],
              [-3.2, 3.2, 1.1, 0.5],
              [2.8, 12.2, 0.8, 0.42],
              [4.2, 6.8, 1.0, 0.48],
              [1.8, 2.0, 0.75, 0.4],
              [7.4, 9.5, 0.9, 0.45],
              [6.5, 4.0, 0.7, 0.36],
            ];
            bubbles.forEach(([bx, by, br, alpha]) => {
              ctx.fillStyle = `rgba(255, 251, 235, ${alpha})`;
              ctx.beginPath();
              ctx.arc(bx * s, by * s, br * s, 0, Math.PI * 2);
              ctx.fill();
            });

            // Cool/bright glass reflection streak down the left side
            const glassStreak = ctx.createLinearGradient(
              -9.5 * s,
              y,
              -4.5 * s,
              y,
            );
            glassStreak.addColorStop(0, "rgba(255, 255, 255, 0.42)");
            glassStreak.addColorStop(0.5, "rgba(255, 255, 255, 0.18)");
            glassStreak.addColorStop(1, "rgba(255, 255, 255, 0)");
            ctx.fillStyle = glassStreak;
            ctx.fillRect(-9.5 * s, y, 5.2 * s, h);

            // Heavy glass base band at the bottom
            const baseGrad = ctx.createLinearGradient(
              0,
              y + h - 4.5 * s,
              0,
              y + h,
            );
            baseGrad.addColorStop(0, "rgba(255, 255, 255, 0.12)");
            baseGrad.addColorStop(1, "rgba(255, 251, 235, 0.36)");
            ctx.fillStyle = baseGrad;
            ctx.fillRect(x, y + h - 4.2 * s, w, 4.2 * s);

            ctx.restore();

            // 3. Thick, billowy frothy foam head on top (no harsh outline)
            const foamGrad = ctx.createLinearGradient(
              0,
              -18.5 * s,
              0,
              -7.5 * s,
            );
            foamGrad.addColorStop(0, "#ffffff");
            foamGrad.addColorStop(0.65, "#fefce8");
            foamGrad.addColorStop(1, "#fde68a");

            ctx.fillStyle = foamGrad;
            ctx.beginPath();
            ctx.moveTo(-12.5 * s, -9.5 * s);
            ctx.bezierCurveTo(
              -13.8 * s,
              -13.5 * s,
              -9.5 * s,
              -16.8 * s,
              -6.2 * s,
              -15.2 * s,
            );
            ctx.bezierCurveTo(
              -4.2 * s,
              -18.8 * s,
              1.5 * s,
              -19.2 * s,
              3.8 * s,
              -15.6 * s,
            );
            ctx.bezierCurveTo(
              7.5 * s,
              -17.5 * s,
              12.8 * s,
              -15.2 * s,
              12.6 * s,
              -10.8 * s,
            );
            ctx.bezierCurveTo(
              13.2 * s,
              -8.2 * s,
              9.5 * s,
              -7.5 * s,
              6.5 * s,
              -8.6 * s,
            );
            ctx.bezierCurveTo(
              2.5 * s,
              -7.4 * s,
              -2.5 * s,
              -7.4 * s,
              -6.5 * s,
              -8.6 * s,
            );
            ctx.bezierCurveTo(
              -9.5 * s,
              -7.5 * s,
              -12.8 * s,
              -8.0 * s,
              -12.5 * s,
              -9.5 * s,
            );
            ctx.closePath();
            ctx.fill();

            // Soft shading under the foam puffs & creamy highlights on top
            ctx.strokeStyle = "rgba(180, 83, 9, 0.22)";
            ctx.lineWidth = 1.0 * s;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(-10.5 * s, -8.8 * s);
            ctx.quadraticCurveTo(0, -7.6 * s, 10.5 * s, -8.8 * s);
            ctx.stroke();

            ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
            ctx.beginPath();
            ctx.ellipse(
              -5.5 * s,
              -13.6 * s,
              2.2 * s,
              1.0 * s,
              -0.25,
              0,
              Math.PI * 2,
            );
            ctx.ellipse(
              0.2 * s,
              -15.8 * s,
              2.8 * s,
              1.2 * s,
              -0.1,
              0,
              Math.PI * 2,
            );
            ctx.ellipse(
              7.2 * s,
              -13.4 * s,
              2.0 * s,
              0.95 * s,
              0.2,
              0,
              Math.PI * 2,
            );
            ctx.fill();

            ctx.restore();
          }

          if (o.kind === "prodBug") {
            ctx.save();

            // 1. Six jointed legs with subtle warm-dark depth (no harsh ink outline)
            const legs = [
              [
                [-10, -3],
                [-16, -7],
                [-20, -13],
              ],
              [
                [-11, 3],
                [-18, 3],
                [-22, 7],
              ],
              [
                [-9, 9],
                [-15, 14],
                [-18, 20],
              ],
              [
                [10, -3],
                [16, -7],
                [20, -13],
              ],
              [
                [11, 3],
                [18, 3],
                [22, 7],
              ],
              [
                [9, 9],
                [15, 14],
                [18, 20],
              ],
            ];

            legs.forEach((pts) => {
              const legGrad = ctx.createLinearGradient(
                pts[0][0] * s,
                pts[0][1] * s,
                pts[2][0] * s,
                pts[2][1] * s,
              );
              legGrad.addColorStop(0, "#450a0a");
              legGrad.addColorStop(0.55, "#290909");
              legGrad.addColorStop(1, "#140404");

              ctx.strokeStyle = legGrad;
              ctx.lineWidth = 2.2 * s;
              ctx.lineCap = "round";
              ctx.lineJoin = "round";
              ctx.beginPath();
              ctx.moveTo(pts[0][0] * s, pts[0][1] * s);
              ctx.lineTo(pts[1][0] * s, pts[1][1] * s);
              ctx.lineTo(pts[2][0] * s, pts[2][1] * s);
              ctx.stroke();

              // Subtle joint highlight at the knee bend
              ctx.fillStyle = "rgba(248, 113, 113, 0.28)";
              ctx.beginPath();
              ctx.arc(pts[1][0] * s, pts[1][1] * s, 1.0 * s, 0, Math.PI * 2);
              ctx.fill();
            });

            // 2. Curved antennae
            ctx.strokeStyle = "#290909";
            ctx.lineWidth = 1.5 * s;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(-2.5 * s, -16.5 * s);
            ctx.quadraticCurveTo(-6.2 * s, -21.2 * s, -9.2 * s, -20.0 * s);
            ctx.moveTo(2.5 * s, -16.5 * s);
            ctx.quadraticCurveTo(6.2 * s, -21.2 * s, 9.2 * s, -20.0 * s);
            ctx.stroke();

            // 3. Head & glowing amber hazard eyes
            const headGrad = ctx.createRadialGradient(
              -1.2 * s,
              -13 * s,
              0.8 * s,
              0,
              -12 * s,
              5.6 * s,
            );
            headGrad.addColorStop(0, "#451a1a");
            headGrad.addColorStop(0.65, "#290909");
            headGrad.addColorStop(1, "#140404");

            ctx.fillStyle = headGrad;
            ctx.beginPath();
            ctx.arc(0, -12 * s, 5.2 * s, 0, Math.PI * 2);
            ctx.fill();

            [-2.2, 2.2].forEach((ex) => {
              const eyeGlow = ctx.createRadialGradient(
                ex * s,
                -13.5 * s,
                0.2 * s,
                ex * s,
                -13.5 * s,
                2.2 * s,
              );
              eyeGlow.addColorStop(0, "#fef08a");
              eyeGlow.addColorStop(0.55, "#facc15");
              eyeGlow.addColorStop(1, "rgba(234, 179, 8, 0)");
              ctx.fillStyle = eyeGlow;
              ctx.beginPath();
              ctx.arc(ex * s, -13.5 * s, 2.2 * s, 0, Math.PI * 2);
              ctx.fill();

              ctx.fillStyle = "#fffbeb";
              ctx.beginPath();
              ctx.arc((ex - 0.35) * s, -13.85 * s, 0.55 * s, 0, Math.PI * 2);
              ctx.fill();
            });

            // 4. Glossy 3D crimson-ruby carapace (no harsh outer stroke)
            const shellGrad = ctx.createRadialGradient(
              -4.2 * s,
              -2.5 * s,
              1.8 * s,
              0,
              3.5 * s,
              15.5 * s,
            );
            shellGrad.addColorStop(0, "#fca5a5");
            shellGrad.addColorStop(0.28, "#ef4444");
            shellGrad.addColorStop(0.68, "#b91c1c");
            shellGrad.addColorStop(1, "#691414");

            ctx.fillStyle = shellGrad;
            ctx.beginPath();
            ctx.ellipse(0, 3.5 * s, 11.5 * s, 13.5 * s, 0, 0, Math.PI * 2);
            ctx.fill();

            // Soft shaded lower-right edge of the shell
            const edgeShade = ctx.createLinearGradient(
              -8 * s,
              -5 * s,
              11 * s,
              15 * s,
            );
            edgeShade.addColorStop(0, "rgba(255, 255, 255, 0)");
            edgeShade.addColorStop(0.7, "rgba(69, 10, 10, 0.14)");
            edgeShade.addColorStop(1, "rgba(41, 9, 9, 0.42)");
            ctx.fillStyle = edgeShade;
            ctx.beginPath();
            ctx.ellipse(0, 3.5 * s, 11.5 * s, 13.5 * s, 0, 0, Math.PI * 2);
            ctx.fill();

            // 5. Pronotum (thorax collar) & wing-case seam
            const collarGrad = ctx.createLinearGradient(
              0,
              -10.5 * s,
              0,
              -4.5 * s,
            );
            collarGrad.addColorStop(0, "#450a0a");
            collarGrad.addColorStop(1, "#1f0606");
            ctx.fillStyle = collarGrad;
            ctx.beginPath();
            ctx.ellipse(0, -7.5 * s, 9.2 * s, 3.5 * s, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = "rgba(41, 9, 9, 0.65)";
            ctx.lineWidth = 1.35 * s;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(0, -5.5 * s);
            ctx.lineTo(0, 16.5 * s);
            ctx.stroke();

            // 6. Symmetrical dark spots with subtle soft highlights
            const spots = [
              [-5.2, 0.5, 2.1],
              [5.2, 0.5, 2.1],
              [-4.5, 8.5, 1.8],
              [4.5, 8.5, 1.8],
            ];
            spots.forEach(([sx, sy, sr]) => {
              ctx.fillStyle = "#240707";
              ctx.beginPath();
              ctx.arc(sx * s, sy * s, sr * s, 0, Math.PI * 2);
              ctx.fill();

              ctx.fillStyle = "rgba(255, 255, 255, 0.18)";
              ctx.beginPath();
              ctx.arc(
                (sx - sr * 0.28) * s,
                (sy - sr * 0.28) * s,
                sr * 0.35 * s,
                0,
                Math.PI * 2,
              );
              ctx.fill();
            });

            // 7. Glossy curved highlight across the carapace
            ctx.strokeStyle = "rgba(255, 255, 255, 0.58)";
            ctx.lineWidth = 1.9 * s;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.arc(0, 3.5 * s, 8.4 * s, -Math.PI * 0.82, -Math.PI * 0.36);
            ctx.stroke();

            ctx.restore();
          }

          if (o.kind === "serverOutage") {
            ctx.save();

            const x = -17 * s;
            const y = -14 * s;
            const w = 34 * s;
            const h = 26 * s;
            const r = 3.8 * s;

            // 1. Dark server terminal bezel with subtle metallic bevel (no heavy outer stroke)
            const bezelGrad = ctx.createLinearGradient(x, y, x + w, y + h);
            bezelGrad.addColorStop(0, "#475569");
            bezelGrad.addColorStop(0.22, "#1e293b");
            bezelGrad.addColorStop(1, "#0f172a");

            ctx.fillStyle = bezelGrad;
            ctx.beginPath();
            ctx.roundRect(x, y, w, h, r);
            ctx.fill();

            // Subtle top-left bevel highlight on the bezel
            ctx.strokeStyle = "rgba(226, 232, 240, 0.28)";
            ctx.lineWidth = 1.0 * s;
            ctx.beginPath();
            ctx.roundRect(
              x + 0.8 * s,
              y + 0.8 * s,
              w - 1.6 * s,
              h - 1.6 * s,
              r * 0.85,
            );
            ctx.stroke();

            // Tiny status LEDs along the bottom bezel lip
            ctx.fillStyle = "#f87171";
            ctx.beginPath();
            ctx.arc(-11.5 * s, 9.8 * s, 1.0 * s, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "#fbbf24";
            ctx.beginPath();
            ctx.arc(-8.2 * s, 9.8 * s, 0.85 * s, 0, Math.PI * 2);
            ctx.fill();

            // 2. Crimson-red error screen
            const sx = -13.8 * s;
            const sy = -11.2 * s;
            const sw = 27.6 * s;
            const sh = 18.4 * s;

            const screenGrad = ctx.createRadialGradient(
              0,
              -3.5 * s,
              1.5 * s,
              0,
              -2 * s,
              19 * s,
            );
            screenGrad.addColorStop(0, "#f87171");
            screenGrad.addColorStop(0.45, "#dc2626");
            screenGrad.addColorStop(1, "#7f1d1d");

            ctx.fillStyle = screenGrad;
            ctx.beginPath();
            ctx.roundRect(sx, sy, sw, sh, 1.8 * s);
            ctx.fill();

            // Clip inside screen for subtle scanlines, corner glass glare & glitch shift
            ctx.save();
            ctx.clip();

            // Subtle horizontal CRT/terminal scanlines
            ctx.fillStyle = "rgba(69, 10, 10, 0.22)";
            for (let ly = sy + 2.2 * s; ly < sy + sh; ly += 3.2 * s) {
              ctx.fillRect(sx, ly, sw, 1.0 * s);
            }

            // Slight horizontal glitch offset band across the middle
            ctx.fillStyle = "rgba(254, 202, 202, 0.14)";
            ctx.fillRect(sx, -1.8 * s, sw, 2.2 * s);

            // Soft diagonal screen reflection in upper-left
            const glareGrad = ctx.createLinearGradient(
              sx,
              sy,
              sx + sw * 0.65,
              sy + sh * 0.65,
            );
            glareGrad.addColorStop(0, "rgba(255, 255, 255, 0.24)");
            glareGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
            ctx.fillStyle = glareGrad;
            ctx.beginPath();
            ctx.moveTo(sx, sy);
            ctx.lineTo(sx + sw * 0.72, sy);
            ctx.lineTo(sx, sy + sh * 0.78);
            ctx.closePath();
            ctx.fill();

            // Inner top/left screen shadow from bezel overhang
            ctx.strokeStyle = "rgba(15, 23, 42, 0.45)";
            ctx.lineWidth = 1.6 * s;
            ctx.beginPath();
            ctx.moveTo(sx, sy + sh);
            ctx.lineTo(sx, sy);
            ctx.lineTo(sx + sw, sy);
            ctx.stroke();

            ctx.restore();

            // 3. Bold "500" outage code with soft depth
            ctx.fillStyle = "rgba(69, 10, 10, 0.55)";
            ctx.font = `bold ${11.5 * s}px monospace`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText("500", 0.7 * s, -2.2 * s);

            ctx.fillStyle = "#fff7ed";
            ctx.fillText("500", 0, -2.9 * s);

            // 4. Glitch warning underline
            const barGrad = ctx.createLinearGradient(-9 * s, 0, 9 * s, 0);
            barGrad.addColorStop(0, "rgba(254, 202, 202, 0.25)");
            barGrad.addColorStop(0.5, "#fef2f2");
            barGrad.addColorStop(1, "rgba(254, 202, 202, 0.25)");

            ctx.strokeStyle = barGrad;
            ctx.lineWidth = 1.6 * s;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(-8.5 * s, 4.2 * s);
            ctx.lineTo(8.5 * s, 4.2 * s);
            ctx.stroke();

            ctx.restore();
          }
          ctx.restore();
        }

        // ===== Cursor: Engineer Catch-Mouth Sprite (drawn ONCE, after all objects) =====
        const cursorDx =
          cursorX - (typeof prevCursorX === "number" ? prevCursorX : cursorX);
        prevCursorX = cursorX;
        cursorHatSway = Math.max(
          -1.3,
          Math.min(1.3, cursorHatSway + cursorDx * 0.04),
        );
        cursorHatBob = Math.min(4, cursorHatBob + Math.abs(cursorDx) * 0.07);

        ctx.save();
        ctx.translate(cursorX, cursorY);

        const isXmas = selectedDifficultyKey === "christmas";
        const bw = cursorBox.w * getBoxWidthMultiplier(),
          bh = cursorBox.h;

        // Soft ambient contact shading beneath the cursor (no harsh drop shadow)
        const baseGlow = ctx.createRadialGradient(
          0,
          bh * 0.55,
          bw * 0.08,
          0,
          bh * 0.55,
          bw * 0.56,
        );
        baseGlow.addColorStop(0, "rgba(15, 23, 42, 0.34)");
        baseGlow.addColorStop(0.65, "rgba(15, 23, 42, 0.12)");
        baseGlow.addColorStop(1, "rgba(15, 23, 42, 0)");
        ctx.fillStyle = baseGlow;
        ctx.beginPath();
        ctx.ellipse(0, bh * 0.55, bw * 0.56, 6.5, 0, 0, Math.PI * 2);
        ctx.fill();

        const activeImg =
          isXmas && engineerXmasReady
            ? engineerXmasImg
            : engineerCursorReady
              ? engineerCursorImg
              : null;

        if (activeImg) {
          ctx.save();
          ctx.translate(0, -cursorHatBob * 0.45);
          ctx.rotate(-cursorHatSway * 0.05);

          const natW = activeImg.naturalWidth || 1;
          const natH = activeImg.naturalHeight || 1;
          const aspect = natW / natH;

          // Larger scale (~1.35x over previous size) while preserving aspect ratio
          const drawH = Math.max(bh * 1.95, bw * 1.05);
          const drawW = drawH * aspect;

          ctx.drawImage(activeImg, -drawW * 0.5, -drawH * 0.52, drawW, drawH);
          ctx.restore();
        }

        cursorHatSway *= 0.84;
        cursorHatBob *= 0.78;
        ctx.restore();
        // ===== End cursor: Engineer Catch-Mouth Sprite =====

        if (game.difficultyKey === "easy") {
          drawNightLighting();
          ctx.drawImage(lightingCanvas, 0, 0, W, H);
          drawNightGlowRims();
        }
        drawItemLabels();
        drawTimerBar();
      }

      document.addEventListener("click", (event) => {
        const target = event.target;
        if (!(target instanceof Element)) return;
        const button = target.closest("button");
        if (!(button instanceof HTMLButtonElement)) return;

        if (button.hasAttribute("data-mute-toggle")) {
          toggleMute();
          return;
        }
        if (button.dataset.lang) {
          setLanguage(button.dataset.lang);
          return;
        }
        switch (button.dataset.gameAction) {
          case "fullscreen":
            requestGameFullscreen();
            break;
          case "start":
            startGame();
            break;
          case "pause":
            togglePause();
            break;
          case "menu":
            showMenu();
            break;
        }
      });
    
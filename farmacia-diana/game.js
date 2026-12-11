
      const BG_IMAGES = {
        menu: "assets/bg-menu.jpg",
        day: "assets/bg-day.jpg",
        night:
          "assets/bg-night.jpg",
        cnas: "assets/bg-cnas.jpg",
        xmas: "assets/bg-menu.jpg",
      };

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
            melatonin: { firstIn: 2.5, interval: 16 },
            lindenTea: { minInterval: 15, maxInterval: 20 },
            emergencyRx: { firstIn: 8, interval: 18 },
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
            sky: ["#061124", "#0a1c38", "#030b1a"],
            hill: "#061421",
            glow: "rgba(160, 195, 240, 0.14)",
            orb: "rgba(210, 230, 255, 0.85)",
            store: "#071824",
            sign: "#5ec495",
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
            kinds: ["prescription", "healthCard"],
          },
          background: {
            sky: ["#3b82f6", "#60a5fa", "#93c5fd"],
            hill: "#23804b",
            glow: "rgba(255, 220, 96, 0.28)",
            orb: "rgba(255, 218, 91, 0.98)",
            store: "#174d39",
            sign: "#a7f3d0",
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
            sky: ["#f97364", "#fb923c", "#fbbf24"],
            hill: "#7c3d21",
            glow: "rgba(255, 190, 74, 0.3)",
            orb: "rgba(255, 224, 150, 0.96)",
            store: "#6f2d2b",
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
          shiftDrops: { firstIn: 2, interval: 16, kinds: ["warmTea"] },
          christmas: true,
          background: {
            sky: ["#9f1239", "#b91c1c", "#064e3b"],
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
      const LANGUAGE_STORAGE_KEY = "farmaciaDianaLanguage";
      const I18N = {
        ro: {
          langPickerAria: "Alege limba",
          fullscreenBtn: "Ecran Complet",
          fullscreenAria: "Deschide jocul pe tot ecranul",
          hudScoreLabel: "Scor:",
          mainColAria: "Setări tură",
          introSpeaker: "Farmacia e deschisă!",
          introBody: "Alege tura și ajută clienții să se facă bine.",
          shiftDurationLabel: "Durata turei:",
          chooseDifficultyLegend: "Alege dificultatea",
          diffEasyTitle: "Tura de Noapte",
          diffEasyMood: "Liniștită · ritm lejer",
          diffNormalTitle: "Tura de Zi",
          diffNormalMood: "Luminoasă · echilibrată",
          diffHardTitle: "Sfârșit de Lună",
          diffHardMood: "Pe fugă · ritm alert",
          diffChristmasTitle: "Tura de Crăciun",
          diffChristmasMood: "Festivă · bonusuri speciale",
          modeTipLabel: "Sfat:",
          startShift: "Începe tura",
          howToSummary: "Cum se joacă",
          howToMove:
            "Mișcă mouse-ul sau degetul pentru a ghida cutia farmaciei.",
          howToCatch: "Prinde medicamentele și bonusurile pentru puncte.",
          howToAvoid:
            "Evită antibioticul fără rețetă și erorile SIUI: fiecare îți ia o viață și 25 de puncte.",
          howToPowerup:
            "Ai 3 vieți și 60 de secunde. Cafeaua sau Vinul Fiert dublează punctele timp de 5 secunde.",
          howToPause: "Apasă Pauză sau P/Escape pentru a opri ori relua tura.",
          menuCredit:
            "Dezvoltat de Izabella Molnar • Se eliberează fără rețetă",
          sideColAria: "Ghidul farmaciei și particularitățile turei",
          legendAria: "Medicamente, bonusuri și pericole",
          medicinesHeading: "Medicamente de prins",
          bonusesHeading: "Bonusuri",
          bonusRx: "Rețetă compensată",
          bonusHealthCard: "Card de sănătate",
          powerupEffect: "2× scor · 5 s",
          hazardsHeading: "De evitat",
          hazardAntibiotic: "Antibiotic fără rețetă",
          hazardPenalty: "-25 și o viață",
          hazardSiui: "Eroare SIUI",
          pauseTitle: "Tura e în pauză",
          pauseSubtitle:
            "Trage aer în piept. Rețetele mai pot aștepta un minut.",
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
          canvasStoreSign: "FARMACIE",
          canvasBoxLabel: "FARMACIE",
          canvasNoRx: "FĂRĂ RX",
          floatBoxWiden: "CUTIE MĂRITĂ · 5 s",
          floatDoubleScore: "2× SCOR · 5 s",
          floatZenPace: "RITM ZEN · 4 s",
          floatClearVision: "VEDERE CLARĂ · 5 s",
          floatLifeLost: "VIAȚĂ PIERDUTĂ",
          nextUp: (label) => `Urmează: ${label}`,
          hudZen: (seconds) => `Ritm Zen · ${seconds} s`,
          hudClearVision: (seconds) => `Vedere Clară · ${seconds} s`,
          hudMultiplier: (seconds) => `2× SCOR · ${seconds} s`,
          closingRushCue: "Închidere decontări · ritm accelerat",
          shiftReportSpeaker: "Raport de tură:",
          gameOverScore: (label, score) => `${label} · Scor: ${score}`,
          difficulties: {
            easy: {
              label: "Tura de Noapte",
              description:
                "Naoapte cu surprize: felinarul urmărește cutia, iar lumina se schimbă pe parcursul turei.",
              pace: "Lejer",
              tip: "Bonusuri de gardă: Ceai de tei (+30) pentru o cutie mai mare. Esspresso dublu (+20) pentru vedere clară. Melatonina (+35) - prinde 3 pentru badge Bufnița farmaciei. Termină cu 3 vieți și prinde 2 Rețete de Urgență (+45) pentru badge Îngerul de Gardă.",
            },
            normal: {
              label: "Tura de Zi",
              description:
                "Ritm echilibrat. O zi normală într-o farmacie aglomerată.",
              pace: "Echilibrat",
              tip: "Bonusurile programate alternează între Rețetă și Card de sănătate, câte unul la fiecare 8 secunde.",
            },
            hard: {
              label: "Sfârșit de Lună (CNAS)",
              description:
                "Ritm rapid și presiune sporită din partea erorilor SIUI.",
              pace: "Alert",
              tip: "Pregătește-te pentru ultimele 15 secunde de nebunie: Închidere decontări.",
            },
            christmas: {
              label: "Tura de Crăciun 🎄",
              description:
                "După sarmale și cozonaci: pacienți balonați, ninsoare și surprize festive.",
              pace: "Festiv · alert",
              tip: "Bonusuri de Crăciun: Ceaiul cald mărește cutia cu 50% timp de 5 s; Vinul Fiert dublează punctele 5 s.",
            },
          },
          items: {
            pillTeal: "Algocalmin",
            pillBlue: "Nurofen",
            capsule: "Paracetamol",
            pillPurple: "Colebil",
            prescription: "Rețetă compensată",
            healthCard: "Card de sănătate",
            antibioticNoRx: "Antibiotic fără rețetă",
            siuiError: "Eroare SIUI",
            coffee: "Cafea",
            melatonin: "Melatonină",
            lindenTea: "Ceai de Tei",
            emergencyRx: "Rețetă de Urgență",
            doubleEspresso: "Espresso Dublu",
            triferment: "Triferment",
            mulledWine: "Vin Fiert",
            warmTea: "Ceai cald",
          },
          ranks: [
            {
              title: "Ucenic la Tejghea",
              message:
                "Începutul e mai greu: SIUI-ul a făcut figuri, iar antibioticele fără rețetă te-au păcălit. Mai încearcă o tură!",
            },
            {
              title: "Farmacist",
              message:
                "Bravo! Ai prins ritmul turei și ai pus repede pe picioare pacienții care aveau nevoie de ajutor.",
            },
            {
              title: "Farmacist Diriginte",
              message:
                "Magistral! Ai stăpânit tura cap-coadă, cu reflexe sigure și zero haos la raft. Așa conducere, mai rar!",
            },
          ],
          christmasRank: {
            title: "Moș Crăciun al Farmaciei",
            message:
              "Ai împărțit medicamente și voie bună în toată farmacia. Moșul are un ajutor de nădejde!",
          },
          achievements: [
            {
              title: "Salvatoarea Sărbătorilor",
              description: "Ai prins 10 pastile de Colebil.",
            },
            {
              title: "Dependentă de Cafea",
              description: "Ai prins 3 cafele într-o singură tură.",
            },
            {
              title: "Bufnița Farmaciei",
              description:
                "Ai prins cel puțin 3 pastile de Melatonină într-o Tura de Noapte.",
            },
            {
              title: "Îngerul de Gardă",
              description:
                "Ai terminat Tura de Noapte cu 3 vieți și ai prins cel puțin 2 Rețete de Urgență.",
            },
          ],
          hazards: {
            antibioticNoRx: "Ai dat antibiotic fără rețetă — vine inspecția!",
            siuiError:
              "A picat sistemul SIUI! Închide și redeschide farmacia... după o cafea.",
          },
        },
        en: {
          langPickerAria: "Choose language",
          fullscreenBtn: "Fullscreen",
          fullscreenAria: "Open game in fullscreen",
          hudScoreLabel: "Score:",
          mainColAria: "Shift settings",
          introSpeaker: "The pharmacy is open!",
          introBody: "Choose your shift and help customers feel better.",
          shiftDurationLabel: "Shift duration:",
          chooseDifficultyLegend: "Choose difficulty",
          diffEasyTitle: "Night Shift",
          diffEasyMood: "Calm · relaxed pace",
          diffNormalTitle: "Day Shift",
          diffNormalMood: "Bright · balanced",
          diffHardTitle: "Month-End",
          diffHardMood: "Busy · brisk pace",
          diffChristmasTitle: "Christmas Shift",
          diffChristmasMood: "Festive · special bonuses",
          modeTipLabel: "Tip:",
          startShift: "Start shift",
          howToSummary: "How to play",
          howToMove: "Move your mouse or finger to guide the pharmacy box.",
          howToCatch: "Catch medicines and bonuses to score points.",
          howToAvoid:
            "Avoid antibiotics without a prescription and SIUI errors: each costs you a life and 25 points.",
          howToPowerup:
            "You have 3 lives and 60 seconds. Coffee or Mulled Wine doubles your points for 5 seconds.",
          howToPause: "Press Pause or P/Escape to pause or resume the shift.",
          menuCredit:
            "Developed by Izabella Molnar • Dispensed without a prescription",
          sideColAria: "Pharmacy guide and shift details",
          legendAria: "Medicines, bonuses, and hazards",
          medicinesHeading: "Medicines to catch",
          bonusesHeading: "Bonuses",
          bonusRx: "Covered Rx",
          bonusHealthCard: "Health Card",
          powerupEffect: "2× score · 5 s",
          hazardsHeading: "Avoid",
          hazardAntibiotic: "Antibiotic without Rx",
          hazardPenalty: "-25 & 1 life",
          hazardSiui: "SIUI Error",
          pauseTitle: "Shift paused",
          pauseSubtitle:
            "Take a breather. The prescriptions can wait a minute.",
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
          canvasStoreSign: "PHARMACY",
          canvasBoxLabel: "PHARMACY",
          canvasNoRx: "NO RX",
          floatBoxWiden: "WIDER BOX · 5 s",
          floatDoubleScore: "2× SCORE · 5 s",
          floatZenPace: "ZEN PACE · 4 s",
          floatClearVision: "CLEAR VISION · 5 s",
          floatLifeLost: "LIFE LOST",
          nextUp: (label) => `Next up: ${label}`,
          hudZen: (seconds) => `Zen Pace · ${seconds} s`,
          hudClearVision: (seconds) => `Clear Vision · ${seconds} s`,
          hudMultiplier: (seconds) => `2× SCORE · ${seconds} s`,
          closingRushCue: "Closing settlement rush · faster pace",
          shiftReportSpeaker: "Shift report:",
          gameOverScore: (label, score) => `${label} · Score: ${score}`,
          difficulties: {
            easy: {
              label: "Night Shift",
              description:
                "A night full of surprises: the lantern follows your box, and the lighting changes during the shift.",
              pace: "Relaxed",
              tip: "Night-duty bonuses: Linden Tea (+30) for a wider box. Double Espresso (+20) for clear vision. Melatonin (+35) — catch 3 for the Pharmacy Night Owl badge. Finish with 3 lives and catch 2 Emergency Rx (+45) for the Guardian Angel badge.",
            },
            normal: {
              label: "Day Shift",
              description: "Balanced pace. A normal day in a busy pharmacy.",
              pace: "Balanced",
              tip: "Scheduled bonuses alternate between Prescription and Health Card, one every 8 seconds.",
            },
            hard: {
              label: "Month-End (CNAS)",
              description: "Fast pace and increased pressure from SIUI errors.",
              pace: "Brisk",
              tip: "Brace yourself for the final 15 seconds of chaos: Month-end settlement closing.",
            },
            christmas: {
              label: "Christmas Shift 🎄",
              description:
                "After holiday feasts: bloated patients, snowfall, and festive surprises.",
              pace: "Festive · brisk",
              tip: "Christmas bonuses: Warm Tea widens the box by 50% for 5 s; Mulled Wine doubles points for 5 s.",
            },
          },
          items: {
            pillTeal: "Algocalmin",
            pillBlue: "Nurofen",
            capsule: "Paracetamol",
            pillPurple: "Colebil",
            prescription: "Covered Rx",
            healthCard: "Health Card",
            antibioticNoRx: "Antibiotic without Rx",
            siuiError: "SIUI Error",
            coffee: "Coffee",
            melatonin: "Melatonin",
            lindenTea: "Linden Tea",
            emergencyRx: "Emergency Rx",
            doubleEspresso: "Double Espresso",
            triferment: "Triferment",
            mulledWine: "Mulled Wine",
            warmTea: "Warm Tea",
          },
          ranks: [
            {
              title: "Counter Apprentice",
              message:
                "Rough start: SIUI acted up and the unprescribed antibiotics caught you off guard. Try another shift!",
            },
            {
              title: "Pharmacist",
              message:
                "Well done! You caught the rhythm of the shift and got patients back on their feet in no time.",
            },
            {
              title: "Chief Pharmacist",
              message:
                "Masterful! You commanded the shift from start to finish with sharp reflexes and zero shelf chaos. Leadership at its finest!",
            },
          ],
          christmasRank: {
            title: "Pharmacy Santa",
            message:
              "You delivered medicines and holiday cheer across the whole pharmacy. Santa has a trusty helper!",
          },
          achievements: [
            { title: "Holiday Saver", description: "Caught 10 Colebil pills." },
            {
              title: "Coffee Addict",
              description: "Caught 3 coffees in a single shift.",
            },
            {
              title: "Pharmacy Night Owl",
              description:
                "Caught at least 3 Melatonin pills during a Night Shift.",
            },
            {
              title: "Guardian Angel",
              description:
                "Finished the Night Shift with 3 lives and caught at least 2 Emergency Prescriptions.",
            },
          ],
          hazards: {
            antibioticNoRx:
              "You dispensed an antibiotic without a prescription — inspection is coming!",
            siuiError:
              "The SIUI system crashed! Close and reopen the pharmacy... after a coffee.",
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
          melatonin: schedule.melatonin.firstIn,
          lindenTea:
            schedule.lindenTea.minInterval +
            Math.random() *
              (schedule.lindenTea.maxInterval - schedule.lindenTea.minInterval),
          emergencyRx: schedule.emergencyRx.firstIn,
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
        // Crisp two-tone glass pill-bottle pop + subtle harmonic sparkle
        const base = 740 + Math.random() * 140;
        beep(base, 0.065, "triangle", 0.075);
        setTimeout(() => beep(base * 1.5, 0.09, "sine", 0.055), 35);
      }

      function playPowerUpSound() {
        // Warm ascending major-9th arpeggio chime for Coffee / Mulled Wine / Bonus Rx
        const notes = new Array(
          new Array(587.33, 0.09, 0.085, 0),
          new Array(739.99, 0.09, 0.085, 65),
          new Array(880.0, 0.11, 0.09, 130),
          new Array(1174.66, 0.18, 0.08, 195),
        );
        playChime(notes);
      }

      function playAntibioticAlert() {
        // Punchy two-step pharmacy scanner "denied" buzz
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
        // Gentle pharmacy counter bell ping (E5 -> B5)
        playChime(
          new Array(
            new Array(659.25, 0.12, 0.05, 0),
            new Array(987.77, 0.18, 0.045, 90),
          ),
        );
      }

      function playClosingRushCue() {
        // Urgent three-pulse register rush fanfare (C5 -> E5 -> G5 -> C6)
        playChime(
          new Array(
            new Array(523.25, 0.1, 0.065, 0),
            new Array(659.25, 0.1, 0.065, 85),
            new Array(783.99, 0.1, 0.065, 170),
            new Array(1046.5, 0.22, 0.075, 255),
          ),
        );
      }

      function playLindenTeaChime() {
        // Soothing, warm chamomile/linden harp chord (C5 -> G5 -> B5 -> D6)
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
        // Crisp brass night-service window ding-dong (E6 -> B5)
        playChime(
          new Array(
            new Array(1318.51, 0.16, 0.07, 0),
            new Array(987.77, 0.28, 0.06, 130),
          ),
        );
      }

      function playEmergencyCatchChime() {
        // Bright hero-rescue two-tone triad (G5 -> B5 -> D6 -> G6)
        playChime(
          new Array(
            new Array(783.99, 0.09, 0.065, 0),
            new Array(987.77, 0.09, 0.065, 65),
            new Array(1174.66, 0.09, 0.065, 130),
            new Array(1567.98, 0.2, 0.07, 195),
          ),
        );
      }

      function playDoubleEspressoArpeggio() {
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
      isMuted = localStorage.getItem("farmaciaDianaMuted") === "true";

      function toggleMute() {
        isMuted = !isMuted;
        localStorage.setItem("farmaciaDianaMuted", String(isMuted));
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
      const petals = [];
      const stars = [];
      const snowflakes = [];

      for (let i = 0; i < 40; i++) {
        petals.push({
          x: Math.random() * W,
          y: Math.random() * H,
          r: 4 + Math.random() * 6,
          vy: 0.3 + Math.random() * 0.7,
          vx: -0.3 + Math.random() * 0.6,
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.03,
          color: `rgba(255, ${140 + Math.random() * 60}, ${180 + Math.random() * 40}, ${0.3 + Math.random() * 0.4})`,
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
        // === Pharmacy district horizon ===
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

        // === Neighborhood pharmacy ===
        bgCtx.save();
        bgCtx.globalAlpha = 0.5;
        const storeX = W * 0.15,
          storeY = H * 0.55,
          storeW = 120,
          storeH = 180;
        bgCtx.fillStyle = theme.store;
        bgCtx.fillRect(storeX - storeW / 2, storeY, storeW, storeH);
        bgCtx.fillRect(storeX - storeW / 2 - 10, storeY - 10, storeW + 20, 18);
        bgCtx.fillStyle = "rgba(255, 220, 170, 0.18)";
        bgCtx.fillRect(storeX - 45, storeY + 82, 34, 48);
        bgCtx.fillRect(storeX + 11, storeY + 82, 34, 48);
        bgCtx.fillRect(storeX - 8, storeY + 138, 16, 42);
        bgCtx.globalAlpha = 0.9;
        bgCtx.fillStyle = theme.sign;
        bgCtx.shadowColor = theme.sign;
        bgCtx.shadowBlur = 14;
        bgCtx.fillRect(storeX - 4, storeY + 20, 8, 30);
        bgCtx.fillRect(storeX - 15, storeY + 31, 30, 8);
        bgCtx.shadowBlur = 0;
        bgCtx.font = "bold 11px Georgia";
        bgCtx.textAlign = "center";
        bgCtx.fillText(getStrings().canvasStoreSign, storeX, storeY + 68);
        if (selectedDifficultyKey === "christmas") {
          bgCtx.beginPath();
          bgCtx.moveTo(storeX - 56, storeY + 3);
          bgCtx.quadraticCurveTo(storeX, storeY + 19, storeX + 56, storeY + 3);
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

        // === Drifting fog ===
        if (!prefersReducedMotion) fogOffset += 0.15;
        for (let i = 0; i < 3; i++) {
          const fx = ((fogOffset + i * 400) % (W + 400)) - 200;
          const fy = H * 0.6 + i * 40;
          const fog = bgCtx.createRadialGradient(fx, fy, 20, fx, fy, 260);
          fog.addColorStop(0, "rgba(180, 140, 200, 0.08)");
          fog.addColorStop(1, "rgba(180, 140, 200, 0)");
          bgCtx.fillStyle = fog;
          bgCtx.beginPath();
          bgCtx.arc(fx, fy, 260, 0, Math.PI * 2);
          bgCtx.fill();
        }

        if (selectedDifficultyKey === "christmas") {
          drawSnow();
        } else {
          for (let i = 0; i < petals.length; i++) {
            const p = petals[i];
            if (!prefersReducedMotion) {
              p.x += p.vx;
              p.y += p.vy;
              p.rot += p.rotSpeed;
              if (p.y > H + 10) {
                p.y = -10;
                p.x = Math.random() * W;
              }
              if (p.x < -10) p.x = W + 10;
              if (p.x > W + 10) p.x = -10;
            }

            bgCtx.save();
            bgCtx.translate(p.x, p.y);
            bgCtx.rotate(p.rot);
            bgCtx.beginPath();
            bgCtx.ellipse(0, 0, p.r, p.r * 0.6, 0, 0, Math.PI * 2);
            bgCtx.fillStyle = p.color;
            bgCtx.fill();
            bgCtx.restore();
          }
        }
      }

      // Game state
      let game = {
        running: false,
        score: 0,
        lives: 3,
        timeLeft: CONFIG.gameDuration,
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
        minimumSpawnInterval: DIFFICULTIES.normal.minimumSpawnInterval,
        achievementStats: {
          colebilCaught: 0,
          coffeesCaught: 0,
          melatoninCaught: 0,
          emergencyRxCaught: 0,
          timerCompleted: false,
          livesAtEnd: 3,
        },
        difficulty: DIFFICULTIES.normal,
        objects: [],
        lastSpawn: 0,
        lastTime: 0,
        spawnRate: DIFFICULTIES.normal.spawnInterval,
      };
      let rafId = null;
      let pausedForVisibility = false;
      // ===== Shapes =====
      function makePillPath(r, height) {
        const s = r / 26;
        const p = new Path2D();
        const w = 34 * s,
          h = height * s,
          rad = h / 2;
        p.moveTo(-w / 2 + rad, -h / 2);
        p.lineTo(w / 2 - rad, -h / 2);
        p.arc(w / 2 - rad, 0, rad, -Math.PI / 2, Math.PI / 2);
        p.lineTo(-w / 2 + rad, h / 2);
        p.arc(-w / 2 + rad, 0, rad, Math.PI / 2, -Math.PI / 2);
        p.closePath();
        return p;
      }
      const SHAPES = {
        // --- Medicines and pharmacy bonuses ---
        pillTeal: (r) => makePillPath(r, 18),
        pillBlue: (r) => SHAPES.pillTeal(r),
        capsule: (r) => makePillPath(r, 20),
        pillPurple: (r) => SHAPES.pillTeal(r),
        melatonin: (r) => SHAPES.capsule(r),
        prescription: (r) => {
          const s = r / 26;
          const p = new Path2D();
          p.moveTo(-15 * s, -21 * s);
          p.lineTo(7 * s, -21 * s);
          p.lineTo(15 * s, -13 * s);
          p.lineTo(15 * s, 21 * s);
          p.lineTo(-15 * s, 21 * s);
          p.closePath();
          return p;
        },
        emergencyRx: (r) => SHAPES.prescription(r),
        healthCard: (r) => {
          const s = r / 26;
          const p = new Path2D();
          p.moveTo(-19 * s, -14 * s);
          p.lineTo(19 * s, -14 * s);
          p.quadraticCurveTo(22 * s, -14 * s, 22 * s, -10 * s);
          p.lineTo(22 * s, 10 * s);
          p.quadraticCurveTo(22 * s, 14 * s, 19 * s, 14 * s);
          p.lineTo(-19 * s, 14 * s);
          p.quadraticCurveTo(-22 * s, 14 * s, -22 * s, 10 * s);
          p.lineTo(-22 * s, -10 * s);
          p.quadraticCurveTo(-22 * s, -14 * s, -19 * s, -14 * s);
          p.closePath();
          return p;
        },
        coffee: (r) => {
          const s = r / 26;
          const p = new Path2D();
          p.moveTo(-14 * s, -10 * s);
          p.lineTo(14 * s, -10 * s);
          p.lineTo(10 * s, 15 * s);
          p.quadraticCurveTo(0, 21 * s, -10 * s, 15 * s);
          p.closePath();
          return p;
        },
        lindenTea: (r) => SHAPES.coffee(r),
        doubleEspresso: (r) => SHAPES.coffee(r),
        mulledWine: (r) => SHAPES.coffee(r),
        warmTea: (r) => SHAPES.coffee(r),
        triferment: (r) => SHAPES.capsule(r),
        siuiError: (r) => {
          const s = r / 26;
          const p = new Path2D();
          p.moveTo(0, -22 * s);
          p.lineTo(22 * s, 18 * s);
          p.lineTo(-22 * s, 18 * s);
          p.closePath();
          return p;
        },
        // --- Hazards ---
        antibioticNoRx: (r) => {
          const s = r / 26;
          const p = new Path2D();
          p.rect(-21 * s, -15 * s, 42 * s, 30 * s);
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
          kind: "pillTeal",
          good: true,
          color: "#168f88",
          glow: "#9ef2df",
          points: 10,
          weight: 25,
        },
        {
          kind: "pillBlue",
          good: true,
          color: "#5aa0ff",
          glow: "#b0d0ff",
          points: 15,
          weight: 22,
        },
        {
          kind: "capsule",
          good: true,
          color: "#ffd54a",
          glow: "#fff08a",
          points: 20,
          weight: 15,
        },
        {
          kind: "pillPurple",
          good: true,
          color: "#b06dff",
          glow: "#d9b8ff",
          points: 25,
          weight: 12,
        },
        {
          kind: "prescription",
          good: true,
          color: "#35c879",
          glow: "#a8ffc6",
          points: 40,
          weight: 5,
        },
        {
          kind: "healthCard",
          good: true,
          color: "#39a866",
          glow: "#a8ffc6",
          points: 35,
          weight: 5,
        },
        {
          kind: "antibioticNoRx",
          good: false,
          color: "#641b2a",
          glow: "#ff5360",
          points: -25,
          weight: 11,
        },
        {
          kind: "siuiError",
          good: false,
          color: "#ed3434",
          glow: "#ff7777",
          points: -25,
          weight: 11,
        },
        {
          kind: "coffee",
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
          kind: "melatonin",
          good: true,
          color: "#8a8de8",
          glow: "#d8d8ff",
          points: 35,
          weight: 2,
          fallSpeedMultiplier: 0.55,
        },
        {
          kind: "lindenTea",
          good: true,
          color: "#d7a64b",
          glow: "#ffe0a0",
          points: 30,
          weight: 0,
          fallSpeedMultiplier: 0.85,
          driftAmplitude: 22,
          driftSpeed: 0.0026,
        },
        {
          kind: "emergencyRx",
          good: true,
          color: "#f0d39a",
          glow: "#ffb347",
          points: 45,
          weight: 0,
          fallSpeedMultiplier: 1.35,
        },
        {
          kind: "doubleEspresso",
          good: true,
          color: "#3d3326",
          glow: "#fff0cc",
          points: 20,
          weight: 3,
          fallSpeedMultiplier: 1,
        },
      ]);
      const HARD_TYPES = TYPES.map((type) =>
        type.kind === "antibioticNoRx" || type.kind === "siuiError"
          ? { ...type, weight: 15 }
          : type,
      );
      const CHRISTMAS_TYPES = TYPES.filter((type) => type.kind !== "coffee")
        .map((type) =>
          type.kind === "pillPurple"
            ? {
                ...type,
                points: type.points * 2,
                holidayBonus: true,
              }
            : type,
        )
        .concat([
          {
            kind: "triferment",
            good: true,
            color: "#ff8c24",
            glow: "#ffd099",
            points: 40,
            weight: 12,
            holidayBonus: true,
          },
          {
            kind: "mulledWine",
            good: true,
            powerUp: true,
            color: "#b91c1c",
            glow: "#fca5a5",
            points: 0,
            weight: 3,
          },
          {
            kind: "warmTea",
            good: true,
            boxWiden: true,
            color: "#d39a3c",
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
        pillTeal: 36,
        pillBlue: 36,
        capsule: 36,
        pillPurple: 36,
        prescription: 40,
        healthCard: 40,
        antibioticNoRx: 36,
        siuiError: 38,
        coffee: 34,
        triferment: 36,
        mulledWine: 34,
        melatonin: 36,
        warmTea: 34,
        lindenTea: 35,
        emergencyRx: 40,
        doubleEspresso: 32,
      };

      const NIGHT_DROP_PRIORITY = ["emergencyRx", "lindenTea", "melatonin"];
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
        let espressoWeightMultiplier = 1;
        let totalWeight = table.totalWeight;
        if (game.difficultyKey === "easy") {
          const elapsed = CONFIG.gameDuration - game.timeLeft;
          espressoWeightMultiplier = elapsed >= 15 && elapsed < 45 ? 2.4 : 0.65;
          const espresso = table.types.find(
            (type) => type.kind === "doubleEspresso",
          );
          if (!espresso)
            throw new Error("The night shift has no Espresso Dublu item.");
          totalWeight += espresso.weight * (espressoWeightMultiplier - 1);
        }
        let weight = Math.random() * totalWeight;
        for (let i = 0; i < table.types.length; i++) {
          const type = table.types[i];
          weight -=
            type.weight *
            (type.kind === "doubleEspresso" ? espressoWeightMultiplier : 1);
          if (weight <= 0) return type;
        }
        return table.types[0];
      }

      const RANK_THRESHOLDS = [49, 149, Infinity];

      const ACHIEVEMENTS = [
        { isUnlocked: (stats) => stats.colebilCaught >= 10 },
        { isUnlocked: (stats) => stats.coffeesCaught >= 3 },
        { nightOnly: true, isUnlocked: (stats) => stats.melatoninCaught >= 3 },
        {
          nightOnly: true,
          isUnlocked: (stats) =>
            stats.timerCompleted &&
            stats.livesAtEnd === 3 &&
            stats.emergencyRxCaught >= 2,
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
          throw new Error(`No pharmacy rank exists for score ${score}.`);
        return strings.ranks[index];
      }
      // ===== Cursor (pill box) tracking =====
      let cursorX = W / 2,
        cursorY = H / 2;
      let cursorBox = { w: 110, h: 70 }; // pill-box size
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
        [petals, stars, snowflakes].forEach((particles) => {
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
          if (o.kind === "coffee") game.achievementStats.coffeesCaught += 1;
          game.multiplierTime = 5;
          updateMultiplierHud();
          if (game.difficulty.christmas) playHolidayChime();
          else playPowerUpSound();
          showFloatingText(o.x, o.y, strings.floatDoubleScore, o.glow);
          collectBurst(o.x, o.y, o.glow);
          return;
        }
        if (o.good) {
          if (o.kind === "pillPurple") game.achievementStats.colebilCaught += 1;
          if (game.difficultyKey === "easy") {
            if (o.kind === "melatonin")
              game.achievementStats.melatoninCaught += 1;
            if (o.kind === "emergencyRx")
              game.achievementStats.emergencyRxCaught += 1;
            if (o.kind === "lindenTea") {
              game.zenTime = 4;
              showFloatingText(o.x, o.y - 20, strings.floatZenPace, "#ffe0a0");
            }
            if (o.kind === "doubleEspresso") {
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
          if (o.kind === "lindenTea") {
            playLindenTeaChime();
          } else if (o.kind === "emergencyRx") {
            playEmergencyCatchChime();
          } else if (o.kind === "doubleEspresso") {
            playDoubleEspressoArpeggio();
          } else if (
            game.difficulty.christmas &&
            (o.holidayBonus ||
              o.kind === "prescription" ||
              o.kind === "healthCard")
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
          if (o.kind === "antibioticNoRx") playAntibioticAlert();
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
        const elapsed = CONFIG.gameDuration - game.timeLeft;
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
          game.dimTransitionElapsed + dt / 1000,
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
        game.minimumSpawnInterval = rush.minimumSpawnInterval;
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
        document.getElementById("colebilLegendPoints").textContent = isXmas
          ? "+50"
          : "+25";
        document
          .getElementById("holidayMedicineIcon")
          .classList.toggle("hidden", !isXmas);
        document
          .getElementById("holidayMedicineLegend")
          .classList.toggle("hidden", !isXmas);
        document.getElementById("powerUpLegendName").textContent = isXmas
          ? strings.items.mulledWine
          : strings.items.coffee;
        document
          .getElementById("powerUpLegendIcon")
          .classList.toggle("is-wine", isXmas);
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
      applyLanguage();

      function spawnObject() {
        const type = pickType();
        const x = 80 + Math.random() * (W - 160);
        const hasDrift = Boolean(type.driftAmplitude);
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
              : 1),
          vx:
            hasDrift || type.kind === "emergencyRx"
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
        if (type.kind === "emergencyRx" && game.difficultyKey === "easy")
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
          score: 0,
          lives: 3,
          timeLeft: CONFIG.gameDuration,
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
          minimumSpawnInterval: difficulty.minimumSpawnInterval,
          difficultyKey: selectedDifficulty,
          achievementStats: {
            colebilCaught: 0,
            coffeesCaught: 0,
            melatoninCaught: 0,
            emergencyRxCaught: 0,
            timerCompleted: false,
            livesAtEnd: 3,
          },
          difficulty,
          objects: [],
          lastSpawn: 0,
          lastTime: performance.now(),
          spawnRate: difficulty.spawnInterval,
        };
        backgroundMusicForRound = true;
        cursorX = W / 2;
        cursorY = H * (isMobilePortraitViewport() ? 0.88 : 0.8);
        cursorHatSway = 0;
        cursorHatBob = 0;
        lastZenSeconds = -1;
        lastClearVisionSeconds = -1;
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
        );
        renderAchievements();
        const gameOverMessage = strings.hazards[hazardKind] || rank.message;
        document.getElementById("goDialogue").innerHTML =
          `<span class="speaker">${strings.shiftReportSpeaker}</span> "${gameOverMessage}"`;
        document.getElementById("gameOver").classList.remove("hidden");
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
      }

      function loop(now) {
        if (!game.running || game.paused) return;
        const dt = Math.min(now - game.lastTime, 100);
        const frameScale = dt / (1000 / 60);
        game.lastTime = now;

        game.timeLeft -= dt / 1000;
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
        game.multiplierTime = Math.max(0, game.multiplierTime - dt / 1000);
        game.boxWidenTime = Math.max(0, game.boxWidenTime - dt / 1000);
        game.zenTime = Math.max(0, game.zenTime - dt / 1000);
        game.clearVisionTime = Math.max(0, game.clearVisionTime - dt / 1000);
        game.shiftDropTimer = Math.max(0, game.shiftDropTimer - dt / 1000);
        if (game.nightDropTimers) {
          for (let i = 0; i < NIGHT_DROP_PRIORITY.length; i++) {
            const kind = NIGHT_DROP_PRIORITY[i];
            game.nightDropTimers[kind] = Math.max(
              0,
              game.nightDropTimers[kind] - dt / 1000,
            );
          }
        }
        updateNightDimming(dt);
        updateScheduledBonusCue();
        updateMultiplierHud();
        updateNightEffectsHud();
        updateTimer();

        game.lastSpawn += dt;
        const nightCadenceBoost =
          game.difficultyKey === "easy" &&
          game.timeLeft <= CONFIG.gameDuration * 0.25
            ? game.difficulty.nightCadenceBoost
            : 1;
        if (game.lastSpawn > game.spawnRate / nightCadenceBoost) {
          game.lastSpawn = 0;
          spawnObject();
          game.spawnRate = Math.max(
            game.minimumSpawnInterval,
            game.spawnRate - game.difficulty.spawnAcceleration,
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

      function drawCursorPill(x, y, angle, firstColor, secondColor) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.ellipse(0, 0, 8, 4.2, 0, 0, Math.PI * 2);
        ctx.clip();
        const firstGradient = ctx.createLinearGradient(0, -4, 0, 4);
        firstGradient.addColorStop(0, "#fff3d4");
        firstGradient.addColorStop(0.42, firstColor);
        firstGradient.addColorStop(1, secondColor);
        ctx.fillStyle = firstGradient;
        ctx.fillRect(-8, -5, 8, 10);
        const secondGradient = ctx.createLinearGradient(0, -4, 0, 4);
        secondGradient.addColorStop(0, "#fffdf1");
        secondGradient.addColorStop(0.55, "#f4e7c7");
        secondGradient.addColorStop(1, "#c2aa7a");
        ctx.fillStyle = secondGradient;
        ctx.fillRect(0, -5, 8, 10);
        ctx.beginPath();
        ctx.moveTo(0, -3.4);
        ctx.lineTo(0, 3.4);
        ctx.strokeStyle = "rgba(77, 54, 35, 0.45)";
        ctx.lineWidth = 0.7;
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(-2.5, -2.2, 3.4, 0.8, 0, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 255, 240, 0.6)";
        ctx.fill();
        ctx.restore();
        ctx.beginPath();
        ctx.ellipse(x, y, 8, 4.2, angle, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(255, 238, 195, 0.85)";
        ctx.lineWidth = 0.8;
        ctx.stroke();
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

        // Warm apothecary lantern glow tint inside the cursor light pocket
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
        const pulse =
          0.65 + 0.35 * Math.sin((CONFIG.gameDuration - game.timeLeft) * 7);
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
          if (o.kind === "antibioticNoRx" || o.kind === "siuiError")
            rimColor = "#ff5b43";
          else if (o.kind === "emergencyRx") rimColor = "#38bdf8";
          else if (o.kind === "melatonin") rimColor = "#c49aff";
          else if (o.kind === "lindenTea") rimColor = "#ffe0a0";
          else if (o.kind === "doubleEspresso") rimColor = "#fff0cc";
          if (!rimColor) continue;
          ctx.save();
          ctx.globalAlpha = 0.72 + pulse * 0.25;
          ctx.strokeStyle = rimColor;
          ctx.lineWidth = o.kind === "emergencyRx" ? 2.5 : 2;
          ctx.shadowColor = rimColor;
          ctx.shadowBlur = o.kind === "emergencyRx" ? 14 + pulse * 8 : 10;
          ctx.beginPath();
          ctx.arc(
            o.x,
            o.y,
            o.r + (o.kind === "emergencyRx" ? 8 + pulse * 3 : 6),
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
            o.kind === "antibioticNoRx" ||
            o.kind === "siuiError";
          const isSpecial =
            o.kind === "coffee" ||
            o.kind === "mulledWine" ||
            o.kind === "warmTea" ||
            o.kind === "lindenTea" ||
            o.kind === "doubleEspresso" ||
            o.kind === "healthCard" ||
            o.kind === "emergencyRx";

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
        const progress = Math.max(
          0,
          Math.min(1, game.timeLeft / CONFIG.gameDuration),
        );
        const isLowTime = game.timeLeft <= 10;

        ctx.save();
        // Dark recessed track
        ctx.fillStyle = "rgba(18, 12, 8, 0.55)";
        ctx.beginPath();
        ctx.roundRect(20, 50, barW, barH, 3.5);
        ctx.fill();

        // Active timer fill (shifts from antique gold to urgent crimson in the last 10 seconds)
        if (progress > 0) {
          const fillGrad = ctx.createLinearGradient(
            20,
            50,
            20 + barW * progress,
            50,
          );
          if (isLowTime) {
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
        coffee: "#3b1f0c",
        mulledWine: "#881337",
        warmTea: "#d97706",
        lindenTea: "#fde047",
        doubleEspresso: "#1c130d",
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

          const emergencyPulse =
            o.kind === "emergencyRx"
              ? 0.5 + 0.5 * Math.sin((CONFIG.gameDuration - game.timeLeft) * 7)
              : 0;
          ctx.shadowColor =
            o.kind === "emergencyRx" ||
            o.kind === "lindenTea" ||
            o.kind === "doubleEspresso"
              ? o.glow
              : "rgba(0, 0, 0, 0.48)";
          ctx.shadowBlur =
            o.kind === "emergencyRx"
              ? 12 + emergencyPulse * 12
              : o.kind === "lindenTea"
                ? 12
                : o.kind === "doubleEspresso"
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
          surfaceShade.addColorStop(0, "rgba(255, 255, 255, 0.54)");
          surfaceShade.addColorStop(0.28, "rgba(255, 255, 255, 0.12)");
          surfaceShade.addColorStop(1, "rgba(0, 0, 0, 0.34)");
          ctx.fillStyle = surfaceShade;
          ctx.fillRect(-o.r, -o.r, o.r * 2, o.r * 2);
          ctx.restore();

          ctx.strokeStyle = "rgba(20, 17, 26, 0.58)";
          ctx.lineWidth = 2;
          ctx.stroke(path);
          ctx.strokeStyle = "rgba(255, 255, 255, 0.88)";
          ctx.lineWidth = 1;
          ctx.stroke(path);

          const s = o.r / 26;
          if (
            o.kind === "pillTeal" ||
            o.kind === "pillBlue" ||
            o.kind === "capsule" ||
            o.kind === "pillPurple" ||
            o.kind === "triferment" ||
            o.kind === "melatonin"
          ) {
            ctx.save();
            ctx.shadowBlur = 0;

            // 1. Two-tone capsule effect: slightly lighter/creamy right half for contrast
            ctx.fillStyle = "rgba(255, 255, 255, 0.22)";
            ctx.beginPath();
            ctx.roundRect(0, -8.5 * s, 16.5 * s, 17 * s, [
              0,
              8.5 * s,
              8.5 * s,
              0,
            ]);
            ctx.fill();

            // 2. Crisp center capsule seam + subtle dark groove
            ctx.strokeStyle = "rgba(15, 23, 42, 0.25)";
            ctx.lineWidth = 2.4 * s;
            ctx.beginPath();
            ctx.moveTo(0.8 * s, -8.5 * s);
            ctx.lineTo(0.8 * s, 8.5 * s);
            ctx.stroke();

            ctx.strokeStyle = "rgba(255, 255, 255, 0.9)";
            ctx.lineWidth = 1.8 * s;
            ctx.beginPath();
            ctx.moveTo(0, -8.5 * s);
            ctx.lineTo(0, 8.5 * s);
            ctx.stroke();

            // 3. Glossy 3D gelcap specular highlight along the top curve
            ctx.strokeStyle = "rgba(255, 255, 255, 0.72)";
            ctx.lineWidth = 2 * s;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(-11 * s, -4.5 * s);
            ctx.lineTo(-3 * s, -4.5 * s);
            ctx.moveTo(3 * s, -4.5 * s);
            ctx.lineTo(11 * s, -4.5 * s);
            ctx.stroke();

            // 4. Subtle bottom curvature shading
            ctx.strokeStyle = "rgba(0, 0, 0, 0.22)";
            ctx.lineWidth = 1.6 * s;
            ctx.beginPath();
            ctx.moveTo(-10 * s, 5.2 * s);
            ctx.lineTo(10 * s, 5.2 * s);
            ctx.stroke();

            // 5. Special markings for high-value / special pills
            if (o.kind === "melatonin") {
              // Glowing sleepy "Zz" stamp for Night Shift Melatonin
              ctx.fillStyle = "#ffffff";
              ctx.shadowColor = "rgba(30, 27, 75, 0.65)";
              ctx.shadowBlur = 3 * s;
              ctx.font = `bold ${9 * s}px Georgia`;
              ctx.textAlign = "center";
              ctx.fillText("Zz", 0, 3 * s);
              ctx.shadowBlur = 0;
            } else if (o.kind === "triferment") {
              // Festive gold sparkle star on the +40 holiday Triferment capsule
              ctx.fillStyle = "#fffbeb";
              ctx.font = `bold ${9 * s}px Georgia`;
              ctx.textAlign = "center";
              ctx.fillText("✦", -7.5 * s, 3 * s);
            } else if (
              o.kind === "pillPurple" &&
              selectedDifficultyKey === "christmas"
            ) {
              // Bonus +50 gold star on Colebil during Christmas shift
              ctx.fillStyle = "#fffbeb";
              ctx.font = `bold ${9 * s}px Georgia`;
              ctx.textAlign = "center";
              ctx.fillText("★", -7.5 * s, 3 * s);
            }

            ctx.restore();
          }

          if (o.kind === "prescription" || o.kind === "emergencyRx") {
            ctx.save();
            const isEmergency = o.kind === "emergencyRx";
            // Document body (mint-green for standard Rx, crisp sky-blue for emergency Rx)
            const docGrad = ctx.createLinearGradient(
              -15 * s,
              -20 * s,
              15 * s,
              20 * s,
            );
            if (isEmergency) {
              docGrad.addColorStop(0, "#f0f9ff");
              docGrad.addColorStop(1, "#bae6fd");
            } else {
              docGrad.addColorStop(0, "#f0fdf4");
              docGrad.addColorStop(1, "#bbf7d0");
            }
            ctx.fillStyle = docGrad;
            ctx.strokeStyle = isEmergency ? "#0369a1" : "#15803d";
            ctx.lineWidth = 1.8 * s;
            ctx.beginPath();
            ctx.roundRect(-15 * s, -20 * s, 30 * s, 40 * s, 3.5 * s);
            ctx.fill();
            ctx.stroke();
            // Folded top-right page corner
            ctx.fillStyle = isEmergency ? "#38bdf8" : "#4ade80";
            ctx.beginPath();
            ctx.moveTo(7 * s, -20 * s);
            ctx.lineTo(15 * s, -12 * s);
            ctx.lineTo(7 * s, -12 * s);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            // Top header bar & writing lines
            ctx.strokeStyle = isEmergency ? "#0284c7" : "#16a34a";
            ctx.lineWidth = 1.8 * s;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(-10 * s, -13 * s);
            ctx.lineTo(2 * s, -13 * s);
            ctx.moveTo(-10 * s, -7.5 * s);
            ctx.lineTo(10 * s, -7.5 * s);
            ctx.stroke();
            if (isEmergency) {
              // Bold deep-blue & gold-rimmed emergency medical cross
              ctx.fillStyle = "#0284c7";
              ctx.strokeStyle = "#fde047";
              ctx.lineWidth = 1.4 * s;
              ctx.beginPath();
              ctx.roundRect(-3 * s, -3 * s, 6 * s, 16 * s, 1.2 * s);
              ctx.roundRect(-8 * s, 2 * s, 16 * s, 6 * s, 1.2 * s);
              ctx.fill();
              ctx.stroke();
              // Small "Rx!" stamp in bottom-left
              ctx.fillStyle = "#075985";
              ctx.font = `bold ${8 * s}px Georgia, serif`;
              ctx.textAlign = "left";
              ctx.fillText("Rx!", -10.5 * s, 16.5 * s);
            } else {
              // Clean, bold green "Rx" symbol & approved checkmark
              ctx.fillStyle = "#166534";
              ctx.font = `bold ${15 * s}px Georgia, serif`;
              ctx.textAlign = "center";
              ctx.fillText("Rx", -2 * s, 11 * s);
              // Small emerald checkmark in bottom-right
              ctx.strokeStyle = "#16a34a";
              ctx.lineWidth = 2.2 * s;
              ctx.beginPath();
              ctx.moveTo(5 * s, 12 * s);
              ctx.lineTo(8 * s, 15 * s);
              ctx.lineTo(12.5 * s, 8.5 * s);
              ctx.stroke();
            }
            ctx.restore();
          }

          if (o.kind === "healthCard") {
            ctx.save();
            // Card base (crisp emerald-teal health card)
            const cardGrad = ctx.createLinearGradient(
              -19 * s,
              -13 * s,
              19 * s,
              13 * s,
            );
            cardGrad.addColorStop(0, "#10b981");
            cardGrad.addColorStop(1, "#047857");
            ctx.fillStyle = cardGrad;
            ctx.strokeStyle = "#064e3b";
            ctx.lineWidth = 1.8 * s;
            ctx.beginPath();
            ctx.roundRect(-19 * s, -13 * s, 38 * s, 26 * s, 3.5 * s);
            ctx.fill();
            ctx.stroke();
            // Subtle top glossy highlight bar
            ctx.fillStyle = "rgba(255, 255, 255, 0.24)";
            ctx.beginPath();
            ctx.roundRect(-17 * s, -11 * s, 34 * s, 4.5 * s, 1.5 * s);
            ctx.fill();
            // Gold EMV smart-chip on the left
            ctx.fillStyle = "#fbbf24";
            ctx.strokeStyle = "#b45309";
            ctx.lineWidth = 1.1 * s;
            ctx.beginPath();
            ctx.roundRect(-14.5 * s, -3.5 * s, 8.5 * s, 7 * s, 1.4 * s);
            ctx.fill();
            ctx.stroke();
            // Chip contact lines
            ctx.beginPath();
            ctx.moveTo(-11.5 * s, -3.5 * s);
            ctx.lineTo(-11.5 * s, 3.5 * s);
            ctx.moveTo(-14.5 * s, 0);
            ctx.lineTo(-6 * s, 0);
            ctx.stroke();
            // Crisp white medical cross on the right
            ctx.fillStyle = "#f2fff5";
            ctx.beginPath();
            ctx.roundRect(4.5 * s, -4.5 * s, 4.5 * s, 13 * s, 1 * s);
            ctx.roundRect(0.25 * s, -0.25 * s, 13 * s, 4.5 * s, 1 * s);
            ctx.fill();
            // Bottom cardholder line detail
            ctx.strokeStyle = "rgba(242, 255, 245, 0.65)";
            ctx.lineWidth = 1.5 * s;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(-14.5 * s, 8 * s);
            ctx.lineTo(-3 * s, 8 * s);
            ctx.stroke();
            ctx.restore();
          }
          if (
            o.kind === "coffee" ||
            o.kind === "mulledWine" ||
            o.kind === "warmTea" ||
            o.kind === "lindenTea" ||
            o.kind === "doubleEspresso"
          ) {
            ctx.save();

            // 1. Mug handle (drawn behind rim)
            ctx.beginPath();
            ctx.arc(14 * s, 0, 8 * s, -Math.PI / 2, Math.PI / 2);
            ctx.strokeStyle = o.glow;
            ctx.lineWidth = 4 * s;
            ctx.shadowBlur = 0;
            ctx.stroke();

            // 2. Distinctive mug decorations by drink type
            if (o.kind === "warmTea" || o.kind === "lindenTea") {
              // Festive green/gold band around the tea mug so it pops off wooden shelves
              ctx.fillStyle = o.kind === "warmTea" ? "#15803d" : "#eab308";
              ctx.fillRect(-13.5 * s, -2 * s, 27 * s, 5.5 * s);
              ctx.fillStyle = "#fef08a";
              ctx.fillRect(-13.5 * s, -2.5 * s, 27 * s, 1 * s);
              ctx.fillRect(-13.5 * s, 3.2 * s, 27 * s, 1 * s);

              // Dangling tea-bag string & tag hanging over the left rim
              ctx.strokeStyle = "#fff7ed";
              ctx.lineWidth = 1.2 * s;
              ctx.beginPath();
              ctx.moveTo(-8 * s, -8.5 * s);
              ctx.lineTo(-10.5 * s, -3 * s);
              ctx.lineTo(-10.5 * s, 4 * s);
              ctx.stroke();

              // Little tea-bag paper label ("TEA" / leaf)
              ctx.fillStyle = o.kind === "warmTea" ? "#dc2626" : "#fef08a";
              ctx.strokeStyle = "#451a03";
              ctx.lineWidth = 0.9 * s;
              ctx.beginPath();
              ctx.roundRect(-13 * s, 3.5 * s, 5 * s, 6 * s, 1 * s);
              ctx.fill();
              ctx.stroke();
            } else if (o.kind === "mulledWine") {
              // Cinnamon stick poking out of the right side of the rim
              ctx.strokeStyle = "#92400e";
              ctx.lineWidth = 3.2 * s;
              ctx.lineCap = "round";
              ctx.beginPath();
              ctx.moveTo(5 * s, -8.5 * s);
              ctx.lineTo(11.5 * s, -17.5 * s);
              ctx.stroke();
              ctx.strokeStyle = "#d97706";
              ctx.lineWidth = 1.2 * s;
              ctx.stroke();

              // Gold holiday stripe across the mug
              ctx.fillStyle = "#fde047";
              ctx.fillRect(-13.5 * s, -1.5 * s, 27 * s, 4.5 * s);
            } else if (o.kind === "coffee" || o.kind === "doubleEspresso") {
              // Rich dark espresso sleeve across the mug
              ctx.fillStyle = "#3b1f0c";
              ctx.fillRect(-13.5 * s, -2 * s, 27 * s, 5.5 * s);
              ctx.fillStyle = "#f3dfc1";
              ctx.fillRect(-13.5 * s, -2.5 * s, 27 * s, 0.9 * s);
              ctx.fillRect(-13.5 * s, 3.2 * s, 27 * s, 0.9 * s);
            }

            // 3. Top liquid surface inside the rim
            const liquidColor = MUG_LIQUID_COLORS[o.kind];
            if (liquidColor) {
              ctx.beginPath();
              ctx.ellipse(0, -8 * s, 10.5 * s, 2.6 * s, 0, 0, Math.PI * 2);
              ctx.fillStyle = liquidColor;
              ctx.fill();
              if (o.kind === "doubleEspresso" || o.kind === "coffee") {
                ctx.beginPath();
                ctx.ellipse(0, -8 * s, 4.5 * s, 1.3 * s, 0, 0, Math.PI * 2);
                ctx.fillStyle = "#fff0cc";
                ctx.fill();
              }
            }

            // 4. Crisp top porcelain rim highlight
            ctx.beginPath();
            ctx.moveTo(-14 * s, -9 * s);
            ctx.lineTo(14 * s, -9 * s);
            ctx.strokeStyle = "#fff4d9";
            ctx.lineWidth = 2.1 * s;
            ctx.lineCap = "round";
            ctx.stroke();

            // 5. Rising steam wisps
            ctx.beginPath();
            ctx.moveTo(-5 * s, -14 * s);
            ctx.quadraticCurveTo(-10 * s, -20 * s, -5 * s, -24 * s);
            ctx.moveTo(5 * s, -14 * s);
            ctx.quadraticCurveTo(0, -20 * s, 5 * s, -24 * s);
            ctx.strokeStyle = "rgba(255, 244, 224, 0.85)";
            ctx.lineWidth = 1.6 * s;
            ctx.stroke();

            ctx.restore();
          }

          if (o.kind === "antibioticNoRx") {
            ctx.save();
            // Dark crimson/burgundy antibiotic box
            const boxGrad = ctx.createLinearGradient(
              -17 * s,
              -13 * s,
              17 * s,
              13 * s,
            );
            boxGrad.addColorStop(0, "#b91c1c");
            boxGrad.addColorStop(1, "#7f1d1d");
            ctx.fillStyle = boxGrad;
            ctx.strokeStyle = "#3b0d0d";
            ctx.lineWidth = 1.8 * s;
            ctx.beginPath();
            ctx.roundRect(-17 * s, -13 * s, 34 * s, 26 * s, 3.5 * s);
            ctx.fill();
            ctx.stroke();

            // White pharmacy label strip on the left side of the box
            ctx.fillStyle = "#fff7ed";
            ctx.beginPath();
            ctx.roundRect(-14 * s, -9.5 * s, 14 * s, 19 * s, 2 * s);
            ctx.fill();

            // "AB" (Antibiotic) label + red Rx warning line
            ctx.fillStyle = "#991b1b";
            ctx.font = `bold ${7.5 * s}px Georgia, serif`;
            ctx.textAlign = "center";
            ctx.fillText("AB", -7 * s, -1.5 * s);

            ctx.strokeStyle = "#dc2626";
            ctx.lineWidth = 1.6 * s;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(-11 * s, 2.5 * s);
            ctx.lineTo(-3 * s, 2.5 * s);
            ctx.moveTo(-11 * s, 6 * s);
            ctx.lineTo(-5 * s, 6 * s);
            ctx.stroke();

            // Two mini blister-pack capsules on the right side of the box
            ctx.fillStyle = "#fecaca";
            ctx.strokeStyle = "#450a0a";
            ctx.lineWidth = 1.1 * s;
            ctx.beginPath();
            ctx.roundRect(3 * s, -8.5 * s, 10 * s, 6.5 * s, 3.2 * s);
            ctx.roundRect(3 * s, 2 * s, 10 * s, 6.5 * s, 3.2 * s);
            ctx.fill();
            ctx.stroke();

            // Red half-tip on each capsule
            ctx.fillStyle = "#ef4444";
            ctx.beginPath();
            ctx.roundRect(8 * s, -8.5 * s, 5 * s, 6.5 * s, [
              0,
              3.2 * s,
              3.2 * s,
              0,
            ]);
            ctx.roundRect(8 * s, 2 * s, 5 * s, 6.5 * s, [
              0,
              3.2 * s,
              3.2 * s,
              0,
            ]);
            ctx.fill();

            // Bold "No Entry / Forbidden" circle badge overlapping bottom-right
            ctx.fillStyle = "#dc2626";
            ctx.strokeStyle = "#fff7ed";
            ctx.lineWidth = 1.6 * s;
            ctx.beginPath();
            ctx.arc(10 * s, 7 * s, 6.5 * s, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.strokeStyle = "#ffffff";
            ctx.lineWidth = 2.2 * s;
            ctx.beginPath();
            ctx.moveTo(6.5 * s, 7 * s);
            ctx.lineTo(13.5 * s, 7 * s);
            ctx.stroke();

            ctx.restore();
          }

          if (o.kind === "siuiError") {
            ctx.save();
            // Monitor stand & base
            ctx.fillStyle = "#8c6239";
            ctx.strokeStyle = "#24140b";
            ctx.lineWidth = 1.6 * s;
            ctx.beginPath();
            ctx.moveTo(-4.5 * s, 9 * s);
            ctx.lineTo(4.5 * s, 9 * s);
            ctx.lineTo(6.5 * s, 14.5 * s);
            ctx.lineTo(-6.5 * s, 14.5 * s);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(-9.5 * s, 14.5 * s);
            ctx.lineTo(9.5 * s, 14.5 * s);
            ctx.stroke();
            // Monitor wooden/dark bezel
            ctx.fillStyle = "#4a3424";
            ctx.beginPath();
            ctx.roundRect(-16 * s, -13 * s, 32 * s, 23 * s, 3.5 * s);
            ctx.fill();
            ctx.stroke();
            // Red error screen
            const screenGrad = ctx.createLinearGradient(
              -13 * s,
              -10 * s,
              13 * s,
              7 * s,
            );
            screenGrad.addColorStop(0, "#ef4444");
            screenGrad.addColorStop(1, "#991b1b");
            ctx.fillStyle = screenGrad;
            ctx.beginPath();
            ctx.roundRect(-13 * s, -10 * s, 26 * s, 17 * s, 1.5 * s);
            ctx.fill();
            // White "X" error mark & broken signal lines
            ctx.strokeStyle = "#fff7ed";
            ctx.lineWidth = 2.4 * s;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(-8 * s, -5.5 * s);
            ctx.lineTo(-2.5 * s, 0);
            ctx.moveTo(-2.5 * s, -5.5 * s);
            ctx.lineTo(-8 * s, 0);
            ctx.stroke();
            // Glitch text lines on the right side of the screen
            ctx.strokeStyle = "#fecaca";
            ctx.lineWidth = 1.8 * s;
            ctx.beginPath();
            ctx.moveTo(1.5 * s, -4.5 * s);
            ctx.lineTo(8.5 * s, -4.5 * s);
            ctx.moveTo(1.5 * s, -0.5 * s);
            ctx.lineTo(6.5 * s, -0.5 * s);
            ctx.moveTo(-8 * s, 3.5 * s);
            ctx.lineTo(8.5 * s, 3.5 * s);
            ctx.stroke();
            ctx.restore();
          }
          ctx.restore();
        }

        // ===== Cursor: pill box (drawn ONCE, after all objects) =====
        // Drive Santa hat sway & bob from horizontal cursor speed (box stays rock-steady)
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

        // Soft ambient drop shadow on the counter
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(0, bh / 2 + 3, bw * 0.42, 5.5, 0, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(10, 20, 14, 0.38)";
        ctx.shadowColor = "rgba(10, 20, 14, 0.45)";
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.restore();

        // Warm golden aura when 2x Coffee / Mulled Wine multiplier is active
        if (game.multiplierTime > 0) {
          ctx.save();
          traceCursorBox(bw + 5, bh + 5);
          ctx.strokeStyle = "rgba(255, 224, 120, 0.85)";
          ctx.lineWidth = 2.5;
          ctx.shadowColor = "#fbbf24";
          ctx.shadowBlur = 15;
          ctx.stroke();
          ctx.restore();
        }

        // Main emerald apothecary box body
        const boxGradient = ctx.createLinearGradient(0, -bh / 2, 0, bh / 2);
        boxGradient.addColorStop(0, "#1f7a5c");
        boxGradient.addColorStop(0.35, "#0e5842");
        boxGradient.addColorStop(0.75, "#083d30");
        boxGradient.addColorStop(1, "#052921");
        traceCursorBox(bw, bh);
        ctx.fillStyle = boxGradient;
        ctx.strokeStyle = isXmas ? "#f5d076" : "#e8c87a";
        ctx.lineWidth = 2.2;
        ctx.shadowColor = "rgba(18, 28, 18, 0.55)";
        ctx.shadowBlur = 9;
        ctx.shadowOffsetY = 3;
        ctx.fill();
        ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;

        // Recessed velvet interior catch-tray & satin sheen
        ctx.save();
        traceCursorBox(bw, bh);
        ctx.clip();

        const trayGrad = ctx.createLinearGradient(0, -bh / 2, 0, -bh / 2 + 12);
        trayGrad.addColorStop(0, "rgba(3, 22, 17, 0.72)");
        trayGrad.addColorStop(1, "rgba(14, 88, 66, 0)");
        ctx.fillStyle = trayGrad;
        ctx.fillRect(-bw / 2, -bh / 2, bw, 12);

        // Festive crimson & gold holiday ribbon band across the lid seam on Christmas shift
        if (isXmas) {
          ctx.fillStyle = "#991b1b";
          ctx.fillRect(-bw / 2, 0.5, bw, 5.5);
          ctx.fillStyle = "#fbbf24";
          ctx.fillRect(-bw / 2, 0, bw, 1.1);
          ctx.fillRect(-bw / 2, 5.5, bw, 1.1);
        }

        const frontSheen = ctx.createLinearGradient(
          -bw / 2,
          -bh / 2,
          bw / 2,
          bh / 2,
        );
        frontSheen.addColorStop(0, "rgba(255, 248, 220, 0.14)");
        frontSheen.addColorStop(0.45, "rgba(255, 248, 220, 0.02)");
        frontSheen.addColorStop(1, "rgba(0, 0, 0, 0.18)");
        ctx.fillStyle = frontSheen;
        ctx.fillRect(-bw / 2, -bh / 2, bw, bh);

        // Fine speckled gold leaf texture
        for (let i = 0; i < 12; i++) {
          const x = -bw * 0.42 + ((i * 37) % (bw * 0.84));
          const y = -bh * 0.35 + ((i * 19) % (bh * 0.7));
          ctx.beginPath();
          ctx.arc(x, y, i % 3 === 0 ? 0.95 : 0.6, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(255, 234, 178, 0.14)";
          ctx.fill();
        }
        ctx.restore();

        // Standard brass pinstripe trim (when not using the Christmas ribbon band)
        if (!isXmas) {
          ctx.strokeStyle = "rgba(245, 214, 142, 0.52)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(-bw / 2 + 7, 2);
          ctx.lineTo(bw / 2 - 7, 2);
          ctx.stroke();

          ctx.strokeStyle = "rgba(3, 28, 22, 0.55)";
          ctx.beginPath();
          ctx.moveTo(-bw / 2 + 8, 3.8);
          ctx.lineTo(bw / 2 - 8, 3.8);
          ctx.stroke();
        }
        // Crisp bright-gold catch lip along the top edge so hitbox width is super clear
        ctx.save();
        ctx.strokeStyle = "#fef08a";
        ctx.lineWidth = 2.4;
        ctx.lineCap = "round";
        ctx.shadowColor = "rgba(253, 224, 71, 0.65)";
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.moveTo(-bw / 2 + 5, -bh / 2 + 0.5);
        ctx.lineTo(bw / 2 - 5, -bh / 2 + 0.5);
        ctx.stroke();
        ctx.restore();

        // Four antique brass corner rivets
        const rivetX = bw / 2 - 6.5;
        const rivetY = bh / 2 - 6.5;
        [
          [-rivetX, -rivetY],
          [rivetX, -rivetY],
          [-rivetX, rivetY],
          [rivetX, rivetY],
        ].forEach(([rx, ry]) => {
          ctx.beginPath();
          ctx.arc(rx, ry, 1.6, 0, Math.PI * 2);
          ctx.fillStyle = "#f2d488";
          ctx.fill();
          ctx.strokeStyle = "#6e4e1c";
          ctx.lineWidth = 0.6;
          ctx.stroke();
        });

        // Beveled gold-rimmed pharmacy seal medallion
        ctx.beginPath();
        ctx.arc(0, -14, 12.5, 0, Math.PI * 2);
        const emblemGradient = ctx.createRadialGradient(
          -4,
          -19,
          1,
          0,
          -14,
          13.5,
        );
        emblemGradient.addColorStop(0, "#fffdf2");
        emblemGradient.addColorStop(0.7, "#ebd399");
        emblemGradient.addColorStop(1, "#c49c54");
        ctx.fillStyle = emblemGradient;
        ctx.fill();
        ctx.strokeStyle = "#8f6326";
        ctx.lineWidth = 1.2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(0, -14, 10.3, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(143, 99, 38, 0.45)";
        ctx.lineWidth = 0.7;
        ctx.stroke();

        // Crisp crimson pharmacy cross
        const crossGradient = ctx.createLinearGradient(-4, -22, 4, -7);
        crossGradient.addColorStop(0, "#e0534d");
        crossGradient.addColorStop(0.5, "#bd3533");
        crossGradient.addColorStop(1, "#7d2424");
        ctx.fillStyle = crossGradient;
        ctx.fillRect(-2.7, -21.5, 5.4, 15);
        ctx.fillRect(-7.5, -16.7, 15, 5.4);

        ctx.fillStyle = "rgba(255, 246, 220, 0.55)";
        ctx.fillRect(-1.7, -20.5, 1.1, 12.5);
        ctx.fillRect(-6.5, -15.7, 12.5, 1);

        // Decorative side pills scaled cleanly with box width
        const sideOffset = bw * 0.31;
        drawCursorPill(-sideOffset, -14, -0.24, "#c94c43", "#9d3632");
        drawCursorPill(sideOffset, -14, 0.24, "#81a66a", "#527b50");

        // Box label ("FARMACIE" / "PHARMACY")
        ctx.fillStyle = "#fcf1d2";
        ctx.shadowColor = "rgba(0, 0, 0, 0.6)";
        ctx.shadowBlur = 2.5;
        ctx.font = "bold 9.5px Georgia";
        ctx.textAlign = "center";
        ctx.fillText(getStrings().canvasBoxLabel, 0, bh / 2 - 11);
        ctx.shadowBlur = 0;

        // Ornate brass cartouche flourish beneath the label
        ctx.strokeStyle = "rgba(235, 200, 122, 0.85)";
        ctx.fillStyle = "#ebd088";
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(-15, bh / 2 - 5.5);
        ctx.quadraticCurveTo(-9, bh / 2 - 5.5, -5.5, bh / 2 - 3.5);
        ctx.lineTo(-2, bh / 2 - 3.5);
        ctx.lineTo(0, bh / 2 - 5);
        ctx.lineTo(2, bh / 2 - 3.5);
        ctx.lineTo(5.5, bh / 2 - 3.5);
        ctx.quadraticCurveTo(9, bh / 2 - 5.5, 15, bh / 2 - 5.5);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, bh / 2 - 5, 1.3, 0, Math.PI * 2);
        ctx.fill();

        // ===== Festive Christmas Decorations (String Lights, Holly & Santa Hat) =====
        if (isXmas) {
          // 1. Draped twinkling fairy lights across the front of the pillbox
          const wireY = 6.5;
          const halfSpan = bw / 2 - 3;
          ctx.save();
          ctx.strokeStyle = "#163b28";
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(-halfSpan, wireY);
          ctx.quadraticCurveTo(-halfSpan * 0.5, wireY + 6.5, 0, wireY + 1.5);
          ctx.quadraticCurveTo(halfSpan * 0.5, wireY + 6.5, halfSpan, wireY);
          ctx.stroke();

          // Twinkling colored bulbs along the wire
          const bulbColors = [
            "#ff4d5a",
            "#ffd166",
            "#4ade80",
            "#60a5fa",
            "#ff4d5a",
            "#ffd166",
            "#4ade80",
          ];
          const twinklePhase = performance.now() * 0.005;
          const bulbCount = bulbColors.length;

          for (let i = 0; i < bulbCount; i++) {
            const t = (i + 0.5) / bulbCount;
            const bx = -halfSpan + t * (halfSpan * 2);
            // Match the two-arch scalloped wire curve
            const localT = t < 0.5 ? t * 2 : (t - 0.5) * 2;
            const sag = Math.sin(localT * Math.PI) * 4.2;
            const by = wireY + sag + 1.8;

            const isLit = Math.sin(twinklePhase + i * 1.4) > -0.25;
            const color = bulbColors[i];

            // Tiny brass socket
            ctx.fillStyle = "#d4af37";
            ctx.fillRect(bx - 1.1, by - 2.3, 2.2, 1.6);

            // Glowing glass bulb
            ctx.beginPath();
            ctx.ellipse(bx, by + 0.5, 2.1, 2.9, 0, 0, Math.PI * 2);
            ctx.fillStyle = isLit ? color : "rgba(255, 255, 255, 0.25)";
            if (isLit) {
              ctx.shadowColor = color;
              ctx.shadowBlur = 7;
            }
            ctx.fill();
            ctx.shadowBlur = 0;

            // Specular pinpoint on lit bulb
            if (isLit) {
              ctx.beginPath();
              ctx.arc(bx - 0.6, by - 0.4, 0.65, 0, Math.PI * 2);
              ctx.fillStyle = "#ffffff";
              ctx.fill();
            }
          }
          ctx.restore();

          // 2. Mini holly leaves & red berries on the top-left corner
          ctx.save();
          ctx.translate(-bw / 2 + 5, -bh / 2 + 3);
          ctx.fillStyle = "#15803d";
          ctx.strokeStyle = "#052e16";
          ctx.lineWidth = 0.7;
          // Left holly leaf
          ctx.beginPath();
          ctx.ellipse(-4, 1, 4.5, 2.2, -0.45, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          // Right holly leaf
          ctx.beginPath();
          ctx.ellipse(3.5, 1.5, 4.5, 2.2, 0.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          // Three bright red holly berries
          ctx.fillStyle = "#ef4444";
          [
            [-1.3, 0.5],
            [1.3, 0.5],
            [0, 2.2],
          ].forEach(([hx, hy]) => {
            ctx.beginPath();
            ctx.arc(hx, hy, 1.6, 0, Math.PI * 2);
            ctx.fill();
          });
          ctx.restore();
          // 3. Swaying & bouncing Santa hat on the top-right corner
          ctx.save();
          ctx.translate(15, -29 - cursorHatBob * 1.15);
          ctx.rotate(-0.22 - cursorHatSway * 0.28);
          ctx.beginPath();
          ctx.ellipse(0, 4, 15, 4.5, 0, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(20, 12, 10, 0.4)";
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(-13, 2);
          ctx.quadraticCurveTo(-5, -17, 15 + cursorHatSway * 2, -26);
          ctx.quadraticCurveTo(9, -11, 13, 2);
          ctx.closePath();
          const hatGradient = ctx.createLinearGradient(-7, -22, 12, 3);
          hatGradient.addColorStop(0, "#ef6970");
          hatGradient.addColorStop(0.52, "#c73542");
          hatGradient.addColorStop(1, "#8e2634");
          ctx.fillStyle = hatGradient;
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(-7, -7);
          ctx.quadraticCurveTo(2, -12, 12 + cursorHatSway * 1.5, -22);
          ctx.strokeStyle = "rgba(255, 218, 198, 0.6)";
          ctx.lineWidth = 1.2;
          ctx.stroke();
          ctx.beginPath();
          ctx.ellipse(0, 2, 14, 4, 0, 0, Math.PI * 2);
          const brimGradient = ctx.createLinearGradient(0, -2, 0, 5);
          brimGradient.addColorStop(0, "#fffdf7");
          brimGradient.addColorStop(1, "#d8c6ae");
          ctx.fillStyle = brimGradient;
          ctx.fill();
          ctx.strokeStyle = "rgba(111, 78, 56, 0.55)";
          ctx.lineWidth = 0.8;
          ctx.stroke();
          const pomX = 15 + cursorHatSway * 3.2;
          const pomY = -25 + cursorHatBob * 0.65;
          ctx.beginPath();
          ctx.arc(pomX, pomY, 4.6, 0, Math.PI * 2);
          const pomGradient = ctx.createRadialGradient(
            pomX - 1.5,
            pomY - 1.5,
            0.6,
            pomX,
            pomY,
            5,
          );
          pomGradient.addColorStop(0, "#ffffff");
          pomGradient.addColorStop(1, "#d8c8b4");
          ctx.fillStyle = pomGradient;
          ctx.fill();
          ctx.restore();
        }
        cursorHatSway *= 0.84;
        cursorHatBob *= 0.78;
        ctx.restore();
        // ===== End cursor: pill box =====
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
    
(() => {
    "use strict"

    const shared = window.ArcadeShared || {}
    const storage = shared.storage
    const utils = shared.utils
    const audioShared = shared.audio

    const state = {
        lang: storage.getLang(),
        bgMusic: storage.getBgmEnabled(false),
        sfx: storage.getSfxEnabled(true),
        moodIndex: 0
    }

    const COPY = {
        en: {
            title: "RETRO DECK",
            subtitle: "Handcrafted browser games and logic puzzles. Pick a cartridge and play instantly.",
            langBtn: "🌐 EN / RO",
            bgMusicOn: "♪ MUSIC: ON",
            bgMusicOff: "♪ MUSIC: OFF",
            sfxOn: "🔊 SFX: ON",
            sfxOff: "🔇 SFX: OFF",
            moodPrefix: "MOOD:",
            playBtn: "▶ PRESS START",
            c1Desc: '"Late-night prescriptions, bitter side effects, and a shift that never quite sleeps."',
            c2Desc: '"Hot coals, cold coffee, and a pipeline that only stays green if you catch fast."',
            c3Desc: '"You see a pattern emerging here, Scully? Trust no one—especially the numbers."',
            mTitle: "FEAST MAHJONG",
            mDesc: '"Warm sarmale, flaky pastries, and 3D porcelain tiles—clear the Sunday banquet table."',
            mPill1: "Romanian Feast",
            mPill2: "3D Layers",
            mPill3: "144 Tiles",
            perk1Title: "CONTROLS",
            perk1Sub: "Mouse, touch, or keyboard",
            perk2Title: "PLAYSTYLE",
            perk2Sub: "Arcade rush or logic puzzle",
            perk3Title: "NO INSTALL",
            perk3Sub: "Instant play in any browser"
        },
        ro: {
            title: "RETRO DECK",
            subtitle: "Jocuri retro și puzzle-uri logice. Alege o casetă și joacă instant în browser.",
            langBtn: "🌐 RO / EN",
            bgMusicOn: "♪ MUZICĂ: PORNITĂ",
            bgMusicOff: "♪ MUZICĂ: OPRITĂ",
            sfxOn: "🔊 EFECTE: PORNITE",
            sfxOff: "🔇 EFECTE: OPRITE",
            moodPrefix: "STIL:",
            playBtn: "▶ START JOC",
            c1Desc: '"Rețete de noapte, efecte adverse amare și o tură care nu doarme niciodată."',
            c2Desc: '"Jăratic încins, cafea rece și un pipeline care rămâne verde doar dacă prinzi rapid."',
            c3Desc: '"Vezi un tipar aici, Scully? Nu te încrede în nimeni — mai ales în numere."',
            mTitle: "FEAST MAHJONG",
            mDesc: '"Sarmale calde, plăcinte rumenite și piese 3D din porțelan — golește masa de duminică."',
            mPill1: "Ospăț Românesc",
            mPill2: "Straturi 3D",
            mPill3: "144 Piese",
            perk1Title: "CONTROALE",
            perk1Sub: "Mouse, atingere sau tastatură",
            perk2Title: "STIL DE JOC",
            perk2Sub: "Acțiune arcade sau puzzle logic",
            perk3Title: "FĂRĂ INSTALARE",
            perk3Sub: "Joacă instant în orice browser"
        }
    }

    const TRACKS = [
        {
            name: "TURBO CART",
            tempoMs: 145,
            lead: [
                659.25, 0, 783.99, 659.25, 0, 880.0, 0, 783.99, 659.25, 523.25,
                587.33, 659.25, 0, 493.88, 587.33, 0, 659.25, 0, 783.99, 987.77,
                0, 880.0, 783.99, 659.25, 587.33, 659.25, 783.99, 659.25, 523.25,
                0, 523.25, 0
            ],
            bass: [
                130.81, 261.63, 130.81, 261.63, 174.61, 349.23, 174.61, 349.23,
                130.81, 261.63, 130.81, 261.63, 196.0, 392.0, 196.0, 392.0,
                130.81, 261.63, 130.81, 261.63, 174.61, 349.23, 174.61, 349.23,
                196.0, 392.0, 174.61, 349.23, 130.81, 261.63, 196.0, 130.81
            ],
            leadType: "square",
            leadGain: 0.025,
            bassGain: 0.042,
            withHat: true
        },
        {
            name: "PALACE NIGHT",
            tempoMs: 210,
            lead: [
                440.0, 0, 523.25, 659.25, 587.33, 0, 523.25, 493.88, 440.0, 0,
                392.0, 493.88, 587.33, 0, 523.25, 0, 440.0, 0, 523.25, 659.25,
                783.99, 0, 659.25, 587.33, 523.25, 493.88, 440.0, 0, 329.63, 0,
                392.0, 0
            ],
            bass: [
                110.0, 0, 110.0, 0, 130.81, 0, 146.83, 0, 110.0, 0, 98.0, 0,
                123.47, 0, 130.81, 0, 110.0, 0, 110.0, 0, 130.81, 0, 164.81, 0,
                146.83, 0, 110.0, 0, 82.41, 0, 98.0, 0
            ],
            leadType: "triangle",
            leadGain: 0.034,
            bassGain: 0.045,
            withHat: false
        }
    ]

    let audioCtx = null
    let noiseBuffer = null
    let bgMusicTimer = null
    let stepIndex = 0

    function ensureAudio() {
        if (!audioCtx) {
            const AudioCtor = audioShared.getAudioContextConstructor()
            if (AudioCtor) {
                audioCtx = new AudioCtor()
                noiseBuffer = audioShared.createNoiseBuffer(audioCtx, 0.032)
            }
        }
        if (audioCtx && audioCtx.state === "suspended") {
            audioCtx.resume().catch(() => { })
        }
        return audioCtx
    }

    function playClickTone(freq = 587.33) {
        if (!state.sfx) return
        const ctx = ensureAudio()
        if (!ctx) return
        audioShared.playTone(ctx, {
            freq,
            type: "square",
            duration: 0.07,
            gain: 0.03,
            attack: 0.008
        })
    }

    function tickSequencer() {
        if (!state.bgMusic || document.hidden) return
        const ctx = ensureAudio()
        if (!ctx || ctx.state !== "running") return

        const track = TRACKS[state.moodIndex % TRACKS.length]
        const idx = stepIndex % track.lead.length
        const leadFreq = track.lead[idx]
        const bassFreq = track.bass[idx]

        if (leadFreq) {
            audioShared.playTone(ctx, {
                freq: leadFreq,
                endFreq: track.leadType === "square" ? leadFreq * 1.012 : 0,
                type: track.leadType,
                duration: 0.14,
                gain: track.leadGain,
                attack: 0.015
            })
        }
        if (bassFreq) {
            audioShared.playTone(ctx, {
                freq: bassFreq,
                type: "triangle",
                duration: 0.16,
                gain: track.bassGain,
                attack: 0.015
            })
        }
        if (track.withHat && (idx % 2 === 1 || idx % 4 === 0)) {
            audioShared.playHat(ctx, noiseBuffer, ctx.destination, idx % 4 === 2, 0.011)
        }

        stepIndex += 1
    }

    function stopBgMusicLoop() {
        clearInterval(bgMusicTimer)
        bgMusicTimer = null
    }

    function syncBgMusicLoop() {
        stopBgMusicLoop()
        if (!state.bgMusic || document.hidden) return
        const track = TRACKS[state.moodIndex % TRACKS.length]
        tickSequencer()
        bgMusicTimer = setInterval(tickSequencer, track.tempoMs)
    }

    function renderLandingUI() {
        const dict = COPY[state.lang]
        document.documentElement.lang = state.lang

        const h1 = document.querySelector("h1")
        const subtitle = document.querySelector(".subtitle")
        if (h1) h1.textContent = dict.title
        if (subtitle) subtitle.textContent = dict.subtitle

        utils.applyDataI18n(dict)

        const langBtn = document.getElementById("arcadeLangBtn")
        const bgMusicBtn = document.getElementById("arcadeBgmBtn")
        const sfxBtn = document.getElementById("arcadeSfxBtn")
        const moodBtn = document.getElementById("arcadeMoodBtn")

        if (langBtn) {
            langBtn.textContent = dict.langBtn
            langBtn.setAttribute("aria-pressed", String(state.lang === "ro"))
        }
        if (bgMusicBtn) {
            bgMusicBtn.textContent = state.bgMusic ? dict.bgMusicOn : dict.bgMusicOff
            bgMusicBtn.classList.toggle("is-playing", state.bgMusic)
            bgMusicBtn.setAttribute("aria-pressed", String(state.bgMusic))
        }
        if (sfxBtn) {
            sfxBtn.textContent = state.sfx ? dict.sfxOn : dict.sfxOff
            sfxBtn.classList.toggle("is-playing", state.sfx)
            sfxBtn.setAttribute("aria-pressed", String(state.sfx))
        }
        if (moodBtn) {
            const track = TRACKS[state.moodIndex % TRACKS.length]
            moodBtn.textContent = `${dict.moodPrefix} ${track.name}`
        }
    }

    document.addEventListener("DOMContentLoaded", () => {
        renderLandingUI()

        const langBtn = document.getElementById("arcadeLangBtn")
        const bgMusicBtn = document.getElementById("arcadeBgmBtn")
        const sfxBtn = document.getElementById("arcadeSfxBtn")
        const moodBtn = document.getElementById("arcadeMoodBtn")

        if (langBtn) {
            langBtn.addEventListener("click", () => {
                state.lang = state.lang === "ro" ? "en" : "ro"
                storage.setLang(state.lang)
                playClickTone(659.25)
                renderLandingUI()
            })
        }

        if (bgMusicBtn) {
            bgMusicBtn.addEventListener("click", () => {
                state.bgMusic = !state.bgMusic
                storage.setBgmEnabled(state.bgMusic)
                if (state.bgMusic) {
                    ensureAudio()
                    syncBgMusicLoop()
                } else {
                    stopBgMusicLoop()
                }
                renderLandingUI()
            })
        }

        if (sfxBtn) {
            sfxBtn.addEventListener("click", () => {
                state.sfx = !state.sfx
                storage.setSfxEnabled(state.sfx)
                if (state.sfx) playClickTone(783.99)
                renderLandingUI()
            })
        }

        if (moodBtn) {
            moodBtn.addEventListener("click", () => {
                state.moodIndex = (state.moodIndex + 1) % TRACKS.length
                stepIndex = 0
                playClickTone(523.25)
                renderLandingUI()
                if (state.bgMusic) {
                    ensureAudio()
                    syncBgMusicLoop()
                }
            })
        }

        // Play subtle arcade blip when hovering or clicking cartridges
        document.querySelectorAll(".game-card").forEach((card) => {
            card.addEventListener("pointerenter", () => playClickTone(440))
            card.addEventListener("click", () => playClickTone(880))
        })

        // Unlock music loop on first gesture if user already had MUSIC: ON
        audioShared.bindUnlockOnFirstGesture(() => {
            if (state.bgMusic && !bgMusicTimer) {
                ensureAudio()
                syncBgMusicLoop()
            }
        })

        document.addEventListener("visibilitychange", () => {
            if (document.hidden) {
                stopBgMusicLoop()
            } else if (state.bgMusic) {
                syncBgMusicLoop()
            }
        })

        // Colored pixel trail matching the hovered game cartridge
        const finePointer = window.matchMedia("(pointer: fine)").matches
        let lastSparkTime = 0

        if (finePointer && !utils.prefersReducedMotion()) {
            document.addEventListener("pointermove", (e) => {
                const now = performance.now()
                if (now - lastSparkTime < 28) return
                lastSparkTime = now

                let color = "#facc15"
                const card = e.target.closest?.(".game-card")
                if (card) {
                    if (card.classList.contains("card-pharmacy")) color = "#34d399"
                    else if (card.classList.contains("card-grill")) color = "#fb923c"
                    else if (card.classList.contains("card-sudoku")) color = "#c084fc"
                    else if (card.classList.contains("card-mahjong")) color = "#f2b857"
                }

                const spark = document.createElement("span")
                spark.className = "arcade-spark"
                spark.style.left = `${e.clientX}px`
                spark.style.top = `${e.clientY}px`
                spark.style.backgroundColor = color
                spark.style.boxShadow = `0 0 8px ${color}`
                document.body.appendChild(spark)

                requestAnimationFrame(() => {
                    const dx = (Math.random() - 0.5) * 18
                    const dy = (Math.random() - 0.5) * 18 + 6
                    spark.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0.2)`
                    spark.style.opacity = "0"
                })

                window.setTimeout(() => spark.remove(), 380)
            })
        }

        // Build reliable PNG cursor data URLs via Canvas
        if (finePointer) {
            const makeEmojiCursor = (emoji) => {
                const c = document.createElement("canvas")
                c.width = 32
                c.height = 32
                const g = c.getContext("2d")
                g.font = "24px 'Apple Color Emoji', 'Segoe UI Emoji', 'Noto Color Emoji', sans-serif"
                g.textAlign = "center"
                g.textBaseline = "middle"
                g.fillText(emoji, 16, 17)
                return `url("${c.toDataURL()}") 16 16, pointer`
            }

            const makePixelPointer = () => {
                const c = document.createElement("canvas")
                c.width = 24
                c.height = 24
                const g = c.getContext("2d")
                g.fillStyle = "#facc15"
                g.strokeStyle = "#140d18"
                g.lineWidth = 2
                g.beginPath()
                g.moveTo(3, 2)
                g.lineTo(17, 14)
                g.lineTo(11, 14)
                g.lineTo(14, 21)
                g.lineTo(10, 22)
                g.lineTo(7, 15)
                g.lineTo(3, 19)
                g.closePath()
                g.fill()
                g.stroke()
                return `url("${c.toDataURL()}") 3 2, auto`
            }

            const rootStyle = document.documentElement.style
            rootStyle.setProperty("--cursor-default", makePixelPointer())
            rootStyle.setProperty("--cursor-pharmacy", makeEmojiCursor("💊"))
            rootStyle.setProperty("--cursor-grill", makeEmojiCursor("🔥"))
            rootStyle.setProperty("--cursor-sudoku", makeEmojiCursor("🛸"))
            rootStyle.setProperty("--cursor-mahjong", makeEmojiCursor("🍲"))
        }
    })
})()

(() => {
    "use strict"

    const LANG_KEY = "arcade_lang"
    const BGM_KEY = "arcade_bgm"
    const SFX_KEY = "arcade_sfx"

    const state = {
        lang: localStorage.getItem(LANG_KEY) === "ro" ? "ro" : "en",
        bgm: localStorage.getItem(BGM_KEY) === "on",
        sfx: localStorage.getItem(SFX_KEY) !== "off"
    }

    const COPY = {
        en: {
            title: "RETRO DECK",
            subtitle: "Handcrafted browser games and logic puzzles. Pick a cartridge and play instantly.",
            langBtn: "🌐 EN / RO",
            bgmOn: "♪ MUSIC: ON",
            bgmOff: "♪ MUSIC: OFF",
            sfxOn: "🔊 SFX: ON",
            sfxOff: "🔇 SFX: OFF",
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
            bgmOn: "♪ MUZICĂ: PORNITĂ",
            bgmOff: "♪ MUZICĂ: OPRITĂ",
            sfxOn: "🔊 EFECTE: PORNITE",
            sfxOff: "🔇 EFECTE: OPRITE",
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

    // Lightweight Web Audio synth for landing page hover/click + arcade loop
    let ctx = null
    let bgmTimer = null
    let step = 0

    function ensureAudio() {
        if (!ctx) {
            const Ctor = window.AudioContext || window.webkitAudioContext
            if (Ctor) ctx = new Ctor()
        }
        if (ctx && ctx.state === "suspended") ctx.resume().catch(() => { })
    }

    function playClickTone(freq = 587.33) {
        if (!state.sfx) return
        ensureAudio()
        if (!ctx) return
        const now = ctx.currentTime
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = "square"
        osc.frequency.setValueAtTime(freq, now)
        gain.gain.setValueAtTime(0.03, now)
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07)
        osc.connect(gain).connect(ctx.destination)
        osc.start(now)
        osc.stop(now + 0.08)
    }

    function syncBgmLoop() {
        clearInterval(bgmTimer)
        bgmTimer = null
        if (!state.bgm || document.hidden) return
        const notes = [261.63, 329.63, 392.0, 523.25, 392.0, 329.63, 293.66, 392.0]
        bgmTimer = setInterval(() => {
            if (!state.bgm || document.hidden) return
            ensureAudio()
            if (!ctx || ctx.state !== "running") return
            const now = ctx.currentTime
            const osc = ctx.createOscillator()
            const gain = ctx.createGain()
            osc.type = "triangle"
            osc.frequency.setValueAtTime(notes[step % notes.length], now)
            step++
            gain.gain.setValueAtTime(0.02, now)
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22)
            osc.connect(gain).connect(ctx.destination)
            osc.start(now)
            osc.stop(now + 0.24)
        }, 260)
    }

    function renderLandingUI() {
        const d = COPY[state.lang]
        document.documentElement.lang = state.lang
        const h1 = document.querySelector("h1")
        const sub = document.querySelector(".subtitle")
        if (h1) h1.textContent = d.title
        if (sub) sub.textContent = d.subtitle

        document.querySelectorAll("[data-i18n]").forEach((el) => {
            const key = el.dataset.i18n
            if (d[key]) el.textContent = d[key]
        })

        const langBtn = document.getElementById("arcadeLangBtn")
        const bgmBtn = document.getElementById("arcadeBgmBtn")
        const sfxBtn = document.getElementById("arcadeSfxBtn")

        if (langBtn) {
            langBtn.textContent = d.langBtn
            langBtn.setAttribute("aria-pressed", String(state.lang === "ro"))
        }
        if (bgmBtn) {
            bgmBtn.textContent = state.bgm ? d.bgmOn : d.bgmOff
            bgmBtn.classList.toggle("is-playing", state.bgm)
            bgmBtn.setAttribute("aria-pressed", String(state.bgm))
        }
        if (sfxBtn) {
            sfxBtn.textContent = state.sfx ? d.sfxOn : d.sfxOff
            sfxBtn.classList.toggle("is-playing", state.sfx)
            sfxBtn.setAttribute("aria-pressed", String(state.sfx))
        }
    }

    document.addEventListener("DOMContentLoaded", () => {
        renderLandingUI()

        const langBtn = document.getElementById("arcadeLangBtn")
        const bgmBtn = document.getElementById("arcadeBgmBtn")
        const sfxBtn = document.getElementById("arcadeSfxBtn")

        if (langBtn) {
            langBtn.addEventListener("click", () => {
                state.lang = state.lang === "ro" ? "en" : "ro"
                localStorage.setItem(LANG_KEY, state.lang)
                playClickTone(659.25)
                renderLandingUI()
            })
        }

        if (bgmBtn) {
            bgmBtn.addEventListener("click", () => {
                state.bgm = !state.bgm
                localStorage.setItem(BGM_KEY, state.bgm ? "on" : "off")
                if (state.bgm) {
                    ensureAudio()
                    syncBgmLoop()
                } else {
                    clearInterval(bgmTimer)
                }
                renderLandingUI()
            })
        }

        if (sfxBtn) {
            sfxBtn.addEventListener("click", () => {
                state.sfx = !state.sfx
                localStorage.setItem(SFX_KEY, state.sfx ? "on" : "off")
                if (state.sfx) playClickTone(783.99)
                renderLandingUI()
            })
        }

        // Play subtle arcade blip when hovering or clicking cartridges
        document.querySelectorAll(".game-card").forEach((card) => {
            card.addEventListener("pointerenter", () => playClickTone(440))
            card.addEventListener("click", () => playClickTone(880))
        })

        // Unlock BGM on first gesture if user already had MUSIC: ON
        window.addEventListener("pointerdown", () => {
            if (state.bgm && !bgmTimer) {
                ensureAudio()
                syncBgmLoop()
            }
        }, { once: true })

        // Colored pixel trail matching the hovered game cartridge
        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        const finePointer = window.matchMedia("(pointer: fine)").matches
        let lastSparkTime = 0

        if (finePointer && !prefersReduced) {
            document.addEventListener("pointermove", (e) => {
                const now = performance.now()
                if (now - lastSparkTime < 28) return
                lastSparkTime = now

                let color = "#facc15" // Default arcade gold
                const card = e.target.closest(".game-card")
                if (card) {
                    if (card.classList.contains("card-pharmacy")) color = "#34d399"      // Mint
                    else if (card.classList.contains("card-grill")) color = "#fb923c"    // Flame orange
                    else if (card.classList.contains("card-sudoku")) color = "#c084fc"   // UFO violet
                    else if (card.classList.contains("card-mahjong")) color = "#f2b857"  // Feast warm gold
                }

                const spark = document.createElement("span")
                spark.className = "arcade-spark"
                spark.style.left = e.clientX + "px"
                spark.style.top = e.clientY + "px"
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
        // Build reliable PNG cursor data URLs via Canvas (avoids SVG xmlns issues)
        if (window.matchMedia("(pointer: fine)").matches) {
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


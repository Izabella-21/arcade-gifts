(() => {
    "use strict"

    const shared = window.ArcadeShared || {}
    const storage = shared.storage
    const utils = shared.utils
    const audio = shared.audio

    const I18N = window.CIPHER_I18N || {}
    const MAX_MISTAKES = 3
    let currentLang = storage.getLang()

    function getPack() {
        return I18N[currentLang] || I18N.en || {}
    }

    const DIFFICULTY_CLUES = {
        easy: 42,
        medium: 34,
        hard: 27
    }

    const boardEl = document.getElementById("sudokuBoard")
    const archiveBackdropEl = document.getElementById("archiveBackdrop")
    const clearanceEl = document.getElementById("clearanceVal")
    const mistakesEl = document.getElementById("mistakesVal")
    const timerEl = document.getElementById("timerVal")
    const archiveNoteEl = document.getElementById("archiveStatusNote")
    const caseEyebrowEl = document.getElementById("caseEyebrow")
    const boardWrapEl = document.querySelector(".board-wrap")
    const dossierFooterEl = document.querySelector(".dossier-footer")
    const newGameBtn = document.getElementById("newGameBtn")
    const undoBtn = document.getElementById("undoBtn")
    const eraseBtn = document.getElementById("eraseBtn")
    const notesBtn = document.getElementById("notesBtn")
    const notesLabelEl = document.getElementById("notesLabel")
    const hintBtn = document.getElementById("hintBtn")
    const hintLabelEl = document.getElementById("hintLabel")
    const langBtn = document.getElementById("langToggleBtn")
    const bgMusicEl = document.getElementById("bgmAudio")
    const bgMusicBtn = document.getElementById("bgmToggleBtn")
    const sfxBtn = document.getElementById("sfxToggleBtn")
    const numpadEl = document.getElementById("numpad")
    const diffBtns = Array.from(document.querySelectorAll(".diff-btn"))
    const numBtns = Array.from(document.querySelectorAll(".num-btn"))

    // LIVE SURVEILLANCE INDICATOR
    const surveillanceBarEl = document.querySelector(".topbar")

    const surveillanceEl = document.createElement("div")
    surveillanceEl.className = "surveillance"
    surveillanceEl.innerHTML = `
    <span class="surveillance-dot"></span>
    <div class="surveillance-info">
        <span class="surveillance-title">LIVE SURVEILLANCE</span>
        <span class="surveillance-status" id="surveillanceStatus">
            SIGNAL STABLE
        </span>
    </div>
    <div class="surveillance-wave">
        ${Array.from({ length: 8 }, () => "<i></i>").join("")}
    </div>
`

    if (surveillanceBarEl) {
        surveillanceBarEl.appendChild(surveillanceEl)
    }

    const surveillanceStatusEl = surveillanceEl.querySelector("#surveillanceStatus")

    let surveillancePulseTimer = null
    let surveillanceRestoreTimer = null
    let spikeBoardTimer = null
    let spikeFooterTimer = null
    let winOverlayTimer = null
    let fanfareTimers = []
    let typewriterTimer = null

    function pulseSurveillanceWave(statusText) {
        if (!surveillanceEl || !surveillanceStatusEl || gameOver) return
        clearTimeout(surveillancePulseTimer)
        surveillanceEl.classList.add("is-pulse")
        surveillanceStatusEl.textContent =
            statusText || (currentLang === "ro" ? "CIFRU VERIFICAT" : "CIPHER VERIFIED")
        surveillancePulseTimer = setTimeout(() => {
            surveillanceEl.classList.remove("is-pulse")
            if (!gameOver) setSurveillanceState("stable")
        }, 900)
    }

    function setSurveillanceState(state) {
        if (!surveillanceStatusEl) return

        surveillanceEl.classList.remove(
            "is-stable",
            "is-scanning",
            "is-interference",
            "is-lost"
        )

        surveillanceEl.classList.add(`is-${state}`)

        const labels = currentLang === "ro"
            ? {
                stable: "SEMNAL STABIL",
                scanning: "SCANARE FRECVENȚE",
                interference: "INTERFERENȚĂ SEMNAL",
                lost: "SEMNAL PIERDUT"
            }
            : {
                stable: "SIGNAL STABLE",
                scanning: "SCANNING FREQUENCIES",
                interference: "SIGNAL INTERFERENCE",
                lost: "SIGNAL LOST"
            }

        surveillanceStatusEl.textContent = labels[state] || labels.stable
    }

    // Cycle between normal monitoring states
    let surveillanceCycle = 0

    const surveillanceIntervalId = setInterval(() => {
        if (gameOver || document.hidden) return

        surveillanceCycle++
        setSurveillanceState(
            surveillanceCycle % 3 === 0 ? "scanning" : "stable"
        )
    }, 7000)

    /* UFO Tracking Cursor */
    const ufoCursor = document.createElement("div")
    ufoCursor.className = "ufo-cursor"

    ufoCursor.innerHTML = `
    <div class="reticle-ring"></div>
    <div class="reticle-inner"></div>
    <div class="reticle-sweep"></div>
    <div class="reticle-center"></div>
    <div class="reticle-tick tick-top"></div>
    <div class="reticle-tick tick-bottom"></div>
    <div class="reticle-tick tick-left"></div>
    <div class="reticle-tick tick-right"></div>
`

    document.body.appendChild(ufoCursor)

    const hasFinePointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches

    if (boardEl && hasFinePointer) {
        boardEl.addEventListener("pointerenter", () => {
            ufoCursor.classList.add("is-visible")
        })
        boardEl.addEventListener("pointermove", (event) => {
            ufoCursor.style.left = `${event.clientX}px`
            ufoCursor.style.top = `${event.clientY}px`
            const hoveredCell = event.target.closest(".cell")
            const canEdit = hoveredCell && !hoveredCell.classList.contains("is-given")
            ufoCursor.classList.toggle("is-locked", Boolean(canEdit))
        })

        boardEl.addEventListener("pointerleave", () => {
            ufoCursor.classList.remove("is-visible", "is-locked")
        })

    }

    const statusOverlayEl = document.getElementById("statusOverlay")
    const overlayBadgeEl = document.getElementById("overlayBadge")
    const overlayTitleEl = document.getElementById("overlayTitle")
    const overlayTextEl = document.getElementById("overlayText")
    const overlayActionBtn = document.getElementById("overlayActionBtn")

    let difficulty = "easy"
    let activeCaseIndex = 0
    let lastEndState = null // null | "win" | "loss"
    let solution = []
    let grid = []
    let given = []
    let notes = []
    let history = []
    let selected = { r: 0, c: 0 }
    let notesMode = false
    let mistakes = 0
    let hintsLeft = 3
    let seconds = 0
    let timerId = null
    let gameOver = false
    let sfxEnabled = storage.getSfxEnabled(true)
    let bgMusicPlaying = false
    let bgMusicTimer = null
    let bgMusicStep = 0
    let audioCtx = null

    const WALLPAPER_BY_LEVEL = {
        easy: "./assets/lvl1-woods.webp",
        medium: "./assets/lvl2-archive.webp",
        hard: "./assets/lvl3-radar.webp"
    }

    // Preload and decode all level wallpapers into memory immediately
    Object.values(WALLPAPER_BY_LEVEL).forEach((src) => {
        const img = new Image()
        img.src = src
        if (img.decode) {
            img.decode().catch(() => { })
        }
    })

    function syncLevelWallpaper(level) {
        if (!archiveBackdropEl) return
        const src = WALLPAPER_BY_LEVEL[level] || WALLPAPER_BY_LEVEL.easy
        archiveBackdropEl.style.backgroundImage = `url("${src}")`
    }

    function getClearanceName(level) {
        const pack = getPack()
        const labels = pack.diffLabels || {}
        return labels[level] || level.toUpperCase()
    }

    function ensureAudio() {
        const AudioCtor = audio.getAudioContextConstructor()
        if (!AudioCtor) return null
        if (!audioCtx) audioCtx = new AudioCtor()
        if (audioCtx.state === "suspended") audioCtx.resume().catch(() => { })
        return audioCtx
    }

    function playRawTone(freq, duration = 0.09, type = "triangle", gainVal = 0.03) {
        const ctx = ensureAudio()
        if (!ctx) return
        audio.playTone(ctx, { freq, duration, type, gain: gainVal, attack: 0.012 })
    }

    function playSfx(freq, duration = 0.09, type = "triangle", gainVal = 0.03) {
        if (!sfxEnabled) return
        playRawTone(freq, duration, type, gainVal)
    }

    function clearPendingFanfare() {
        fanfareTimers.forEach((id) => clearTimeout(id))
        fanfareTimers = []
    }

    function playWinFanfare() {
        if (!sfxEnabled) return
        clearPendingFanfare()
        const notesSeq = [329.63, 440.0, 523.25, 659.25]
        notesSeq.forEach((freq, idx) => {
            const id = setTimeout(() => playRawTone(freq, 0.2, "sine", 0.032), idx * 120)
            fanfareTimers.push(id)
        })
    }

    /* Eerie 90s Paranoid Sci-Fi Synth Loop (Independent of SFX) */
    const CIPHER_MELODY = [
        329.63, 0, 440.0, 493.88, 523.25, 0, 493.88, 440.0,
        392.0, 0, 440.0, 493.88, 440.0, 0, 329.63, 0,
        329.63, 0, 440.0, 523.25, 659.25, 0, 587.33, 523.25,
        493.88, 440.0, 392.0, 0, 329.63, 0, 293.66, 0
    ]

    const CIPHER_BASS = [
        110.0, 0, 0, 0, 130.81, 0, 0, 0,
        98.0, 0, 0, 0, 82.41, 0, 0, 0,
        110.0, 0, 0, 0, 130.81, 0, 0, 0,
        98.0, 0, 82.41, 0, 73.42, 0, 82.41, 0
    ]

    function tickCipherBgMusic() {
        if (!bgMusicPlaying) return
        const idx = bgMusicStep % CIPHER_MELODY.length
        const lead = CIPHER_MELODY[idx]
        const bass = CIPHER_BASS[idx]

        if (lead) playRawTone(lead, 0.28, "sine", 0.025)
        if (bass) playRawTone(bass, 0.36, "triangle", 0.03)
        bgMusicStep += 1
    }

    function stopSynthBgMusic() {
        clearInterval(bgMusicTimer)
        bgMusicTimer = null
    }

    function syncAudioButtons() {
        const pack = getPack()
        if (bgMusicBtn) {
            bgMusicBtn.classList.toggle("is-playing", bgMusicPlaying)
            bgMusicBtn.setAttribute("aria-pressed", String(bgMusicPlaying))
            bgMusicBtn.textContent = bgMusicPlaying ? (pack.bgmOn || "BGM: ON") : (pack.bgmOff || "BGM: OFF")
        }
        if (sfxBtn) {
            sfxBtn.classList.toggle("is-on", sfxEnabled)
            sfxBtn.setAttribute("aria-pressed", String(sfxEnabled))
            sfxBtn.textContent = sfxEnabled ? (pack.sfxOn || "SFX: ON") : (pack.sfxOff || "SFX: OFF")
        }
    }

    function setCipherBgMusic(play) {
        bgMusicPlaying = play
        stopSynthBgMusic()
        syncAudioButtons()

        if (!bgMusicPlaying) {
            if (bgMusicEl) {
                bgMusicEl.pause()
            }
            return
        }

        const startSynthFallback = () => {
            if (!bgMusicPlaying || bgMusicTimer) return
            tickCipherBgMusic()
            bgMusicTimer = setInterval(tickCipherBgMusic, 255)
        }

        if (bgMusicEl && bgMusicEl.getAttribute("src")) {
            bgMusicEl.volume = 0.24
            bgMusicEl.play().catch(() => {
                startSynthFallback()
            })
        } else {
            startSynthFallback()
        }
    }

    audio.bindUnlockOnFirstGesture(() => {
        ensureAudio()
        if (bgMusicPlaying) {
            setCipherBgMusic(true)
        }
    })

    function applyCaseDossier(level, rotate = false) {
        const pack = getPack()
        const dossiers = pack.dossiers || {}
        const pool = dossiers[level] || dossiers.easy || [
            { code: "909", subtitle: "FOREST ANOMALY · MISTY RIDGE" },
        ]
        if (rotate) {
            activeCaseIndex = (activeCaseIndex + 1) % pool.length
        } else {
            activeCaseIndex = activeCaseIndex % pool.length
        }
        const entry = pool[activeCaseIndex]

        if (caseEyebrowEl) {
            caseEyebrowEl.textContent = `CASE ${entry.code} · ${entry.subtitle}`
        }

    }

    function triggerSignalSpike() {
        setSurveillanceState("interference")
        clearTimeout(surveillanceRestoreTimer)
        surveillanceRestoreTimer = setTimeout(() => {
            if (!gameOver) setSurveillanceState("stable")
        }, 1800)

        const pack = getPack()
        if (boardWrapEl) {
            clearTimeout(spikeBoardTimer)
            spikeBoardTimer = utils.restartCssAnimation(boardWrapEl, "is-signal-spike", 580)
        }

        if (dossierFooterEl) {
            clearTimeout(spikeFooterTimer)
            spikeFooterTimer = utils.restartCssAnimation(dossierFooterEl, "is-signal-spike", 300)
        }
        if (ufoCursor) {
            ufoCursor.classList.add("is-error-flash")
            setTimeout(() => ufoCursor.classList.remove("is-error-flash"), 420)
        }

    }

    /* Level & Mistake Theme Hooks */
    function syncThemeState() {
        const pack = getPack()
        const clampedMistakes = Math.min(mistakes, MAX_MISTAKES)
        document.body.dataset.level = difficulty
        document.body.dataset.mistakes = String(clampedMistakes)
        syncLevelWallpaper(difficulty)

        if (clearanceEl) {
            clearanceEl.textContent = getClearanceName(difficulty)
        }
        if (archiveNoteEl) {
            const quotes = pack.quotes || {}
            const fullText = quotes[clampedMistakes] || quotes[0] || ""
            clearInterval(typewriterTimer)
            archiveNoteEl.textContent = ""
            archiveNoteEl.classList.add("is-typing")

            if (utils.prefersReducedMotion() || !fullText) {
                archiveNoteEl.textContent = fullText
                archiveNoteEl.classList.remove("is-typing")
            } else {
                let idx = 0
                typewriterTimer = setInterval(() => {
                    idx += 1
                    archiveNoteEl.textContent = fullText.slice(0, idx)
                    if (idx >= fullText.length) {
                        clearInterval(typewriterTimer)
                        archiveNoteEl.classList.remove("is-typing")
                    }
                }, 22)
            }
        }

    }

    function applyStaticLanguage() {
        const pack = getPack()
        document.documentElement.lang = pack.htmlLang || "en"
        if (pack.pageTitle) document.title = pack.pageTitle

        const metaDesc = document.querySelector('meta[name="description"]')
        if (metaDesc && pack.metaDesc) metaDesc.setAttribute("content", pack.metaDesc)

        const gameTitle = document.getElementById("gameTitle")
        const gameSubtitle = document.getElementById("gameSubtitle")
        const hudBar = document.getElementById("hudBar")
        const diffGroup = document.getElementById("difficultyGroup")
        const clearanceLabel = document.getElementById("clearanceLabel")
        const mistakesLabel = document.getElementById("mistakesLabel")
        const timerLabel = document.getElementById("timerLabel")
        const frameClearance = document.getElementById("frameClearance")
        const controlsPanel = document.getElementById("controlsPanel")
        const undoLabel = document.getElementById("undoLabel")
        const eraseLabel = document.getElementById("eraseLabel")
        const keyHint = document.getElementById("keyHint")
        const dossierFooter = document.getElementById("dossierFooter")

        if (gameTitle && pack.gameTitle) gameTitle.textContent = pack.gameTitle
        if (gameSubtitle && pack.gameSubtitle) gameSubtitle.textContent = pack.gameSubtitle
        if (hudBar && pack.hudAria) hudBar.setAttribute("aria-label", pack.hudAria)
        if (diffGroup && pack.diffGroupAria) diffGroup.setAttribute("aria-label", pack.diffGroupAria)
        if (clearanceLabel && pack.clearanceLabel) clearanceLabel.textContent = pack.clearanceLabel
        if (mistakesLabel && pack.mistakesLabel) mistakesLabel.textContent = pack.mistakesLabel
        if (timerLabel && pack.timerLabel) timerLabel.textContent = pack.timerLabel
        if (newGameBtn && pack.newGameBtn) newGameBtn.textContent = pack.newGameBtn
        if (frameClearance && pack.frameClearance) frameClearance.textContent = pack.frameClearance
        if (boardEl && pack.boardAria) boardEl.setAttribute("aria-label", pack.boardAria)
        if (controlsPanel && pack.controlsAria) controlsPanel.setAttribute("aria-label", pack.controlsAria)
        if (undoLabel && pack.undoLabel) undoLabel.textContent = pack.undoLabel
        if (eraseLabel && pack.eraseLabel) eraseLabel.textContent = pack.eraseLabel
        if (numpadEl && pack.numpadAria) numpadEl.setAttribute("aria-label", pack.numpadAria)
        if (keyHint && pack.keyHintHtml) keyHint.innerHTML = pack.keyHintHtml
        if (dossierFooter && pack.footerAria) dossierFooter.setAttribute("aria-label", pack.footerAria)

        diffBtns.forEach((btn) => {
            const lvl = btn.dataset.diff
            if (lvl) btn.textContent = getClearanceName(lvl)
        })

        const survTitleEl = surveillanceEl.querySelector(".surveillance-title")
        if (survTitleEl) {
            survTitleEl.textContent =
                currentLang === "ro" ? "SUPRAVEGHERE LIVE" : "LIVE SURVEILLANCE"
        }
        setSurveillanceState(gameOver && mistakes >= MAX_MISTAKES ? "lost" : "stable")

        syncAudioButtons()
        applyCaseDossier(difficulty, false)
        syncThemeState()
        updateHud()

        if (lastEndState === "win") {
            showCaseSummary({
                won: true,
                elapsedText: utils.formatTime(seconds),
                mistakesCount: mistakes,
                maxMistakes: MAX_MISTAKES
            })
        } else if (lastEndState === "loss") {
            showCaseSummary({
                won: false,
                elapsedText: utils.formatTime(seconds),
                mistakesCount: mistakes,
                maxMistakes: MAX_MISTAKES
            })
        }
    }

    /* Sudoku Generator & Solver */
    function createEmptyMatrix(fillVal) {
        return Array.from({ length: 9 }, () => Array(9).fill(fillVal))
    }

    function shuffle(arr) {
        return utils.shuffleArray(arr.slice())
    }

    function isSafe(board, r, c, num) {
        for (let i = 0; i < 9; i++) {
            if (board[r][i] === num || board[i][c] === num) return false
        }
        const br = Math.floor(r / 3) * 3
        const bc = Math.floor(c / 3) * 3
        for (let dr = 0; dr < 3; dr++) {
            for (let dc = 0; dc < 3; dc++) {
                if (board[br + dr][bc + dc] === num) return false
            }
        }
        return true
    }

    function fillSolvedBoard(board) {
        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                if (board[r][c] === 0) {
                    for (const num of shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9])) {
                        if (isSafe(board, r, c, num)) {
                            board[r][c] = num
                            if (fillSolvedBoard(board)) return true
                            board[r][c] = 0
                        }
                    }
                    return false
                }
            }
        }
        return true
    }

    function countSolutions(board, limit = 2) {
        let minOptions = 10
        let target = null

        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                if (board[r][c] === 0) {
                    let opts = 0
                    for (let n = 1; n <= 9; n++) {
                        if (isSafe(board, r, c, n)) opts++
                    }
                    if (opts === 0) return 0
                    if (opts < minOptions) {
                        minOptions = opts
                        target = { r, c }
                    }
                }
            }
        }

        if (!target) return 1

        let total = 0
        const { r, c } = target
        for (let n = 1; n <= 9; n++) {
            if (isSafe(board, r, c, n)) {
                board[r][c] = n
                total += countSolutions(board, limit)
                board[r][c] = 0
                if (total >= limit) return total
            }
        }
        return total
    }

    function generatePuzzle(cluesTarget) {
        const solved = createEmptyMatrix(0)
        fillSolvedBoard(solved)

        const puzzle = solved.map((row) => row.slice())
        const coords = shuffle(
            Array.from({ length: 81 }, (_, idx) => ({
                r: Math.floor(idx / 9),
                c: idx % 9,
            })),
        )

        let clues = 81
        for (const { r, c } of coords) {
            if (clues <= cluesTarget) break
            const backup = puzzle[r][c]
            puzzle[r][c] = 0

            const copy = puzzle.map((row) => row.slice())
            if (countSolutions(copy, 2) !== 1) {
                puzzle[r][c] = backup
            } else {
                clues--
            }
        }

        return { solved, puzzle }
    }

    /* Game State & Rendering */
    function startTimer() {
        clearInterval(timerId)
        timerId = setInterval(() => {
            if (gameOver || document.hidden) return
            seconds += 1
            if (timerEl) timerEl.textContent = utils.formatTime(seconds)
        }, 1000)
    }

    function pushSnapshot() {
        history.push({
            grid: grid.map((row) => row.slice()),
            given: given.map((row) => row.slice()),
            notes: notes.map((row) => row.map((set) => new Set(set)))
        })
        if (history.length > 60) history.shift()
    }

    function handleUndo() {
        if (gameOver || history.length === 0) return
        const prev = history.pop()
        grid = prev.grid
        given = prev.given
        notes = prev.notes
        playSfx(440, 0.06, "triangle", 0.02)
        updateHud()
        renderBoard()
    }

    function startNewGame({ rotateCase = false } = {}) {
        clearTimeout(winOverlayTimer)
        winOverlayTimer = null
        clearTimeout(surveillanceRestoreTimer)
        clearPendingFanfare()

        const { solved, puzzle } = generatePuzzle(DIFFICULTY_CLUES[difficulty])
        solution = solved
        grid = puzzle.map((row) => row.slice())
        given = puzzle.map((row) => row.map((val) => val !== 0))
        notes = Array.from({ length: 9 }, () =>
            Array.from({ length: 9 }, () => new Set())
        )
        history = []
        mistakes = 0
        hintsLeft = 3
        seconds = 0
        gameOver = false
        setSurveillanceState("stable")
        surveillanceCycle = 0
        lastEndState = null
        selected = { r: 0, c: 0 }

        if (statusOverlayEl) {
            statusOverlayEl.classList.add("is-hidden")
            statusOverlayEl.classList.remove("is-loss")
        }
        if (timerEl) timerEl.textContent = "00:00"
        startTimer()
        applyCaseDossier(difficulty, rotateCase)
        syncThemeState()
        updateHud()
        renderBoard()
        if (boardEl) {
            boardEl.querySelectorAll(".cell").forEach((cellEl) => {
                const r = Number(cellEl.dataset.row)
                const c = Number(cellEl.dataset.col)
                const sector = Math.floor(r / 3) * 3 + Math.floor(c / 3)
                cellEl.style.animationDelay = `${sector * 28}ms`
                cellEl.classList.add("is-booting")
                cellEl.addEventListener("animationend", () => {
                    cellEl.classList.remove("is-booting")
                    cellEl.style.animationDelay = ""
                }, { once: true })
            })
        }
    }

    function updateHud() {
        const pack = getPack()
        if (mistakesEl) mistakesEl.textContent = `${mistakes} / ${MAX_MISTAKES}`
        if (hintLabelEl) hintLabelEl.textContent = `${pack.hintPrefix || "REVEAL"} (${hintsLeft})`
        if (notesBtn) {
            notesBtn.classList.toggle("is-active", notesMode)
            notesBtn.setAttribute("aria-pressed", String(notesMode))
        }
        if (notesLabelEl) {
            notesLabelEl.textContent = notesMode
                ? (pack.notesOn || "NOTES: ON")
                : (pack.notesOff || "NOTES: OFF")
        }

        const counts = Array(10).fill(0)
        if (Array.isArray(grid) && grid.length === 9 && Array.isArray(solution) && solution.length === 9) {
            for (let r = 0; r < 9; r++) {
                if (!Array.isArray(grid[r]) || !Array.isArray(solution[r])) continue
                for (let c = 0; c < 9; c++) {
                    const val = grid[r][c]
                    if (val >= 1 && val <= 9 && val === solution[r][c]) {
                        counts[val]++
                    }
                }
            }
        }
        numBtns.forEach((btn) => {
            const n = Number(btn.dataset.num)
            const remaining = Math.max(0, 9 - counts[n])
            const isDone = remaining === 0
            btn.classList.toggle("is-complete", isDone)
            btn.dataset.left = String(remaining)
            const labelFn = isDone ? pack.digitVerified : pack.digitEnter
            if (typeof labelFn === "function") {
                btn.setAttribute("aria-label", labelFn(n))
            }
        })
    }

    function renderBoard() {
        if (!boardEl || !Array.isArray(grid) || grid.length !== 9 || !Array.isArray(solution) || solution.length !== 9) return
        boardEl.innerHTML = ""
        const selVal = grid[selected.r][selected.c]
        const selBoxR = Math.floor(selected.r / 3)
        const selBoxC = Math.floor(selected.c / 3)

        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                const cell = document.createElement("button")
                cell.type = "button"
                cell.className = "cell"
                cell.dataset.row = String(r)
                cell.dataset.col = String(c)
                cell.setAttribute("role", "gridcell")

                const val = grid[r][c]
                const isGiven = given[r][c]
                const isSelected = r === selected.r && c === selected.c
                const inSameBox =
                    Math.floor(r / 3) === selBoxR && Math.floor(c / 3) === selBoxC
                const isPeer =
                    !isSelected && (r === selected.r || c === selected.c || inSameBox)

                if (isGiven) cell.classList.add("is-given")
                if (isPeer) cell.classList.add("is-peer")
                if (selVal !== 0 && val === selVal && !isSelected) {
                    cell.classList.add("is-same")
                }
                if (isSelected) cell.classList.add("is-selected")
                if (val !== 0 && !isGiven && val !== solution[r][c]) {
                    cell.classList.add("is-error")
                }

                if (val !== 0) {
                    cell.textContent = String(val)
                } else if (notes[r][c].size > 0) {
                    const nGrid = document.createElement("span")
                    nGrid.className = "notes-grid"
                    for (let n = 1; n <= 9; n++) {
                        const slot = document.createElement("span")
                        if (notes[r][c].has(n)) {
                            slot.textContent = String(n)
                            if (selVal !== 0 && n === selVal) {
                                slot.classList.add("is-note-match")
                            }
                        }
                        nGrid.appendChild(slot)
                    }
                    cell.appendChild(nGrid)
                }

                boardEl.appendChild(cell)
            }
        }
    }

    function clearPeerNotes(r, c, num) {
        const br = Math.floor(r / 3) * 3
        const bc = Math.floor(c / 3) * 3
        for (let i = 0; i < 9; i++) {
            notes[r][i].delete(num)
            notes[i][c].delete(num)
        }
        for (let dr = 0; dr < 3; dr++) {
            for (let dc = 0; dc < 3; dc++) {
                notes[br + dr][bc + dc].delete(num)
            }
        }
    }

    function showCaseSummary({ won, elapsedText, mistakesCount, maxMistakes = MAX_MISTAKES }) {
        if (!statusOverlayEl) return
        const pack = getPack()
        lastEndState = won ? "win" : "loss"
        statusOverlayEl.classList.remove("is-hidden")
        statusOverlayEl.classList.toggle("is-loss", !won)

        if (overlayBadgeEl) {
            overlayBadgeEl.textContent = won
                ? (pack.winBadge || "FILE DECLASSIFIED")
                : (pack.lossBadge || "COVER BLOWN")
        }
        if (overlayTitleEl) {
            overlayTitleEl.textContent = won
                ? (pack.winTitle || "TRUTH VERIFIED!")
                : (pack.lossTitle || "FILE BURNED")
        }
        if (overlayTextEl) {
            if (won && typeof pack.winText === "function") {
                const word = mistakesCount === 1
                    ? (pack.mistakeSingular || "mistake")
                    : (pack.mistakePlural || "mistakes")
                overlayTextEl.textContent = pack.winText({
                    clearance: getClearanceName(difficulty),
                    time: elapsedText,
                    mistakes: mistakesCount,
                    word
                })
            } else if (!won && typeof pack.lossText === "function") {
                overlayTextEl.textContent = pack.lossText({
                    mistakes: mistakesCount,
                    maxMistakes,
                    time: elapsedText
                })
            } else {
                overlayTextEl.textContent = won
                    ? `Solved ${getClearanceName(difficulty)} in ${elapsedText} with ${mistakesCount} mistakes.`
                    : `${mistakesCount}/${maxMistakes} anomalies compromised the case file in ${elapsedText}.`
            }
        }
        if (overlayActionBtn) {
            overlayActionBtn.textContent = won
                ? (pack.nextCaseBtn || "▶ NEXT CASE")
                : (pack.retryBtn || "↻ RETRY DOSSIER")
            overlayActionBtn.focus()
        }
    }

    function checkEndState() {
        if (mistakes >= MAX_MISTAKES) {
            gameOver = true
            setSurveillanceState("lost")
            clearInterval(timerId)
            showCaseSummary({
                won: false,
                elapsedText: utils.formatTime(seconds),
                mistakesCount: mistakes,
                maxMistakes: MAX_MISTAKES
            })
            playSfx(146.83, 0.32, "sawtooth", 0.03)
            return
        }

        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                if (grid[r][c] !== solution[r][c]) return
            }
        }

        gameOver = true
        setSurveillanceState("scanning")
        clearInterval(timerId)
        playWinFanfare()

        if (boardEl && !utils.prefersReducedMotion()) {
            boardEl.querySelectorAll(".cell").forEach((cellEl) => {
                const r = Number(cellEl.dataset.row)
                const c = Number(cellEl.dataset.col)
                cellEl.style.animationDelay = `${(r + c) * 38}ms`
                cellEl.classList.add("is-victory-wave")
                cellEl.addEventListener("animationend", () => {
                    cellEl.style.animationDelay = ""
                }, { once: true })
            })
            clearTimeout(winOverlayTimer)
            winOverlayTimer = setTimeout(() => {
                showCaseSummary({
                    won: true,
                    elapsedText: utils.formatTime(seconds),
                    mistakesCount: mistakes,
                    maxMistakes: MAX_MISTAKES
                })
            }, 950)
        } else {
            showCaseSummary({
                won: true,
                elapsedText: utils.formatTime(seconds),
                mistakesCount: mistakes,
                maxMistakes: MAX_MISTAKES
            })
        }
    }

    function handleNumberInput(num) {
        if (gameOver) return
        const { r, c } = selected
        if (given[r][c]) {
            playSfx(220, 0.06, "triangle", 0.02)
            return
        }

        pushSnapshot()

        if (notesMode) {
            if (grid[r][c] !== 0) grid[r][c] = 0
            if (notes[r][c].has(num)) {
                notes[r][c].delete(num)
            } else {
                notes[r][c].add(num)
            }
            playSfx(587.33, 0.05, "triangle", 0.02)
            updateHud()
            renderBoard()
            return
        }

        grid[r][c] = num
        notes[r][c].clear()

        if (num === solution[r][c]) {
            clearPeerNotes(r, c, num)
            pulseSurveillanceWave()
            playSfx(659.25, 0.08, "triangle", 0.028)
        } else {
            mistakes += 1
            syncThemeState()
            triggerSignalSpike()
            playSfx(174.61, 0.18, "sawtooth", 0.03)
        }


        updateHud()
        renderBoard()

        // Trigger emerald confirmation & check for completed row/col/box
        if (num === solution[r][c]) {
            const correctCell = boardEl.querySelector(
                `.cell[data-row="${r}"][data-col="${c}"]`
            )
            if (correctCell) {
                correctCell.classList.add("is-correct-hit")
            }
            celebrateCompletedUnits(r, c)
        }

        checkEndState()

    }

    function celebrateCompletedUnits(r, c) {
        if (!boardEl || utils.prefersReducedMotion()) return
        const toFlash = new Set()

        // Check row
        if (grid[r].every((val, col) => val === solution[r][col])) {
            for (let col = 0; col < 9; col++) toFlash.add(`${r},${col}`)
        }

        // Check column
        let colComplete = true
        for (let row = 0; row < 9; row++) {
            if (grid[row][c] !== solution[row][c]) {
                colComplete = false
                break
            }
        }
        if (colComplete) {
            for (let row = 0; row < 9; row++) toFlash.add(`${row},${c}`)
        }

        // Check 3x3 box
        const br = Math.floor(r / 3) * 3
        const bc = Math.floor(c / 3) * 3
        let boxComplete = true
        for (let dr = 0; dr < 3; dr++) {
            for (let dc = 0; dc < 3; dc++) {
                if (grid[br + dr][bc + dc] !== solution[br + dr][bc + dc]) {
                    boxComplete = false
                }
            }
        }
        if (boxComplete) {
            for (let dr = 0; dr < 3; dr++) {
                for (let dc = 0; dc < 3; dc++) {
                    toFlash.add(`${br + dr},${bc + dc}`)
                }
            }
        }

        if (toFlash.size > 0) {
            playSfx(880, 0.14, "sine", 0.025)
            toFlash.forEach((coord) => {
                const [rr, cc] = coord.split(",")
                const el = boardEl.querySelector(`.cell[data-row="${rr}"][data-col="${cc}"]`)
                if (el && !(Number(rr) === r && Number(cc) === c)) {
                    el.classList.add("is-line-clear")
                }
            })
        }
    }

    function handleErase() {
        if (gameOver) return
        const { r, c } = selected
        if (given[r][c]) return
        if (grid[r][c] === 0 && notes[r][c].size === 0) return

        pushSnapshot()
        grid[r][c] = 0
        notes[r][c].clear()
        playSfx(311.13, 0.06, "triangle", 0.02)
        updateHud()
        renderBoard()
    }

    function handleHint() {
        if (gameOver || hintsLeft <= 0) return
        const { r, c } = selected
        if (grid[r][c] === solution[r][c]) {
            let found = false
            for (let rr = 0; rr < 9 && !found; rr++) {
                for (let cc = 0; cc < 9; cc++) {
                    if (grid[rr][cc] !== solution[rr][cc]) {
                        selected = { r: rr, c: cc }
                        found = true
                        break
                    }
                }
            }
        }

        const target = selected
        if (grid[target.r][target.c] === solution[target.r][target.c]) return

        pushSnapshot()
        hintsLeft -= 1
        const correctVal = solution[target.r][target.c]
        grid[target.r][target.c] = correctVal
        given[target.r][target.c] = true
        notes[target.r][target.c].clear()
        clearPeerNotes(target.r, target.c, correctVal)

        playSfx(880, 0.12, "triangle", 0.024)
        updateHud()
        renderBoard()
        checkEndState()
    }

    /* Event Bindings */
    if (boardEl) {
        boardEl.addEventListener("click", (e) => {
            const cell = e.target.closest(".cell")
            if (!cell) return
            const r = Number(cell.dataset.row)
            const c = Number(cell.dataset.col)
            if (Number.isNaN(r) || Number.isNaN(c)) return
            selected = { r, c }
            playSfx(392, 0.04, "triangle", 0.018)
            renderBoard()
        })
    }

    if (langBtn) {
        langBtn.addEventListener("click", () => {
            currentLang = currentLang === "en" ? "ro" : "en"
            storage.setLang(currentLang)
            applyStaticLanguage()
        })
    }

    diffBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            difficulty = btn.dataset.diff
            diffBtns.forEach((b) => b.classList.toggle("is-active", b === btn))
            playSfx(523.25, 0.06, "triangle", 0.024)
            startNewGame({ rotateCase: false })
        })
    })

    if (numpadEl) {
        numpadEl.addEventListener("click", (e) => {
            const btn = e.target.closest(".num-btn")
            if (!btn) return
            handleNumberInput(Number(btn.dataset.num))
        })
    }

    if (newGameBtn) {
        newGameBtn.addEventListener("click", () => {
            playSfx(523.25, 0.07, "triangle", 0.024)
            startNewGame({ rotateCase: true })
        })
    }

    if (overlayActionBtn) {
        overlayActionBtn.addEventListener("click", () => {
            playSfx(523.25, 0.07, "triangle", 0.024)
            startNewGame({ rotateCase: true })
        })
    }

    if (undoBtn) undoBtn.addEventListener("click", handleUndo)
    if (eraseBtn) eraseBtn.addEventListener("click", handleErase)
    if (hintBtn) hintBtn.addEventListener("click", handleHint)

    if (notesBtn) {
        notesBtn.addEventListener("click", () => {
            notesMode = !notesMode
            playSfx(notesMode ? 659.25 : 440, 0.06, "triangle", 0.022)
            updateHud()
        })
    }

    if (bgMusicBtn) {
        bgMusicBtn.addEventListener("click", () => {
            setCipherBgMusic(!bgMusicPlaying)
            storage.setBgmEnabled(bgMusicPlaying)
        })
    }

    if (sfxBtn) {
        sfxBtn.addEventListener("click", () => {
            sfxEnabled = !sfxEnabled
            storage.setSfxEnabled(sfxEnabled)
            syncAudioButtons()
            if (sfxEnabled) playRawTone(659.25, 0.07, "triangle", 0.024)
        })
    }

    document.addEventListener("keydown", (e) => {
        const hasModifier = e.ctrlKey || e.metaKey || e.altKey

        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
            e.preventDefault()
            handleUndo()
            return
        }

        if (hasModifier) return

        if (e.key >= "1" && e.key <= "9") {
            e.preventDefault()
            handleNumberInput(Number(e.key))
        } else if (e.key === "Backspace" || e.key === "Delete" || e.key === "0") {
            e.preventDefault()
            handleErase()
        } else if (e.key === "n" || e.key === "N") {
            e.preventDefault()
            notesMode = !notesMode
            updateHud()
        } else if (e.key.toLowerCase() === "h") {
            e.preventDefault()
            handleHint()
        } else if (!gameOver && e.key === "ArrowUp") {
            e.preventDefault()
            selected.r = (selected.r + 8) % 9
            renderBoard()
        } else if (!gameOver && e.key === "ArrowDown") {
            e.preventDefault()
            selected.r = (selected.r + 1) % 9
            renderBoard()
        } else if (!gameOver && e.key === "ArrowLeft") {
            e.preventDefault()
            selected.c = (selected.c + 8) % 9
            renderBoard()
        } else if (!gameOver && e.key === "ArrowRight") {
            e.preventDefault()
            selected.c = (selected.c + 1) % 9
            renderBoard()
        }
    })

    window.onBeforeReturnToArcade = () => {
        clearInterval(timerId)
        clearInterval(surveillanceIntervalId)
        clearTimeout(surveillancePulseTimer)
        clearTimeout(surveillanceRestoreTimer)
        clearTimeout(spikeBoardTimer)
        clearTimeout(spikeFooterTimer)
        clearTimeout(winOverlayTimer)
        clearPendingFanfare()
        setCipherBgMusic(false)
    }

    startNewGame({ rotateCase: false })
    applyStaticLanguage()
    setCipherBgMusic(storage.getBgmEnabled(true))
})()

(() => {
    const DIFFICULTY_CLUES = {
        easy: 42,
        medium: 34,
        hard: 27,
    }

    const CLEARANCE_LABELS = {
        easy: "NOVICE",
        medium: "INITIATE",
        hard: "GRANDMASTER",
    }

    const CASE_DOSSIERS = {
        easy: [
            { code: "X-FILE // 909", subtitle: "FOREST ANOMALY · MISTY RIDGE" },
            { code: "X-FILE // 412", subtitle: "PERIMETER TRACE · PINE GROVE" },
            { code: "X-FILE // 774", subtitle: "LOW-BAND ECHO · NIGHT WATCH" },
        ],
        medium: [
            { code: "X-FILE // 218", subtitle: "BASEMENT ARCHIVE · RED STRING" },
            { code: "X-FILE // 605", subtitle: "REEL INTERCEPT · TAPED LOGS" },
            { code: "X-FILE // 831", subtitle: "CIPHER LOCK · SUB-LEVEL 02" },
        ],
        hard: [
            { code: "X-FILE // 001", subtitle: "RADAR ARRAY · STORM SECTOR" },
            { code: "X-FILE // 999", subtitle: "BLACK SITE · SIGNAL JAMMED" },
            { code: "X-FILE // 51-B", subtitle: "DEEP TELEMETRY · HIGH ALERT" },
        ],
    }

    // Optional wallpaper paths per difficulty tier or mistake count.
    // Drop matching images in ./assets/ (or leave missing to keep the X-Files/UFO backdrop).
    const WALLPAPER_BY_MISTAKES = {
        0: null,
        1: null,
        2: null,
        3: null,
    }

    const WALLPAPER_BY_LEVEL = {
        easy: "./assets/lvl1-woods.jpg",
        medium: "./assets/lvl2-archive.jpg",
        hard: "./assets/lvl3-radar.jpg",
    }

    const ARCHIVE_NOTES = {
        0: "'You see a pattern emerging here, Scully?' — Fox Mulder (The X-Files)",
        1: "'The truth is out there, but so are lies.' — Dana Scully (The X-Files)",
        2: "'A lie, Mr. Mulder, is most convincingly hidden between two truths.' — Deep Throat (The X-Files)",
        3: "'You just made the worst mistake of your life, Agent Mulder.' — Cmdr. Henderson (The X-Files)",
    }

    const boardEl = document.getElementById("sudokuBoard")
    const archiveBackdrop = document.getElementById("archiveBackdrop")
    const clearanceEl = document.getElementById("clearanceVal")
    const mistakesEl = document.getElementById("mistakesVal")
    const timerEl = document.getElementById("timerVal")
    const archiveNoteEl = document.getElementById("archiveStatusNote")
    const caseEyebrowEl = document.getElementById("caseEyebrow")
    const frameCaseCodeEl = document.getElementById("frameCaseCode")
    const caseLogTagEl = document.getElementById("caseLogTag")
    const dossierStampEl = document.getElementById("dossierStamp")
    const boardWrapEl = document.querySelector(".board-wrap")
    const dossierFooterEl = document.querySelector(".dossier-footer")
    const newGameBtn = document.getElementById("newGameBtn")
    const undoBtn = document.getElementById("undoBtn")
    const eraseBtn = document.getElementById("eraseBtn")
    const notesBtn = document.getElementById("notesBtn")
    const notesLabel = document.getElementById("notesLabel")
    const hintBtn = document.getElementById("hintBtn")
    const hintLabel = document.getElementById("hintLabel")
    const bgmAudio = document.getElementById("bgmAudio")
    const bgmBtn = document.getElementById("bgmToggleBtn")
    const sfxBtn = document.getElementById("sfxToggleBtn")
    const numpadEl = document.getElementById("numpad")
    const diffBtns = Array.from(document.querySelectorAll(".diff-btn"))
    const numBtns = Array.from(document.querySelectorAll(".num-btn"))

    const statusOverlay = document.getElementById("statusOverlay")
    const overlayBadge = document.getElementById("overlayBadge")
    const overlayTitle = document.getElementById("overlayTitle")
    const overlayText = document.getElementById("overlayText")
    const overlayActionBtn = document.getElementById("overlayActionBtn")

    let difficulty = "easy"
    let activeCaseIndex = 0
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
    let sfxEnabled = true
    let bgmPlaying = false
    let bgmTimer = null
    let bgmStep = 0
    let audioCtx = null

    function ensureAudio() {
        const AudioCtor = window.AudioContext || window.webkitAudioContext
        if (!AudioCtor) return null
        if (!audioCtx) audioCtx = new AudioCtor()
        if (audioCtx.state === "suspended") audioCtx.resume().catch(() => { })
        return audioCtx
    }

    function playRawTone(freq, duration = 0.09, type = "triangle", gainVal = 0.03) {
        const ctx = ensureAudio()
        if (!ctx) return

        const now = ctx.currentTime
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = type
        osc.frequency.setValueAtTime(freq, now)
        gain.gain.setValueAtTime(0.0001, now)
        gain.gain.linearRampToValueAtTime(gainVal, now + 0.012)
        gain.gain.exponentialRampToValueAtTime(0.0005, now + duration)
        osc.connect(gain).connect(ctx.destination)
        osc.start(now)
        osc.stop(now + duration + 0.015)
    }

    function playSfx(freq, duration = 0.09, type = "triangle", gainVal = 0.03) {
        if (!sfxEnabled) return
        playRawTone(freq, duration, type, gainVal)
    }

    function playWinFanfare() {
        if (!sfxEnabled) return;
        [329.63, 440.0, 523.25, 659.25].forEach((f, idx) => {
            setTimeout(() => playRawTone(f, 0.2, "sine", 0.032), idx * 120)
        })
    }

    /* Eerie 90s Paranoid Sci-Fi Synth Loop (Independent of SFX) */
    const CIPHER_MELODY = [
        329.63, 0, 440.0, 493.88, 523.25, 0, 493.88, 440.0,
        392.0, 0, 440.0, 493.88, 440.0, 0, 329.63, 0,
        329.63, 0, 440.0, 523.25, 659.25, 0, 587.33, 523.25,
        493.88, 440.0, 392.0, 0, 329.63, 0, 293.66, 0,
    ]

    const CIPHER_BASS = [
        110.0, 0, 0, 0, 130.81, 0, 0, 0,
        98.0, 0, 0, 0, 82.41, 0, 0, 0,
        110.0, 0, 0, 0, 130.81, 0, 0, 0,
        98.0, 0, 82.41, 0, 73.42, 0, 82.41, 0,
    ]

    function tickCipherBgm() {
        if (!bgmPlaying) return
        const idx = bgmStep % CIPHER_MELODY.length
        const lead = CIPHER_MELODY[idx]
        const bass = CIPHER_BASS[idx]

        if (lead) playRawTone(lead, 0.28, "sine", 0.025)
        if (bass) playRawTone(bass, 0.36, "triangle", 0.03)
        bgmStep += 1
    }

    function stopSynthBgm() {
        clearInterval(bgmTimer)
        bgmTimer = null
    }

    function setCipherBgm(play) {
        bgmPlaying = play
        stopSynthBgm()

        if (bgmBtn) {
            bgmBtn.classList.toggle("is-playing", bgmPlaying)
            bgmBtn.setAttribute("aria-pressed", String(bgmPlaying))
            bgmBtn.textContent = bgmPlaying ? "BGM: ON" : "BGM: OFF"
        }

        if (!bgmPlaying) {
            if (bgmAudio) {
                bgmAudio.pause()
            }
            return
        }

        const startSynthFallback = () => {
            if (!bgmPlaying || bgmTimer) return
            tickCipherBgm()
            bgmTimer = setInterval(tickCipherBgm, 255)
        }

        if (bgmAudio && bgmAudio.getAttribute("src")) {
            bgmAudio.volume = 0.24
            bgmAudio.play().catch(() => {
                startSynthFallback()
            })
        } else {
            startSynthFallback()
        }
    }

    function applyCaseDossier(level, rotate = false) {
        const pool = CASE_DOSSIERS[level] || CASE_DOSSIERS.easy
        if (rotate) {
            activeCaseIndex = (activeCaseIndex + 1) % pool.length
        } else {
            activeCaseIndex = activeCaseIndex % pool.length
        }
        const entry = pool[activeCaseIndex]

        if (caseEyebrowEl) {
            caseEyebrowEl.textContent = `🛸 ${entry.code} · ${entry.subtitle} · 👽`
        }
        if (frameCaseCodeEl) {
            frameCaseCodeEl.textContent = entry.code
        }
        if (dossierStampEl) {
            dossierStampEl.textContent =
                level === "hard" ? "TOP SECRET // MAJESTIC" : "CLASSIFIED // EYES ONLY"
        }
    }

    function triggerSignalSpike() {
        if (boardWrapEl) {
            boardWrapEl.classList.remove("is-signal-spike")
            void boardWrapEl.offsetWidth
            boardWrapEl.classList.add("is-signal-spike")
            setTimeout(() => boardWrapEl.classList.remove("is-signal-spike"), 580)
        }

        if (dossierFooterEl) {
            dossierFooterEl.classList.remove("is-signal-spike")
            void dossierFooterEl.offsetWidth
            dossierFooterEl.classList.add("is-signal-spike")
            setTimeout(() => dossierFooterEl.classList.remove("is-signal-spike"), 300)
        }

        if (caseLogTagEl) {
            caseLogTagEl.textContent = "CASE LOG // ANOMALY SPIKE DETECTED"
        }
    }

    /* Level & Mistake Theme Hooks */
    function syncThemeState() {
        const clampedMistakes = Math.min(mistakes, 3)
        document.body.dataset.level = difficulty
        document.body.dataset.mistakes = String(clampedMistakes)

        if (clearanceEl) {
            clearanceEl.textContent = CLEARANCE_LABELS[difficulty] || difficulty.toUpperCase()
        }
        if (archiveNoteEl) {
            archiveNoteEl.textContent =
                ARCHIVE_NOTES[clampedMistakes] || ARCHIVE_NOTES[0]
        }
        if (caseLogTagEl && !gameOver && clampedMistakes === 0) {
            caseLogTagEl.textContent = "CASE LOG // MISTAKE INTERCEPT"
        }

        const chosenWall =
            WALLPAPER_BY_MISTAKES[clampedMistakes] || WALLPAPER_BY_LEVEL[difficulty]
        if (archiveBackdrop) {
            archiveBackdrop.style.backgroundImage = chosenWall
                ? `url("${chosenWall}")`
                : "none"
        }
    }

    /* Sudoku Generator & Solver */
    function createEmptyMatrix(fillVal) {
        return Array.from({ length: 9 }, () => Array(9).fill(fillVal))
    }

    function shuffle(arr) {
        const copy = arr.slice()
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]]
        }
        return copy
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
    function formatTime(totalSec) {
        const mins = String(Math.floor(totalSec / 60)).padStart(2, "0")
        const secs = String(totalSec % 60).padStart(2, "0")
        return `${mins}:${secs}`
    }

    function startTimer() {
        clearInterval(timerId)
        timerId = setInterval(() => {
            if (gameOver) return
            seconds += 1
            timerEl.textContent = formatTime(seconds)
        }, 1000)
    }

    function pushSnapshot() {
        history.push({
            grid: grid.map((row) => row.slice()),
            notes: notes.map((row) => row.map((set) => new Set(set))),
        })
        if (history.length > 60) history.shift()
    }

    function startNewGame({ rotateCase = false } = {}) {
        const { solved, puzzle } = generatePuzzle(DIFFICULTY_CLUES[difficulty])
        solution = solved
        grid = puzzle.map((row) => row.slice())
        given = puzzle.map((row) => row.map((val) => val !== 0))
        notes = Array.from({ length: 9 }, () =>
            Array.from({ length: 9 }, () => new Set()),
        )
        history = []
        mistakes = 0
        hintsLeft = 3
        seconds = 0
        gameOver = false
        selected = { r: 0, c: 0 }

        statusOverlay.classList.add("is-hidden")
        statusOverlay.classList.remove("is-loss")
        timerEl.textContent = "00:00"
        applyCaseDossier(difficulty, rotateCase)
        syncThemeState()
        updateHud()
        renderBoard()
        startTimer()
    }

    function updateHud() {
        mistakesEl.textContent = `${mistakes} / 3`
        hintLabel.textContent = `REVEAL (${hintsLeft})`
        notesBtn.classList.toggle("is-active", notesMode)
        notesBtn.setAttribute("aria-pressed", String(notesMode))
        notesLabel.textContent = notesMode ? "NOTES: ON" : "NOTES: OFF"

        const counts = Array(10).fill(0)
        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                const val = grid[r][c]
                if (val >= 1 && val <= 9 && val === solution[r][c]) {
                    counts[val]++
                }
            }
        }
        numBtns.forEach((btn) => {
            const n = Number(btn.dataset.num)
            const isDone = counts[n] >= 9
            btn.classList.toggle("is-complete", isDone)
            btn.setAttribute("aria-label", isDone ? `${n} verified on grid` : `Enter ${n}`)
        })
    }

    function renderBoard() {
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
                        slot.textContent = notes[r][c].has(n) ? String(n) : ""
                        nGrid.appendChild(slot)
                    }
                    cell.appendChild(nGrid)
                }

                cell.addEventListener("click", () => {
                    selected = { r, c }
                    playSfx(392, 0.04, "triangle", 0.018)
                    renderBoard()
                })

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

    function showCaseSummary({ won, elapsedText, mistakesCount, maxMistakes = 3 }) {
        if (!statusOverlay) return
        statusOverlay.classList.remove("is-hidden")
        statusOverlay.classList.toggle("is-loss", !won)

        if (overlayBadge) {
            overlayBadge.textContent = won ? "FILE DECLASSIFIED" : "COVER BLOWN"
        }
        if (overlayTitle) {
            overlayTitle.textContent = won ? "TRUTH VERIFIED!" : "FILE BURNED"
        }
        if (overlayText) {
            overlayText.textContent = won
                ? `Solved ${CLEARANCE_LABELS[difficulty]} in ${elapsedText} with ${mistakesCount} mistake${mistakesCount === 1 ? "" : "s"}. The truth is in the grid.`
                : `${mistakesCount}/${maxMistakes} anomalies compromised the case file in ${elapsedText}. Open a fresh dossier to try again.`
        }
        if (overlayActionBtn) {
            overlayActionBtn.textContent = won ? "▶ NEXT CASE" : "↻ RETRY DOSSIER"
        }
        if (caseLogTagEl) {
            caseLogTagEl.textContent = won
                ? "CASE LOG // TRANSMISSION VERIFIED"
                : "CASE LOG // CONTAINMENT BREACHED"
        }
    }

    function checkEndState() {
        if (mistakes >= 3) {
            gameOver = true
            clearInterval(timerId)
            showCaseSummary({
                won: false,
                elapsedText: formatTime(seconds),
                mistakesCount: mistakes,
                maxMistakes: 3,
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
        clearInterval(timerId)
        showCaseSummary({
            won: true,
            elapsedText: formatTime(seconds),
            mistakesCount: mistakes,
            maxMistakes: 3,
        })
        playWinFanfare()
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
            playSfx(659.25, 0.08, "triangle", 0.028)
        } else {
            mistakes += 1
            syncThemeState()
            triggerSignalSpike()
            playSfx(174.61, 0.18, "sawtooth", 0.03)
        }

        updateHud()
        renderBoard()
        checkEndState()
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

    function handleUndo() {
        if (gameOver || history.length === 0) return
        const prev = history.pop()
        grid = prev.grid
        notes = prev.notes
        playSfx(440, 0.06, "triangle", 0.02)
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
    diffBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            difficulty = btn.dataset.diff
            diffBtns.forEach((b) => b.classList.toggle("is-active", b === btn))
            playSfx(523.25, 0.06, "triangle", 0.024)
            startNewGame({ rotateCase: false })
        })
    })

    numpadEl.addEventListener("click", (e) => {
        const btn = e.target.closest(".num-btn")
        if (!btn) return
        handleNumberInput(Number(btn.dataset.num))
    })

    newGameBtn.addEventListener("click", () => {
        playSfx(523.25, 0.07, "triangle", 0.024)
        startNewGame({ rotateCase: true })
    })

    overlayActionBtn.addEventListener("click", () => {
        playSfx(523.25, 0.07, "triangle", 0.024)
        startNewGame({ rotateCase: true })
    })

    undoBtn.addEventListener("click", handleUndo)
    eraseBtn.addEventListener("click", handleErase)
    hintBtn.addEventListener("click", handleHint)

    notesBtn.addEventListener("click", () => {
        notesMode = !notesMode
        playSfx(notesMode ? 659.25 : 440, 0.06, "triangle", 0.022)
        updateHud()
    })

    if (bgmBtn) {
        bgmBtn.addEventListener("click", () => {
            setCipherBgm(!bgmPlaying)
        })
    }

    sfxBtn.addEventListener("click", () => {
        sfxEnabled = !sfxEnabled
        sfxBtn.classList.toggle("is-on", sfxEnabled)
        sfxBtn.setAttribute("aria-pressed", String(sfxEnabled))
        sfxBtn.textContent = sfxEnabled ? "SFX: ON" : "SFX: OFF"
        if (sfxEnabled) playRawTone(659.25, 0.07, "triangle", 0.024)
    })

    document.addEventListener("keydown", (e) => {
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
        } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
            e.preventDefault()
            handleUndo()
        } else if (e.key === "ArrowUp") {
            e.preventDefault()
            selected.r = (selected.r + 8) % 9
            renderBoard()
        } else if (e.key === "ArrowDown") {
            e.preventDefault()
            selected.r = (selected.r + 1) % 9
            renderBoard()
        } else if (e.key === "ArrowLeft") {
            e.preventDefault()
            selected.c = (selected.c + 8) % 9
            renderBoard()
        } else if (e.key === "ArrowRight") {
            e.preventDefault()
            selected.c = (selected.c + 1) % 9
            renderBoard()
        }
    })

    startNewGame({ rotateCase: false })
})()

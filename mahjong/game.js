(() => {
    "use strict"

    const { t, getLang, setLang, applyTranslations } = window.RetroMahjongI18n

    // --- 90s Retro Hardware Tile Definitions (18 unique designs = 72 tiles / 36 pairs) ---
    const TILE_DEFS = [
        { id: "floppy", code: "3.5\"", accent: "#38bdf8", svg: `<rect x="6" y="5" width="20" height="22" rx="2" fill="#1e293b" stroke="#38bdf8" stroke-width="1.8"/><rect x="10" y="5" width="12" height="7" fill="#94a3b8"/><rect x="9" y="16" width="14" height="9" rx="1" fill="#f8fafc"/><line x1="11" y1="19" x2="21" y2="19" stroke="#38bdf8" stroke-width="1.5"/>` },
        { id: "crt", code: "CRT", accent: "#4ade80", svg: `<rect x="5" y="6" width="22" height="16" rx="2" fill="#1e293b" stroke="#4ade80" stroke-width="1.8"/><rect x="8" y="9" width="16" height="10" fill="#052e16"/><polyline points="10,15 13,12 16,16 21,11" fill="none" stroke="#4ade80" stroke-width="1.6"/><rect x="11" y="23" width="10" height="3" fill="#64748b"/>` },
        { id: "cpu", code: "486", accent: "#facc15", svg: `<rect x="9" y="9" width="14" height="14" rx="1.5" fill="#1e293b" stroke="#facc15" stroke-width="1.8"/><rect x="12" y="12" width="8" height="8" fill="#facc15" opacity="0.25"/><path d="M12 5v4M16 5v4M20 5v4M12 23v4M16 23v4M20 23v4M5 12h4M5 16h4M5 20h4M23 12h4M23 16h4M23 20h4" stroke="#facc15" stroke-width="1.6"/>` },
        { id: "coffee", code: "JAVA", accent: "#fb923c", svg: `<path d="M8 12h12v9a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4v-9z" fill="#1e293b" stroke="#fb923c" stroke-width="1.8"/><path d="M20 14h3a2 2 0 0 1 0 4h-3" fill="none" stroke="#fb923c" stroke-width="1.8"/><path d="M11 8c0-2 2-2 2-4M15 8c0-2 2-2 2-4" fill="none" stroke="#fed7aa" stroke-width="1.5" stroke-linecap="round"/>` },
        { id: "server", code: "SRV", accent: "#a78bfa", svg: `<rect x="7" y="5" width="18" height="6" rx="1" fill="#1e293b" stroke="#a78bfa" stroke-width="1.6"/><rect x="7" y="13" width="18" height="6" rx="1" fill="#1e293b" stroke="#a78bfa" stroke-width="1.6"/><rect x="7" y="21" width="18" height="6" rx="1" fill="#1e293b" stroke="#a78bfa" stroke-width="1.6"/><circle cx="10" cy="8" r="1" fill="#4ade80"/><circle cx="10" cy="16" r="1" fill="#4ade80"/><circle cx="10" cy="24" r="1" fill="#f43f5e"/>` },
        { id: "cart", code: "ROM", accent: "#f472b6", svg: `<path d="M7 6h18v20H7z" fill="#1e293b" stroke="#f472b6" stroke-width="1.8"/><rect x="10" y="9" width="12" height="9" fill="#f472b6" opacity="0.3"/><path d="M10 22h12" stroke="#94a3b8" stroke-width="2" stroke-dasharray="2 2"/>` },
        { id: "mouse", code: "PS/2", accent: "#2dd4bf", svg: `<rect x="10" y="9" width="12" height="17" rx="6" fill="#1e293b" stroke="#2dd4bf" stroke-width="1.8"/><line x1="16" y1="9" x2="16" y2="16" stroke="#2dd4bf" stroke-width="1.5"/><line x1="10" y1="16" x2="22" y2="16" stroke="#2dd4bf" stroke-width="1.5"/><path d="M16 9c0-3-3-3-3-5" fill="none" stroke="#2dd4bf" stroke-width="1.5"/>` },
        { id: "modem", code: "56K", accent: "#f87171", svg: `<rect x="5" y="15" width="22" height="9" rx="2" fill="#1e293b" stroke="#f87171" stroke-width="1.8"/><circle cx="9" cy="19.5" r="1.2" fill="#4ade80"/><circle cx="13" cy="19.5" r="1.2" fill="#facc15"/><circle cx="17" cy="19.5" r="1.2" fill="#f87171"/><line x1="23" y1="15" x2="25" y2="7" stroke="#94a3b8" stroke-width="1.8" stroke-linecap="round"/>` },
        { id: "cdrom", code: "CD-R", accent: "#60a5fa", svg: `<circle cx="16" cy="16" r="10" fill="#1e293b" stroke="#60a5fa" stroke-width="1.8"/><circle cx="16" cy="16" r="3" fill="#0f172a" stroke="#60a5fa" stroke-width="1.4"/><path d="M16 6a10 10 0 0 1 8.6 5" fill="none" stroke="#e0f2fe" stroke-width="1.6"/>` },
        { id: "keyboard", code: "AT-K", accent: "#c084fc", svg: `<rect x="4" y="10" width="24" height="13" rx="2" fill="#1e293b" stroke="#c084fc" stroke-width="1.8"/><path d="M7 14h2M11 14h2M15 14h2M19 14h2M23 14h2M7 17h3M12 17h3M17 17h3M22 17h3M10 20h12" stroke="#e9d5ff" stroke-width="1.6" stroke-linecap="round"/>` },
        { id: "ram", code: "SIMM", accent: "#34d399", svg: `<rect x="5" y="11" width="22" height="10" rx="1" fill="#064e3b" stroke="#34d399" stroke-width="1.8"/><rect x="8" y="13" width="3" height="5" fill="#1e293b"/><rect x="13" y="13" width="3" height="5" fill="#1e293b"/><rect x="18" y="13" width="3" height="5" fill="#1e293b"/><path d="M7 22h18" stroke="#facc15" stroke-width="2" stroke-dasharray="1.5 1.5"/>` },
        { id: "battery", code: "CMOS", accent: "#fbbf24", svg: `<circle cx="16" cy="16" r="9" fill="#334155" stroke="#fbbf24" stroke-width="1.8"/><path d="M16 11v6M13 14h6M13 20h6" stroke="#fbbf24" stroke-width="1.8" stroke-linecap="round"/>` },
        { id: "cable", code: "DB-9", accent: "#38bdf8", svg: `<polygon points="7,11 25,11 23,21 9,21" fill="#1e293b" stroke="#38bdf8" stroke-width="1.8"/><circle cx="11" cy="14.5" r="1" fill="#facc15"/><circle cx="16" cy="14.5" r="1" fill="#facc15"/><circle cx="21" cy="14.5" r="1" fill="#facc15"/><circle cx="13.5" cy="18" r="1" fill="#facc15"/><circle cx="18.5" cy="18" r="1" fill="#facc15"/>` },
        { id: "gamepad", code: "PAD", accent: "#fb7185", svg: `<rect x="5" y="11" width="22" height="11" rx="4" fill="#1e293b" stroke="#fb7185" stroke-width="1.8"/><path d="M10 14v5M7.5 16.5h5" stroke="#f8fafc" stroke-width="1.6"/><circle cx="20" cy="17.5" r="1.3" fill="#fb7185"/><circle cx="23" cy="15.5" r="1.3" fill="#fb7185"/>` },
        { id: "pager", code: "BEEP", accent: "#a3e635", svg: `<rect x="6" y="9" width="20" height="14" rx="2.5" fill="#1e293b" stroke="#a3e635" stroke-width="1.8"/><rect x="9" y="12" width="14" height="6" fill="#1a2e05"/><circle cx="11" cy="20.5" r="1" fill="#a3e635"/><circle cx="16" cy="20.5" r="1" fill="#a3e635"/>` },
        { id: "walkman", code: "TAPE", accent: "#818cf8", svg: `<rect x="7" y="6" width="18" height="20" rx="2" fill="#1e293b" stroke="#818cf8" stroke-width="1.8"/><rect x="10" y="10" width="12" height="9" fill="#0f172a" stroke="#818cf8" stroke-width="1.2"/><circle cx="13.5" cy="14.5" r="1.8" fill="#e0e7ff"/><circle cx="18.5" cy="14.5" r="1.8" fill="#e0e7ff"/>` },
        { id: "hdd", code: "HDD", accent: "#94a3b8", svg: `<rect x="7" y="5" width="18" height="22" rx="2" fill="#1e293b" stroke="#94a3b8" stroke-width="1.8"/><circle cx="16" cy="14" r="5" fill="none" stroke="#38bdf8" stroke-width="1.5"/><path d="M16 14l4 7" stroke="#facc15" stroke-width="1.8" stroke-linecap="round"/>` },
        { id: "folder", code: "C:\\", accent: "#fcd34d", svg: `<path d="M5 9h8l2 3h12v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V9z" fill="#1e293b" stroke="#fcd34d" stroke-width="1.8"/>` }
    ]

    // --- Classic Layered Pyramid Coordinates (72 tiles = 36 pairs) ---
    function buildClassicLayout() {
        const coords = []
        // Layer 0 (Bottom): 8 cols x 6 rows = 48 tiles
        for (let r = 0; r < 6; r++) {
            for (let c = 0; c < 8; c++) {
                coords.push({ x: c * 2, y: r * 2, z: 0 })
            }
        }
        // Layer 1: 4 cols x 4 rows centered = 16 tiles
        for (let r = 0; r < 4; r++) {
            for (let c = 0; c < 4; c++) {
                coords.push({ x: (c + 2) * 2, y: (r + 1) * 2, z: 1 })
            }
        }
        // Layer 2: 2 cols x 3 rows centered = 6 tiles
        for (let r = 0; r < 3; r++) {
            for (let c = 0; c < 2; c++) {
                coords.push({ x: (c + 3) * 2, y: r * 2 + 3, z: 2 })
            }
        }
        // Layer 3 (Apex): 2 side-by-side capstone tiles = 2 tiles
        coords.push({ x: 6, y: 5, z: 3 })
        coords.push({ x: 8, y: 5, z: 3 })

        return coords
    }

    // --- Retro Web Audio Synth (BGM + SFX) ---
    class ArcadeAudio {
        constructor() {
            this.ctx = null
            this.bgmEnabled = localStorage.getItem("arcade_bgm") !== "off"
            this.sfxEnabled = localStorage.getItem("arcade_sfx") !== "off"
            this.bgmTimer = null
            this.step = 0
            this.unlocked = false
        }

        init() {
            if (!this.ctx) {
                const AudioCtx = window.AudioContext || window.webkitAudioContext
                if (AudioCtx) this.ctx = new AudioCtx()
            }
            if (this.ctx && this.ctx.state === "suspended") {
                this.ctx.resume()
            }
            this.unlocked = true
            if (this.bgmEnabled && !this.bgmTimer) {
                this.startBgm()
            }
        }

        playTone(freq, duration = 0.08, type = "square", gainVal = 0.05, delay = 0) {
            if (!this.sfxEnabled || !this.ctx) return
            const now = this.ctx.currentTime + delay
            const osc = this.ctx.createOscillator()
            const gain = this.ctx.createGain()
            osc.type = type
            osc.frequency.setValueAtTime(freq, now)
            gain.gain.setValueAtTime(gainVal, now)
            gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)
            osc.connect(gain)
            gain.connect(this.ctx.destination)
            osc.start(now)
            osc.stop(now + duration)
        }

        sfxSelect() { this.playTone(520, 0.06, "square", 0.04) }
        sfxBlocked() { this.playTone(150, 0.10, "sawtooth", 0.04) }
        sfxMatch() {
            this.playTone(587.33, 0.07, "square", 0.05, 0)
            this.playTone(880.00, 0.12, "square", 0.05, 0.06)
        }
        sfxUndo() {
            this.playTone(440, 0.06, "triangle", 0.05, 0)
            this.playTone(330, 0.08, "triangle", 0.05, 0.05)
        }
        sfxWin() {
            [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
                this.playTone(f, 0.14, "square", 0.05, i * 0.09)
            })
        }

        startBgm() {
            if (this.bgmTimer || !this.bgmEnabled) return
            const seq = [
                261.63, 329.63, 392.00, 493.88,
                220.00, 261.63, 329.63, 392.00,
                174.61, 220.00, 261.63, 349.23,
                196.00, 246.94, 293.66, 392.00
            ]
            this.bgmTimer = setInterval(() => {
                if (!this.bgmEnabled || !this.ctx || this.ctx.state !== "running") return
                const freq = seq[this.step % seq.length]
                this.step++
                const now = this.ctx.currentTime
                const osc = this.ctx.createOscillator()
                const gain = this.ctx.createGain()
                osc.type = "triangle"
                osc.frequency.setValueAtTime(freq, now)
                gain.gain.setValueAtTime(0.022, now)
                gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24)
                osc.connect(gain)
                gain.connect(this.ctx.destination)
                osc.start(now)
                osc.stop(now + 0.25)
            }, 280)
        }
        stopBgm() {
            if (this.bgmTimer) {
                clearInterval(this.bgmTimer)
                this.bgmTimer = null
            }
        }
        toggleBgm() {
            this.init()
            this.bgmEnabled = !this.bgmEnabled
            localStorage.setItem("arcade_bgm", this.bgmEnabled ? "on" : "off")
            if (this.bgmEnabled) this.startBgm()
            else this.stopBgm()
            return this.bgmEnabled
        }
        toggleSfx() {
            this.init()
            this.sfxEnabled = !this.sfxEnabled
            localStorage.setItem("arcade_sfx", this.sfxEnabled ? "on" : "off")
            if (this.sfxEnabled) this.sfxSelect()
            return this.sfxEnabled
        }
    }
    // --- Mahjong Rules & Solvable Generator ---
    function isTileFree(tile, activeTiles) {
        if (tile.removed) return false
        let blockedLeft = false
        let blockedRight = false
        for (const other of activeTiles) {
            if (other.id === tile.id || other.removed) continue
            if (other.z === tile.z + 1) {
                const overlapX = Math.abs(other.x - tile.x) < 2
                const overlapY = Math.abs(other.y - tile.y) < 2
                if (overlapX && overlapY) return false
            }
            if (other.z === tile.z && Math.abs(other.y - tile.y) < 2) {
                if (other.x === tile.x - 2) blockedLeft = true
                if (other.x === tile.x + 2) blockedRight = true
            }
        }
        return !(blockedLeft && blockedRight)
    }
    function shuffleArray(arr) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]]
        }
        return arr
    }
    function generateSolvableTiles() {
        const layout = buildClassicLayout()
        const pairPool = []
        TILE_DEFS.forEach((def) => {
            pairPool.push(def, def)
        })
        shuffleArray(pairPool)
        for (let attempt = 0; attempt < 40; attempt++) {
            const simTiles = layout.map((pos, idx) => ({
                id: idx,
                x: pos.x,
                y: pos.y,
                z: pos.z,
                removed: false,
                def: null
            }))
            const removalOrder = []
            let failed = false
            while (removalOrder.length < simTiles.length) {
                const freeTiles = simTiles.filter((t) => isTileFree(t, simTiles))
                if (freeTiles.length < 2) {
                    failed = true
                    break
                }
                shuffleArray(freeTiles)
                const a = freeTiles[0]
                const b = freeTiles[1]
                a.removed = true
                b.removed = true
                removalOrder.push([a.id, b.id])
            }
            if (!failed) {
                const finalTiles = layout.map((pos, idx) => ({
                    id: idx,
                    x: pos.x,
                    y: pos.y,
                    z: pos.z,
                    removed: false,
                    def: null
                }))
                removalOrder.forEach(([idA, idB], pairIdx) => {
                    const chosenDef = pairPool[pairIdx]
                    finalTiles[idA].def = chosenDef
                    finalTiles[idB].def = chosenDef
                })
                return finalTiles
            }
        }
        return layout.map((pos, idx) => ({
            id: idx,
            x: pos.x,
            y: pos.y,
            z: pos.z,
            removed: false,
            def: pairPool[Math.floor(idx / 2)]
        }))
    }
    // --- Main Game Controller ---
    const audio = new ArcadeAudio()
    const state = {
        tiles: [],
        selectedId: null,
        hintIds: [],
        history: [],
        moves: 0,
        seconds: 0,
        timerHandle: null,
        gameOver: false
    }

    const boardEl = document.getElementById("mahjong-board")
    const pairsEl = document.getElementById("stat-pairs")
    const freePairsEl = document.getElementById("stat-free-pairs")
    const movesEl = document.getElementById("stat-moves")
    const timerEl = document.getElementById("stat-timer")
    const toastEl = document.getElementById("status-toast")
    const winModalEl = document.getElementById("win-modal")
    const winStatsEl = document.getElementById("win-stats-summary")
    const winRankEl = document.getElementById("win-rank-badge")

    const btnUndo = document.getElementById("btn-undo")
    const btnHint = document.getElementById("btn-hint")
    const btnShuffle = document.getElementById("btn-shuffle")
    const btnNew = document.getElementById("btn-new")
    const btnModalNew = document.getElementById("btn-modal-new")
    const btnBgm = document.getElementById("btn-bgm")
    const btnSfx = document.getElementById("btn-sfx")
    const btnLang = document.getElementById("btn-lang")

    function showToast(msgKey) {
        if (!toastEl) return
        toastEl.textContent = t(msgKey)
        toastEl.classList.add("visible")
        clearTimeout(toastEl._hideTimer)
        toastEl._hideTimer = setTimeout(() => {
            toastEl.classList.remove("visible")
        }, 2200)
    }

    function formatTime(sec) {
        const m = String(Math.floor(sec / 60)).padStart(2, "0")
        const s = String(sec % 60).padStart(2, "0")
        return m + ":" + s
    }

    function startTimer() {
        clearInterval(state.timerHandle)
        state.timerHandle = setInterval(() => {
            if (!state.gameOver) {
                state.seconds++
                timerEl.textContent = formatTime(state.seconds)
            }
        }, 1000)
    }

    function findAvailableMatches() {
        const free = state.tiles.filter((tile) => isTileFree(tile, state.tiles))
        const matches = []
        for (let i = 0; i < free.length; i++) {
            for (let j = i + 1; j < free.length; j++) {
                if (free[i].def.id === free[j].def.id) {
                    matches.push([free[i], free[j]])
                }
            }
        }
        return matches
    }

    function updateAudioButtons() {
        btnBgm.classList.toggle("active", audio.bgmEnabled)
        btnBgm.setAttribute("aria-pressed", String(audio.bgmEnabled))
        btnBgm.textContent = audio.bgmEnabled ? t("bgmOn") : t("bgmOff")

        btnSfx.classList.toggle("active", audio.sfxEnabled)
        btnSfx.setAttribute("aria-pressed", String(audio.sfxEnabled))
        btnSfx.textContent = audio.sfxEnabled ? t("sfxOn") : t("sfxOff")
    }

    function renderBoard() {
        boardEl.innerHTML = ""
        const remainingTiles = state.tiles.filter((tile) => !tile.removed)
        const availableMatches = findAvailableMatches()

        pairsEl.textContent = (remainingTiles.length / 2) + " / 36"
        freePairsEl.textContent = String(availableMatches.length)
        movesEl.textContent = String(state.moves)
        btnUndo.disabled = state.history.length === 0

        const sorted = [...remainingTiles].sort((a, b) => (a.z - b.z) || (a.y - b.y) || (a.x - b.x))

        for (const tile of sorted) {
            const free = isTileFree(tile, state.tiles)
            const el = document.createElement("button")
            el.type = "button"
            el.className = "mj-tile"
            if (!free) el.classList.add("blocked")
            if (state.selectedId === tile.id) el.classList.add("selected")
            if (state.hintIds.includes(tile.id)) el.classList.add("hinted")

            el.style.setProperty("--gx", tile.x)
            el.style.setProperty("--gy", tile.y)
            el.style.setProperty("--gz", tile.z)
            el.style.setProperty("--tile-accent", tile.def.accent)
            el.style.zIndex = String(tile.z * 100 + tile.y * 5 + tile.x)

            const label = t("tiles." + tile.def.id)
            const statusText = free ? t("free") : t("locked")
            el.setAttribute("aria-label", label + " (" + statusText + ")")

            el.innerHTML =
                '<span class="mj-tile-code">' + tile.def.code + '</span>' +
                '<svg viewBox="0 0 32 32" class="mj-tile-svg" aria-hidden="true">' + tile.def.svg + '</svg>' +
                '<span class="mj-tile-name">' + label + '</span>'

            el.addEventListener("click", () => handleTileClick(tile))
            boardEl.appendChild(el)
        }

        if (remainingTiles.length === 0 && !state.gameOver) {
            handleWin()
        } else if (remainingTiles.length > 0 && availableMatches.length === 0) {
            showToast("noMoves")
        }
    }

    function handleTileClick(tile) {
        audio.init()
        if (state.gameOver) return

        if (!isTileFree(tile, state.tiles)) {
            audio.sfxBlocked()
            showToast("tileBlocked")
            return
        }
        state.hintIds = []
        if (state.selectedId === tile.id) {
            state.selectedId = null
            audio.sfxSelect()
            renderBoard()
            return
        }
        if (state.selectedId === null) {
            state.selectedId = tile.id
            audio.sfxSelect()
            renderBoard()
            return
        }
        const firstTile = state.tiles.find((t) => t.id === state.selectedId)
        if (firstTile && firstTile.def.id === tile.def.id) {
            firstTile.removed = true
            tile.removed = true
            state.history.push([firstTile.id, tile.id])
            state.selectedId = null
            state.moves++
            audio.sfxMatch()
            renderBoard()
        } else {
            state.selectedId = tile.id
            audio.sfxSelect()
            renderBoard()
        }
    }
    function handleUndo() {
        audio.init()
        if (state.history.length === 0 || state.gameOver) return
        const [idA, idB] = state.history.pop()
        const tileA = state.tiles.find((t) => t.id === idA)
        const tileB = state.tiles.find((t) => t.id === idB)
        if (tileA) tileA.removed = false
        if (tileB) tileB.removed = false
        state.selectedId = null
        state.hintIds = []
        state.moves++
        audio.sfxUndo()
        renderBoard()
    }

    function handleHint() {
        audio.init()
        if (state.gameOver) return
        const matches = findAvailableMatches()
        if (matches.length === 0) {
            audio.sfxBlocked()
            showToast("noMoves")
            return
        }
        const [a, b] = matches[0]
        state.selectedId = null
        state.hintIds = [a.id, b.id]
        audio.sfxSelect()
        renderBoard()
    }

    function handleShuffleRemaining() {
        audio.init()
        if (state.gameOver) return
        const active = state.tiles.filter((t) => !t.removed)
        if (active.length < 2) return

        const pairDefs = []
        const counts = {}
        active.forEach((tile) => {
            counts[tile.def.id] = (counts[tile.def.id] || 0) + 1
            if (counts[tile.def.id] % 2 === 0) {
                pairDefs.push(tile.def)
            }
        })
        shuffleArray(pairDefs)

        for (let attempt = 0; attempt < 30; attempt++) {
            const sim = active.map((t) => ({ ...t, removed: false }))
            const order = []
            let failed = false

            while (order.length < sim.length) {
                const free = sim.filter((t) => isTileFree(t, sim))
                if (free.length < 2) {
                    failed = true
                    break
                }
                shuffleArray(free)
                free[0].removed = true
                free[1].removed = true
                order.push([free[0].id, free[1].id])
            }

            if (!failed) {
                order.forEach(([idA, idB], idx) => {
                    const def = pairDefs[idx]
                    state.tiles.find((t) => t.id === idA).def = def
                    state.tiles.find((t) => t.id === idB).def = def
                })
                break
            }
        }

        state.selectedId = null
        state.hintIds = []
        state.moves++
        audio.sfxUndo()
        showToast("shuffled")
        renderBoard()
    }

    function getRankKey(seconds) {
        if (seconds <= 150) return "rankS"
        if (seconds <= 270) return "rankA"
        return "rankB"
    }

    function handleWin() {
        state.gameOver = true
        clearInterval(state.timerHandle)
        audio.sfxWin()

        const rankKey = getRankKey(state.seconds)
        winRankEl.textContent = t(rankKey)
        winStatsEl.textContent = t("winSummary", {
            time: formatTime(state.seconds),
            moves: state.moves
        })
        winModalEl.hidden = false
    }

    function startNewGame() {
        state.tiles = generateSolvableTiles()
        state.selectedId = null
        state.hintIds = []
        state.history = []
        state.moves = 0
        state.seconds = 0
        state.gameOver = false
        winModalEl.hidden = true
        timerEl.textContent = "00:00"
        renderBoard()
        startTimer()
    }

    // --- Event Listeners ---
    btnUndo.addEventListener("click", handleUndo)
    btnHint.addEventListener("click", handleHint)
    btnShuffle.addEventListener("click", handleShuffleRemaining)
    btnNew.addEventListener("click", () => {
        audio.init()
        audio.sfxSelect()
        startNewGame()
    })
    btnModalNew.addEventListener("click", () => {
        audio.init()
        audio.sfxSelect()
        startNewGame()
    })

    btnBgm.addEventListener("click", () => {
        audio.toggleBgm()
        updateAudioButtons()
    })

    btnSfx.addEventListener("click", () => {
        audio.toggleSfx()
        updateAudioButtons()
    })

    btnLang.addEventListener("click", () => {
        const next = getLang() === "ro" ? "en" : "ro"
        setLang(next)
        applyTranslations()
        updateAudioButtons()
        renderBoard()
    })
    window.addEventListener("pointerdown", () => {
        if (!audio.unlocked) audio.init()
    }, { once: true })
    applyTranslations()
    updateAudioButtons()
    startNewGame()
})()
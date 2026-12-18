(() => {
    "use strict"

    const I18N = window.MAHJONG_I18N
    const DIFFICULTIES = ["easy", "medium", "hard"]
    const INITIAL_HINTS = 3
    const INITIAL_SHUFFLES = 3

    // --- 18 Retro 90s Hardware Tile SVGs matching i18n.js keys ---
    const TILE_DEFS = [
        { id: "floppy", tag: "3.5\"", svg: '<rect x="6" y="4" width="20" height="24" rx="2" fill="#1e293b" stroke="#0284c7" stroke-width="1.8"/><rect x="10" y="4" width="12" height="8" fill="#cbd5e1"/><rect x="9" y="16" width="14" height="10" rx="1" fill="#f8fafc"/><line x1="11" y1="20" x2="21" y2="20" stroke="#0284c7" stroke-width="1.6"/>' },
        { id: "crt", tag: "CRT", svg: '<rect x="4" y="5" width="24" height="17" rx="2" fill="#1e293b" stroke="#16a34a" stroke-width="1.8"/><rect x="7" y="8" width="18" height="11" fill="#052e16"/><polyline points="9,15 13,11 17,16 22,10" fill="none" stroke="#4ade80" stroke-width="1.8"/><rect x="11" y="23" width="10" height="3" fill="#475569"/>' },
        { id: "cpu", tag: "P5-90", svg: '<rect x="9" y="9" width="14" height="14" rx="1.5" fill="#1e293b" stroke="#d97706" stroke-width="1.8"/><rect x="12" y="12" width="8" height="8" fill="#fbbf24" opacity="0.35"/><path d="M12 4v5M16 4v5M20 4v5M12 23v5M16 23v5M20 23v5M4 12h5M4 16h5M4 20h5M23 12h5M23 16h5M23 20h5" stroke="#d97706" stroke-width="1.7"/>' },
        { id: "coffee", tag: "JAVA", svg: '<path d="M7 12h13v9a4 4 0 0 1-4 4h-5a4 4 0 0 1-4-4v-9z" fill="#334155" stroke="#ea580c" stroke-width="1.8"/><path d="M20 14h3a2.5 2.5 0 0 1 0 5h-3" fill="none" stroke="#ea580c" stroke-width="1.8"/><path d="M11 8c0-2 2-2 2-4M15 8c0-2 2-2 2-4" fill="none" stroke="#ea580c" stroke-width="1.6" stroke-linecap="round"/>' },
        { id: "server", tag: "RACK", svg: '<rect x="6" y="4" width="20" height="7" rx="1.2" fill="#1e293b" stroke="#7c3aed" stroke-width="1.7"/><rect x="6" y="12.5" width="20" height="7" rx="1.2" fill="#1e293b" stroke="#7c3aed" stroke-width="1.7"/><rect x="6" y="21" width="20" height="7" rx="1.2" fill="#1e293b" stroke="#7c3aed" stroke-width="1.7"/><circle cx="10" cy="7.5" r="1.2" fill="#4ade80"/><circle cx="10" cy="16" r="1.2" fill="#4ade80"/><circle cx="10" cy="24.5" r="1.2" fill="#f43f5e"/>' },
        { id: "cart", tag: "ROM", svg: '<path d="M7 5h18v22H7z" fill="#1e293b" stroke="#db2777" stroke-width="1.8"/><rect x="10" y="8" width="12" height="10" fill="#f472b6" opacity="0.35"/><path d="M10 22h12" stroke="#94a3b8" stroke-width="2" stroke-dasharray="2 2"/>' },
        { id: "cable", tag: "DB-9", svg: '<polygon points="6,10 26,10 24,22 8,22" fill="#1e293b" stroke="#0284c7" stroke-width="1.8"/><circle cx="11" cy="14" r="1.1" fill="#fbbf24"/><circle cx="16" cy="14" r="1.1" fill="#fbbf24"/><circle cx="21" cy="14" r="1.1" fill="#fbbf24"/><circle cx="13.5" cy="18" r="1.1" fill="#fbbf24"/><circle cx="18.5" cy="18" r="1.1" fill="#fbbf24"/>' },
        { id: "modem", tag: "56K", svg: '<rect x="4" y="15" width="24" height="10" rx="2" fill="#1e293b" stroke="#e11d48" stroke-width="1.8"/><circle cx="9" cy="20" r="1.3" fill="#4ade80"/><circle cx="13.5" cy="20" r="1.3" fill="#fbbf24"/><circle cx="18" cy="20" r="1.3" fill="#f43f5e"/><line x1="24" y1="15" x2="26" y2="6" stroke="#475569" stroke-width="2" stroke-linecap="round"/>' },
        { id: "mouse", tag: "PS/2", svg: '<rect x="9" y="9" width="14" height="18" rx="7" fill="#1e293b" stroke="#0d9488" stroke-width="1.8"/><line x1="16" y1="9" x2="16" y2="16" stroke="#2dd4bf" stroke-width="1.6"/><line x1="9" y1="16" x2="23" y2="16" stroke="#2dd4bf" stroke-width="1.6"/><path d="M16 9c0-3-3-3-3-5" fill="none" stroke="#0d9488" stroke-width="1.6"/>' },
        { id: "ram", tag: "SIMM", svg: '<rect x="4" y="10" width="24" height="11" rx="1.2" fill="#064e3b" stroke="#059669" stroke-width="1.8"/><rect x="7" y="12.5" width="3.5" height="5.5" fill="#1e293b"/><rect x="12.5" y="12.5" width="3.5" height="5.5" fill="#1e293b"/><rect x="18" y="12.5" width="3.5" height="5.5" fill="#1e293b"/><path d="M6 23h20" stroke="#d97706" stroke-width="2.2" stroke-dasharray="1.8 1.5"/>' },
        { id: "cdrom", tag: "4X-CD", svg: '<circle cx="16" cy="16" r="11" fill="#1e293b" stroke="#2563eb" stroke-width="1.8"/><circle cx="16" cy="16" r="3.2" fill="#f8fafc" stroke="#2563eb" stroke-width="1.5"/><path d="M16 5a11 11 0 0 1 9.5 5.5" fill="none" stroke="#93c5fd" stroke-width="1.8"/>' },
        { id: "battery", tag: "CMOS", svg: '<circle cx="16" cy="16" r="10" fill="#334155" stroke="#d97706" stroke-width="1.8"/><path d="M16 10v6M13 13h6M13 20h6" stroke="#fbbf24" stroke-width="2" stroke-linecap="round"/>' },
        { id: "keyboard", tag: "AT-101", svg: '<rect x="3" y="9" width="26" height="14" rx="2" fill="#1e293b" stroke="#9333ea" stroke-width="1.8"/><path d="M6 13h2M10 13h2M14 13h2M18 13h2M22 13h4M6 16.5h3M11 16.5h3M16 16.5h3M21 16.5h4M9 20h14" stroke="#e9d5ff" stroke-width="1.7" stroke-linecap="round"/>' },
        { id: "tape", tag: "DAT", svg: '<rect x="5" y="8" width="22" height="16" rx="2" fill="#1e293b" stroke="#4f46e5" stroke-width="1.8"/><circle cx="11.5" cy="16" r="3" fill="#0f172a" stroke="#818cf8" stroke-width="1.5"/><circle cx="20.5" cy="16" r="3" fill="#0f172a" stroke="#818cf8" stroke-width="1.5"/><line x1="11.5" y1="13" x2="20.5" y2="13" stroke="#818cf8" stroke-width="1.3"/>' },
        { id: "power", tag: "AT-PSU", svg: '<rect x="5" y="6" width="22" height="20" rx="2" fill="#1e293b" stroke="#dc2626" stroke-width="1.8"/><circle cx="14" cy="16" r="6" fill="none" stroke="#94a3b8" stroke-width="1.6"/><path d="M14 10v12M8 16h12" stroke="#94a3b8" stroke-width="1.4"/><rect x="22" y="10" width="2.5" height="5" fill="#ef4444"/>' },
        { id: "speaker", tag: "TURBO", svg: '<rect x="8" y="4" width="16" height="24" rx="2" fill="#1e293b" stroke="#0891b2" stroke-width="1.8"/><circle cx="16" cy="10" r="2.2" fill="#38bdf8"/><circle cx="16" cy="20" r="4.5" fill="#0f172a" stroke="#38bdf8" stroke-width="1.6"/>' },
        { id: "zip", tag: "ZIP100", svg: '<rect x="6" y="4" width="20" height="24" rx="2" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="1.8"/><rect x="10" y="4" width="12" height="6" fill="#cbd5e1"/><rect x="9" y="14" width="14" height="10" rx="1" fill="#f8fafc"/><text x="16" y="21" text-anchor="middle" font-size="6" font-family="monospace" font-weight="bold" fill="#1d4ed8">ZIP</text>' },
        { id: "terminal", tag: "TTY", svg: '<rect x="5" y="6" width="22" height="18" rx="2" fill="#052e16" stroke="#16a34a" stroke-width="1.8"/><path d="M9 12l3 2.5-3 2.5M14 17h6" fill="none" stroke="#4ade80" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><rect x="9" y="25" width="14" height="2.5" fill="#475569"/>' }
    ]

    // --- Board Layouts for Workstation (48), Datacenter (64), Mainframe (84) ---
    // Half-grid coordinates: 1 tile = 2 units wide x 2 units tall.
    function buildLayout(diff) {
        const coords = []

        if (diff === "easy") {
            // WORKSTATION: 48 tiles (24 pairs)
            // Layer 0: 8x4 = 32
            for (let r = 0; r < 4; r++) {
                for (let c = 0; c < 8; c++) {
                    coords.push({ x: c * 2, y: r * 2, z: 0 })
                }
            }
            // Layer 1: 4x3 = 12
            for (let r = 0; r < 3; r++) {
                for (let c = 0; c < 4; c++) {
                    coords.push({ x: (c + 2) * 2, y: r * 2 + 1, z: 1 })
                }
            }
            // Layer 2: 2x2 = 4
            for (let r = 0; r < 2; r++) {
                for (let c = 0; c < 2; c++) {
                    coords.push({ x: (c + 3) * 2, y: (r + 1) * 2, z: 2 })
                }
            }
            return coords // 32 + 12 + 4 = 48 tiles
        }

        if (diff === "medium") {
            // DATACENTER: 64 tiles (32 pairs)
            // Layer 0: 8x5 = 40
            for (let r = 0; r < 5; r++) {
                for (let c = 0; c < 8; c++) {
                    coords.push({ x: c * 2, y: r * 2, z: 0 })
                }
            }
            // Layer 1: 6x3 = 18
            for (let r = 0; r < 3; r++) {
                for (let c = 0; c < 6; c++) {
                    coords.push({ x: (c + 1) * 2, y: (r + 1) * 2, z: 1 })
                }
            }
            // Layer 2: 2x2 = 4
            for (let r = 0; r < 2; r++) {
                for (let c = 0; c < 2; c++) {
                    coords.push({ x: (c + 3) * 2, y: r * 2 + 3, z: 2 })
                }
            }
            // Layer 3: 2 apex capstones
            coords.push({ x: 6, y: 4, z: 3 })
            coords.push({ x: 8, y: 4, z: 3 })
            return coords // 40 + 18 + 4 + 2 = 64 tiles
        }

        // MAINFRAME (hard): 84 tiles (42 pairs)
        // Layer 0: 10x5 = 50
        for (let r = 0; r < 5; r++) {
            for (let c = 0; c < 10; c++) {
                coords.push({ x: c * 2, y: r * 2, z: 0 })
            }
        }
        // Layer 1: 6x4 = 24
        for (let r = 0; r < 4; r++) {
            for (let c = 0; c < 6; c++) {
                coords.push({ x: (c + 2) * 2, y: r * 2 + 1, z: 1 })
            }
        }
        // Layer 2: 4x2 = 8
        for (let r = 0; r < 2; r++) {
            for (let c = 0; c < 4; c++) {
                coords.push({ x: (c + 3) * 2, y: r * 2 + 3, z: 2 })
            }
        }
        // Layer 3: 2 apex capstones
        coords.push({ x: 8, y: 4, z: 3 })
        coords.push({ x: 10, y: 4, z: 3 })
        return coords // 50 + 24 + 8 + 2 = 84 tiles
    }

    // --- Shared Arcade Web Audio Synth ---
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

        playTone(freq, duration = 0.08, type = "square", gainVal = 0.045, delay = 0) {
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
        sfxSelect() { this.playTone(540, 0.06, "square", 0.04) }
        sfxBlocked() { this.playTone(145, 0.11, "sawtooth", 0.045) }
        sfxMatch() {
            this.playTone(587.33, 0.07, "square", 0.05, 0)
            this.playTone(880.00, 0.12, "square", 0.05, 0.06)
        }
        sfxUndo() {
            this.playTone(440, 0.06, "triangle", 0.05, 0)
            this.playTone(330, 0.08, "triangle", 0.05, 0.05)
        }
        sfxWin() {
            const notes = [523.25, 659.25, 783.99, 1046.5]
            notes.forEach((f, i) => {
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
                gain.gain.setValueAtTime(0.02, now)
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
    function buildPairPool(pairCount) {
        const pool = []
        for (let i = 0; i < pairCount; i++) {
            pool.push(TILE_DEFS[i % TILE_DEFS.length])
        }
        return shuffleArray(pool)
    }
    function generateSolvableTiles(diff) {
        const layout = buildLayout(diff)
        const pairPool = buildPairPool(layout.length / 2)
        for (let attempt = 0; attempt < 50; attempt++) {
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
    // --- Game State & DOM References ---
    const audio = new ArcadeAudio()
    const state = {
        lang: localStorage.getItem("arcade_lang") === "ro" ? "ro" : "en",
        diff: "easy",
        tiles: [],
        selectedId: null,
        hintIds: [],
        history: [],
        hintsLeft: INITIAL_HINTS,
        shufflesLeft: INITIAL_SHUFFLES,
        shufflesUsed: 0,
        seconds: 0,
        timerHandle: null,
        statusMode: "idle",
        overlayMode: null // null | "win" | "stuck"
    }
    const boardEl = document.getElementById("mahjongBoard")
    const pairsValEl = document.getElementById("pairsVal")
    const openMatchesValEl = document.getElementById("openMatchesVal")
    const timerValEl = document.getElementById("timerVal")
    const surveillanceEl = document.getElementById("surveillanceWidget")
    const survStatusEl = document.getElementById("surveillanceStatus")
    const frameCoordEl = document.getElementById("frameCoord")
    const shufflesReadoutEl = document.getElementById("shufflesLeftReadout")
    const selectedNameEl = document.getElementById("selectedTileName")
    const selectedSubEl = document.getElementById("selectedTileSub")
    const overlayEl = document.getElementById("statusOverlay")
    const overlayBadgeEl = document.getElementById("overlayBadge")
    const overlayTitleEl = document.getElementById("overlayTitle")
    const overlayTextEl = document.getElementById("overlayText")
    const overlayBtnEl = document.getElementById("overlayActionBtn")
    const caseLogTagEl = document.getElementById("caseLogTag")
    const quoteNoteEl = document.getElementById("archiveStatusNote")
    const langToggleBtn = document.getElementById("langToggleBtn")
    const bgmToggleBtn = document.getElementById("bgmToggleBtn")
    const sfxToggleBtn = document.getElementById("sfxToggleBtn")
    const newGameBtn = document.getElementById("newGameBtn")
    const undoBtn = document.getElementById("undoBtn")
    const hintBtn = document.getElementById("hintBtn")
    const shuffleBtn = document.getElementById("shuffleBtn")
    const deselectBtn = document.getElementById("deselectBtn")
    const diffButtons = Array.from(document.querySelectorAll(".diff-btn"))
    function dict() {
        return I18N[state.lang] || I18N.en
    }
    function formatTime(sec) {
        const m = String(Math.floor(sec / 60)).padStart(2, "0")
        const s = String(sec % 60).padStart(2, "0")
        return m + ":" + s
    }
    function setStatus(mode) {
        state.statusMode = mode
        const d = dict()
        surveillanceEl.classList.remove("is-pulse", "is-warning")
        if (mode === "paired") {
            survStatusEl.textContent = d.statusPaired
            surveillanceEl.classList.add("is-pulse")
        } else if (mode === "blocked") {
            survStatusEl.textContent = d.statusBlocked
            surveillanceEl.classList.add("is-warning")
        } else if (mode === "reindexed") {
            survStatusEl.textContent = d.statusReindexed
            surveillanceEl.classList.add("is-pulse")
        } else if (mode === "stuck") {
            survStatusEl.textContent = d.statusStuck
            surveillanceEl.classList.add("is-warning")
        } else if (mode === "cleared") {
            survStatusEl.textContent = d.statusCleared
            surveillanceEl.classList.add("is-pulse")
        } else {
            survStatusEl.textContent = d.statusIdle
        }
    }
    function applyLocalization() {
        const d = dict()
        document.documentElement.lang = d.htmlLang
        document.title = d.pageTitle
        const metaDesc = document.querySelector('meta[name="description"]')
        if (metaDesc) metaDesc.setAttribute("content", d.metaDesc)
        langToggleBtn.textContent = d.langBtn
        langToggleBtn.title = d.langTitle
        langToggleBtn.setAttribute("aria-pressed", String(state.lang === "ro"))
        document.getElementById("backLink").textContent = d.backLink
        bgmToggleBtn.textContent = audio.bgmEnabled ? d.bgmOn : d.bgmOff
        bgmToggleBtn.classList.toggle("is-playing", audio.bgmEnabled)
        bgmToggleBtn.setAttribute("aria-pressed", String(audio.bgmEnabled))
        sfxToggleBtn.textContent = audio.sfxEnabled ? d.sfxOn : d.sfxOff
        sfxToggleBtn.classList.toggle("is-on", audio.sfxEnabled)
        sfxToggleBtn.setAttribute("aria-pressed", String(audio.sfxEnabled))
        document.getElementById("rackTitle").textContent = d.rackTitle
        document.getElementById("caseEyebrow").textContent = d.eyebrow
        document.getElementById("gameTitle").textContent = d.gameTitle
        document.getElementById("gameSubtitle").textContent = d.gameSubtitle
        diffButtons.forEach((btn) => {
            const level = btn.dataset.diff
            if (d.diffLabels[level]) btn.textContent = d.diffLabels[level]
        })
        document.getElementById("pairsLabel").textContent = d.pairsLabel
        document.getElementById("movesLabel").textContent = d.movesLabel
        document.getElementById("timerLabel").textContent = d.timerLabel
        newGameBtn.textContent = d.newGameBtn
        document.getElementById("frameClearance").textContent = d.stackActive
        document.getElementById("panelHeader").textContent = d.panelHeader
        document.getElementById("selectedTag").textContent = d.selectedTag
        document.getElementById("undoLabel").textContent = d.undoLabel
        document.getElementById("hintLabel").textContent = d.hintPrefix + " (" + state.hintsLeft + ")"
        document.getElementById("shuffleLabel").textContent = d.shufflePrefix + " (" + state.shufflesLeft + ")"
        document.getElementById("clearLabel").textContent = d.clearLabel
        document.getElementById("rulesTitle").textContent = d.rulesTitle
        document.getElementById("rulesList").innerHTML = d.rulesHtml
        document.getElementById("keyHint").innerHTML = d.keyHintHtml
        document.getElementById("dossierStamp").textContent = d.stampDefault
        shufflesReadoutEl.textContent = d.shufflesReadout(state.shufflesLeft)
        setStatus(state.statusMode)
        updateSelectionUI()
        if (state.overlayMode === "win") {
            renderWinOverlay()
        } else if (state.overlayMode === "stuck") {
            renderStuckOverlay()
        }
    }
    function updateSelectionUI() {
        const d = dict()
        const selTile = state.tiles.find((t) => t.id === state.selectedId && !t.removed)
        if (!selTile) {
            frameCoordEl.textContent = d.selectedNone
            selectedNameEl.textContent = d.noTileLocked
            selectedSubEl.textContent = d.selectPrompt
        } else {
            const tileTitle = d.tiles[selTile.def.id] || selTile.def.tag
            frameCoordEl.textContent = d.selectedPrefix + " " + selTile.def.tag
            selectedNameEl.textContent = tileTitle
            selectedSubEl.textContent = d.tileReadySub
        }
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
    function startTimer() {
        clearInterval(state.timerHandle)
        state.timerHandle = setInterval(() => {
            if (!state.overlayMode) {
                state.seconds++
                timerValEl.textContent = formatTime(state.seconds)
            }
        }, 1000)
    }
    function renderBoard() {
        boardEl.innerHTML = ""
        const active = state.tiles.filter((tile) => !tile.removed)
        const openMatches = findAvailableMatches()
        pairsValEl.textContent = String(active.length / 2)
        openMatchesValEl.textContent = String(openMatches.length)
        const openBox = openMatchesValEl.closest(".stat-box")
        if (openBox) openBox.classList.toggle("is-alert", active.length > 0 && openMatches.length === 0)
        undoBtn.disabled = state.history.length === 0 || Boolean(state.overlayMode)
        hintBtn.disabled = state.hintsLeft <= 0 || openMatches.length === 0 || Boolean(state.overlayMode)
        shuffleBtn.disabled = state.shufflesLeft <= 0 || active.length < 2 || Boolean(state.overlayMode)
        deselectBtn.disabled = state.selectedId === null || Boolean(state.overlayMode)
        document.getElementById("hintLabel").textContent = dict().hintPrefix + " (" + state.hintsLeft + ")"
        document.getElementById("shuffleLabel").textContent = dict().shufflePrefix + " (" + state.shufflesLeft + ")"
        shufflesReadoutEl.textContent = dict().shufflesReadout(state.shufflesLeft)
        if (active.length === 0) {
            handleWin()
            return
        }
        // Compute dynamic bounding box so every difficulty fits cleanly inside .mahjong-board
        let maxX = 0
        let maxY = 0
        for (const tile of state.tiles) {
            if (tile.x + 2 > maxX) maxX = tile.x + 2
            if (tile.y + 2 > maxY) maxY = tile.y + 2
        }
        const padX = 5 // % padding around outer edges
        const padY = 6
        const usableW = 100 - padX * 2
        const usableH = 100 - padY * 2
        const tileW = (2 / maxX) * usableW
        const tileH = (2 / maxY) * usableH
        // Painter's order: layer z, then row y, then col x
        const sorted = [...active].sort((a, b) => (a.z - b.z) || (a.y - b.y) || (a.x - b.x))
        for (const tile of sorted) {
            const free = isTileFree(tile, state.tiles)
            const el = document.createElement("button")
            el.type = "button"
            el.className = "mj-tile " + (free ? "is-free" : "is-blocked")
            if (state.selectedId === tile.id) el.classList.add("is-selected")
            if (state.hintIds.includes(tile.id)) el.classList.add("is-hint")
            // 2.5D upward-right stack offset per z-level
            const offsetX = tile.z * 0.75
            const offsetY = -tile.z * 1.15
            const leftPct = padX + (tile.x / maxX) * usableW + offsetX
            const topPct = padY + (tile.y / maxY) * usableH + offsetY
            el.style.left = leftPct.toFixed(2) + "%"
            el.style.top = topPct.toFixed(2) + "%"
            el.style.width = (tileW * 0.96).toFixed(2) + "%"
            el.style.height = (tileH * 0.95).toFixed(2) + "%"
            el.style.zIndex = String(tile.z * 100 + tile.y * 5 + tile.x)
            const tileTitle = dict().tiles[tile.def.id] || tile.def.tag
            el.setAttribute("aria-label", tileTitle)
            el.innerHTML =
                '' + tile.def.svg + "" +
                '' + tile.def.tag + ""
            el.addEventListener("click", () => handleTileClick(tile, el))
            boardEl.appendChild(el)
        }
        updateSelectionUI()
        if (openMatches.length === 0) {
            if (state.shufflesLeft > 0) {
                setStatus("stuck")
            } else {
                handleDeadlock()
            }
        }
    }
    function handleTileClick(tile, tileEl) {
        audio.init()
        if (state.overlayMode) return
        if (!isTileFree(tile, state.tiles)) {
            audio.sfxBlocked()
            setStatus("blocked")
            if (tileEl) {
                tileEl.classList.remove("is-shake")
                void tileEl.offsetWidth
                tileEl.classList.add("is-shake")
            }
            return
        }
        state.hintIds = []
        if (state.selectedId === tile.id) {
            state.selectedId = null
            audio.sfxSelect()
            setStatus("idle")
            renderBoard()
            return
        }
        if (state.selectedId === null) {
            state.selectedId = tile.id
            audio.sfxSelect()
            setStatus("idle")
            renderBoard()
            return
        }
        const first = state.tiles.find((t) => t.id === state.selectedId)
        if (first && first.def.id === tile.def.id) {
            first.removed = true
            tile.removed = true
            state.history.push([first.id, tile.id])
            state.selectedId = null
            audio.sfxMatch()
            setStatus("paired")
            renderBoard()
        } else {
            state.selectedId = tile.id
            audio.sfxSelect()
            setStatus("idle")
            renderBoard()
        }
    }
    function handleUndo() {
        audio.init()
        if (state.history.length === 0 || state.overlayMode) return
        const [idA, idB] = state.history.pop()
        const a = state.tiles.find((t) => t.id === idA)
        const b = state.tiles.find((t) => t.id === idB)
        if (a) a.removed = false
        if (b) b.removed = false
        state.selectedId = null
        state.hintIds = []
        audio.sfxUndo()
        setStatus("idle")
        renderBoard()
    }
    function handleHint() {
        audio.init()
        if (state.hintsLeft <= 0 || state.overlayMode) return
        const matches = findAvailableMatches()
        if (matches.length === 0) {
            audio.sfxBlocked()
            setStatus("stuck")
            return
        }
        state.hintsLeft--
        state.selectedId = null
        state.hintIds = [matches[0][0].id, matches[0][1].id]
        audio.sfxSelect()
        renderBoard()
    }
    function handleShuffle() {
        audio.init()
        if (state.shufflesLeft <= 0 || state.overlayMode) return
        const active = state.tiles.filter((t) => !t.removed)
        if (active.length < 2) return
        const pairDefs = []
        const seen = {}
        active.forEach((tile) => {
            seen[tile.def.id] = (seen[tile.def.id] || 0) + 1
            if (seen[tile.def.id] % 2 === 0) pairDefs.push(tile.def)
        })
        shuffleArray(pairDefs)
        for (let attempt = 0; attempt < 40; attempt++) {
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
        state.shufflesLeft--
        state.shufflesUsed++
        state.selectedId = null
        state.hintIds = []
        audio.sfxUndo()
        setStatus("reindexed")
        renderBoard()
    }
    function handleClearSelection() {
        audio.init()
        if (state.selectedId === null && state.hintIds.length === 0) return
        state.selectedId = null
        state.hintIds = []
        audio.sfxSelect()
        setStatus("idle")
        renderBoard()
    }
    function getRankTitle() {
        const d = dict()
        const par = state.diff === "easy" ? 120 : state.diff === "medium" ? 210 : 320
        if (state.seconds <= par && state.shufflesUsed === 0) return d.ranks.ace
        if (state.seconds <= par * 1.6) return d.ranks.pro
        return d.ranks.rookie
    }
    function renderWinOverlay() {
        const d = dict()
        overlayEl.classList.remove("is-hidden", "is-stuck")
        overlayBadgeEl.textContent = d.winBadge
        overlayTitleEl.textContent = d.winTitle
        overlayTextEl.textContent = d.winText({
            layout: d.diffLabels[state.diff],
            time: formatTime(state.seconds),
            shuffles: state.shufflesUsed,
            rank: getRankTitle()
        })
        overlayBtnEl.textContent = d.nextRackBtn
        caseLogTagEl.textContent = d.logWin
    }
    function renderStuckOverlay() {
        const d = dict()
        overlayEl.classList.remove("is-hidden")
        overlayEl.classList.add("is-stuck")
        overlayBadgeEl.textContent = d.stuckBadge
        overlayTitleEl.textContent = d.stuckTitle
        overlayTextEl.textContent = d.stuckText
        overlayBtnEl.textContent = d.retryBtn
        caseLogTagEl.textContent = d.logDeadlock
    }
    function handleWin() {
        state.overlayMode = "win"
        clearInterval(state.timerHandle)
        audio.sfxWin()
        setStatus("cleared")
        renderWinOverlay()
    }
    function handleDeadlock() {
        state.overlayMode = "stuck"
        clearInterval(state.timerHandle)
        audio.sfxBlocked()
        setStatus("stuck")
        renderStuckOverlay()
    }
    function startNewGame(newDiff) {
        if (newDiff && DIFFICULTIES.includes(newDiff)) {
            state.diff = newDiff
        }
        document.body.dataset.level = state.diff
        diffButtons.forEach((btn) => {
            btn.classList.toggle("is-active", btn.dataset.diff === state.diff)
        })
        state.tiles = generateSolvableTiles(state.diff)
        state.selectedId = null
        state.hintIds = []
        state.history = []
        state.hintsLeft = INITIAL_HINTS
        state.shufflesLeft = INITIAL_SHUFFLES
        state.shufflesUsed = 0
        state.seconds = 0
        state.overlayMode = null
        overlayEl.classList.add("is-hidden")
        overlayEl.classList.remove("is-stuck")
        timerValEl.textContent = "00:00"
        const d = dict()
        caseLogTagEl.textContent = d.logDefault
        quoteNoteEl.textContent = d.quotes[Math.floor(Math.random() * d.quotes.length)]
        setStatus("idle")
        renderBoard()
        startTimer()
    }
    // --- Wire Up UI Events ---
    diffButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            audio.init()
            audio.sfxSelect()
            startNewGame(btn.dataset.diff)
        })
    })
    newGameBtn.addEventListener("click", () => {
        audio.init()
        audio.sfxSelect()
        startNewGame()
    })
    overlayBtnEl.addEventListener("click", () => {
        audio.init()
        audio.sfxSelect()
        if (state.overlayMode === "win") {
            const nextIdx = (DIFFICULTIES.indexOf(state.diff) + 1) % DIFFICULTIES.length
            startNewGame(DIFFICULTIES[nextIdx])
        } else {
            startNewGame()
        }
    })
    undoBtn.addEventListener("click", handleUndo)
    hintBtn.addEventListener("click", handleHint)
    shuffleBtn.addEventListener("click", handleShuffle)
    deselectBtn.addEventListener("click", handleClearSelection)
    bgmToggleBtn.addEventListener("click", () => {
        audio.toggleBgm()
        applyLocalization()
    })
    sfxToggleBtn.addEventListener("click", () => {
        audio.toggleSfx()
        applyLocalization()
    })
    langToggleBtn.addEventListener("click", () => {
        state.lang = state.lang === "ro" ? "en" : "ro"
        localStorage.setItem("arcade_lang", state.lang)
        applyLocalization()
        renderBoard()
    })
    window.addEventListener("keydown", (e) => {
        if (e.target && ["INPUT", "TEXTAREA"].includes(e.target.tagName)) return
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
            e.preventDefault()
            handleUndo()
        } else if (e.key.toLowerCase() === "h") {
            handleHint()
        } else if (e.key.toLowerCase() === "s") {
            handleShuffle()
        } else if (e.key === "Escape") {
            handleClearSelection()
        }
    })
    window.addEventListener("pointerdown", () => {
        if (!audio.unlocked) audio.init()
    }, { once: true })
    // --- Initialize ---
    applyLocalization()
    startNewGame("easy")
})()

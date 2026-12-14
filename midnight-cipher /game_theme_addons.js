/* ==========================================================================
   Midnight Cipher — Case Cycling, Signal Spike, Verified Keypad & End Summary
   Wire these helpers into your existing game.js state & handlers.
   ========================================================================== */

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

let activeCaseIndex = 0

function applyCaseDossier(level, rotate = false) {
    const pool = CASE_DOSSIERS[level] || CASE_DOSSIERS.easy
    if (rotate) {
        activeCaseIndex = (activeCaseIndex + 1) % pool.length
    } else {
        activeCaseIndex = activeCaseIndex % pool.length
    }
    const entry = pool[activeCaseIndex]

    const eyebrowEl = document.getElementById("caseEyebrow")
    const frameCodeEl = document.getElementById("frameCaseCode")
    const stampEl = document.getElementById("dossierStamp")

    if (eyebrowEl) {
        eyebrowEl.textContent = `🛸 ${entry.code} · ${entry.subtitle} · 👽`
    }
    if (frameCodeEl) {
        frameCodeEl.textContent = entry.code
    }
    if (stampEl) {
        stampEl.textContent = level === "hard" ? "TOP SECRET // MAJESTIC" : "CLASSIFIED // EYES ONLY"
    }
}

function triggerSignalSpike() {
    const boardWrap = document.querySelector(".board-wrap")
    const footerEl = document.querySelector(".dossier-footer")
    const logTagEl = document.getElementById("caseLogTag")

    if (boardWrap) {
        boardWrap.classList.remove("is-signal-spike")
        void boardWrap.offsetWidth
        boardWrap.classList.add("is-signal-spike")
        setTimeout(() => boardWrap.classList.remove("is-signal-spike"), 580)
    }

    if (footerEl) {
        footerEl.classList.remove("is-signal-spike")
        void footerEl.offsetWidth
        footerEl.classList.add("is-signal-spike")
        setTimeout(() => footerEl.classList.remove("is-signal-spike"), 300)
    }

    if (logTagEl) {
        logTagEl.textContent = "CASE LOG // ANOMALY SPIKE DETECTED"
    }
}

function syncVerifiedDigits(boardValues) {
    const counts = Array(10).fill(0)
    for (const val of boardValues) {
        if (val >= 1 && val <= 9) counts[val] += 1
    }

    document.querySelectorAll(".num-btn[data-num]").forEach((btn) => {
        const num = Number(btn.dataset.num)
        const isDone = counts[num] === 9
        btn.classList.toggle("is-complete", isDone)
        btn.setAttribute("aria-label", isDone ? `${num} verified on grid` : `Enter ${num}`)
    })
}

function showCaseSummary({ won, elapsedText, mistakesCount, maxMistakes = 3 }) {
    const overlay = document.getElementById("statusOverlay")
    const badge = document.getElementById("overlayBadge")
    const title = document.getElementById("overlayTitle")
    const text = document.getElementById("overlayText")
    const actionBtn = document.getElementById("overlayActionBtn")
    const logTagEl = document.getElementById("caseLogTag")

    if (!overlay) return
    overlay.classList.remove("is-hidden")
    overlay.classList.toggle("is-loss", !won)

    if (badge) {
        badge.textContent = won ? "FILE DECLASSIFIED" : "SIGNAL COMPROMISED"
    }
    if (title) {
        title.textContent = won ? "TRUTH VERIFIED!" : "DOSSIER SEALED"
    }
    if (text) {
        text.textContent = won
            ? `Decoded in ${elapsedText} with ${mistakesCount}/${maxMistakes} anomalies.`
            : `Trace locked after ${mistakesCount}/${maxMistakes} anomalies in ${elapsedText}.`
    }
    if (actionBtn) {
        actionBtn.textContent = won ? "▶ NEXT CASE" : "↻ RETRY DOSSIER"
    }
    if (logTagEl) {
        logTagEl.textContent = won
            ? "CASE LOG // TRANSMISSION VERIFIED"
            : "CASE LOG // CONTAINMENT BREACHED"
    }
}

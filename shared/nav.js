(() => {
    "use strict"

    function getLandingUrl(btn) {
        return (btn && btn.dataset.arcadeUrl) || "../index.html"
    }

    function returnToArcade(event) {
        const btn = event.currentTarget
        const targetUrl = getLandingUrl(btn)

        if (document.fullscreenElement && document.exitFullscreen) {
            document.exitFullscreen().catch(() => { })
        }

        if (typeof window.onBeforeReturnToArcade === "function") {
            try {
                window.onBeforeReturnToArcade()
            } catch (_) { }
        }

        window.location.href = targetUrl
    }

    function initArcadeReturnButtons() {
        document.querySelectorAll("[data-arcade-return]").forEach((btn) => {
            if (btn.dataset.arcadeBound === "true") return
            btn.dataset.arcadeBound = "true"
            btn.addEventListener("click", returnToArcade)
        })
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initArcadeReturnButtons)
    } else {
        initArcadeReturnButtons()
    }
})()

(() => {
    "use strict"

    function formatTime(totalSeconds) {
        const safeSeconds = Math.max(0, Math.floor(totalSeconds))
        const minutes = String(Math.floor(safeSeconds / 60)).padStart(2, "0")
        const seconds = String(safeSeconds % 60).padStart(2, "0")
        return `${minutes}:${seconds}`
    }

    function shuffleArray(items) {
        for (let i = items.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1))
            const temp = items[i]
            items[i] = items[j]
            items[j] = temp
        }
        return items
    }

    function prefersReducedMotion() {
        return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    }

    function isTouchDevice() {
        return window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window
    }

    function requestGameFullscreen(element) {
        const target = element || document.documentElement
        const enter = target.requestFullscreen || target.webkitRequestFullscreen || target.msRequestFullscreen
        const exit = document.exitFullscreen || document.webkitExitFullscreen || document.msExitFullscreen
        const current = document.fullscreenElement || document.webkitFullscreenElement

        if (current) {
            if (exit) {
                try {
                    exit.call(document)?.catch?.(() => { })
                } catch (_) { }
            }
            return
        }

        if (enter) {
            try {
                enter.call(target)?.catch?.(() => { })
            } catch (_) { }
        }
    }

    function applyDataI18n(dictionary, root = document) {
        if (!dictionary) return
        root.querySelectorAll("[data-i18n]").forEach((el) => {
            const key = el.dataset.i18n
            if (Object.prototype.hasOwnProperty.call(dictionary, key) && typeof dictionary[key] === "string") {
                el.textContent = dictionary[key]
            }
        })
    }

    function restartCssAnimation(element, className, durationMs = 0) {
        if (!element) return null
        element.classList.remove(className)
        void element.offsetWidth
        element.classList.add(className)
        if (durationMs > 0) {
            return window.setTimeout(() => element.classList.remove(className), durationMs)
        }
        return null
    }

    function createCanvasResizer({ canvas, baseWidth, baseHeight, getMaxSize }) {
        return function resize() {
            if (!canvas) return null
            const maxSize = typeof getMaxSize === "function" ? getMaxSize() : { width: baseWidth, height: baseHeight }
            const scale = Math.min(maxSize.width / baseWidth, maxSize.height / baseHeight, 1)
            const displayWidth = Math.max(1, Math.round(baseWidth * scale))
            const displayHeight = Math.max(1, Math.round(baseHeight * scale))
            canvas.style.width = `${displayWidth}px`
            canvas.style.height = `${displayHeight}px`
            return { displayWidth, displayHeight, scale }
        }
    }

    window.ArcadeShared = window.ArcadeShared || {}
    window.ArcadeShared.utils = {
        formatTime,
        shuffleArray,
        prefersReducedMotion,
        isTouchDevice,
        requestGameFullscreen,
        applyDataI18n,
        restartCssAnimation,
        createCanvasResizer
    }
})()

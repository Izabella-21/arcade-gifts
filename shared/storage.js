(() => {
    "use strict"

    const STORAGE_KEYS = {
        lang: "arcade_lang",
        bgm: "arcade_bgm",
        sfx: "arcade_sfx"
    }

    function readStorage(key, fallback = null) {
        try {
            const value = window.localStorage.getItem(key)
            return value === null ? fallback : value
        } catch (_) {
            return fallback
        }
    }

    function writeStorage(key, value) {
        try {
            window.localStorage.setItem(key, value)
        } catch (_) {
            // Storage may be blocked in private or sandboxed contexts.
        }
    }

    function getSavedLang(fallbackKeys = []) {
        let saved = readStorage(STORAGE_KEYS.lang)
        if (!saved) {
            for (const key of fallbackKeys) {
                saved = readStorage(key)
                if (saved) break
            }
        }
        return saved === "ro" ? "ro" : "en"
    }

    function saveLang(lang) {
        writeStorage(STORAGE_KEYS.lang, lang === "ro" ? "ro" : "en")
    }

    function getBgmEnabled(defaultEnabled = true) {
        const value = readStorage(STORAGE_KEYS.bgm)
        if (value === null) return defaultEnabled
        return value === "on"
    }

    function saveBgmEnabled(enabled) {
        writeStorage(STORAGE_KEYS.bgm, enabled ? "on" : "off")
    }

    function getSfxEnabled(defaultEnabled = true) {
        const value = readStorage(STORAGE_KEYS.sfx)
        if (value === null) return defaultEnabled
        return value !== "off"
    }

    function saveSfxEnabled(enabled) {
        writeStorage(STORAGE_KEYS.sfx, enabled ? "on" : "off")
    }

    window.ArcadeShared = window.ArcadeShared || {}
    window.ArcadeShared.storage = {
        KEYS: STORAGE_KEYS,
        read: readStorage,
        write: writeStorage,
        getLang: getSavedLang,
        setLang: saveLang,
        getBgmEnabled,
        setBgmEnabled: saveBgmEnabled,
        getSfxEnabled,
        setSfxEnabled: saveSfxEnabled
    }
})()

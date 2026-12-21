(() => {
    "use strict"

    function getAudioContextConstructor() {
        return window.AudioContext || window.webkitAudioContext || null
    }

    function midiHz(midi) {
        return 440 * Math.pow(2, (midi - 69) / 12)
    }

    function createBgmElement(src, volume = 0.28) {
        const audio = new Audio(src)
        audio.loop = true
        audio.preload = "auto"
        audio.volume = volume
        return audio
    }

    function createNoiseBuffer(audioCtx, durationSeconds = 0.12) {
        const length = Math.floor(audioCtx.sampleRate * durationSeconds)
        const buffer = audioCtx.createBuffer(1, length, audioCtx.sampleRate)
        const data = buffer.getChannelData(0)
        for (let i = 0; i < length; i++) {
            data[i] = Math.random() * 2 - 1
        }
        return buffer
    }

    function playTone(audioCtx, {
        destination = audioCtx.destination,
        freq,
        endFreq = 0,
        type = "triangle",
        duration = 0.12,
        gain = 0.04,
        attack = 0.01,
        delay = 0
    }) {
        if (!audioCtx || !freq) return
        const start = audioCtx.currentTime + delay
        const osc = audioCtx.createOscillator()
        const gainNode = audioCtx.createGain()
        osc.type = type
        osc.frequency.setValueAtTime(freq, start)
        if (endFreq > 0) {
            osc.frequency.exponentialRampToValueAtTime(endFreq, start + duration)
        }
        gainNode.gain.setValueAtTime(0.0001, start)
        gainNode.gain.linearRampToValueAtTime(gain, start + attack)
        gainNode.gain.exponentialRampToValueAtTime(0.0005, start + duration)
        osc.connect(gainNode)
        gainNode.connect(destination)
        osc.start(start)
        osc.stop(start + duration + 0.02)
    }

    function playKick(audioCtx, destination, gainLevel = 0.14) {
        if (!audioCtx) return
        const now = audioCtx.currentTime
        const osc = audioCtx.createOscillator()
        const gainNode = audioCtx.createGain()
        osc.type = "sine"
        osc.frequency.setValueAtTime(140, now)
        osc.frequency.exponentialRampToValueAtTime(42, now + 0.11)
        gainNode.gain.setValueAtTime(gainLevel, now)
        gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.16)
        osc.connect(gainNode)
        gainNode.connect(destination || audioCtx.destination)
        osc.start(now)
        osc.stop(now + 0.18)
    }

    function playHat(audioCtx, noiseBuffer, destination, accented = false, baseGain = 0.025) {
        if (!audioCtx || !noiseBuffer) return
        const now = audioCtx.currentTime
        const source = audioCtx.createBufferSource()
        source.buffer = noiseBuffer
        const filter = audioCtx.createBiquadFilter()
        filter.type = "highpass"
        filter.frequency.setValueAtTime(6500, now)
        const gainNode = audioCtx.createGain()
        const peak = accented ? baseGain * 1.45 : baseGain
        gainNode.gain.setValueAtTime(peak, now)
        gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.045)
        source.connect(filter)
        filter.connect(gainNode)
        gainNode.connect(destination || audioCtx.destination)
        source.start(now)
        source.stop(now + 0.05)
    }

    function bindUnlockOnFirstGesture(callback) {
        let unlocked = false
        const events = ["pointerdown", "touchstart", "keydown"]
        function handleUnlock() {
            if (unlocked) return
            unlocked = true
            events.forEach((eventName) => window.removeEventListener(eventName, handleUnlock))
            callback()
        }
        events.forEach((eventName) => window.addEventListener(eventName, handleUnlock, { passive: true }))
        return function cleanup() {
            events.forEach((eventName) => window.removeEventListener(eventName, handleUnlock))
        }
    }

    window.ArcadeShared = window.ArcadeShared || {}
    window.ArcadeShared.audio = {
        getAudioContextConstructor,
        midiHz,
        createBgmElement,
        createNoiseBuffer,
        playTone,
        playKick,
        playHat,
        bindUnlockOnFirstGesture
    }
})()

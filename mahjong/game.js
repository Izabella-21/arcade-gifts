(() => {
    "use strict"

    const shared = window.ArcadeShared || {}
    const storage = shared.storage
    const utils = shared.utils
    const audioShared = shared.audio

    const I18N = window.MAHJONG_I18N
    const DIFFICULTIES = ["easy", "medium", "hard"]
    const INITIAL_HINTS = 3
    const INITIAL_SHUFFLES = 3
    const SOLVER_BUDGET_MS = 80
    const BG_MUSIC_VOLUME = 0.08
    const MATCH_CLEAR_MS = utils.prefersReducedMotion() ? 0 : 200
    const MATCH_ANIM_MS = utils.prefersReducedMotion() ? 0 : 240

    // --- 42 Detailed Feast Mahjong Faces (34 Standard x4 + 4 Cutlery + 4 Dishes = 144 Tiles) ---
    const TILE_DEFS = [
        // Romanian Savory (9) — Layered Culinary Vector Art
        {
            id: "sarmale", suit: "ro-savory",
            svg: '<ellipse cx="24" cy="35.5" rx="18.5" ry="6" fill="#cbd5e1" stroke="#3d2110" stroke-width="1.2"/><ellipse cx="24" cy="34.5" rx="15" ry="4.2" fill="#f8fafc"/><g transform="rotate(-16 17 24)"><rect x="9" y="19.5" width="16" height="9" rx="4.5" fill="#9a3412" stroke="#3d2110" stroke-width="1.2"/><path d="M11 22c3.5-1.5 8.5-1.5 12 0" stroke="#fbbf24" stroke-width="1.1" fill="none" stroke-linecap="round"/><path d="M14 20v8M19 20v8" stroke="#7c2d12" stroke-width="0.9" opacity="0.7"/></g><g transform="rotate(-11 28 25)"><rect x="20" y="20.5" width="16" height="9" rx="4.5" fill="#b45309" stroke="#3d2110" stroke-width="1.2"/><path d="M22 23c3.5-1.5 8.5-1.5 12 0" stroke="#fde68a" stroke-width="1.1" fill="none" stroke-linecap="round"/><path d="M25 21v8M30 21v8" stroke="#78350f" stroke-width="0.9" opacity="0.7"/></g><ellipse cx="26" cy="30.5" rx="6.5" ry="3.2" fill="#fffbeb" stroke="#3d2110" stroke-width="1.1"/><path d="M24 29.5c1.5-1 3-1 4.5 0" stroke="#ffffff" stroke-width="1.2" fill="none" stroke-linecap="round"/><path d="M26 29l-2-2.5M26 29l2.2-2.2" stroke="#15803d" stroke-width="1.3" stroke-linecap="round"/><path d="M16 14c0-2 1.5-2.5 1.5-4.5M24 13c0-2 1.5-2.5 1.5-4.5" stroke="#94a3b8" stroke-width="1.1" fill="none" stroke-linecap="round" opacity="0.75"/>'
        },
        {
            id: "mici", suit: "ro-savory",
            svg: '<ellipse cx="24" cy="36" rx="18" ry="5" fill="#e2e8f0" stroke="#3d2110" stroke-width="1.2"/><g transform="rotate(-9 19 17)"><rect x="7" y="13" width="25" height="8.5" rx="4.2" fill="#7c2d12" stroke="#3d2110" stroke-width="1.2"/><rect x="9" y="14.2" width="20" height="2.2" rx="1" fill="#b45309" opacity="0.75"/><path d="M13 13.5l1 7.5M18.5 13.5l1 7.5M24 13.5l1 7.5" stroke="#291208" stroke-width="1.4" stroke-linecap="round"/></g><g transform="rotate(6 20 28)"><rect x="8" y="24" width="25" height="8.5" rx="4.2" fill="#9a3412" stroke="#3d2110" stroke-width="1.2"/><rect x="10" y="25.2" width="20" height="2.2" rx="1" fill="#d97706" opacity="0.7"/><path d="M14 24.5l-1 7.5M19.5 24.5l-1 7.5M25 24.5l-1 7.5" stroke="#291208" stroke-width="1.4" stroke-linecap="round"/></g><circle cx="37.5" cy="24.5" r="5.5" fill="#eab308" stroke="#3d2110" stroke-width="1.2"/><path d="M35 23.5c1.5-1.5 3.5-1.5 5 0" stroke="#fef9c3" stroke-width="1.4" fill="none" stroke-linecap="round"/>'
        },
        {
            id: "ciorba", suit: "ro-savory",
            svg: '<ellipse cx="24" cy="36.5" rx="13" ry="3.5" fill="#991b1b" stroke="#3d2110" stroke-width="1.2"/><path d="M8 20.5h32c0 10.5-6.5 16.5-16 16.5S8 31 8 20.5z" fill="#dc2626" stroke="#3d2110" stroke-width="1.2"/><path d="M10 24c4 7 24 7 28 0" fill="none" stroke="#f87171" stroke-width="1.2" opacity="0.65"/><ellipse cx="24" cy="20.5" rx="16" ry="4.8" fill="#fef3c7" stroke="#3d2110" stroke-width="1.2"/><ellipse cx="24" cy="20.8" rx="13.5" ry="3.5" fill="#f59e0b"/><ellipse cx="22" cy="20.5" rx="6" ry="2" fill="#fffbeb" opacity="0.9"/><circle cx="18" cy="21" r="2" fill="#ea580c"/><circle cx="29" cy="20.5" r="1.8" fill="#16a34a"/><circle cx="25" cy="22" r="1.5" fill="#dc2626"/><path d="M18 13c0-2 1.5-2.5 1.5-4.5M24 12c0-2 1.5-2.5 1.5-4.5M30 13c0-2 1.5-2.5 1.5-4.5" stroke="#94a3b8" stroke-width="1.1" fill="none" stroke-linecap="round" opacity="0.75"/>'
        },
        {
            id: "tochitura", suit: "ro-savory",
            svg: '<ellipse cx="24" cy="28.5" rx="18" ry="9.5" fill="#7c2d12" stroke="#3d2110" stroke-width="1.2"/><ellipse cx="24" cy="27.5" rx="14.5" ry="7" fill="#b45309"/><circle cx="16.5" cy="26.5" r="5.5" fill="#facc15" stroke="#3d2110" stroke-width="1.2"/><path d="M14 25c1.5-1 3.5-1 5 0" stroke="#fef9c3" stroke-width="1.2" fill="none"/><path d="M24 23c2-3 8-3 10 1 1.5 3-1 6-5 6-4 0-6.5-3.5-5-7z" fill="#ffffff" stroke="#3d2110" stroke-width="1.2"/><circle cx="29" cy="26" r="2.6" fill="#f59e0b"/><circle cx="27.8" cy="25" r="0.9" fill="#fef08a"/><circle cx="21" cy="31" r="2.2" fill="#dc2626"/>'
        },
        {
            id: "mamaliga", suit: "ro-savory",
            svg: '<ellipse cx="24" cy="35.5" rx="17.5" ry="4.8" fill="#94a3b8" stroke="#3d2110" stroke-width="1.2"/><ellipse cx="24" cy="34.5" rx="15" ry="3.6" fill="#f1f5f9"/><path d="M10 34C12 24 19 12 24 11c5 1 12 13 14 23z" fill="#facc15" stroke="#3d2110" stroke-width="1.2" stroke-linejoin="round"/><path d="M24 11c5 1 12 13 14 23h-9c-1-9-3-17-5-23z" fill="#eab308"/><path d="M16 25c4 1.2 12 1.2 16 0M18 19.5c3 1 9 1 12 0" stroke="#fef9c3" stroke-width="1.3" fill="none" stroke-linecap="round"/><ellipse cx="24" cy="11.5" rx="3.2" ry="1.6" fill="#fffbeb" stroke="#3d2110" stroke-width="1.2"/>'
        },
        {
            id: "zacusca", suit: "ro-savory",
            svg: '<rect x="13" y="16" width="22" height="23" rx="5" fill="#c2410c" stroke="#3d2110" stroke-width="1.2"/><rect x="15" y="18" width="4" height="19" rx="2" fill="#fb923c" opacity="0.55"/><rect x="11.5" y="10" width="25" height="6" rx="2.5" fill="#facc15" stroke="#3d2110" stroke-width="1.2"/><path d="M15 10.5v5M20 10.5v5M25 10.5v5M30 10.5v5M33.5 10.5v5" stroke="#a16207" stroke-width="1.1"/><rect x="16.5" y="21.5" width="15" height="12" rx="2" fill="#fffbeb" stroke="#3d2110" stroke-width="1.2"/><path d="M24 24c-2.5 0-4 2-4 4.2 0 1.8 1.8 3 4 3s4-1.2 4-3c0-2.2-1.5-4.2-4-4.2z" fill="#dc2626"/><path d="M24 23.5l2-1.8" stroke="#16a34a" stroke-width="1.3" stroke-linecap="round"/>'
        },
        {
            id: "placintaBranza", suit: "ro-savory",
            svg: '<ellipse cx="24" cy="29.5" rx="20.5" ry="9.5" fill="#cbd5e1" stroke="#3d2110" stroke-width="1.2"/><ellipse cx="24" cy="28.7" rx="17.8" ry="7.6" fill="#f8fafc"/><path d="M9.5 26.5c1-9.5 28-9.5 29 0-4 4.5-25 4.5-29 0z" fill="#b45309" stroke="#3d2110" stroke-width="1.2"/><path d="M10.5 25c1.2-8.5 25.8-8.5 27 0-3.8 3.8-23.2 3.8-27 0z" fill="#f59e0b"/><path d="M12 24.5c2-6 22-6 24 0" fill="none" stroke="#fef3c7" stroke-width="1.3" stroke-dasharray="2.2 2.2"/><path d="M16.5 22l3.8-3.2 3.7 3.2 3.7-3.2 3.8 3.2" fill="none" stroke="#78350f" stroke-width="1.4" stroke-linecap="round"/>'
        },
        {
            id: "vinete", suit: "ro-savory",
            svg: '<path d="M9 22.5h30c0 10-6.5 15.5-15 15.5S9 32.5 9 22.5z" fill="#581c87" stroke="#3d2110" stroke-width="1.2"/><path d="M12 26c3 6 21 6 24 0" fill="none" stroke="#a855f7" stroke-width="1.3" opacity="0.65"/><ellipse cx="24" cy="22.5" rx="15" ry="4.6" fill="#fef08a" stroke="#3d2110" stroke-width="1.2"/><ellipse cx="24" cy="22.8" rx="12" ry="3.2" fill="#fde047"/><circle cx="24" cy="21.5" r="3.4" fill="#dc2626" stroke="#3d2110" stroke-width="1.2"/><circle cx="22.8" cy="20.3" r="1" fill="#fca5a5"/><path d="M24 18l3.2-3.2" stroke="#16a34a" stroke-width="1.5" stroke-linecap="round"/>'
        },
        {
            id: "icre", suit: "ro-savory",
            svg: '<rect x="9" y="23.5" width="30" height="12" rx="5.5" fill="#92400e" stroke="#3d2110" stroke-width="1.2"/><rect x="11" y="24.5" width="26" height="9.5" rx="4.2" fill="#d97706"/><ellipse cx="24" cy="21.5" rx="13.5" ry="5.2" fill="#fb923c" stroke="#3d2110" stroke-width="1.2"/><ellipse cx="24" cy="21" rx="10" ry="3.2" fill="#fdba74"/><circle cx="18.5" cy="21" r="1.2" fill="#fffbeb"/><circle cx="23.5" cy="20" r="1.2" fill="#fffbeb"/><circle cx="28.5" cy="21" r="1.2" fill="#fffbeb"/><path d="M20 15.5c2.5-2.2 5.5-2.2 8 0" fill="none" stroke="#16a34a" stroke-width="1.6" stroke-linecap="round"/>'
        },

        // Romanian Desserts (9) — Layered Culinary Vector Art
        {
            id: "papanasi", suit: "ro-sweet",
            svg: '<ellipse cx="24" cy="36" rx="16.5" ry="4.2" fill="#cbd5e1" stroke="#3d2110" stroke-width="1.2"/><ellipse cx="24" cy="31.5" rx="13.5" ry="6" fill="#d97706" stroke="#3d2110" stroke-width="1.2"/><ellipse cx="24" cy="30" rx="11" ry="4" fill="#f59e0b"/><ellipse cx="24" cy="23.5" rx="10.5" ry="5" fill="#fffdf9" stroke="#3d2110" stroke-width="1.2"/><path d="M15.5 25c3.5 3 13.5 3 17 0 1 2.5-2 4.5-4.5 3-2 2-6 2-8 0-2.5 1.5-5.5-0.5-4.5-3z" fill="#be123c"/><circle cx="24" cy="15.5" r="5.2" fill="#f59e0b" stroke="#3d2110" stroke-width="1.2"/><circle cx="22.5" cy="14" r="1.6" fill="#fef3c7" opacity="0.8"/><circle cx="24" cy="10.2" r="2.6" fill="#be123c" stroke="#3d2110" stroke-width="1.2"/>'
        },
        {
            id: "cozonac", suit: "ro-sweet",
            svg: '<path d="M11.5 36.5V22a12.5 12.5 0 0 1 25 0v14.5z" fill="#fde68a" stroke="#3d2110" stroke-width="1.2" stroke-linejoin="round"/><path d="M11.5 22a12.5 12.5 0 0 1 25 0" fill="none" stroke="#92400e" stroke-width="4.2"/><path d="M13.5 20.5a11 11 0 0 1 21 0" fill="none" stroke="#d97706" stroke-width="1.6"/><path d="M17.5 30.5c0-6.5 13-6.5 13 0" fill="none" stroke="#451a03" stroke-width="2.8" stroke-linecap="round"/><path d="M20.5 31.5c0-3.5 7-3.5 7 0" fill="none" stroke="#78350f" stroke-width="1.8" stroke-linecap="round"/>'
        },
        {
            id: "coltunasi", suit: "ro-sweet",
            svg: '<ellipse cx="24" cy="29.5" rx="20.5" ry="9.5" fill="#cbd5e1" stroke="#3d2110" stroke-width="1.2"/><ellipse cx="24" cy="28.7" rx="17.8" ry="7.6" fill="#f8fafc"/><path d="M9.5 26.2c2-10.5 27-10.5 29 0-6 5.5-23 5.5-29 0z" fill="#fde68a" stroke="#3d2110" stroke-width="1.2"/><path d="M11 25.2c2-9 24-9 26 0-5.5 4.5-20.5 4.5-26 0z" fill="#fef3c7"/><path d="M12 22.2c4.5-3 19.5-3 24 0" fill="none" stroke="#d97706" stroke-width="1.3" stroke-dasharray="2.2 2"/><ellipse cx="24" cy="25.5" rx="6.2" ry="3.2" fill="#fffdf9" stroke="#3d2110" stroke-width="1.2"/><circle cx="24" cy="24.5" r="2.2" fill="#be123c"/>'
        },
        {
            id: "placintaMere", suit: "ro-sweet",
            svg: '<ellipse cx="24" cy="28" rx="20.5" ry="10.5" fill="#cbd5e1" stroke="#3d2110" stroke-width="1.2"/><ellipse cx="24" cy="27.2" rx="17.8" ry="8.6" fill="#f8fafc"/><polygon points="24,21.2 37.8,27.6 24,34 10.2,27.6" fill="#cbd5e1" opacity="0.75"/><path d="M11 27.2L24 33.2l13-6v-3.5L24 29.7l-13-6z" fill="#f59e0b" stroke="#3d2110" stroke-width="1.2" stroke-linejoin="round"/><path d="M11 23.7L24 29.7l13-6v-4.5L24 25.2l-13-6z" fill="#b45309" stroke="#3d2110" stroke-width="1.2" stroke-linejoin="round"/><polygon points="24,13.2 37,19.2 24,25.2 11,19.2" fill="#fbbf24" stroke="#3d2110" stroke-width="1.2" stroke-linejoin="round"/><path d="M16 17.2l11 5.2M19.5 15.2l11 5.2M16 21.2l11-5.2M19.5 23l11-5.2" stroke="#fef3c7" stroke-width="1.4" stroke-linecap="round"/><circle cx="24" cy="14.5" r="2.5" fill="#dc2626" stroke="#3d2110" stroke-width="1.2"/><path d="M24 12l2.2-1.6" stroke="#16a34a" stroke-width="1.3" stroke-linecap="round"/>'
        },
        {
            id: "kurtos", suit: "ro-sweet",
            svg: '<rect x="13.5" y="9.5" width="21" height="29" rx="5" fill="#b45309" stroke="#3d2110" stroke-width="1.2"/><rect x="15.5" y="11" width="5" height="26" rx="2" fill="#f59e0b" opacity="0.65"/><path d="M13.5 15.5l21 2.2M13.5 21.5l21 2.2M13.5 27.5l21 2.2M13.5 33.5l21 2.2" stroke="#78350f" stroke-width="1.8"/><path d="M15 12.5h18" stroke="#fef08a" stroke-width="1.4" stroke-linecap="round"/><circle cx="19" cy="19" r="0.9" fill="#fef9c3"/><circle cx="28" cy="25" r="0.9" fill="#fef9c3"/><circle cx="21" cy="31" r="0.9" fill="#fef9c3"/>'
        },
        {
            id: "strudel", suit: "ro-sweet",
            svg: '<ellipse cx="24" cy="35" rx="16.5" ry="4" fill="#cbd5e1" stroke="#3d2110" stroke-width="1.2"/><ellipse cx="24" cy="25" rx="15.5" ry="10.2" fill="#d97706" stroke="#3d2110" stroke-width="1.2"/><ellipse cx="24" cy="24.5" rx="12" ry="7.8" fill="#fbbf24"/><ellipse cx="24" cy="24.5" rx="9" ry="5.5" fill="#fef3c7"/><path d="M24 24.5a4.5 4.5 0 1 1 3.5-3.5" fill="none" stroke="#92400e" stroke-width="2" stroke-linecap="round"/><path d="M15 16.5l4.5 3.2M33 16.5l-4.5 3.2M24 14.5v3.5" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"/>'
        },
        {
            id: "visine", suit: "ro-sweet",
            svg: '<ellipse cx="24" cy="28" rx="20.5" ry="10.5" fill="#cbd5e1" stroke="#3d2110" stroke-width="1.2"/><ellipse cx="24" cy="27.2" rx="17.8" ry="8.6" fill="#f8fafc"/><polygon points="24,21.2 37.8,27.6 24,34 10.2,27.6" fill="#cbd5e1" opacity="0.75"/><path d="M11 27.2L24 33.2l13-6v-4.5L24 28.7l-13-6z" fill="#fde68a" stroke="#3d2110" stroke-width="1.2" stroke-linejoin="round"/><path d="M11 22.7L24 28.7l13-6v-3.5L24 25.2l-13-6z" fill="#fef3c7" stroke="#3d2110" stroke-width="1.2" stroke-linejoin="round"/><polygon points="24,13.2 37,19.2 24,25.2 11,19.2" fill="#fffbeb" stroke="#3d2110" stroke-width="1.2" stroke-linejoin="round"/><circle cx="21" cy="18.8" r="2.6" fill="#be123c" stroke="#3d2110" stroke-width="1.2"/><circle cx="27" cy="18.8" r="2.6" fill="#be123c" stroke="#3d2110" stroke-width="1.2"/><circle cx="24" cy="16.5" r="2.4" fill="#9f1239" stroke="#3d2110" stroke-width="1.2"/><path d="M21 16.2l3-3.5 3 3.5" fill="none" stroke="#16a34a" stroke-width="1.2" stroke-linecap="round"/>'
        },
        {
            id: "gogosi", suit: "ro-sweet",
            svg: '<circle cx="24" cy="24.5" r="14.5" fill="#d97706" stroke="#3d2110" stroke-width="1.2"/><circle cx="24" cy="23.5" r="13.5" fill="#f59e0b"/><path d="M11 21c4-7.5 22-7.5 26 0 0 4-5 5-9 3-3-1-5-1-8 0-4 2-9 1-9-3z" fill="#f472b6" stroke="#3d2110" stroke-width="1.2"/><circle cx="24" cy="24" r="5" fill="#fffdf7" stroke="#3d2110" stroke-width="1.2"/><circle cx="17.5" cy="15.5" r="1.1" fill="#ffffff"/><circle cx="29.5" cy="16.5" r="1.1" fill="#fef08a"/><circle cx="23.5" cy="13.5" r="1.1" fill="#ffffff"/>'
        },
        {
            id: "turtaDulce", suit: "ro-sweet",
            svg: '<path d="M24 37.5S9.5 27.5 9.5 18.8a7.8 7.8 0 0 1 14.5-4A7.8 7.8 0 0 1 38.5 18.8c0 8.7-14.5 18.7-14.5 18.7z" fill="#92400e" stroke="#3d2110" stroke-width="1.2"/><path d="M24 35.5S11.5 26.5 11.5 19a6.2 6.2 0 0 1 12.5-3 6.2 6.2 0 0 1 12.5 3c0 7.5-12.5 16.5-12.5 16.5z" fill="#b45309"/><path d="M24 33S14 25.5 14 19.5a4.5 4.5 0 0 1 10-2 4.5 4.5 0 0 1 10 2c0 6-10 13.5-10 13.5z" fill="none" stroke="#fffbeb" stroke-width="1.6" stroke-dasharray="2.2 2.2"/>'
        },

        // European Savory (9) — Layered Culinary Vector Art
        {
            id: "pizza", suit: "eu-savory",
            svg: '<polygon points="24,8 39,35.5 9,35.5" fill="#facc15" stroke="#3d2110" stroke-width="1.2" stroke-linejoin="round"/><polygon points="24,11 36.5,34 11.5,34" fill="#fde047"/><path d="M8.5 35.5h31" stroke="#b45309" stroke-width="4.5" stroke-linecap="round"/><path d="M9.5 34.8h29" stroke="#f59e0b" stroke-width="2" stroke-linecap="round"/><circle cx="24" cy="20.5" r="2.9" fill="#dc2626" stroke="#3d2110" stroke-width="1.2"/><circle cx="18.5" cy="29.5" r="2.9" fill="#dc2626" stroke="#3d2110" stroke-width="1.2"/><circle cx="29.5" cy="29.5" r="2.9" fill="#dc2626" stroke="#3d2110" stroke-width="1.2"/><circle cx="24" cy="27" r="1.6" fill="#16a34a"/><circle cx="21" cy="24" r="1.1" fill="#ffffff" opacity="0.85"/>'
        },
        {
            id: "risotto", suit: "eu-savory",
            svg: '<ellipse cx="24" cy="36.5" rx="12" ry="3" fill="#0369a1" stroke="#3d2110" stroke-width="1.2"/><path d="M8 23.5h32c0 9-6.5 14.5-16 14.5S8 32.5 8 23.5z" fill="#0284c7" stroke="#3d2110" stroke-width="1.2"/><path d="M10.5 26.5c4 5.5 23 5.5 27 0" fill="none" stroke="#38bdf8" stroke-width="1.3" opacity="0.75"/><ellipse cx="24" cy="23.5" rx="15.2" ry="5" fill="#fef08a" stroke="#3d2110" stroke-width="1.2"/><ellipse cx="24" cy="23.8" rx="12.5" ry="3.4" fill="#fde047"/><circle cx="20.5" cy="23" r="2" fill="#f59e0b"/><circle cx="27.5" cy="23.5" r="2" fill="#16a34a"/><circle cx="24" cy="22" r="1.4" fill="#ffffff"/>'
        },
        {
            id: "schnitzel", suit: "eu-savory",
            svg: '<ellipse cx="24" cy="36" rx="17.5" ry="4.5" fill="#cbd5e1" stroke="#3d2110" stroke-width="1.2"/><path d="M9 28.5c-1.5-4.5 2-9.5 7.5-10.5 4.5-0.8 7 1.2 11.5 0.5 5.5-0.8 10.5 2 11 6.5 0.5 4.2-3.5 7.8-8.5 8.5-4.5 0.6-7.5-1.2-12-0.5-4.5 0.7-8-1-9.5-4.5z" fill="#b45309" stroke="#3d2110" stroke-width="1.2" stroke-linejoin="round"/><path d="M11.5 27.5c-1-3.2 1.8-7 6-7.8 3.8-0.7 6 1 9.8 0.4 4.2-0.6 8.2 1.4 8.6 4.8 0.4 3.2-2.6 5.8-6.6 6.4-3.6 0.5-6.2-0.9-9.8-0.4-3.8 0.5-7-0.7-8-3.4z" fill="#f59e0b"/><circle cx="16" cy="24.5" r="1" fill="#fde68a"/><circle cx="22.5" cy="27" r="1.1" fill="#fde68a"/><circle cx="27" cy="23.5" r="1" fill="#fde68a"/><circle cx="19" cy="28.5" r="0.9" fill="#92400e"/><circle cx="25" cy="25" r="0.9" fill="#92400e"/><circle cx="33" cy="18.5" r="4.8" fill="#facc15" stroke="#3d2110" stroke-width="1.2"/><circle cx="33" cy="18.5" r="3.2" fill="#fef9c3"/><path d="M33 15.2v6.6M29.7 18.5h6.6" stroke="#eab308" stroke-width="1.1"/>'
        },
        {
            id: "bratwurst", suit: "eu-savory",
            svg: '<ellipse cx="24" cy="29.5" rx="20.5" ry="9.5" fill="#cbd5e1" stroke="#3d2110" stroke-width="1.2"/><ellipse cx="24" cy="28.7" rx="17.8" ry="7.6" fill="#f8fafc"/><ellipse cx="24" cy="28.5" rx="14" ry="5" fill="#cbd5e1" opacity="0.75"/><g transform="rotate(-12 24 23)"><rect x="10" y="16.5" width="28" height="13.5" rx="6.8" fill="#fde68a" stroke="#3d2110" stroke-width="1.2"/><path d="M12 19.5c6-1.5 18-1.5 24 0" stroke="#fef9c3" stroke-width="1.6" fill="none" stroke-linecap="round"/><rect x="7" y="20.2" width="34" height="6.8" rx="3.4" fill="#9a3412" stroke="#3d2110" stroke-width="1.2"/><path d="M11 23.6l4.3-2 4.3 2 4.3-2 4.3 2 4.3-2" fill="none" stroke="#facc15" stroke-width="1.6" stroke-linecap="round"/></g>'
        },
        {
            id: "fishChips", suit: "eu-savory",
            svg: '<ellipse cx="24" cy="29.5" rx="20.5" ry="9.5" fill="#cbd5e1" stroke="#3d2110" stroke-width="1.2"/><ellipse cx="24" cy="28.7" rx="17.8" ry="7.6" fill="#f8fafc"/><rect x="13" y="25.5" width="18" height="3.8" rx="1.6" fill="#eab308" stroke="#3d2110" stroke-width="1.2"/><rect x="16" y="28.5" width="19" height="3.8" rx="1.6" fill="#facc15" stroke="#3d2110" stroke-width="1.2"/><rect x="11.5" y="28" width="16" height="3.6" rx="1.6" fill="#fde047" stroke="#3d2110" stroke-width="1.2"/><g transform="rotate(-10 23 20)"><path d="M9.5 19.5c2-4.5 15-6.5 26-3.5 2.5 0.7 2.5 4.8 0 6-9 4-23 3.5-26-2.5z" fill="#b45309" stroke="#3d2110" stroke-width="1.2"/><path d="M11 19c2-3.5 13-5.2 23-2.8 1.8 0.5 1.8 3.6 0 4.5-8 3-20 2.8-23-1.7z" fill="#f59e0b"/><path d="M14 19l15-1.5" stroke="#fef3c7" stroke-width="1.4" stroke-linecap="round"/></g>'
        },
        {
            id: "gyros", suit: "eu-savory",
            svg: '<polygon points="12.5,14.5 35.5,14.5 28,38 20,38" fill="#fde68a" stroke="#3d2110" stroke-width="1.2" stroke-linejoin="round"/><polygon points="14.5,15.5 33.5,15.5 27,36.5 21,36.5" fill="#fef3c7"/><circle cx="18.5" cy="14" r="4.2" fill="#22c55e" stroke="#3d2110" stroke-width="1.2"/><circle cx="29.5" cy="14" r="4.2" fill="#dc2626" stroke="#3d2110" stroke-width="1.2"/><circle cx="24" cy="13" r="4.8" fill="#9a3412" stroke="#3d2110" stroke-width="1.2"/><path d="M17 24h14M18.5 29h11" stroke="#d97706" stroke-width="1.4" stroke-linecap="round"/>'
        },
        {
            id: "fondue", suit: "eu-savory",
            svg: '<path d="M11 22h26v8a8.5 8.5 0 0 1-8.5 8.5h-9A8.5 8.5 0 0 1 11 30v-8z" fill="#dc2626" stroke="#3d2110" stroke-width="1.2"/><path d="M13 25h22v4a6 6 0 0 1-6 6H19a6 6 0 0 1-6-6v-4z" fill="#ef4444" opacity="0.65"/><ellipse cx="24" cy="22" rx="13" ry="4.2" fill="#facc15" stroke="#3d2110" stroke-width="1.2"/><ellipse cx="23" cy="21.8" rx="9" ry="2.4" fill="#fef08a"/><line x1="31.5" y1="8.5" x2="23" y2="21.5" stroke="#3d2110" stroke-width="1.6" stroke-linecap="round"/><rect x="29" y="7.5" width="4.5" height="4.5" rx="1.2" fill="#fde68a" stroke="#3d2110" stroke-width="1.2"/>'
        },
        {
            id: "goulash", suit: "eu-savory",
            svg: '<path d="M9 21h30v7.5a10 10 0 0 1-10 10H19a10 10 0 0 1-10-10V21z" fill="#334155" stroke="#3d2110" stroke-width="1.2"/><path d="M11.5 24h25v4a7.5 7.5 0 0 1-7.5 7.5H19a7.5 7.5 0 0 1-7.5-7.5v-4z" fill="#475569" opacity="0.65"/><ellipse cx="24" cy="21" rx="15" ry="4.6" fill="#b91c1c" stroke="#3d2110" stroke-width="1.2"/><ellipse cx="24" cy="21.2" rx="12" ry="3.2" fill="#dc2626"/><circle cx="20" cy="21" r="2.1" fill="#f59e0b"/><circle cx="28" cy="21" r="1.9" fill="#fef08a"/><circle cx="24" cy="20" r="1.3" fill="#ffffff"/>'
        },
        {
            id: "moussaka", suit: "eu-savory",
            svg: '<ellipse cx="24" cy="28" rx="20.5" ry="10.5" fill="#cbd5e1" stroke="#3d2110" stroke-width="1.2"/><ellipse cx="24" cy="27.2" rx="17.8" ry="8.6" fill="#f8fafc" stroke="#38bdf8" stroke-width="1.2"/><polygon points="24,21.2 37.8,27.6 24,34 10.2,27.6" fill="#cbd5e1" opacity="0.75"/><path d="M11 27.2L24 33.2l13-6v-3.2L24 30l-13-6z" fill="#fde68a" stroke="#3d2110" stroke-width="1.2" stroke-linejoin="round"/><path d="M11 24L24 30l13-6v-3.6L24 26.4l-13-6z" fill="#7c2d12" stroke="#3d2110" stroke-width="1.2" stroke-linejoin="round"/><path d="M11 20.4L24 26.4l13-6v-3.2L24 23.2l-13-6z" fill="#fef3c7" stroke="#3d2110" stroke-width="1.2" stroke-linejoin="round"/><polygon points="24,11.2 37,17.2 24,23.2 11,17.2" fill="#f59e0b" stroke="#3d2110" stroke-width="1.2" stroke-linejoin="round"/><polygon points="24,12.4 34.8,17.2 24,22 13.2,17.2" fill="#fbbf24"/><path d="M24 14.5c-2.5-2-4.2-0.5-3.4 1.8 1.5 0.5 3.4-0.5 3.4-1.8zM24 14.5c2.5-2 4.2-0.5 3.4 1.8-1.5 0.5-3.4-0.5-3.4-1.8z" fill="#65a30d" stroke="#3d2110" stroke-width="1.2"/>'
        },

        // European Desserts (7) — Layered Culinary Vector Art
        {
            id: "sachertorte", suit: "eu-sweet",
            svg: '<ellipse cx="24" cy="34.8" rx="19" ry="6.8" fill="#cbd5e1" stroke="#3d2110" stroke-width="1.2"/><ellipse cx="24" cy="34" rx="16.5" ry="5.2" fill="#f8fafc"/><polygon points="10,22.5 34.5,17.5 34.5,31.5 10,33.5" fill="#3b1506" stroke="#3d2110" stroke-width="1.2" stroke-linejoin="round"/><polygon points="34.5,17.5 38.5,22 38.5,30.5 34.5,31.5" fill="#270d03" stroke="#3d2110" stroke-width="1.2" stroke-linejoin="round"/><polygon points="10,22.5 29.5,12.5 38.5,22 34.5,17.5" fill="#5c240c" stroke="#3d2110" stroke-width="1.2" stroke-linejoin="round"/><line x1="10.5" y1="27.8" x2="34" y2="24.5" stroke="#f59e0b" stroke-width="2"/><circle cx="27.5" cy="17.2" r="2.6" fill="#dc2626" stroke="#3d2110" stroke-width="1.2"/><circle cx="26.6" cy="16.3" r="0.8" fill="#fca5a5"/>'
        },
        {
            id: "tiramisu", suit: "eu-sweet",
            svg: '<ellipse cx="24" cy="28" rx="20.5" ry="10.5" fill="#cbd5e1" stroke="#3d2110" stroke-width="1.2"/><ellipse cx="24" cy="27.2" rx="17.8" ry="8.6" fill="#f8fafc"/><polygon points="24,21.2 37.8,27.6 24,34 10.2,27.6" fill="#cbd5e1" opacity="0.75"/><path d="M11 27.2L24 33.2l13-6v-3.2L24 30l-13-6z" fill="#fde68a" stroke="#3d2110" stroke-width="1.2" stroke-linejoin="round"/><path d="M11 24L24 30l13-6v-3.6L24 26.4l-13-6z" fill="#fffbeb" stroke="#3d2110" stroke-width="1.2" stroke-linejoin="round"/><path d="M11 20.4L24 26.4l13-6v-3.2L24 23.2l-13-6z" fill="#d97706" stroke="#3d2110" stroke-width="1.2" stroke-linejoin="round"/><polygon points="24,11.2 37,17.2 24,23.2 11,17.2" fill="#6b2f10" stroke="#3d2110" stroke-width="1.2" stroke-linejoin="round"/><circle cx="21.5" cy="17.2" r="2.2" fill="#fffbeb" stroke="#3d2110" stroke-width="1.2"/><circle cx="26.5" cy="17.2" r="2.2" fill="#fffbeb" stroke="#3d2110" stroke-width="1.2"/>'
        },
        {
            id: "cremeBrulee", suit: "eu-sweet",
            svg: '<rect x="10" y="22" width="28" height="13.5" rx="4.5" fill="#f8fafc" stroke="#3d2110" stroke-width="1.2"/><path d="M14.5 25.5v6.5M20.5 25.5v6.5M27.5 25.5v6.5M33.5 25.5v6.5" stroke="#cbd5e1" stroke-width="1.4" stroke-linecap="round"/><ellipse cx="24" cy="22" rx="14" ry="4.5" fill="#b45309" stroke="#3d2110" stroke-width="1.2"/><ellipse cx="24" cy="21.8" rx="11.5" ry="3.2" fill="#f59e0b"/><circle cx="24" cy="19" r="2.6" fill="#dc2626" stroke="#3d2110" stroke-width="1.2"/>'
        },
        {
            id: "eclair", suit: "eu-sweet",
            svg: '<ellipse cx="24" cy="29.5" rx="20.5" ry="9.5" fill="#cbd5e1" stroke="#3d2110" stroke-width="1.2"/><ellipse cx="24" cy="28.7" rx="17.8" ry="7.6" fill="#f8fafc"/><ellipse cx="24" cy="29" rx="14.5" ry="4.5" fill="#cbd5e1" opacity="0.75"/><g transform="rotate(-14 24 24)"><rect x="8.5" y="18.5" width="31" height="11.5" rx="5.8" fill="#d97706" stroke="#3d2110" stroke-width="1.2"/><rect x="10" y="23.5" width="28" height="4.8" rx="2.4" fill="#fef3c7"/><path d="M10 21.2c3-2.5 25-2.5 28 0 0 2.5-3 3.5-6 2.5-3-1-5 1-8 0-3-1-5 1-8 0-3 1-6 0-6-2.5z" fill="#3b1506" stroke="#3d2110" stroke-width="1.2"/><path d="M13 19.8h22" stroke="#92400e" stroke-width="1.3" stroke-linecap="round"/></g>'
        },
        {
            id: "baklava", suit: "eu-sweet",
            svg: '<ellipse cx="24" cy="28.5" rx="20.5" ry="10.2" fill="#cbd5e1" stroke="#3d2110" stroke-width="1.2"/><ellipse cx="24" cy="27.7" rx="17.8" ry="8.4" fill="#f8fafc"/><polygon points="24,21.5 37.5,27.8 24,34 10.5,27.8" fill="#cbd5e1" opacity="0.75"/><path d="M11 27.5L24 33.5l13-6v-3.5L24 30l-13-6z" fill="#b45309" stroke="#3d2110" stroke-width="1.2" stroke-linejoin="round"/><path d="M11 24L24 30l13-6v-3.2L24 26.8l-13-6z" fill="#fde68a" stroke="#3d2110" stroke-width="1.2" stroke-linejoin="round"/><polygon points="24,14.2 37,20.5 24,26.8 11,20.5" fill="#f59e0b" stroke="#3d2110" stroke-width="1.2" stroke-linejoin="round"/><polygon points="24,15.8 33.8,20.5 24,25.2 14.2,20.5" fill="#fbbf24"/><ellipse cx="24" cy="20.5" rx="4.2" ry="2.4" fill="#16a34a" stroke="#3d2110" stroke-width="1.2"/><circle cx="22.8" cy="19.8" r="1" fill="#86efac"/>'
        },
        {
            id: "pannaCotta", suit: "eu-sweet",
            svg: '<ellipse cx="24" cy="36" rx="15" ry="3.5" fill="#cbd5e1" stroke="#3d2110" stroke-width="1.2"/><path d="M13 35.5l3.5-16.5h15l3.5 16.5z" fill="#fffbeb" stroke="#3d2110" stroke-width="1.2" stroke-linejoin="round"/><path d="M16.2 19h15.6l-1 4.5H17.2z" fill="#e11d48"/><circle cx="24" cy="15.5" r="3" fill="#be123c" stroke="#3d2110" stroke-width="1.2"/><circle cx="23" cy="14.5" r="0.9" fill="#fda4af"/>'
        },
        {
            id: "profiteroles", suit: "eu-sweet",
            svg: '<circle cx="17.5" cy="29.5" r="6.5" fill="#d97706" stroke="#3d2110" stroke-width="1.2"/><circle cx="16.5" cy="28.5" r="4.5" fill="#f59e0b"/><circle cx="30.5" cy="29.5" r="6.5" fill="#d97706" stroke="#3d2110" stroke-width="1.2"/><circle cx="29.5" cy="28.5" r="4.5" fill="#f59e0b"/><circle cx="24" cy="19.5" r="6.5" fill="#3b1506" stroke="#3d2110" stroke-width="1.2"/><circle cx="22.5" cy="18" r="2" fill="#78350f"/><path d="M14 27c3 2.2 17 2.2 20 0" fill="none" stroke="#3b1506" stroke-width="2" stroke-linecap="round"/>'
        },

        // Special Bonus Suit 1: Cutlery (4 x 1 — any two Cutlery tiles match!)
        {
            id: "fork", suit: "bonus-cutlery", bonus: true,
            svg: '<path d="M18.5 9v10.5a5.5 5.5 0 0 0 11 0V9M24 9v30" fill="none" stroke="#3d2110" stroke-width="2.2" stroke-linecap="round"/><path d="M23.3 9v30" fill="none" stroke="#f8fafc" stroke-width="0.9" stroke-linecap="round"/>'
        },
        {
            id: "knife", suit: "bonus-cutlery", bonus: true,
            svg: '<path d="M22 9c5.5 0 7.5 6 7.5 15.5H22V9z" fill="#cbd5e1" stroke="#3d2110" stroke-width="1.2" stroke-linejoin="round"/><path d="M23.5 11.5c3 0.5 4.2 4.5 4.2 11.5h-4.2V11.5z" fill="#f8fafc"/><rect x="22" y="24.5" width="4.5" height="14.5" rx="2" fill="#78350f" stroke="#3d2110" stroke-width="1.2"/><rect x="23" y="26" width="1.4" height="11.5" rx="0.7" fill="#b45309"/>'
        },
        {
            id: "spoon", suit: "bonus-cutlery", bonus: true,
            svg: '<ellipse cx="24" cy="16" rx="5.8" ry="7.8" fill="#cbd5e1" stroke="#3d2110" stroke-width="1.2"/><ellipse cx="24" cy="16" rx="4" ry="5.6" fill="#e2e8f0"/><ellipse cx="22.3" cy="14.2" rx="1.5" ry="2.8" fill="#ffffff"/><rect x="22" y="23.8" width="4" height="15" rx="2" fill="#cbd5e1" stroke="#3d2110" stroke-width="1.2"/><rect x="23" y="25" width="1.2" height="12.5" rx="0.6" fill="#f8fafc"/>'
        },
        {
            id: "ladle", suit: "bonus-cutlery", bonus: true,
            svg: '<path d="M27 10v20a6.5 6.5 0 0 1-13 0h13" fill="#cbd5e1" stroke="#3d2110" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 31.5a4.8 4.8 0 0 0 9 0h-9z" fill="#f8fafc"/><path d="M27 10h4" stroke="#3d2110" stroke-width="1.8" stroke-linecap="round"/>'
        },

        // Special Bonus Suit 2: Dishes (4 x 1 — any two Dishes tiles match!)
        {
            id: "plate", suit: "bonus-dishes", bonus: true,
            svg: '<circle cx="24" cy="24" r="14.8" fill="#e2e8f0" stroke="#3d2110" stroke-width="1.2"/><circle cx="24" cy="24" r="12.5" fill="#ffffff"/><circle cx="24" cy="24" r="9" fill="none" stroke="#0284c7" stroke-width="1.4"/><circle cx="24" cy="24" r="7.2" fill="none" stroke="#38bdf8" stroke-width="0.8" stroke-dasharray="2 2"/>'
        },
        {
            id: "bowl", suit: "bonus-dishes", bonus: true,
            svg: '<path d="M9.5 21h29c0 9.5-6 15.5-14.5 15.5S9.5 30.5 9.5 21z" fill="#0284c7" stroke="#3d2110" stroke-width="1.2"/><path d="M11.5 23h25c0 7-4.8 11.5-12.5 11.5S11.5 30 11.5 23z" fill="#38bdf8"/><path d="M13 24.5h22" stroke="#bae6fd" stroke-width="1.4" stroke-linecap="round"/><line x1="17.5" y1="36.5" x2="30.5" y2="36.5" stroke="#3d2110" stroke-width="1.8" stroke-linecap="round"/>'
        },
        {
            id: "cup", suit: "bonus-dishes", bonus: true,
            svg: '<path d="M11 17h18v11a8 8 0 0 1-8 8h-2a8 8 0 0 1-8-8V17z" fill="#fffbeb" stroke="#3d2110" stroke-width="1.2"/><path d="M13 19h5v9a5 5 0 0 0 2 4h-1a6 6 0 0 1-6-6v-7z" fill="#fef3c7"/><path d="M29 19h4.5a3.2 3.2 0 0 1 0 6.4H29" fill="none" stroke="#3d2110" stroke-width="1.6"/><line x1="9" y1="37" x2="33" y2="37" stroke="#3d2110" stroke-width="1.8" stroke-linecap="round"/>'
        },
        {
            id: "pot", suit: "bonus-dishes", bonus: true,
            svg: '<rect x="11" y="18" width="26" height="18" rx="4.5" fill="#b91c1c" stroke="#3d2110" stroke-width="1.2"/><rect x="12.5" y="19.5" width="23" height="14" rx="3" fill="#dc2626"/><rect x="14" y="21" width="5" height="11" rx="2" fill="#f87171" opacity="0.55"/><path d="M9 18h30M21 13.5h6M7 23h4M37 23h4" stroke="#3d2110" stroke-width="1.8" stroke-linecap="round"/>'
        }
    ]

    // Normalize outlines across all TILE_DEFS once at startup.
    for (const def of TILE_DEFS) {
        def.svg = def.svg
            .replace(/#2a1810/g, "#3d2110")
            .replace(/stroke-width="[12]\.[0-9]"/g, 'stroke-width="1.2"')
    }

    // --- Board Layouts for Lunch (48), Dinner (72), Banquet (144) ---
    // Half-grid coordinates: 1 tile = 2 units wide x 2 units tall.
    function buildLayout(diff) {
        const coords = []

        if (diff === "easy") {
            // LUNCH: 48 tiles (24 pairs)
            for (let r = 0; r < 4; r++) {
                for (let c = 0; c < 8; c++) {
                    coords.push({ x: c * 2, y: r * 2, z: 0 })
                }
            }
            for (let r = 0; r < 3; r++) {
                for (let c = 0; c < 4; c++) {
                    coords.push({ x: (c + 2) * 2, y: r * 2 + 1, z: 1 })
                }
            }
            for (let r = 0; r < 2; r++) {
                for (let c = 0; c < 2; c++) {
                    coords.push({ x: (c + 3) * 2, y: (r + 1) * 2, z: 2 })
                }
            }
            return coords // 32 + 12 + 4 = 48 tiles
        }

        if (diff === "medium") {
            // DINNER: 72 tiles (36 pairs) — Solid 5x9 base + 3 stepped pyramid tiers
            for (let r = 0; r < 5; r++) {
                for (let c = 0; c < 9; c++) {
                    coords.push({ x: c * 2, y: r * 2, z: 0 })
                }
            }
            for (let r = 0; r < 4; r++) {
                for (let c = 0; c < 5; c++) {
                    coords.push({ x: (c + 2) * 2, y: r * 2 + 1, z: 1 })
                }
            }
            for (let r = 0; r < 2; r++) {
                for (let c = 0; c < 3; c++) {
                    coords.push({ x: (c + 3) * 2, y: r * 2 + 3, z: 2 })
                }
            }
            coords.push({ x: 8, y: 4, z: 3 })
            return coords // 45 + 20 + 6 + 1 = 72 tiles
        }

        // BANQUET (hard): 144 tiles — Classic Stepped Turtle Pyramid
        const rowSpecs0 = [
            { y: 0, startX: 2, count: 12 },
            { y: 2, startX: 6, count: 8 },
            { y: 4, startX: 4, count: 10 },
            { y: 6, startX: 2, count: 12 },
            { y: 8, startX: 2, count: 12 },
            { y: 10, startX: 4, count: 10 },
            { y: 12, startX: 6, count: 8 },
            { y: 14, startX: 2, count: 12 }
        ]
        rowSpecs0.forEach(({ y, startX, count }) => {
            for (let c = 0; c < count; c++) {
                coords.push({ x: startX + c * 2, y, z: 0 })
            }
        })
        coords.push({ x: 0, y: 7, z: 0 })
        coords.push({ x: 26, y: 7, z: 0 })
        coords.push({ x: 28, y: 7, z: 0 })

        for (let r = 0; r < 6; r++) {
            for (let c = 0; c < 6; c++) {
                coords.push({ x: 8 + c * 2, y: 2 + r * 2, z: 1 })
            }
        }
        for (let r = 0; r < 4; r++) {
            for (let c = 0; c < 4; c++) {
                coords.push({ x: 10 + c * 2, y: 4 + r * 2, z: 2 })
            }
        }
        for (let r = 0; r < 2; r++) {
            for (let c = 0; c < 2; c++) {
                coords.push({ x: 12 + c * 2, y: 6 + r * 2, z: 3 })
            }
        }
        coords.push({ x: 13, y: 7, z: 4 })

        return coords // 87 + 36 + 16 + 4 + 1 = 144 tiles
    }

    // --- Shared Arcade Web Audio Synth + MP3 Background Music ---
    class ArcadeAudio {
        constructor() {
            this.ctx = null
            this.bgMusicEnabled = storage.getBgmEnabled(true)
            this.sfxEnabled = storage.getSfxEnabled(true)

            this.bgMusicTimer = null
            this.step = 0
            this.unlocked = false

            this.mp3Available = true
            this.bgMusicAudio = audioShared.createBgmElement("./assets/bgm-feast.mp3", BG_MUSIC_VOLUME)
            this.bgMusicAudio.addEventListener("error", () => {
                this.mp3Available = false
                if (this.bgMusicEnabled && this.unlocked && !document.hidden) {
                    this.startSynthBgMusic()
                }
            })
        }

        init() {
            if (!this.ctx) {
                const AudioCtx = audioShared.getAudioContextConstructor()
                if (AudioCtx) this.ctx = new AudioCtx()
            }
            if (this.ctx && this.ctx.state === "suspended") {
                this.ctx.resume().catch(() => { })
            }
            this.unlocked = true
            if (this.bgMusicEnabled && !document.hidden) {
                this.startBgMusic()
            }
        }

        playTone(freq, duration = 0.08, type = "sine", gainVal = 0.035, delay = 0) {
            if (!this.sfxEnabled || !this.ctx) return
            audioShared.playTone(this.ctx, {
                freq,
                duration,
                type,
                gain: gainVal,
                attack: 0.012,
                delay
            })
        }

        sfxSelect() {
            this.playTone(1046.50, 0.045, "sine", 0.036, 0)
            this.playTone(1567.98, 0.065, "triangle", 0.028, 0.032)
        }

        sfxBlocked() {
            this.playTone(320, 0.028, "triangle", 0.032, 0)
            this.playTone(260, 0.032, "triangle", 0.028, 0.055)
        }

        sfxMatch(combo = 1) {
            const mult = 1 + Math.min(combo - 1, 6) * 0.06
            this.playTone(587.33 * mult, 0.14, "sine", 0.04, 0)
            this.playTone(739.99 * mult, 0.16, "sine", 0.035, 0.045)
            this.playTone(880.00 * mult, 0.22, "triangle", 0.03, 0.09)
        }

        sfxUndo() {
            this.playTone(523.25, 0.09, "sine", 0.032, 0)
            this.playTone(392.00, 0.12, "sine", 0.032, 0.055)
        }

        sfxWin() {
            const notes = [523.25, 659.25, 783.99, 987.77, 1174.66]
            notes.forEach((f, i) => {
                this.playTone(f, 0.26, "sine", 0.038, i * 0.085)
                this.playTone(f * 2, 0.14, "triangle", 0.01, i * 0.085)
            })
        }

        startSynthBgMusic() {
            if (this.bgMusicTimer || !this.bgMusicEnabled || document.hidden) return
            const seq = [
                261.63, 329.63, 392.00, 493.88,
                220.00, 261.63, 329.63, 392.00,
                174.61, 220.00, 261.63, 349.23,
                196.00, 246.94, 293.66, 392.00
            ]
            this.bgMusicTimer = setInterval(() => {
                if (!this.bgMusicEnabled || !this.ctx || this.ctx.state !== "running" || document.hidden) return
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

        stopSynthBgMusic() {
            if (this.bgMusicTimer) {
                clearInterval(this.bgMusicTimer)
                this.bgMusicTimer = null
            }
        }

        startBgMusic() {
            if (!this.bgMusicEnabled || document.hidden) return
            if (this.mp3Available) {
                const p = this.bgMusicAudio.play()
                if (p && typeof p.then === "function") {
                    p.then(() => this.stopSynthBgMusic()).catch(() => {
                        if (!this.mp3Available) this.startSynthBgMusic()
                    })
                } else if (!this.bgMusicAudio.paused) {
                    this.stopSynthBgMusic()
                }
            } else {
                this.startSynthBgMusic()
            }
        }

        stopBgMusic() {
            this.stopSynthBgMusic()
            this.bgMusicAudio.pause()
        }

        toggleBgMusic() {
            this.init()
            this.bgMusicEnabled = !this.bgMusicEnabled
            storage.setBgmEnabled(this.bgMusicEnabled)
            if (this.bgMusicEnabled) this.startBgMusic()
            else this.stopBgMusic()
            return this.bgMusicEnabled
        }

        toggleSfx() {
            this.init()
            this.sfxEnabled = !this.sfxEnabled
            storage.setSfxEnabled(this.sfxEnabled)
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
            if (other.z > tile.z) {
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

    function canTilesMatch(a, b) {
        if (!a || !b || a.id === b.id) return false
        if (a.def.bonus && b.def.bonus) {
            return a.def.suit === b.def.suit
        }
        return a.def.id === b.def.id
    }

    function shuffleArray(arr) {
        return utils.shuffleArray(arr)
    }

    function buildPairPool(pairCount) {
        const standard = TILE_DEFS.filter((d) => !d.bonus)
        const cutlery = TILE_DEFS.filter((d) => d.suit === "bonus-cutlery")
        const dishes = TILE_DEFS.filter((d) => d.suit === "bonus-dishes")

        if (pairCount === 72) {
            const pairs = []
            standard.forEach((def) => {
                pairs.push([def, def], [def, def])
            })
            const cShuf = shuffleArray([...cutlery])
            const dShuf = shuffleArray([...dishes])
            pairs.push([cShuf[0], cShuf[1]], [cShuf[2], cShuf[3]])
            pairs.push([dShuf[0], dShuf[1]], [dShuf[2], dShuf[3]])
            return shuffleArray(pairs)
        }

        if (pairCount === 36) {
            const pairs = standard.map((def) => [def, def])
            const cShuf = shuffleArray([...cutlery])
            const dShuf = shuffleArray([...dishes])
            pairs.push([cShuf[0], cShuf[1]])
            pairs.push([dShuf[0], dShuf[1]])
            return shuffleArray(pairs)
        }

        const pool = []
        const shuffledDefs = shuffleArray([...standard])
        for (let i = 0; i < pairCount; i++) {
            const def = shuffledDefs[i % shuffledDefs.length]
            pool.push([def, def])
        }
        return shuffleArray(pool)
    }

    const SEEDS_STORAGE_KEY = "arcade_feast_seeds_v1"
    const verifiedSeeds = (() => {
        const fallback = { easy: [], medium: [], hard: [] }
        try {
            const raw = localStorage.getItem(SEEDS_STORAGE_KEY)
            if (!raw) return fallback
            const parsed = JSON.parse(raw)
            for (const k of ["easy", "medium", "hard"]) {
                if (!Array.isArray(parsed[k])) parsed[k] = []
            }
            return parsed
        } catch {
            return fallback
        }
    })()

    function persistSeeds() {
        try {
            localStorage.setItem(SEEDS_STORAGE_KEY, JSON.stringify(verifiedSeeds))
        } catch {
            // storage blocked — seeds stay in-memory only
        }
    }

    function isDeadEndState(simTiles) {
        let remaining = 0
        for (let i = 0; i < simTiles.length; i++) {
            if (!simTiles[i].removed) remaining++
        }
        if (remaining === 0) return false
        const free = simTiles.filter((t) => isTileFree(t, simTiles))
        return free.length < 2
    }

    function solveRemovalOrder(layout, deadline) {
        const simTiles = layout.map((pos, idx) => ({
            id: idx,
            x: pos.x,
            y: pos.y,
            z: pos.z,
            removed: false
        }))
        const order = []

        function backtrack() {
            if (order.length * 2 === simTiles.length) return true
            if (performance.now() > deadline) return false

            const freeTiles = simTiles.filter((t) => isTileFree(t, simTiles))
            if (freeTiles.length < 2) return false

            shuffleArray(freeTiles)
            freeTiles.sort((a, b) => (b.z - a.z) + (Math.random() * 2.0 - 1.0))

            let tried = 0
            for (let i = 0; i < freeTiles.length - 1 && tried < 4; i++) {
                const a = freeTiles[i]
                let partnerIdx = i + 1
                for (let k = i + 1; k < freeTiles.length; k++) {
                    const cand = freeTiles[k]
                    const isAdjacent = cand.z === a.z && Math.abs(cand.x - a.x) <= 2 && Math.abs(cand.y - a.y) <= 2
                    if (!isAdjacent) {
                        partnerIdx = k
                        break
                    }
                }
                const b = freeTiles[partnerIdx]
                tried++

                a.removed = true
                b.removed = true
                order.push([a.id, b.id])

                if (!isDeadEndState(simTiles) && backtrack()) {
                    return true
                }

                order.pop()
                a.removed = false
                b.removed = false
            }
            return false
        }

        return backtrack() ? order : null
    }

    function generateSolvableTiles(diff) {
        const layout = buildLayout(diff)
        const pairPool = buildPairPool(layout.length / 2)
        const deadline = performance.now() + SOLVER_BUDGET_MS

        let removalOrder = solveRemovalOrder(layout, deadline)
        if (removalOrder) {
            if (verifiedSeeds[diff].length < 5) {
                verifiedSeeds[diff].push(removalOrder)
                persistSeeds()
            }
        } else if (verifiedSeeds[diff].length > 0) {
            const pool = verifiedSeeds[diff]
            removalOrder = pool[Math.floor(Math.random() * pool.length)]
        }

        if (removalOrder) {
            const finalTiles = layout.map((pos, idx) => ({
                id: idx,
                x: pos.x,
                y: pos.y,
                z: pos.z,
                removed: false,
                def: null
            }))
            removalOrder.forEach(([idA, idB], pairIdx) => {
                const pair = pairPool[Math.min(pairIdx, pairPool.length - 1)]
                finalTiles[idA].def = pair[0]
                finalTiles[idB].def = pair[1]
            })
            return finalTiles
        }

        const retryOrder = solveRemovalOrder(layout, performance.now() + 2000)
        if (retryOrder) {
            verifiedSeeds[diff].push(retryOrder)
            persistSeeds()
            const finalTiles = layout.map((pos, idx) => ({
                id: idx,
                x: pos.x,
                y: pos.y,
                z: pos.z,
                removed: false,
                def: null
            }))
            retryOrder.forEach(([idA, idB], pairIdx) => {
                const pair = pairPool[Math.min(pairIdx, pairPool.length - 1)]
                finalTiles[idA].def = pair[0]
                finalTiles[idB].def = pair[1]
            })
            return finalTiles
        }

        return layout.map((pos, idx) => ({
            id: idx,
            x: pos.x,
            y: pos.y,
            z: pos.z,
            removed: false,
            def: pairPool[Math.min(Math.floor(idx / 2), pairPool.length - 1)][idx % 2]
        }))
    }

    // --- Game State & DOM References ---
    const audio = new ArcadeAudio()
    const state = {
        lang: storage.getLang(),
        diff: "easy",
        tiles: [],
        selectedId: null,
        hintIds: [],
        blockerIds: [],
        hintCycleCount: 0,
        clearingIds: [],
        clearTimerId: null,
        history: [],
        hintsLeft: INITIAL_HINTS,
        shufflesLeft: INITIAL_SHUFFLES,
        shufflesUsed: 0,
        seconds: 0,
        timerHandle: null,
        overlayMode: null,
        undoLockUntil: 0,
        comboCount: 0,
        lastMatchAt: 0
    }

    const tileEls = new Map()
    const tileById = new Map()
    const boardEl = document.getElementById("mahjongBoard")
    const pairsValEl = document.getElementById("pairsVal")
    const openMatchesValEl = document.getElementById("openMatchesVal")
    const openBoxEl = openMatchesValEl ? openMatchesValEl.closest(".stat-box") : null
    const timerValEl = document.getElementById("timerVal")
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
    const bgMusicToggleBtn = document.getElementById("bgmToggleBtn")
    const sfxToggleBtn = document.getElementById("sfxToggleBtn")
    const newGameBtn = document.getElementById("newGameBtn")
    const undoBtn = document.getElementById("undoBtn")
    const hintBtn = document.getElementById("hintBtn")
    const hintLabelEl = document.getElementById("hintLabel")
    const shuffleBtn = document.getElementById("shuffleBtn")
    const shuffleLabelEl = document.getElementById("shuffleLabel")
    const deselectBtn = document.getElementById("deselectBtn")
    const diffButtons = Array.from(document.querySelectorAll(".diff-btn"))

    if (!boardEl || !I18N) return

    // Shared SVG lighting & shading definitions for all 42 dish tiles
    const sharedSvgDefs = document.createElementNS("http://www.w3.org/2000/svg", "svg")
    sharedSvgDefs.setAttribute("width", "0")
    sharedSvgDefs.setAttribute("height", "0")
    sharedSvgDefs.style.position = "absolute"
    sharedSvgDefs.innerHTML = `
      <defs>
        <filter id="dishDepth" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="1.8" stdDeviation="1.1" flood-color="#3b1d0e" flood-opacity="0.28"/>
        </filter>
        <radialGradient id="plateGloss" cx="35%" cy="25%" r="70%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="feastAmbientLight" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#fff9e9" stop-opacity="0.22"/>
          <stop offset="50%" stop-color="#ffffff" stop-opacity="0"/>
          <stop offset="100%" stop-color="#3d2110" stop-opacity="0.12"/>
        </linearGradient>
      </defs>
    `
    document.body.prepend(sharedSvgDefs)

    function setText(id, text) {
        const el = document.getElementById(id)
        if (el) el.textContent = text
    }

    function dict() {
        return I18N[state.lang] || I18N.en
    }

    function clearPendingMatchTimer() {
        if (state.clearTimerId !== null) {
            window.clearTimeout(state.clearTimerId)
            state.clearTimerId = null
        }
        state.clearingIds = []
    }

    function spawnMatchPopup(tileA, tileB, combo) {
        const elA = tileEls.get(tileA.id)
        const elB = tileEls.get(tileB.id)
        if (!elA || !elB || !boardEl) return

        const midX = (parseFloat(elA.style.left) + parseFloat(elB.style.left)) / 2 + parseFloat(elA.style.width) / 2
        const midY = (parseFloat(elA.style.top) + parseFloat(elB.style.top)) / 2

        const toast = document.createElement("div")
        toast.className = "match-toast"
        toast.style.left = `${midX}%`
        toast.style.top = `${midY}%`
        if (combo > 1) {
            toast.textContent = state.lang === "ro" ? `🔥 ${combo}x OSPĂȚ!` : `🔥 ${combo}x FEAST!`
        } else {
            toast.textContent = state.lang === "ro" ? "✨ DELICIOS!" : "✨ DELICIOUS!"
        }
        boardEl.appendChild(toast)
        toast.addEventListener("animationend", () => toast.remove(), { once: true })
    }

    function updateToolLabels() {
        const d = dict()
        if (hintLabelEl) hintLabelEl.textContent = d.hintPrefix + " (" + state.hintsLeft + ")"
        if (shuffleLabelEl) shuffleLabelEl.textContent = d.shufflePrefix + " (" + state.shufflesLeft + ")"
        if (shufflesReadoutEl) shufflesReadoutEl.textContent = d.shufflesReadout(state.shufflesLeft)
    }

    function updateTileLabelsInPlace() {
        const d = dict()
        for (const tile of state.tiles) {
            const el = tileEls.get(tile.id)
            if (!el) continue
            const fullTitle = d.tiles[tile.def.id] || tile.def.id.toUpperCase()
            const shortLabel = (d.shortTiles && d.shortTiles[tile.def.id]) || fullTitle
            el.setAttribute("aria-label", fullTitle)
            el.title = fullTitle
            el.classList.toggle("is-bonus", Boolean(tile.def.bonus))

            const tagEl = el.querySelector(".mj-tile-tag")
            if (tagEl) tagEl.textContent = shortLabel
        }
    }

    function applyLocalization() {
        const d = dict()
        document.documentElement.lang = d.htmlLang
        document.title = d.pageTitle
        const metaDesc = document.querySelector('meta[name="description"]')
        if (metaDesc) metaDesc.setAttribute("content", d.metaDesc)
        if (langToggleBtn) {
            langToggleBtn.textContent = d.langBtn
            langToggleBtn.title = d.langTitle
            langToggleBtn.setAttribute("aria-pressed", String(state.lang === "ro"))
        }
        setText("backLink", d.backLink)
        if (bgMusicToggleBtn) {
            bgMusicToggleBtn.textContent = audio.bgMusicEnabled ? d.bgmOn : d.bgmOff
            bgMusicToggleBtn.classList.toggle("is-playing", audio.bgMusicEnabled)
            bgMusicToggleBtn.setAttribute("aria-pressed", String(audio.bgMusicEnabled))
        }
        if (sfxToggleBtn) {
            sfxToggleBtn.textContent = audio.sfxEnabled ? d.sfxOn : d.sfxOff
            sfxToggleBtn.classList.toggle("is-on", audio.sfxEnabled)
            sfxToggleBtn.setAttribute("aria-pressed", String(audio.sfxEnabled))
        }
        setText("caseEyebrow", d.eyebrow)
        setText("gameTitle", d.gameTitle)
        setText("gameSubtitle", d.gameSubtitle)
        diffButtons.forEach((btn) => {
            const level = btn.dataset.diff
            if (d.diffLabels[level]) btn.textContent = d.diffLabels[level]
        })
        setText("pairsLabel", d.pairsLabel)
        setText("movesLabel", d.movesLabel)
        setText("timerLabel", d.timerLabel)
        if (newGameBtn) newGameBtn.textContent = d.newGameBtn
        setText("frameClearance", d.stackActive)
        setText("panelHeader", d.panelHeader)
        setText("selectedTag", d.selectedTag)
        setText("undoLabel", d.undoLabel)
        setText("clearLabel", d.clearLabel)
        setText("rulesTitle", d.rulesTitle)
        const rulesListEl = document.getElementById("rulesList")
        if (rulesListEl) rulesListEl.innerHTML = d.rulesHtml
        const keyHintEl = document.getElementById("keyHint")
        if (keyHintEl) keyHintEl.innerHTML = d.keyHintHtml
        setText("dossierStamp", d.stampDefault)
        updateToolLabels()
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
            if (frameCoordEl) frameCoordEl.textContent = d.selectedNone
            if (selectedNameEl) selectedNameEl.textContent = d.noTileLocked
            if (selectedSubEl) selectedSubEl.textContent = d.selectPrompt
        } else {
            const tileTitle = d.tiles[selTile.def.id] || selTile.def.id.toUpperCase()
            const origin = (d.origins && d.origins[selTile.def.id]) || ""
            const actionHint = selTile.def.bonus ? d.bonusReadySub : d.tileReadySub
            if (frameCoordEl) frameCoordEl.textContent = d.selectedPrefix + " " + tileTitle
            if (selectedNameEl) selectedNameEl.textContent = tileTitle
            if (selectedSubEl) selectedSubEl.textContent = origin ? `${origin} · ${actionHint}` : actionHint
        }
    }

    let cachedMatches = null
    let cacheVersion = 0
    let lastTilesVersion = -1

    function invalidateMatchCache() {
        cacheVersion++
    }

    function findAvailableMatches() {
        if (cachedMatches !== null && lastTilesVersion === cacheVersion) {
            return cachedMatches
        }
        const free = state.tiles.filter((tile) => isTileFree(tile, state.tiles))
        const matches = []
        for (let i = 0; i < free.length; i++) {
            for (let j = i + 1; j < free.length; j++) {
                if (canTilesMatch(free[i], free[j])) {
                    matches.push([free[i], free[j]])
                }
            }
        }
        cachedMatches = matches
        lastTilesVersion = cacheVersion
        return matches
    }

    function startTimer() {
        clearInterval(state.timerHandle)
        state.timerHandle = setInterval(() => {
            if (!state.overlayMode && !document.hidden) {
                state.seconds++
                if (timerValEl) timerValEl.textContent = utils.formatTime(state.seconds)
            }
        }, 1000)
    }

    function updateHudAndTools(active, openMatches) {
        if (pairsValEl) pairsValEl.textContent = String(active.length / 2)
        if (openMatchesValEl) openMatchesValEl.textContent = String(openMatches.length)
        if (openBoxEl) {
            openBoxEl.classList.toggle("is-alert", active.length > 0 && openMatches.length === 0)
        }
        const locked = Boolean(state.overlayMode) || state.clearingIds.length > 0
        undoBtn.disabled = state.history.length === 0 || locked
        if (hintBtn) hintBtn.disabled = state.hintsLeft <= 0 || active.length < 2 || locked
        shuffleBtn.disabled = state.shufflesLeft <= 0 || active.length < 2 || locked
        deselectBtn.disabled = state.selectedId === null || locked
        updateToolLabels()
        shuffleBtn.classList.toggle("is-urgent", openMatches.length === 0 && state.shufflesLeft > 0)
    }

    function rebuildBoard() {
        boardEl.innerHTML = ""
        tileEls.clear()

        let maxX = 0
        let maxY = 0
        for (const tile of state.tiles) {
            if (tile.x + 2 > maxX) maxX = tile.x + 2
            if (tile.y + 2 > maxY) maxY = tile.y + 2
        }

        const cols = maxX / 2
        const rows = maxY / 2

        const TILE_ASPECT = 0.72

        const viewportEl = boardEl.closest(".mahjong-viewport")
        if (viewportEl) {
            const boardAspect = (cols * TILE_ASPECT) / rows
            viewportEl.style.setProperty("--board-aspect", `${boardAspect.toFixed(4)} / 1`)
        }

        const padX = 1.2
        const padY = 1.4
        const cellW = (100 - padX * 2) / cols
        const cellH = (100 - padY * 2) / rows

        const tileW = cellW * 0.99
        const tileH = cellH * 0.99

        const liftX = cellW * 0.14
        const liftY = cellH * 0.16

        const sorted = [...state.tiles].sort((a, b) => (a.z - b.z) || (a.y - b.y) || (a.x - b.x))
        const d = dict()

        for (const tile of sorted) {
            const el = document.createElement("button")
            el.type = "button"
            el.className = "mj-tile" + (tile.def.bonus ? " is-bonus" : "") + (tile.def.suit ? ` suit-${tile.def.suit}` : "")

            const leftPct = padX + (tile.x / 2) * cellW - tile.z * liftX
            const topPct = padY + (tile.y / 2) * cellH - tile.z * liftY

            el.style.left = leftPct.toFixed(3) + "%"
            el.style.top = topPct.toFixed(3) + "%"
            el.style.width = tileW.toFixed(3) + "%"
            el.style.height = tileH.toFixed(3) + "%"
            el.style.zIndex = String(tile.z * 100 + tile.y * 5 + tile.x)

            const layerLight = 0.96 + tile.z * 0.02
            el.style.filter = `brightness(${layerLight.toFixed(3)})`
            el.style.setProperty("--tile-z", String(tile.z))
            el.dataset.z = String(tile.z)

            const fullTitle = d.tiles[tile.def.id] || tile.def.id.toUpperCase()
            const shortLabel = (d.shortTiles && d.shortTiles[tile.def.id]) || fullTitle
            el.setAttribute("aria-label", fullTitle)
            el.title = fullTitle

            el.innerHTML =
                `<span class="mj-tile-art" aria-hidden="true">` +
                `<svg viewBox="0 0 48 48" shape-rendering="geometricPrecision" role="presentation" focusable="false">` +
                `<g filter="url(#dishDepth)">${tile.def.svg}</g>` +
                `<rect x="0" y="0" width="48" height="48" rx="6" fill="url(#feastAmbientLight)" pointer-events="none"/>` +
                `</svg>` +
                `</span>` +
                `<span class="mj-tile-tag">${shortLabel}</span>`

            el.addEventListener("click", () => handleTileClick(tile, el))

            el.classList.add("is-dealing")
            el.style.animationDelay = (tile.z * 30) + "ms"
            el.addEventListener("animationend", () => {
                el.classList.remove("is-dealing")
                el.style.animationDelay = ""
            }, { once: true })

            boardEl.appendChild(el)
            tileEls.set(tile.id, el)
        }

        renderBoard(false)
    }

    function renderBoard(needsRebuild = false) {
        if (needsRebuild) {
            rebuildBoard()
            return
        }

        const active = state.tiles.filter((tile) => !tile.removed)
        const openMatches = findAvailableMatches()
        updateHudAndTools(active, openMatches)

        if (active.length === 0) {
            handleWin()
            return
        }

        for (const tile of state.tiles) {
            const el = tileEls.get(tile.id)
            if (!el) continue

            if (tile.removed) {
                el.style.display = "none"
                continue
            }

            el.style.display = ""
            const free = isTileFree(tile, state.tiles)
            el.classList.toggle("is-free", free)
            el.classList.toggle("is-blocked", !free)
            el.classList.toggle("is-selected", state.selectedId === tile.id)
            el.classList.toggle("is-hint", state.hintIds.includes(tile.id))
            el.classList.toggle("is-blocker", state.blockerIds.includes(tile.id))
            el.classList.toggle("is-clearing", state.clearingIds.includes(tile.id))
        }

        updateSelectionUI()

        if (openMatches.length === 0 && !state.overlayMode && state.clearingIds.length === 0) {
            if (state.shufflesLeft <= 0) {
                handleDeadlock()
            }
        }
    }

    function handleTileClick(tile, tileEl) {
        audio.init()
        if (state.overlayMode || state.clearingIds.length > 0) return
        if (!isTileFree(tile, state.tiles)) {
            audio.sfxBlocked()
            if (tileEl) {
                tileEl.classList.remove("is-shake")
                void tileEl.offsetWidth
                tileEl.classList.add("is-shake")
            }
            return
        }
        state.hintIds = []
        state.blockerIds = []
        state.hintCycleCount = 0
        if (state.selectedId === tile.id) {
            state.selectedId = null
            audio.sfxSelect()
            renderBoard(false)
            return
        }
        if (state.selectedId === null) {
            state.selectedId = tile.id
            audio.sfxSelect()
            renderBoard(false)
            return
        }
        const first = tileById.get(state.selectedId)
        if (canTilesMatch(first, tile)) {
            const idA = first.id
            const idB = tile.id
            const tilesRef = state.tiles
            const now = performance.now()
            state.comboCount = (now - state.lastMatchAt < 4200) ? state.comboCount + 1 : 1
            state.lastMatchAt = now

            state.selectedId = null
            state.clearingIds = [idA, idB]
            spawnMatchPopup(first, tile, state.comboCount)
            audio.sfxMatch(state.comboCount)
            renderBoard(false)

            state.clearTimerId = window.setTimeout(() => {
                state.clearTimerId = null
                if (state.tiles !== tilesRef) return
                const a = tileById.get(idA)
                const b = tileById.get(idB)
                if (a) a.removed = true
                if (b) b.removed = true
                state.history.push([idA, idB])
                state.clearingIds = []
                state.undoLockUntil = performance.now() + MATCH_ANIM_MS
                invalidateMatchCache()
                renderBoard(false)
                window.setTimeout(() => {
                    if (state.overlayMode) return
                    renderBoard(false)
                }, MATCH_ANIM_MS + 10)
            }, MATCH_CLEAR_MS)
        } else {
            state.selectedId = tile.id
            audio.sfxSelect()
            renderBoard(false)
        }
    }

    function handleUndo() {
        audio.init()
        if (state.clearTimerId !== null) return
        if (performance.now() < state.undoLockUntil) return
        if (state.history.length === 0 || state.overlayMode || state.clearingIds.length > 0) return
        const [idA, idB] = state.history.pop()
        const a = tileById.get(idA)
        const b = tileById.get(idB)
        if (a) a.removed = false
        if (b) b.removed = false
        invalidateMatchCache()
        state.selectedId = null
        state.hintIds = []
        state.blockerIds = []
        state.hintCycleCount = 0
        state.comboCount = 0
        audio.sfxUndo()
        updateTileLabelsInPlace()
        renderBoard(false)

        for (const id of [idA, idB]) {
            const el = tileEls.get(id)
            if (!el) continue
            el.classList.remove("is-shuffling")
            void el.offsetWidth
            el.classList.add("is-shuffling")
            el.addEventListener("animationend", () => el.classList.remove("is-shuffling"), { once: true })
        }
    }

    function getDirectBlockers(tile, activeTiles) {
        const blockers = []
        for (const other of activeTiles) {
            if (other.id === tile.id || other.removed) continue
            if (other.z === tile.z + 1 && Math.abs(other.x - tile.x) < 2 && Math.abs(other.y - tile.y) < 2) {
                blockers.push(other.id)
            } else if (other.z === tile.z && Math.abs(other.y - tile.y) < 2 && (other.x === tile.x - 2 || other.x === tile.x + 2)) {
                blockers.push(other.id)
            }
        }
        return blockers
    }

    function findBuriedPairBlockers() {
        const active = state.tiles.filter((t) => !t.removed)
        for (let i = 0; i < active.length; i++) {
            for (let j = i + 1; j < active.length; j++) {
                if (!canTilesMatch(active[i], active[j])) continue
                const bA = isTileFree(active[i], active) ? [] : getDirectBlockers(active[i], active)
                const bB = isTileFree(active[j], active) ? [] : getDirectBlockers(active[j], active)
                const combined = Array.from(new Set([...bA, ...bB]))
                if (combined.length > 0 && combined.length <= 3) {
                    return combined
                }
            }
        }
        return []
    }

    function handleHint() {
        audio.init()
        if (state.hintsLeft <= 0 || state.overlayMode || state.clearingIds.length > 0) return
        const matches = findAvailableMatches()

        if (matches.length === 0 || state.hintCycleCount >= matches.length) {
            const blockers = findBuriedPairBlockers()
            if (blockers.length > 0) {
                state.hintsLeft = Math.max(0, state.hintsLeft - 1)
                state.selectedId = null
                state.hintIds = []
                state.blockerIds = blockers
                state.hintCycleCount = 0
                audio.sfxSelect()
                renderBoard(false)
                return
            }
            if (matches.length === 0) {
                audio.sfxBlocked()
                return
            }
        }

        const chosen = matches[state.hintCycleCount % matches.length]
        state.hintCycleCount += 1
        state.hintsLeft = Math.max(0, state.hintsLeft - 1)
        state.selectedId = null
        state.blockerIds = []
        state.hintIds = [chosen[0].id, chosen[1].id]
        audio.sfxSelect()
        renderBoard(false)
    }

    function handleShuffle() {
        audio.init()
        if (state.clearTimerId !== null) return
        if (state.shufflesLeft <= 0 || state.overlayMode || state.clearingIds.length > 0) return
        const active = state.tiles.filter((t) => !t.removed)
        if (active.length < 2) return

        const buckets = {}
        active.forEach((tile) => {
            const key = tile.def.bonus ? tile.def.suit : tile.def.id
            if (!buckets[key]) buckets[key] = []
            buckets[key].push(tile.def)
        })
        const pairDefs = []
        const leftovers = []
        Object.values(buckets).forEach((defs) => {
            shuffleArray(defs)
            for (let i = 0; i + 1 < defs.length; i += 2) {
                pairDefs.push([defs[i], defs[i + 1]])
            }
            if (defs.length % 2 === 1) {
                leftovers.push(defs[defs.length - 1])
            }
        })
        for (let i = 0; i + 1 < leftovers.length; i += 2) {
            pairDefs.push([leftovers[i], leftovers[i + 1]])
        }
        shuffleArray(pairDefs)

        let solvedOrder = null
        const deadline = performance.now() + SOLVER_BUDGET_MS
        for (let attempt = 0; attempt < 150 && performance.now() < deadline; attempt++) {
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
                free.sort((a, b) => (b.z - a.z) + (Math.random() * 2.4 - 1.2))
                free[0].removed = true
                free[1].removed = true
                order.push([free[0].id, free[1].id])
            }
            if (!failed) {
                solvedOrder = order
                break
            }
        }

        if (solvedOrder) {
            solvedOrder.forEach(([idA, idB], idx) => {
                const pair = pairDefs[Math.min(idx, pairDefs.length - 1)]
                if (!pair) return
                const tileA = tileById.get(idA)
                const tileB = tileById.get(idB)
                if (tileA) tileA.def = pair[0]
                if (tileB) tileB.def = pair[1]
            })
        } else {
            const freeSet = new Set(active.filter((t) => isTileFree(t, active)).map((t) => t.id))
            const freeNow = shuffleArray(active.filter((t) => freeSet.has(t.id)))
            const rest = shuffleArray(active.filter((t) => !freeSet.has(t.id)))
            const orderedTiles = [...freeNow, ...rest]
            for (let i = 0; i + 1 < orderedTiles.length; i += 2) {
                const pair = pairDefs[Math.min(Math.floor(i / 2), pairDefs.length - 1)]
                if (!pair) continue
                orderedTiles[i].def = pair[0]
                orderedTiles[i + 1].def = pair[1]
            }
        }

        invalidateMatchCache()
        state.shufflesLeft = Math.max(0, state.shufflesLeft - 1)
        state.shufflesUsed++
        state.history = []
        state.selectedId = null
        state.hintIds = []
        state.blockerIds = []
        state.hintCycleCount = 0
        audio.sfxUndo()
        updateTileLabelsInPlace()
        renderBoard(false)
    }

    function handleClearSelection() {
        audio.init()
        if (state.overlayMode || state.clearingIds.length > 0) return
        if (state.selectedId === null && state.hintIds.length === 0 && state.blockerIds.length === 0) return
        state.selectedId = null
        state.hintIds = []
        state.blockerIds = []
        state.hintCycleCount = 0
        audio.sfxSelect()
        renderBoard(false)
    }

    function getRankTitle() {
        const d = dict()
        const par = state.diff === "easy" ? 120 : state.diff === "medium" ? 210 : 420
        if (state.seconds <= par && state.shufflesUsed === 0) return d.ranks.ace
        if (state.seconds <= par * 1.6) return d.ranks.pro
        return d.ranks.rookie
    }

    function renderWinOverlay() {
        const d = dict()
        overlayEl.classList.remove("is-hidden", "is-stuck")
        overlayEl.classList.add("is-win")
        overlayBadgeEl.textContent = d.winBadge
        overlayTitleEl.textContent = d.winTitle
        if (overlayTextEl) {
            overlayTextEl.textContent = d.winText({
                layout: d.diffLabels[state.diff],
                time: utils.formatTime(state.seconds),
                shuffles: state.shufflesUsed,
                rank: getRankTitle()
            })
        }
        overlayBtnEl.textContent = d.nextRackBtn
        caseLogTagEl.textContent = d.logWin
        if (overlayBtnEl) overlayBtnEl.focus()
    }

    function renderStuckOverlay() {
        const d = dict()
        overlayEl.classList.remove("is-hidden", "is-win")
        overlayEl.classList.add("is-stuck")
        overlayBadgeEl.textContent = d.stuckBadge
        overlayTitleEl.textContent = d.stuckTitle
        overlayTextEl.textContent = d.stuckText
        overlayBtnEl.textContent = d.retryBtn
        caseLogTagEl.textContent = d.logDeadlock
        if (overlayBtnEl) overlayBtnEl.focus()
    }

    function handleWin() {
        if (state.overlayMode === "win") return
        state.overlayMode = "win"
        clearInterval(state.timerHandle)
        audio.sfxWin()
        renderWinOverlay()
    }

    function handleDeadlock() {
        if (state.overlayMode) return
        state.overlayMode = "stuck"
        clearInterval(state.timerHandle)
        audio.sfxBlocked()
        renderStuckOverlay()
    }

    function startNewGame(newDiff) {
        if (newDiff && DIFFICULTIES.includes(newDiff)) {
            state.diff = newDiff
        }
        clearPendingMatchTimer()
        document.body.dataset.level = state.diff
        diffButtons.forEach((btn) => {
            btn.classList.toggle("is-active", btn.dataset.diff === state.diff)
        })
        state.tiles = generateSolvableTiles(state.diff)
        invalidateMatchCache()
        tileById.clear()
        for (const t of state.tiles) tileById.set(t.id, t)
        state.selectedId = null
        state.hintIds = []
        state.blockerIds = []
        state.hintCycleCount = 0
        state.history = []
        state.hintsLeft = INITIAL_HINTS
        state.shufflesLeft = INITIAL_SHUFFLES
        state.shufflesUsed = 0
        state.seconds = 0
        state.comboCount = 0
        state.lastMatchAt = 0
        state.overlayMode = null
        overlayEl.classList.add("is-hidden")
        overlayEl.classList.remove("is-stuck", "is-win")
        timerValEl.textContent = "00:00"
        const d = dict()
        caseLogTagEl.textContent = d.logDefault
        quoteNoteEl.textContent = d.quotes[Math.floor(Math.random() * d.quotes.length)]
        const wasOnOverlay = document.activeElement === overlayBtnEl
        renderBoard(true)
        if (wasOnOverlay) {
            const firstFreeEl = boardEl.querySelector(".mj-tile.is-free")
            if (firstFreeEl) firstFreeEl.focus()
        }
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
    if (newGameBtn) {
        newGameBtn.addEventListener("click", () => {
            audio.init()
            audio.sfxSelect()
            startNewGame()
        })
    }
    if (overlayBtnEl) {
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
    }
    if (undoBtn) undoBtn.addEventListener("click", handleUndo)
    if (hintBtn) hintBtn.addEventListener("click", handleHint)
    if (shuffleBtn) shuffleBtn.addEventListener("click", handleShuffle)
    if (deselectBtn) deselectBtn.addEventListener("click", handleClearSelection)
    if (bgMusicToggleBtn) {
        bgMusicToggleBtn.addEventListener("click", () => {
            audio.toggleBgMusic()
            applyLocalization()
        })
    }
    if (sfxToggleBtn) {
        sfxToggleBtn.addEventListener("click", () => {
            audio.toggleSfx()
            applyLocalization()
        })
    }
    if (langToggleBtn) {
        langToggleBtn.addEventListener("click", () => {
            state.lang = state.lang === "ro" ? "en" : "ro"
            storage.setLang(state.lang)
            applyLocalization()
            updateTileLabelsInPlace()
        })
    }
    window.addEventListener("keydown", (e) => {
        if (e.target && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
            e.preventDefault()
            if (!undoBtn || !undoBtn.disabled) handleUndo()
            return
        }
        if (e.ctrlKey || e.metaKey || e.altKey) return
        if (e.key.toLowerCase() === "h") {
            handleHint()
        } else if (e.key.toLowerCase() === "s") {
            handleShuffle()
        } else if (e.key === "Escape") {
            handleClearSelection()
        }
    })
    audioShared.bindUnlockOnFirstGesture(() => {
        if (!audio.unlocked) audio.init()
    })
    document.addEventListener("visibilitychange", () => {
        if (!audio.unlocked || !audio.bgMusicEnabled) return
        if (document.hidden) {
            audio.stopBgMusic()
        } else {
            audio.startBgMusic()
        }
    })

    window.onBeforeReturnToArcade = () => {
        clearInterval(state.timerHandle)
        clearPendingMatchTimer()
        audio.stopBgMusic()
    }

    // --- Initialize ---
    applyLocalization()
    startNewGame("easy")
})()

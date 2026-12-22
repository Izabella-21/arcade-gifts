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
        // Romanian Savory (9)
        {
            id: "sarmale", suit: "ro-savory",
            svg: '<ellipse cx="24" cy="34" rx="18" ry="6.5" fill="#e2e8f0" stroke="#2a1810" stroke-width="2.2"/><rect x="10" y="19" width="15" height="8.5" rx="4.2" transform="rotate(-18 17 23)" fill="#d97706" stroke="#2a1810" stroke-width="2.2"/><path d="M13 21l6-2" stroke="#fef3c7" stroke-width="1.6" stroke-linecap="round"/><rect x="21" y="20" width="15" height="8.5" rx="4.2" transform="rotate(-14 28 24)" fill="#b45309" stroke="#2a1810" stroke-width="2.2"/><ellipse cx="27" cy="29" rx="5.5" ry="3" fill="#ffffff" stroke="#2a1810" stroke-width="1.8"/><circle cx="27" cy="28.5" r="1.4" fill="#16a34a"/>'
        },
        {
            id: "mici", suit: "ro-savory",
            svg: '<rect x="7" y="13" width="25" height="8.5" rx="4.2" transform="rotate(-8 19 17)" fill="#7c2d12" stroke="#2a1810" stroke-width="2.2"/><path d="M13 14l1 7M19 13l1 7M25 13l1 7" stroke="#2a1810" stroke-width="1.8" stroke-linecap="round"/><rect x="8" y="25" width="25" height="8.5" rx="4.2" transform="rotate(6 20 29)" fill="#9a3412" stroke="#2a1810" stroke-width="2.2"/><path d="M14 25l-1 7M20 26l-1 7M26 26l-1 7" stroke="#2a1810" stroke-width="1.8" stroke-linecap="round"/><circle cx="38" cy="24" r="5.5" fill="#facc15" stroke="#2a1810" stroke-width="2"/><circle cx="36.5" cy="22.5" r="1.5" fill="#fef9c3"/>'
        },
        {
            id: "ciorba", suit: "ro-savory",
            svg: '<path d="M8 21h32c0 11-6.5 17-16 17S8 32 8 21z" fill="#dc2626" stroke="#2a1810" stroke-width="2.3"/><path d="M13 33h22" stroke="#991b1b" stroke-width="2" stroke-linecap="round"/><ellipse cx="24" cy="21" rx="16" ry="5" fill="#fef3c7" stroke="#2a1810" stroke-width="2.2"/><ellipse cx="24" cy="21" rx="11" ry="2.8" fill="#fde68a"/><circle cx="19" cy="21" r="2.2" fill="#ea580c"/><circle cx="28" cy="20" r="2" fill="#16a34a"/><circle cx="24" cy="22" r="1.6" fill="#dc2626"/>'
        },
        {
            id: "tochitura", suit: "ro-savory",
            svg: '<ellipse cx="24" cy="28" rx="18" ry="10" fill="#7c2d12" stroke="#2a1810" stroke-width="2.3"/><ellipse cx="24" cy="27" rx="14" ry="7" fill="#b45309"/><circle cx="17" cy="26" r="5.5" fill="#facc15" stroke="#2a1810" stroke-width="2"/><circle cx="29" cy="25" r="5.5" fill="#ffffff" stroke="#2a1810" stroke-width="2"/><circle cx="29" cy="25" r="2.4" fill="#f59e0b"/><circle cx="22" cy="31" r="2.2" fill="#dc2626"/>'
        },
        {
            id: "mamaliga", suit: "ro-savory",
            svg: '<ellipse cx="24" cy="35" rx="17" ry="4.5" fill="#cbd5e1" stroke="#2a1810" stroke-width="2"/><polygon points="10,34 38,34 24,11" fill="#facc15" stroke="#2a1810" stroke-width="2.4" stroke-linejoin="round"/><polygon points="24,11 38,34 29,34" fill="#eab308"/><path d="M18 26h12M20 20h8" stroke="#fef9c3" stroke-width="2" stroke-linecap="round"/>'
        },
        {
            id: "zacusca", suit: "ro-savory",
            svg: '<rect x="13" y="16" width="22" height="23" rx="4.5" fill="#ea580c" stroke="#2a1810" stroke-width="2.3"/><rect x="12" y="10" width="24" height="6" rx="2.5" fill="#facc15" stroke="#2a1810" stroke-width="2.2"/><path d="M15 10v6M21 10v6M27 10v6M33 10v6" stroke="#ca8a04" stroke-width="1.5"/><rect x="16" y="21" width="16" height="12" rx="2" fill="#fffbeb" stroke="#2a1810" stroke-width="1.6"/><circle cx="24" cy="27" r="3" fill="#dc2626"/>'
        },
        {
            id: "placintaBranza", suit: "ro-savory",
            svg: '<path d="M9 32A15 15 0 0 1 39 32Z" fill="#f59e0b" stroke="#2a1810" stroke-width="2.4" stroke-linejoin="round"/><path d="M11 30A13 13 0 0 1 37 30" fill="none" stroke="#fef3c7" stroke-width="2" stroke-dasharray="3 3"/><path d="M17 26l3.5-4 3.5 4 3.5-4 3.5 4" fill="none" stroke="#78350f" stroke-width="2.2" stroke-linecap="round"/>'
        },
        {
            id: "vinete", suit: "ro-savory",
            svg: '<path d="M9 23h30c0 9.5-6.5 15-15 15S9 32.5 9 23z" fill="#6d28d9" stroke="#2a1810" stroke-width="2.3"/><ellipse cx="24" cy="23" rx="15" ry="4.5" fill="#fef08a" stroke="#2a1810" stroke-width="2.2"/><circle cx="24" cy="22" r="3.4" fill="#dc2626" stroke="#2a1810" stroke-width="1.5"/><path d="M24 18l3-3" stroke="#16a34a" stroke-width="2" stroke-linecap="round"/>'
        },
        {
            id: "icre", suit: "ro-savory",
            svg: '<rect x="9" y="23" width="30" height="12" rx="5.5" fill="#b45309" stroke="#2a1810" stroke-width="2.3"/><ellipse cx="24" cy="21" rx="13" ry="5" fill="#fb923c" stroke="#2a1810" stroke-width="2"/><circle cx="19" cy="21" r="1.4" fill="#fef3c7"/><circle cx="24" cy="20" r="1.4" fill="#fef3c7"/><circle cx="29" cy="21" r="1.4" fill="#fef3c7"/><path d="M21 15c2-2 4-2 6 0" fill="none" stroke="#16a34a" stroke-width="2.2" stroke-linecap="round"/>'
        },

        // Romanian Desserts (9)
        {
            id: "papanasi", suit: "ro-sweet",
            svg: '<ellipse cx="24" cy="32" rx="14" ry="6.5" fill="#d97706" stroke="#2a1810" stroke-width="2.3"/><ellipse cx="24" cy="24" rx="11" ry="5.5" fill="#ffffff" stroke="#2a1810" stroke-width="2.1"/><path d="M16 26c3 2 13 2 16 0" fill="none" stroke="#be123c" stroke-width="2.4" stroke-linecap="round"/><circle cx="24" cy="15.5" r="5.5" fill="#f59e0b" stroke="#2a1810" stroke-width="2.2"/><circle cx="24" cy="11" r="2.8" fill="#be123c"/>'
        },
        {
            id: "cozonac", suit: "ro-sweet",
            svg: '<path d="M12 36V22a12 12 0 0 1 24 0v14z" fill="#fde68a" stroke="#2a1810" stroke-width="2.4" stroke-linejoin="round"/><path d="M12 22a12 12 0 0 1 24 0" fill="none" stroke="#92400e" stroke-width="4.5"/><path d="M18 30c0-6 12-6 12 0" fill="none" stroke="#5c2d16" stroke-width="3.2" stroke-linecap="round"/><circle cx="24" cy="29" r="2" fill="#5c2d16"/>'
        },
        {
            id: "coltunasi", suit: "ro-sweet",
            svg: '<path d="M9 28c2-11 28-11 30 0-6.5 6-23.5 6-30 0z" fill="#fef3c7" stroke="#2a1810" stroke-width="2.3"/><path d="M12 24c4-3 20-3 24 0" fill="none" stroke="#d97706" stroke-width="1.8" stroke-dasharray="2.5 2.5"/><ellipse cx="24" cy="26" rx="5" ry="3" fill="#9f1239"/>'
        },
        {
            id: "placintaMere", suit: "ro-sweet",
            svg: '<rect x="9" y="18" width="30" height="16" rx="4.5" fill="#d97706" stroke="#2a1810" stroke-width="2.3"/><path d="M15 18v16M24 18v16M33 18v16M9 26h30" stroke="#fef3c7" stroke-width="2"/><circle cx="24" cy="14" r="3" fill="#dc2626" stroke="#2a1810" stroke-width="1.6"/>'
        },
        {
            id: "kurtos", suit: "ro-sweet",
            svg: '<rect x="14" y="10" width="20" height="28" rx="4.5" fill="#d97706" stroke="#2a1810" stroke-width="2.4"/><path d="M14 16l20 2M14 22l20 2M14 28l20 2M14 34l20 2" stroke="#78350f" stroke-width="2.4"/><path d="M17 13h14" stroke="#fef08a" stroke-width="1.8" stroke-linecap="round"/>'
        },
        {
            id: "strudel", suit: "ro-sweet",
            svg: '<ellipse cx="24" cy="25" rx="15" ry="10" fill="#f59e0b" stroke="#2a1810" stroke-width="2.3"/><ellipse cx="24" cy="25" rx="10" ry="6.5" fill="#fef3c7"/><path d="M24 25a4.5 4.5 0 1 1 3.5-3.5" fill="none" stroke="#92400e" stroke-width="2.4" stroke-linecap="round"/><path d="M16 16l4 3M32 16l-4 3" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>'
        },
        {
            id: "visine", suit: "ro-sweet",
            svg: '<rect x="10" y="21" width="28" height="15" rx="3.5" fill="#fde68a" stroke="#2a1810" stroke-width="2.3"/><path d="M10 27h28" stroke="#f59e0b" stroke-width="2.2"/><circle cx="18" cy="18" r="3.8" fill="#be123c" stroke="#2a1810" stroke-width="1.8"/><circle cx="30" cy="18" r="3.8" fill="#be123c" stroke="#2a1810" stroke-width="1.8"/><path d="M18 14l6-4 6 4" fill="none" stroke="#16a34a" stroke-width="1.8" stroke-linecap="round"/>'
        },
        {
            id: "gogosi", suit: "ro-sweet",
            svg: '<circle cx="24" cy="24" r="14.5" fill="#f59e0b" stroke="#2a1810" stroke-width="2.4"/><path d="M11 21c4-7 22-7 26 0 0 4-5 5-9 3-3-1-5-1-8 0-4 2-9 1-9-3z" fill="#f472b6" stroke="#2a1810" stroke-width="1.8"/><circle cx="24" cy="24" r="5" fill="#fffdf7" stroke="#2a1810" stroke-width="2.2"/><circle cx="18" cy="16" r="1.2" fill="#ffffff"/><circle cx="29" cy="17" r="1.2" fill="#fef08a"/>'
        },
        {
            id: "turtaDulce", suit: "ro-sweet",
            svg: '<path d="M24 37S10 27.5 10 19a7.5 7.5 0 0 1 14-3.8A7.5 7.5 0 0 1 38 19c0 8.5-14 18-14 18z" fill="#b45309" stroke="#2a1810" stroke-width="2.4"/><path d="M24 33S14 25.5 14 19.5a4.5 4.5 0 0 1 10-2 4.5 4.5 0 0 1 10 2c0 6-10 13.5-10 13.5z" fill="none" stroke="#ffffff" stroke-width="2" stroke-dasharray="2.5 2.5"/>'
        },

        // European Savory (9)
        {
            id: "pizza", suit: "eu-savory",
            svg: '<polygon points="24,8 39,36 9,36" fill="#facc15" stroke="#2a1810" stroke-width="2.4" stroke-linejoin="round"/><path d="M9 36h30" stroke="#d97706" stroke-width="5" stroke-linecap="round"/><circle cx="24" cy="21" r="3" fill="#dc2626" stroke="#2a1810" stroke-width="1.4"/><circle cx="19" cy="30" r="3" fill="#dc2626" stroke="#2a1810" stroke-width="1.4"/><circle cx="29" cy="30" r="3" fill="#dc2626" stroke="#2a1810" stroke-width="1.4"/><circle cx="24" cy="27" r="1.6" fill="#16a34a"/>'
        },
        {
            id: "risotto", suit: "eu-savory",
            svg: '<path d="M8 24h32c0 8.5-6.5 14-16 14S8 32.5 8 24z" fill="#0284c7" stroke="#2a1810" stroke-width="2.3"/><ellipse cx="24" cy="24" rx="15" ry="5" fill="#fef08a" stroke="#2a1810" stroke-width="2.1"/><circle cx="21" cy="23" r="2.2" fill="#f59e0b"/><circle cx="27" cy="24" r="2.2" fill="#16a34a"/>'
        },
        {
            id: "schnitzel", suit: "eu-savory",
            svg: '<ellipse cx="24" cy="26" rx="16" ry="10.5" transform="rotate(-12 24 26)" fill="#d97706" stroke="#2a1810" stroke-width="2.4"/><ellipse cx="23" cy="25" rx="12" ry="7" fill="#f59e0b"/><circle cx="32" cy="19" r="5" fill="#facc15" stroke="#2a1810" stroke-width="2"/><path d="M32 14v10M27 19h10" stroke="#fef9c3" stroke-width="1.4"/>'
        },
        {
            id: "bratwurst", suit: "eu-savory",
            svg: '<rect x="9" y="17" width="30" height="14" rx="7" fill="#fde68a" stroke="#2a1810" stroke-width="2.3"/><rect x="6" y="21" width="36" height="6.5" rx="3.2" fill="#b45309" stroke="#2a1810" stroke-width="2.3"/><path d="M11 24l4.5-2.2 4.5 2.2 4.5-2.2 4.5 2.2 4.5-2.2" fill="none" stroke="#facc15" stroke-width="2.1" stroke-linecap="round"/>'
        },
        {
            id: "fishChips", suit: "eu-savory",
            svg: '<polygon points="9,22 31,14 35,24 13,32" fill="#f59e0b" stroke="#2a1810" stroke-width="2.4" stroke-linejoin="round"/><path d="M15 24l12-4" stroke="#fef3c7" stroke-width="1.8" stroke-linecap="round"/><rect x="13" y="31" width="22" height="4.5" rx="2" fill="#facc15" stroke="#2a1810" stroke-width="2"/><rect x="16" y="34.5" width="18" height="4" rx="2" fill="#fde047" stroke="#2a1810" stroke-width="1.8"/>'
        },
        {
            id: "gyros", suit: "eu-savory",
            svg: '<polygon points="13,14 35,14 27.5,38 20.5,38" fill="#fde68a" stroke="#2a1810" stroke-width="2.4" stroke-linejoin="round"/><circle cx="18.5" cy="14" r="4.2" fill="#22c55e" stroke="#2a1810" stroke-width="1.9"/><circle cx="29.5" cy="14" r="4.2" fill="#dc2626" stroke="#2a1810" stroke-width="1.9"/><circle cx="24" cy="13" r="4.8" fill="#9a3412" stroke="#2a1810" stroke-width="2"/><path d="M17 24h14" stroke="#d97706" stroke-width="1.8"/>'
        },
        {
            id: "fondue", suit: "eu-savory",
            svg: '<path d="M11 22h26v8a8.5 8.5 0 0 1-8.5 8.5h-9A8.5 8.5 0 0 1 11 30v-8z" fill="#dc2626" stroke="#2a1810" stroke-width="2.4"/><ellipse cx="24" cy="22" rx="13" ry="4" fill="#facc15" stroke="#2a1810" stroke-width="2.2"/><line x1="31" y1="9" x2="23" y2="21" stroke="#2a1810" stroke-width="2.4" stroke-linecap="round"/><rect x="29" y="8" width="4" height="4" rx="1" fill="#fde68a" stroke="#2a1810" stroke-width="1.5"/>'
        },
        {
            id: "goulash", suit: "eu-savory",
            svg: '<path d="M9 21h30v7.5a10 10 0 0 1-10 10H19a10 10 0 0 1-10-10V21z" fill="#334155" stroke="#2a1810" stroke-width="2.4"/><ellipse cx="24" cy="21" rx="15" ry="4.5" fill="#b91c1c" stroke="#2a1810" stroke-width="2.2"/><circle cx="20" cy="21" r="2.2" fill="#f59e0b"/><circle cx="28" cy="21" r="2" fill="#fef08a"/>'
        },
        {
            id: "moussaka", suit: "eu-savory",
            svg: '<rect x="10" y="16" width="28" height="20" rx="3.5" fill="#fde68a" stroke="#2a1810" stroke-width="2.4"/><rect x="10" y="22.5" width="28" height="6.5" fill="#7c2d12"/><rect x="10" y="29" width="28" height="6.5" fill="#581c87"/><path d="M15 19h18" stroke="#f59e0b" stroke-width="2" stroke-linecap="round"/>'
        },

        // European Desserts (7)
        {
            id: "sachertorte", suit: "eu-sweet",
            svg: '<polygon points="10,27 34,14 38,24 38,35 10,35" fill="#451a03" stroke="#2a1810" stroke-width="2.4" stroke-linejoin="round"/><line x1="10" y1="29.5" x2="38" y2="29.5" stroke="#f59e0b" stroke-width="2.6"/><circle cx="29" cy="19" r="2.5" fill="#dc2626"/>'
        },
        {
            id: "tiramisu", suit: "eu-sweet",
            svg: '<rect x="10" y="17" width="28" height="19" rx="3.5" fill="#fffbeb" stroke="#2a1810" stroke-width="2.4"/><rect x="10" y="17" width="28" height="5.5" fill="#78350f"/><rect x="10" y="27" width="28" height="3.5" fill="#92400e"/><circle cx="24" cy="14" r="2.5" fill="#f59e0b" stroke="#2a1810" stroke-width="1.5"/>'
        },
        {
            id: "cremeBrulee", suit: "eu-sweet",
            svg: '<rect x="10" y="22" width="28" height="13" rx="4.5" fill="#ffffff" stroke="#2a1810" stroke-width="2.4"/><path d="M14 25v7M20 25v7M28 25v7M34 25v7" stroke="#cbd5e1" stroke-width="1.6"/><ellipse cx="24" cy="22" rx="14" ry="4.5" fill="#d97706" stroke="#2a1810" stroke-width="2.2"/><circle cx="24" cy="19" r="2.6" fill="#dc2626"/>'
        },
        {
            id: "eclair", suit: "eu-sweet",
            svg: '<rect x="8" y="19" width="32" height="12" rx="6" fill="#f59e0b" stroke="#2a1810" stroke-width="2.4"/><path d="M10 22.5h28" stroke="#451a03" stroke-width="5" stroke-linecap="round"/><path d="M14 21.5h20" stroke="#92400e" stroke-width="1.6" stroke-linecap="round"/>'
        },
        {
            id: "baklava", suit: "eu-sweet",
            svg: '<polygon points="24,9 39,24 24,39 9,24" fill="#f59e0b" stroke="#2a1810" stroke-width="2.4" stroke-linejoin="round"/><polygon points="24,14 34,24 24,34 14,24" fill="#fde68a"/><circle cx="24" cy="24" r="4.5" fill="#16a34a" stroke="#2a1810" stroke-width="1.6"/>'
        },
        {
            id: "pannaCotta", suit: "eu-sweet",
            svg: '<path d="M13 35l3.5-16h15l3.5 16z" fill="#fffbeb" stroke="#2a1810" stroke-width="2.4" stroke-linejoin="round"/><path d="M16 19h16l-1 4.5H17z" fill="#e11d48"/><circle cx="24" cy="15.5" r="3" fill="#be123c" stroke="#2a1810" stroke-width="1.5"/>'
        },
        {
            id: "profiteroles", suit: "eu-sweet",
            svg: '<circle cx="17.5" cy="29.5" r="6.5" fill="#f59e0b" stroke="#2a1810" stroke-width="2.3"/><circle cx="30.5" cy="29.5" r="6.5" fill="#f59e0b" stroke="#2a1810" stroke-width="2.3"/><circle cx="24" cy="19.5" r="6.5" fill="#451a03" stroke="#2a1810" stroke-width="2.3"/><path d="M14 27c3 2 17 2 20 0" fill="none" stroke="#451a03" stroke-width="2.4" stroke-linecap="round"/>'
        },

        // Special Bonus Suit 1: Cutlery (4 x 1 — any two Cutlery tiles match!)
        {
            id: "fork", suit: "bonus-cutlery", bonus: true,
            svg: '<path d="M18.5 9v10.5a5.5 5.5 0 0 0 11 0V9M24 9v30" fill="none" stroke="#2a1810" stroke-width="2.8" stroke-linecap="round"/>'
        },
        {
            id: "knife", suit: "bonus-cutlery", bonus: true,
            svg: '<path d="M22 9c5.5 0 7.5 6 7.5 15.5H22V9z" fill="#cbd5e1" stroke="#2a1810" stroke-width="2.4" stroke-linejoin="round"/><rect x="22" y="24.5" width="4.5" height="14.5" rx="2" fill="#78350f" stroke="#2a1810" stroke-width="2.3"/>'
        },
        {
            id: "spoon", suit: "bonus-cutlery", bonus: true,
            svg: '<ellipse cx="24" cy="16" rx="5.8" ry="7.8" fill="#cbd5e1" stroke="#2a1810" stroke-width="2.4"/><ellipse cx="22.5" cy="14.5" rx="1.8" ry="3" fill="#ffffff"/><rect x="22" y="23.8" width="4" height="15" rx="2" fill="#cbd5e1" stroke="#2a1810" stroke-width="2.3"/>'
        },
        {
            id: "ladle", suit: "bonus-cutlery", bonus: true,
            svg: '<path d="M27 10v20a6.5 6.5 0 0 1-13 0h13" fill="#cbd5e1" stroke="#2a1810" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M27 10h4" stroke="#2a1810" stroke-width="2.6" stroke-linecap="round"/>'
        },

        // Special Bonus Suit 2: Dishes (4 x 1 — any two Dishes tiles match!)
        {
            id: "plate", suit: "bonus-dishes", bonus: true,
            svg: '<circle cx="24" cy="24" r="14.5" fill="#f8fafc" stroke="#2a1810" stroke-width="2.4"/><circle cx="24" cy="24" r="8.8" fill="none" stroke="#0284c7" stroke-width="2.1"/>'
        },
        {
            id: "bowl", suit: "bonus-dishes", bonus: true,
            svg: '<path d="M9.5 21h29c0 9.5-6 15.5-14.5 15.5S9.5 30.5 9.5 21z" fill="#38bdf8" stroke="#2a1810" stroke-width="2.4"/><line x1="17.5" y1="36.5" x2="30.5" y2="36.5" stroke="#2a1810" stroke-width="2.6" stroke-linecap="round"/>'
        },
        {
            id: "cup", suit: "bonus-dishes", bonus: true,
            svg: '<path d="M11 17h18v11a8 8 0 0 1-8 8h-2a8 8 0 0 1-8-8V17z" fill="#fffbeb" stroke="#2a1810" stroke-width="2.4"/><path d="M29 19h4.5a3.2 3.2 0 0 1 0 6.4H29" fill="none" stroke="#2a1810" stroke-width="2.4"/><line x1="9" y1="37" x2="33" y2="37" stroke="#2a1810" stroke-width="2.8" stroke-linecap="round"/>'
        },
        {
            id: "pot", suit: "bonus-dishes", bonus: true,
            svg: '<rect x="11" y="18" width="26" height="18" rx="4.5" fill="#dc2626" stroke="#2a1810" stroke-width="2.4"/><path d="M9 18h30M21 13.5h6M7 23h4M37 23h4" stroke="#2a1810" stroke-width="2.6" stroke-linecap="round"/>'
        }
    ]

    TILE_DEFS.forEach((def) => {
        def.refinedSvg = def.svg
            .replace(/#2a1810/g, "#6b442a")
            .replace(/stroke-width="[12]\.[0-9]"/g, 'stroke-width="1.8"')
    })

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
        // Layer 0 (87 tiles)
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
        // Left & Right extended wings on Layer 0 (3 tiles)
        coords.push({ x: 0, y: 7, z: 0 })
        coords.push({ x: 26, y: 7, z: 0 })
        coords.push({ x: 28, y: 7, z: 0 })

        // Layer 1 (36 tiles: 6x6)
        for (let r = 0; r < 6; r++) {
            for (let c = 0; c < 6; c++) {
                coords.push({ x: 8 + c * 2, y: 2 + r * 2, z: 1 })
            }
        }
        // Layer 2 (16 tiles: 4x4)
        for (let r = 0; r < 4; r++) {
            for (let c = 0; c < 4; c++) {
                coords.push({ x: 10 + c * 2, y: 4 + r * 2, z: 2 })
            }
        }
        // Layer 3 (4 tiles: 2x2)
        for (let r = 0; r < 2; r++) {
            for (let c = 0; c < 2; c++) {
                coords.push({ x: 12 + c * 2, y: 6 + r * 2, z: 3 })
            }
        }
        // Layer 4 (1 single capstone tile straddling the center!)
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

        // Cute Stardew / Animal Crossing style marimba pop (C6 -> G6)
        sfxSelect() {
            this.playTone(1046.50, 0.045, "sine", 0.036, 0)      // C6
            this.playTone(1567.98, 0.065, "triangle", 0.028, 0.032) // G6
        }

        // Gentle double wood-tap ("tok-tok") for blocked tiles
        sfxBlocked() {
            this.playTone(320, 0.028, "triangle", 0.032, 0)
            this.playTone(260, 0.032, "triangle", 0.028, 0.055)
        }

        // Warm jazz-chord bell chime (D5 -> F#5 -> A5 major triad shimmer)
        sfxMatch() {
            this.playTone(587.33, 0.14, "sine", 0.04, 0)
            this.playTone(739.99, 0.16, "sine", 0.035, 0.045)
            this.playTone(880.00, 0.22, "triangle", 0.03, 0.09)
        }

        // Gentle descending harp-like slide for undo / shuffle
        sfxUndo() {
            this.playTone(523.25, 0.09, "sine", 0.032, 0)
            this.playTone(392.00, 0.12, "sine", 0.032, 0.055)
        }

        // Cozy bistro jazz major-9th arpeggio for clearing the table
        sfxWin() {
            const notes = [523.25, 659.25, 783.99, 987.77, 1174.66] // C5 E5 G5 B5 D6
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

            // Try up to 4 candidate pairs at this depth before backtracking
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

        // Last resort: no seed cached and solver timed out.
        // Retry once with a much larger budget — this only runs on first-ever load.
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

        // Truly impossible (should never happen). Deal the layout as-is rather than
        // silently giving the player a rigged board; the shuffle tool can rescue them.
        const rescueTiles = layout.map((pos, idx) => ({
            id: idx,
            x: pos.x,
            y: pos.y,
            z: pos.z,
            removed: false,
            def: pairPool[Math.min(Math.floor(idx / 2), pairPool.length - 1)][idx % 2]
        }))
        return rescueTiles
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
        undoLockUntil: 0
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

        // True visual portrait ratio (width / height) of each tile in pixels
        const TILE_ASPECT = 0.72

        // Lock the board container's own aspect ratio to match the tile grid
        const viewportEl = boardEl.closest(".mahjong-viewport")
        if (viewportEl) {
            const boardAspect = (cols * TILE_ASPECT) / rows
            viewportEl.style.setProperty("--board-aspect", `${boardAspect.toFixed(4)} / 1`)
        }

        const padX = 1.2
        const padY = 1.4
        const cellW = (100 - padX * 2) / cols
        const cellH = (100 - padY * 2) / rows

        // 0.99 leaves a hairline seam between adjacent tiles so 3D bevels read crisply
        const tileW = cellW * 0.99
        const tileH = cellH * 0.99

        // Compact 3D stack lift per z-layer (in % of a single tile)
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
                `<svg viewBox="0 0 48 48" role="presentation" focusable="false">${tile.def.refinedSvg}</svg>` +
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
            state.selectedId = null
            state.clearingIds = [idA, idB]
            audio.sfxMatch()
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
                // Re-render once the animation grace period ends so any UI
                // that depended on undoLockUntil can refresh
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
        audio.sfxUndo()
        renderBoard(false)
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

        // If no open matches exist OR player cycled through all open matches, highlight blockers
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

        // Group remaining tiles into valid match pairs (preserving Cutlery & Dishes pairs)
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

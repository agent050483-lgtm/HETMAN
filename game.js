// ==========================================
// ГЕТЬМАН — ПЕРЕЗІБРАНА ВЕРСІЯ (3 ЕПОХИ, РУХ ВЛІВО У 3-Й ЕПОСІ, БЕЗ НОЖА ТА ШАБЛІ У 3-Й ЕПОСІ)
// ==========================================

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const LEVEL_WIDTH = 3600;
const ERA3_GOAL_DISTANCE = 3000;
const GRAVITY = 0.62;

const SPRITE_PATHS = {
    hero: 'hero_sprite.png',
    hero_era1: 'hero_era1.png',
    hero_walk_0: 'hero_walk_0.png',
    hero_walk_1: 'hero_walk_1.png',
    hero_walk_2: 'hero_walk_2.png',
    hero_walk_3: 'hero_walk_3.png',
    hero_walk_4: 'hero_walk_4.png',
    hero_walk_5: 'hero_walk_5.png',
    hero_jump_0: 'hero_jump_0.png',
    hero_jump_1: 'hero_jump_1.png',
    hero_jump_2: 'hero_jump_2.png',
    hero_jump_3: 'hero_jump_3.png',
    hero_jump_4: 'hero_jump_4.png',
    hero_jump_5: 'hero_jump_5.png',
    hero_attack_0: 'hero_attack_0.png',
    hero_attack_1: 'hero_attack_1.png',
    hero_attack_2: 'hero_attack_2.png',
    hero_attack_3: 'hero_attack_3.png',
    hero_attack_4: 'hero_attack_4.png',
    hero_attack_5: 'hero_attack_5.png',
    hero_era1_attack_0: 'hero_era1_attack_0.png',
    hero_era1_attack_1: 'hero_era1_attack_1.png',
    hero_era1_attack_2: 'hero_era1_attack_2.png',
    hero_era1_attack_3: 'hero_era1_attack_3.png',
    hero_era1_attack_4: 'hero_era1_attack_4.png',
    hero_era1_attack_5: 'hero_era1_attack_5.png',
    enemy_b1_1: 'enemy_b1_1.png',
    enemy_b1_2: 'enemy_b1_2.png',
    enemy_b1_3: 'enemy_b1_3.png',
    enemy_b1_4: 'enemy_b1_4.png',
    enemy_b1_5: 'enemy_b1_5.png',
    enemy_b1_6: 'enemy_b1_6.png',
    enemy_b2_7: 'enemy_b2_7.png',
    enemy_b2_8: 'enemy_b2_8.png',
    enemy_b2_9: 'enemy_b2_9.png',
    enemy_b2_10: 'enemy_b2_10.png',
    enemy_b2_11: 'enemy_b2_11.png',
    enemy_b2_12: 'enemy_b2_12.png',
    russian_shooter: 'russian_shooter.png',
    modern_enemy: 'modern_enemy.png',
    future_enemy: 'future_enemy.png',
    flying_car: 'flying_car.png',
    bg_sich: 'zaporozhska_sich_bg.jpg',
    bg_village: 'ukraine_village_bg.jpg',
    bg_bridge: 'crimean_bridge_bg.jpg',
    khmelnychchyna_bg: 'khmelnychchyna_bg_6.jpg',
    future_bg_1: 'future_bg_1.jpg',
    future_bg_2: 'future_bg_2.jpg',
    future_bg_3: 'future_bg_3.jpg',
    future_bg_4: 'future_bg_4.jpg',
    moskva_stamp: 'moskva_stamp.png',
    grass_parallax: 'grass_parallax.png',
    cossack_plat_isl_1: 'cossack_plat_isl_1.png',
    cossack_plat_isl_2: 'cossack_plat_isl_2.png',
    cossack_plat_isl_3: 'cossack_plat_isl_3.png',
    cossack_plat_isl_4: 'cossack_plat_isl_4.png',
    cossack_plat_wide_1: 'cossack_plat_wide_1.png',
    cossack_plat_wide_2: 'cossack_plat_wide_2.png',
    cossack_plat_wide_3: 'cossack_plat_wide_3.png',
    cossack_plat_wide_4: 'cossack_plat_wide_4.png',
    ladder: 'ladder_sprite.png',
    rope: 'rope_sprite.png',
    crate: 'crate_sprite.png',
    barrel: 'barrel_sprite.png',
    heart: 'heart_sprite.png',
    vodka: 'vodka_sprite.png',
    knife: 'knife_sprite.png',
    saber: 'saber_sprite.png',
    flag: 'flag_sprite.png'
};

const sprites = {};
for (const key in SPRITE_PATHS) {
    const img = new Image();
    img.src = SPRITE_PATHS[key];
    img.loaded = false;
    img.onload = () => {
        img.loaded = true;
        if (typeof renderLevelsGrid === 'function') renderLevelsGrid();
    };
    sprites[key] = img;
}

const bgVillageVideo = document.createElement('video');
bgVillageVideo.src = 'ukraine_village_bg.mp4';
bgVillageVideo.loop = true;
bgVillageVideo.muted = true;
bgVillageVideo.autoplay = true;
bgVillageVideo.playsInline = true;
bgVillageVideo.setAttribute('playsinline', '');
bgVillageVideo.setAttribute('muted', '');
bgVillageVideo.preload = 'auto';
bgVillageVideo.ready = false;
bgVillageVideo.addEventListener('loadeddata', () => { bgVillageVideo.ready = true; bgVillageVideo.play().catch(() => {}); });
bgVillageVideo.addEventListener('canplay', () => { bgVillageVideo.ready = true; if (bgVillageVideo.paused) bgVillageVideo.play().catch(() => {}); });

const bgSichVideo = document.createElement('video');
bgSichVideo.src = 'zaporozhska_sich_bg.mp4';
bgSichVideo.loop = true;
bgSichVideo.muted = true;
bgSichVideo.autoplay = true;
bgSichVideo.playsInline = true;
bgSichVideo.setAttribute('playsinline', '');
bgSichVideo.setAttribute('muted', '');
bgSichVideo.preload = 'auto';
bgSichVideo.ready = false;
bgSichVideo.addEventListener('loadeddata', () => { bgSichVideo.ready = true; bgSichVideo.play().catch(() => {}); });
bgSichVideo.addEventListener('canplay', () => { bgSichVideo.ready = true; if (bgSichVideo.paused) bgSichVideo.play().catch(() => {}); });

const bgBridgeVideo = document.createElement('video');
bgBridgeVideo.src = 'crimean_bridge_bg.mp4';
bgBridgeVideo.loop = true;
bgBridgeVideo.muted = true;
bgBridgeVideo.autoplay = true;
bgBridgeVideo.playsInline = true;
bgBridgeVideo.setAttribute('playsinline', '');
bgBridgeVideo.setAttribute('muted', '');
bgBridgeVideo.preload = 'auto';
bgBridgeVideo.ready = false;
bgBridgeVideo.addEventListener('loadeddata', () => { bgBridgeVideo.ready = true; bgBridgeVideo.play().catch(() => {}); });
bgBridgeVideo.addEventListener('canplay', () => { bgBridgeVideo.ready = true; if (bgBridgeVideo.paused) bgBridgeVideo.play().catch(() => {}); });

function ensureBgVideosPlaying() {
    [bgVillageVideo, bgSichVideo, bgBridgeVideo].forEach(v => {
        if (v && v.paused && v.readyState >= 2) v.play().catch(() => {});
    });
}

const SFX_PATHS = {
    saber: 'saber.wav',
    pistol: 'pistol.wav',
    knife: 'knife.wav',
    crate_break: 'crate_break.wav',
    pickup: 'pickup.wav',
    jump: 'jump.wav',
    enemy_hit: 'enemy_hit.wav',
    defeat: 'defeat.wav',
    vodka: 'vodka.wav'
};

const ERA_BGM = {
    0: 'bgm_lvl1_cossack_sich.mp3',
    1: 'bgm_modern.wav',
    2: 'bgm_future.wav'
};

const sfxPool = {};
for (const key in SFX_PATHS) {
    const audio = new Audio(SFX_PATHS[key]);
    audio.preload = 'auto';
    audio.volume = 0.75;
    sfxPool[key] = audio;
}

let isMuted = false;
let bgmAudio = null;
let currentBgmSrc = '';
let audioUnlocked = false;
let audioCtx = null;

function ensureAudioUnlocked() {
    if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
    }
    if (!audioUnlocked) {
        audioUnlocked = true;
        if (!isMuted && bgmAudio && bgmAudio.paused) {
            bgmAudio.play().catch(() => {});
        }
    }
}

function playSynthFallback(key) {
    if (isMuted || !audioCtx) return;
    try {
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = key === 'pistol' ? 'sawtooth' : 'triangle';
        const freqs = { saber: 420, pistol: 160, knife: 760, crate_break: 190, pickup: 620, jump: 320, enemy_hit: 130, defeat: 165, vodka: 480 };
        osc.frequency.setValueAtTime(freqs[key] || 300, now);
        osc.frequency.exponentialRampToValueAtTime(80, now + 0.16);
        gain.gain.setValueAtTime(0.16, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.16);
    } catch (e) {}
}

function playSfx(key) {
    if (isMuted) return;
    try { ensureAudioUnlocked(); } catch (e) {}
    const base = sfxPool[key];
    if (!base) {
        playSynthFallback(key);
        return;
    }
    const shot = base.cloneNode();
    shot.volume = base.volume;
    shot.play().catch(() => playSynthFallback(key));
}

function playEraMusic(eraIdx) {
    const src = ERA_BGM[eraIdx] || ERA_BGM[0];
    if (bgmAudio && currentBgmSrc === src) {
        if (!isMuted && bgmAudio.paused) bgmAudio.play().catch(() => {});
        return;
    }
    if (bgmAudio) {
        try { bgmAudio.pause(); } catch (e) {}
    }
    currentBgmSrc = src;
    bgmAudio = new Audio(src);
    bgmAudio.loop = true;
    bgmAudio.volume = 0.42;
    if (!isMuted) {
        bgmAudio.play().catch(() => {});
    }
}

function stopBgm() {
    if (bgmAudio) {
        try { bgmAudio.pause(); } catch (e) {}
    }
}

function toggleMute() {
    isMuted = !isMuted;
    const muteBtn = document.getElementById('btn-mute');
    if (muteBtn) muteBtn.innerText = isMuted ? '🔇' : '🔊';
    if (isMuted) {
        stopBgm();
    } else if (bgmAudio) {
        bgmAudio.play().catch(() => {});
    }
}

const ERA_ENEMY_TYPES = {
    0: [
        { label: 'Яничар османський', country: 'Османська імперія', weapon: 'Мушкет та ятаган', lore: 'Найманці та регулярна піхота Османської імперії у походах проти Запорозької Січі та Гетьманщини.', hp: 2, vx: 1.5 },
        { label: 'Кримський вершник', country: 'Кримське ханство', weapon: 'Лук, шабля та аркан', lore: 'Рухливі степові загони, з якими козацькі полки вели запеклі бої у Дикому полі.', hp: 2, vx: 1.8 },
        { label: 'Стрілець московський', country: 'Московське царство', weapon: 'Бердиш та пищаль', lore: 'Служилі люди московського війська, що виступали проти козацької автономії та союзників України.', hp: 2, vx: 1.4 }
    ],
    1: [
        { label: 'Окупант-штурмовик', country: 'РФ', weapon: 'Автомат та гранати', lore: 'Ворожа піхота, яку зупиняють та відкидають Сили оборони України на сході й півдні.', hp: 3, vx: 1.8 },
        { label: 'Корабельний розрахунок «Москви»', country: 'Чорноморський флот РФ', weapon: 'ЗРК та корабельна артилерія', lore: 'Флагман Чорноморського флоту РФ, уражений українськими ракетами «Нептун» у квітні 2022 року.', hp: 3, vx: 1.5 },
        { label: 'Десант під Чорнобаївкою', country: 'ЗС РФ', weapon: 'Бронетехніка та штурмова зброя', lore: 'Спроби окупантів закріпитися на Херсонщині, що багаторазово зривалися точними ударами ЗСУ.', hp: 3, vx: 1.9 }
    ],
    2: [
        { label: 'Автономний дрон-перехоплювач', country: 'Кібер-загроза майбутнього', weapon: 'Імпульсні розряди', lore: 'Повітряний дрон-перехоплювач, який патрулює небо мегаполісу. У 3-й епосі діє лише пістоль, а екран рухається вліво!', hp: 2, vx: 2.3 },
        { label: 'Неоновий розвідник-зонд', country: 'Техно-супротивник', weapon: 'Енергетичний промінь', lore: 'Високотехнологічний розвідувальний апарат у небі над Дніпром.', hp: 2, vx: 2.5 }
    ]
};

const LEVELS = [
    {
        era: 0,
        shortTitle: "1. ЗАПОРОЗЬКА СІЧ (1556)",
        desc: "Козацька твердиня на Дніпрі, пороги та перші походи.",
        name: "РІВЕНЬ 1: ЗАПОРОЗЬКА СІЧ (1556)",
        historyTitle: "1556 РІК — ЗАСНУВАННЯ ЗАПОРОЗЬКОЇ СІЧІ",
        historyText: "За дніпровськими порогами народжується козацьке лицарство. Пройди шлях до козацького прапора!",
        sky: ["#3b6998", "#a8dadc"],
        ground: "#4e6b2b",
        sceneType: "cossack_sich",
        bgKey: "bg_sich",
        flyingCar: false
    },
    {
        era: 0,
        shortTitle: "2. ХМЕЛЬНИЧЧИНА (1648)",
        desc: "Визвольна війна Б. Хмельницького та козацькі походи.",
        name: "РІВЕНЬ 2: ХМЕЛЬНИЧЧИНА (1648)",
        historyTitle: "1648 РІК — ВИЗВОЛЬНА ВІЙНА ПІД ПРОВОДОМ Б. ХМЕЛЬНИЦЬКОГО",
        historyText: "Підіймаються козацькі полки. Збирай ножі та пістолі та просувайся до перемоги.",
        sky: ["#ff7e5f", "#feb47b"],
        ground: "#4a5d23",
        sceneType: "cossack_steppe",
        bgKey: "khmelnychchyna_bg",
        flyingCar: false
    },
    {
        era: 0,
        shortTitle: "3. ДОБА МАЗЕПИ (1709)",
        desc: "Козацьке бароко, собори та боротьба за державність.",
        name: "РІВЕНЬ 3: ДОБА ГЕТЬМАНА МАЗЕПИ (1709)",
        historyTitle: "1709 РІК — ДОБА МАЗЕПИ ТА КОЗАЦЬКОГО БАРОКО",
        historyText: "Час розквіту культури й боротьби за незалежність Гетьманщини. Тримай стрій!",
        sky: ["#2c3e50", "#4ca1af"],
        ground: "#5c4033",
        sceneType: "cossack_baroque",
        flyingCar: false
    },
    {
        era: 0,
        shortTitle: "4. ХОЛОДНИЙ ЯР ТА УНР (1918)",
        desc: "Ліси Холодного Яру та визвольна боротьба УНР.",
        name: "РІВЕНЬ 4: ХОЛОДНИЙ ЯР ТА УНР (1918)",
        historyTitle: "1918 РІК — ХОЛОДНИЙ ЯР ТА УКРАЇНСЬКА НАРОДНА РЕСПУБЛІКА",
        historyText: "Повстанські загони Холодного Яру боронять волю України. Пробийся до синьо-жовтого стяга!",
        sky: ["#232526", "#414345"],
        ground: "#2e3b27",
        sceneType: "cossack_kholodnyi",
        flyingCar: false
    },
    {
        era: 1,
        shortTitle: "5. АТО ТА ООС (2014–2021)",
        desc: "Початок спротиву, блокпости та стійкість українських воїнів.",
        name: "РІВЕНЬ 5: АТО / ООС — СХІДНИЙ РУБІЖ",
        historyTitle: "АТО ТА ООС — ПЕРШІ РОКИ НЕЗЛАМНОСТІ",
        historyText: "Українські захисники тримають оборону проти окупантів. Рухайся вперед і долай перешкоди.",
        sky: ["#37474f", "#78909c"],
        ground: "#4e5938",
        sceneType: "modern_ato",
        flyingCar: false
    },
    {
        era: 1,
        shortTitle: "6. ПОВНОМАСШТАБНА ВІЙНА (2022)",
        desc: "Оборона міст, контрнаступи ЗСУ та затоплення крейсера «Москва».",
        name: "РІВЕНЬ 6: ПОВНОМАСШТАБНА ВІЙНА — БИТВА ЗА ВОЛЮ",
        historyTitle: "ПОВНОМАСШТАБНА ВІЙНА ТА ЗНИЩЕННЯ КРЕЙСЕРА «МОСКВА»",
        historyText: "Від оборони столиці й півдня до звільнення українських міст. Ракетний крейсер «Москва» затонув 14 квітня 2022 року після удару ракетами «Нептун».",
        sky: ["#263238", "#546e7a"],
        ground: "#3e4732",
        sceneType: "modern_war",
        thumbKey: "moskva_stamp",
        flyingCar: false
    },
    {
        era: 1,
        shortTitle: "7. ЛЕГЕНДАРНА ЧОРНОБАЇВКА (26:0)",
        desc: "Незламний рубіж на Херсонщині — розгром окупантів!",
        name: "РІВЕНЬ 7: ЛЕГЕНДАРНА ЧОРНОБАЇВКА (СЕРІЯ 26:0)",
        historyTitle: "ЧОРНОБАЇВКА — НЕЗЛАМНИЙ РУБІЖ ХЕРСОНЩИНИ",
        historyText: "Легендарна Чорнобаївка, де російські окупанти знову і знову зазнавали нищівного розгрому від ЗСУ!",
        sky: ["#1f1c2c", "#928dab"],
        ground: "#2e4033",
        sceneType: "chornobaivka",
        flyingCar: false
    },
    {
        era: 1,
        shortTitle: "8. ПІДРИВ КРИМСЬКОГО МОСТУ (08.10.2022)",
        desc: "Визначна операція ураження незаконної переправи окупантів.",
        name: "РІВЕНЬ 8: ПІДРИВ КРИМСЬКОГО МОСТУ — 08.10.2022",
        historyTitle: "08.10.2022 — ПІДРИВ КРИМСЬКОГО МОСТУ",
        historyText: "Точний удар по незаконній переправі ворога через Керченську протоку! Пройди шлях до переможного прапора!",
        sky: ["#1a237e", "#0288d1"],
        ground: "#37474f",
        sceneType: "modern_bridge",
        flyingCar: false
    },
    {
        era: 2,
        shortTitle: "9. НІЧНИЙ НЕОНОВИЙ КИЇВ",
        desc: "Політ вліво над нічним Києвом. Без ножа й шаблі — лише пістоль!",
        name: "РІВЕНЬ 9: МАЙБУТНЄ — НІЧНИЙ НЕОНОВИЙ КИЇВ",
        historyTitle: "3 ЕПОХА: НІЧНИЙ НЕОНОВИЙ КИЇВ — РУХ ВЛІВО",
        historyText: "Екран рухається вліво! Ніж і шабля у 3-й епосі прибрані — керуй польотом і відстрілюй повітряні цілі з пістоля.",
        sky: ["#0b132b", "#1c2541"],
        ground: "#0d1b2a",
        sceneType: "future_1",
        bgKey: "future_bg_1",
        flyingCar: true
    },
    {
        era: 2,
        shortTitle: "10. СВІТАНОК НАД ДНІПРОМ",
        desc: "Політ вліво над світанковим Києвом. Без ножа й шаблі — лише пістоль!",
        name: "РІВЕНЬ 10: МАЙБУТНЄ — СВІТАНОК НАД ДНІПРОМ",
        historyTitle: "3 ЕПОХА: СВІТАНОК НАД ДНІПРОМ — РУХ ВЛІВО",
        historyText: "Світанок над вільною Україною. Екран рухається вліво, у бою — лише пістоль (ніж і шабля прибрані).",
        sky: ["#5c2d16", "#c87d4b"],
        ground: "#3b2314",
        sceneType: "future_2",
        bgKey: "future_bg_2",
        flyingCar: true
    },
    {
        era: 2,
        shortTitle: "11. ВЕЧІРНІЙ МЕГАПОЛІС",
        desc: "Політ вліво у сутінках мегаполісу. Без ножа й шаблі — лише пістоль!",
        name: "РІВЕНЬ 11: МАЙБУТНЄ — ВЕЧІРНІЙ МЕГАПОЛІС",
        historyTitle: "3 ЕПОХА: ВЕЧІРНІЙ МЕГАПОЛІС — РУХ ВЛІВО",
        historyText: "Сутінкові вогні майбутнього. Екран рухається вліво, ніж і шабля недоступні — працює пістоль.",
        sky: ["#241038", "#512678"],
        ground: "#1a0d29",
        sceneType: "future_3",
        bgKey: "future_bg_3",
        flyingCar: true
    },
    {
        era: 2,
        shortTitle: "12. ФІНАЛ: ЕКО-СТОЛИЦЯ МАЙБУТНЬОГО",
        desc: "Фінальний політ вліво над зеленою столицею. Лише пістоль!",
        name: "РІВЕНЬ 12: ФІНАЛ — КВІТУЧА УКРАЇНА МАЙБУТНЬОГО",
        historyTitle: "3 ЕПОХА (ФІНАЛ): ЕКО-СТОЛИЦЯ МАЙБУТНЬОГО — РУХ ВЛІВО",
        historyText: "Фінальний політ вліво над зеленим містом майбутнього. Ніж і шабля прибрані — тримай курс і бий з пістоля!",
        sky: ["#0c3b2e", "#1d785a"],
        ground: "#082920",
        sceneType: "future_4",
        bgKey: "future_bg_4",
        flyingCar: true
    }
];

let activeEraTab = 0;
let currentLevelIdx = 0;
let gameRunning = false;
let isPaused = false;
let loopScheduled = false;

function selectEraTab(eraIdx) {
    activeEraTab = eraIdx;
    document.querySelectorAll('.era-tab').forEach(btn => {
        btn.classList.toggle('active', parseInt(btn.getAttribute('data-era'), 10) === eraIdx);
    });
    renderLevelsGrid();
}

function getThumbSrc(lvl) {
    if (lvl.thumbKey && sprites[lvl.thumbKey] && sprites[lvl.thumbKey].loaded) return SPRITE_PATHS[lvl.thumbKey];
    if (lvl.bgKey && sprites[lvl.bgKey] && sprites[lvl.bgKey].loaded) return SPRITE_PATHS[lvl.bgKey];
    if (lvl.sceneType === 'modern_bridge') return 'crimean_bridge_bg.jpg';
    if (lvl.sceneType === 'cossack_sich') return 'zaporozhska_sich_bg.jpg';
    return 'ukraine_village_bg.jpg';
}

function renderLevelsGrid() {
    const grid = document.getElementById('levels-grid');
    if (!grid) return;
    grid.innerHTML = '';
    LEVELS.forEach((lvl, idx) => {
        if (lvl.era !== activeEraTab) return;
        const card = document.createElement('div');
        card.className = 'level-card';
        card.onclick = () => startLevel(idx);
        card.innerHTML = `
            <img class="level-thumb" src="${getThumbSrc(lvl)}" alt="${lvl.shortTitle}" />
            <div class="level-card-body">
                <div class="level-card-title">${lvl.shortTitle}</div>
                <div class="level-card-desc">${lvl.desc}</div>
            </div>
        `;
        grid.appendChild(card);
    });
}

function getGroundY() {
    return Math.max(360, canvas.height - 96);
}

let player = null;
let platforms = [];
let enemies = [];
let items = [];
let projectiles = [];
let particles = [];
let era3ScrollX = 0;
let era3Distance = 0;
let cameraX = 0;
let cameraY = 0;

function configureEra3Controls(isEra3) {
    const saberBtn = document.getElementById('btn-saber');
    const knifeBtn = document.getElementById('btn-knife');
    const knifeBadge = document.getElementById('hud-knife-badge');
    const boostBtn = document.getElementById('btn-boost');
    const jumpLabel = document.getElementById('jump-label');
    const era3Badge = document.getElementById('era3-progress-badge');

    if (saberBtn) saberBtn.classList.toggle('hidden', isEra3);
    if (knifeBtn) knifeBtn.classList.toggle('hidden', isEra3);
    if (knifeBadge) knifeBadge.style.display = isEra3 ? 'none' : '';
    if (boostBtn) boostBtn.classList.toggle('hidden', !isEra3);
    if (jumpLabel) jumpLabel.innerText = isEra3 ? 'Вгору' : 'Стрибок';
    if (era3Badge) era3Badge.style.display = isEra3 ? '' : 'none';
}

function buildPlatformsForEra(lvl, groundY) {
    if (lvl.flyingCar) return [];
    const basePlats = [
        { x: 260, y: groundY - 125, w: 220, h: 28, tex: 'cossack_plat_wide_1' },
        { x: 640, y: groundY - 220, w: 240, h: 28, tex: 'cossack_plat_wide_2' },
        { x: 1050, y: groundY - 150, w: 210, h: 28, tex: 'cossack_plat_isl_1' },
        { x: 1450, y: groundY - 250, w: 250, h: 28, tex: 'cossack_plat_wide_3' },
        { x: 1900, y: groundY - 165, w: 220, h: 28, tex: 'cossack_plat_isl_2' },
        { x: 2350, y: groundY - 235, w: 250, h: 28, tex: 'cossack_plat_wide_4' },
        { x: 2800, y: groundY - 155, w: 230, h: 28, tex: 'cossack_plat_isl_3' }
    ];
    return basePlats;
}

function buildEnemiesForLevel(lvl, groundY) {
    const pool = ERA_ENEMY_TYPES[lvl.era] || ERA_ENEMY_TYPES[0];
    if (lvl.flyingCar) {
        const list = [];
        for (let i = 0; i < 12; i++) {
            const tpl = pool[i % pool.length];
            const spawnX = 320 + i * 280;
            const spawnY = Math.max(90, Math.min(groundY - 160, 120 + ((i * 67) % Math.max(120, groundY - 250))));
            list.push({
                x: spawnX,
                y: spawnY,
                baseY: spawnY,
                w: 84,
                h: 72,
                vx: 0,
                vy: 0,
                hp: tpl.hp,
                era: lvl.era,
                spriteKey: 'future_enemy',
                label: tpl.label,
                country: tpl.country,
                weapon: tpl.weapon,
                lore: tpl.lore,
                flying: true,
                defeated: false,
                phase: i * 0.9
            });
        }
        return list;
    }

    const keysByEra = lvl.era === 0
        ? ['enemy_b1_1', 'enemy_b1_2', 'enemy_b1_3', 'enemy_b1_4', 'enemy_b1_5', 'enemy_b1_6']
        : ['enemy_b2_7', 'enemy_b2_8', 'enemy_b2_9', 'enemy_b2_10', 'enemy_b2_11', 'enemy_b2_12'];

    return keysByEra.map((sKey, idx) => {
        const tpl = pool[idx % pool.length];
        const ex = 520 + idx * 450;
        const ew = 72;
        const eh = 88;
        return {
            x: ex,
            y: groundY - eh,
            baseY: groundY - eh,
            w: ew,
            h: eh,
            vx: tpl.vx || 1.6,
            vy: 0,
            startX: ex - 110,
            range: 220,
            hp: tpl.hp,
            era: lvl.era,
            spriteKey: sKey,
            label: tpl.label,
            country: tpl.country,
            weapon: tpl.weapon,
            lore: tpl.lore,
            flying: false,
            defeated: false,
            phase: idx * 0.7
        };
    });
}

function initLevel(levelIdx) {
    currentLevelIdx = levelIdx;
    const lvl = LEVELS[levelIdx];
    const groundY = getGroundY();
    const isEra3 = Boolean(lvl.flyingCar);

    isPaused = false;
    gameRunning = false;
    const pauseModal = document.getElementById('pause-modal');
    const pauseBtn = document.getElementById('btn-pause');
    if (pauseModal) pauseModal.classList.add('hidden');
    if (pauseBtn) pauseBtn.innerText = '⏸';

    era3ScrollX = 0;
    era3Distance = 0;
    cameraX = 0;
    cameraY = 0;
    projectiles = [];
    particles = [];

    player = {
        x: isEra3 ? Math.max(120, Math.min(canvas.width * 0.36, 420)) : 120,
        y: isEra3 ? Math.max(120, groundY * 0.45) : groundY - 92,
        w: isEra3 ? 128 : 68,
        h: isEra3 ? 72 : 90,
        vx: 0,
        vy: 0,
        speed: 5.5,
        jumpForce: -13.5,
        jumpsLeft: 2,
        facing: isEra3 ? -1 : 1,
        hp: 5,
        maxHp: 5,
        coins: 0,
        knives: isEra3 ? 0 : 6,
        pistolAmmo: isEra3 ? 30 : 8,
        attackTimer: 0,
        invulnTimer: 0,
        drunkTimer: 0,
        flyingCar: isEra3,
        boostTimer: 0
    };

    platforms = buildPlatformsForEra(lvl, groundY);
    enemies = buildEnemiesForLevel(lvl, groundY);

    if (isEra3) {
        items = [
            { x: 520, y: groundY - 210, type: 'pistol', collected: false },
            { x: 940, y: groundY - 310, type: 'heart', collected: false },
            { x: 1380, y: groundY - 180, type: 'pistol', collected: false },
            { x: 1850, y: groundY - 290, type: 'diamond', collected: false },
            { x: 2320, y: groundY - 220, type: 'pistol', collected: false },
            { x: 2760, y: groundY - 320, type: 'heart', collected: false }
        ];
    } else {
        items = [
            { x: 420, y: groundY - 190, type: 'knife', collected: false },
            { x: 840, y: groundY - 290, type: 'pistol', collected: false },
            { x: 1260, y: groundY - 220, type: 'heart', collected: false },
            { x: 1680, y: groundY - 320, type: 'vodka', collected: false },
            { x: 2120, y: groundY - 240, type: 'diamond', collected: false },
            { x: 2650, y: groundY - 300, type: 'pistol', collected: false }
        ];
    }

    configureEra3Controls(isEra3);

    const hTitle = document.getElementById('history-title');
    const hText = document.getElementById('history-text');
    const hModal = document.getElementById('history-modal');
    if (hTitle) hTitle.innerText = lvl.historyTitle;
    if (hText) hText.innerText = lvl.historyText;
    if (hModal) hModal.classList.remove('hidden');

    updateHUD();
    draw();
}

function startLevel(levelIdx) {
    try { ensureAudioUnlocked(); } catch (e) {}
    try { ensureBgVideosPlaying(); } catch (e) {}

    const mainMenu = document.getElementById('main-menu');
    const hud = document.getElementById('hud');
    const mob = document.getElementById('mobile-controls');
    if (mainMenu) mainMenu.classList.add('hidden');
    if (hud) hud.classList.remove('hidden');
    if (mob) mob.classList.remove('hidden');

    initLevel(levelIdx);
}

function closeHistory() {
    try { ensureAudioUnlocked(); } catch (e) {}
    try { ensureBgVideosPlaying(); } catch (e) {}

    isPaused = false;
    const hModal = document.getElementById('history-modal');
    const pModal = document.getElementById('pause-modal');
    const pBtn = document.getElementById('btn-pause');
    if (hModal) hModal.classList.add('hidden');
    if (pModal) pModal.classList.add('hidden');
    if (pBtn) pBtn.innerText = '⏸';

    try { playEraMusic(LEVELS[currentLevelIdx].era); } catch (e) {}

    gameRunning = true;
    draw();
    scheduleLoop();
}

function togglePause() {
    const pModal = document.getElementById('pause-modal');
    const pBtn = document.getElementById('btn-pause');
    if (!isPaused) {
        if (!gameRunning) return;
        isPaused = true;
        gameRunning = false;
        if (pModal) pModal.classList.remove('hidden');
        if (pBtn) pBtn.innerText = '▶';
    } else {
        isPaused = false;
        if (pModal) pModal.classList.add('hidden');
        if (pBtn) pBtn.innerText = '⏸';
        gameRunning = true;
        scheduleLoop();
    }
}

function returnToMenu() {
    gameRunning = false;
    isPaused = false;
    stopBgm();
    const pModal = document.getElementById('pause-modal');
    const eModal = document.getElementById('end-modal');
    const hModal = document.getElementById('history-modal');
    const hud = document.getElementById('hud');
    const mob = document.getElementById('mobile-controls');
    const menu = document.getElementById('main-menu');
    if (pModal) pModal.classList.add('hidden');
    if (eModal) eModal.classList.add('hidden');
    if (hModal) hModal.classList.add('hidden');
    if (hud) hud.classList.add('hidden');
    if (mob) mob.classList.add('hidden');
    if (menu) menu.classList.remove('hidden');
    renderLevelsGrid();
}

function goNextLevel() {
    const eModal = document.getElementById('end-modal');
    if (eModal) eModal.classList.add('hidden');
    startLevel((currentLevelIdx + 1) % LEVELS.length);
}

const keys = { left: false, right: false, up: false, down: false, boost: false, jumpHeld: false };

function jumpOrLift() {
    if (!gameRunning || !player) return;
    if (player.flyingCar) {
        player.vy = -7.2;
        playSfx('jump');
        return;
    }
    if (player.jumpsLeft > 0) {
        player.vy = player.jumpForce;
        player.jumpsLeft--;
        playSfx('jump');
    }
}

function attackMelee() {
    if (!gameRunning || !player) return;
    if (player.flyingCar || LEVELS[currentLevelIdx].era === 2) return;
    if (player.attackTimer > 0) return;
    player.attackTimer = 18;
    playSfx('saber');
    const reachX = player.facing >= 0 ? player.x + player.w : player.x - 56;
    for (const en of enemies) {
        if (!en.defeated && rectIntersect(reachX, player.y + 6, 56, player.h - 12, en.x, en.y, en.w, en.h)) {
            en.hp -= 1;
            playSfx('enemy_hit');
            if (en.hp <= 0) {
                en.defeated = true;
                player.coins += 3;
                updateHUD();
            }
        }
    }
}

function throwKnife() {
    if (!gameRunning || !player) return;
    if (player.flyingCar || LEVELS[currentLevelIdx].era === 2) return;
    if (player.knives <= 0) return;
    player.knives--;
    playSfx('knife');
    const dir = player.facing >= 0 ? 1 : -1;
    projectiles.push({
        x: dir > 0 ? player.x + player.w : player.x - 16,
        y: player.y + player.h * 0.45,
        vx: dir * 11,
        vy: 0,
        kind: 'knife',
        damage: 1
    });
    updateHUD();
}

function shootPistol() {
    if (!gameRunning || !player) return;
    if (player.pistolAmmo <= 0) return;
    player.pistolAmmo--;
    playSfx('pistol');
    const dir = player.flyingCar ? -1 : (player.facing >= 0 ? 1 : -1);
    projectiles.push({
        x: dir < 0 ? player.x - 12 : player.x + player.w,
        y: player.y + player.h * 0.48,
        vx: dir * 14,
        vy: 0,
        kind: 'bullet',
        damage: 2
    });
    updateHUD();
}

function rectIntersect(x1, y1, w1, h1, x2, y2, w2, h2) {
    return x2 < x1 + w1 && x2 + w2 > x1 && y2 < y1 + h1 && y2 + h2 > y1;
}

function spawnParticles(x, y, color, count = 8) {
    for (let i = 0; i < count; i++) {
        particles.push({
            x,
            y,
            vx: (Math.random() - 0.5) * 6,
            vy: (Math.random() - 0.5) * 6,
            life: 20,
            color
        });
    }
}

function update() {
    if (!player) return;
    const lvl = LEVELS[currentLevelIdx];
    const groundY = getGroundY();

    if (player.invulnTimer > 0) player.invulnTimer--;
    if (player.attackTimer > 0) player.attackTimer--;

    const isDrunk = player.drunkTimer > 0;
    if (isDrunk) player.drunkTimer--;
    const effLeft = isDrunk ? keys.right : keys.left;
    const effRight = isDrunk ? keys.left : keys.right;
    const effUp = isDrunk ? keys.down : keys.up;
    const effDown = isDrunk ? keys.up : keys.down;

    if (player.flyingCar) {
        const boosting = keys.boost || player.boostTimer > 0;
        if (player.boostTimer > 0) player.boostTimer--;

        const scrollSpeed = boosting ? 9.5 : 5.5;
        era3ScrollX += scrollSpeed;
        era3Distance += scrollSpeed;

        player.facing = -1;
        if (effLeft) player.x -= 5.2;
        if (effRight) player.x += 5.2;
        player.x = Math.max(60, Math.min(canvas.width - player.w - 40, player.x));

        const lift = effUp || keys.jumpHeld;
        const vSpeed = boosting ? 7.2 : 5.4;
        if (lift) player.vy = -vSpeed;
        else if (effDown) player.vy = vSpeed;
        else player.vy *= 0.85;

        player.y += player.vy;
        if (player.y < 54) { player.y = 54; player.vy = 0; }
        if (player.y + player.h > groundY - 8) { player.y = groundY - 8 - player.h; player.vy = 0; }

        for (const en of enemies) {
            if (en.defeated) continue;
            en.x -= scrollSpeed + 1.2;
            en.phase += 0.08;
            en.y = en.baseY + Math.sin(en.phase) * 22;
            if (en.x < -120) {
                en.x = canvas.width + 180 + Math.random() * 260;
                en.baseY = Math.max(85, Math.min(groundY - 150, 95 + Math.random() * Math.max(120, groundY - 230)));
            }
            if (player.invulnTimer === 0 && rectIntersect(player.x + 10, player.y + 8, player.w - 20, player.h - 16, en.x + 8, en.y + 8, en.w - 16, en.h - 16)) {
                player.hp--;
                player.invulnTimer = 55;
                playSfx('enemy_hit');
                spawnParticles(player.x + player.w / 2, player.y + player.h / 2, '#ff5252', 10);
                updateHUD();
                if (player.hp <= 0) {
                    endLevel(false);
                    return;
                }
            }
        }

        for (const it of items) {
            if (it.collected) continue;
            it.x -= scrollSpeed;
            if (it.x < -60) {
                it.x = canvas.width + 240 + Math.random() * 300;
            }
            if (rectIntersect(player.x, player.y, player.w, player.h, it.x - 18, it.y - 18, 36, 36)) {
                it.collected = true;
                playSfx('pickup');
                if (it.type === 'pistol') player.pistolAmmo += 10;
                else if (it.type === 'heart') player.hp = Math.min(player.maxHp, player.hp + 1);
                else if (it.type === 'diamond') {
                    startMiniGameForLevel(currentLevelIdx);
                    return;
                }
                player.coins += 2;
                updateHUD();
            }
        }

        for (let i = projectiles.length - 1; i >= 0; i--) {
            const p = projectiles[i];
            p.x += p.vx;
            let removed = false;
            for (const en of enemies) {
                if (!en.defeated && rectIntersect(p.x - 10, p.y - 8, 20, 16, en.x, en.y, en.w, en.h)) {
                    en.hp -= p.damage;
                    playSfx('enemy_hit');
                    spawnParticles(en.x + en.w / 2, en.y + en.h / 2, '#00e5ff', 10);
                    if (en.hp <= 0) {
                        en.defeated = true;
                        player.coins += 3;
                    }
                    removed = true;
                    break;
                }
            }
            if (removed || p.x < -40 || p.x > canvas.width + 60) {
                projectiles.splice(i, 1);
            }
        }

        updateHUD();
        if (era3Distance >= ERA3_GOAL_DISTANCE) {
            endLevel(true);
            return;
        }
        return;
    }

    if (effLeft) { player.vx = -player.speed; player.facing = -1; }
    else if (effRight) { player.vx = player.speed; player.facing = 1; }
    else { player.vx = 0; }

    player.x = Math.max(0, Math.min(LEVEL_WIDTH - player.w, player.x + player.vx));
    player.vy += GRAVITY;
    player.y += player.vy;

    if (player.y + player.h >= groundY) {
        player.y = groundY - player.h;
        player.vy = 0;
        player.jumpsLeft = 2;
    }

    for (const pl of platforms) {
        if (player.vy >= 0 && player.x + player.w > pl.x + 8 && player.x < pl.x + pl.w - 8 &&
            player.y + player.h >= pl.y && player.y + player.h - player.vy <= pl.y + 14) {
            player.y = pl.y - player.h;
            player.vy = 0;
            player.jumpsLeft = 2;
        }
    }

    for (const en of enemies) {
        if (en.defeated) continue;
        en.x += en.vx;
        if (en.x > en.startX + en.range) { en.x = en.startX + en.range; en.vx = -Math.abs(en.vx); }
        else if (en.x < en.startX) { en.x = en.startX; en.vx = Math.abs(en.vx); }

        if (player.invulnTimer === 0 && rectIntersect(player.x + 6, player.y + 6, player.w - 12, player.h - 12, en.x + 6, en.y + 6, en.w - 12, en.h - 12)) {
            player.hp--;
            player.invulnTimer = 55;
            player.vy = -7;
            playSfx('enemy_hit');
            updateHUD();
            if (player.hp <= 0) {
                endLevel(false);
                return;
            }
        }
    }

    for (const it of items) {
        if (!it.collected && rectIntersect(player.x, player.y, player.w, player.h, it.x - 16, it.y - 16, 32, 32)) {
            it.collected = true;
            playSfx('pickup');
            if (it.type === 'knife') player.knives += 4;
            else if (it.type === 'pistol') player.pistolAmmo += 6;
            else if (it.type === 'heart') player.hp = Math.min(player.maxHp, player.hp + 1);
            else if (it.type === 'vodka') { player.drunkTimer = 480; playSfx('vodka'); }
            else if (it.type === 'diamond') { startMiniGameForLevel(currentLevelIdx); return; }
            player.coins += 2;
            updateHUD();
        }
    }

    for (let i = projectiles.length - 1; i >= 0; i--) {
        const p = projectiles[i];
        p.x += p.vx;
        let hit = false;
        for (const en of enemies) {
            if (!en.defeated && rectIntersect(p.x - 8, p.y - 8, 16, 16, en.x, en.y, en.w, en.h)) {
                en.hp -= p.damage;
                playSfx('enemy_hit');
                if (en.hp <= 0) {
                    en.defeated = true;
                    player.coins += 3;
                    updateHUD();
                }
                hit = true;
                break;
            }
        }
        if (hit || p.x < 0 || p.x > LEVEL_WIDTH) projectiles.splice(i, 1);
    }

    cameraX = Math.max(0, Math.min(LEVEL_WIDTH - canvas.width, player.x + player.w / 2 - canvas.width * 0.35));
}

function endLevel(victory) {
    gameRunning = false;
    stopBgm();
    if (!victory) playSfx('defeat');
    const lvl = LEVELS[currentLevelIdx];
    const titleEl = document.getElementById('end-title');
    const textEl = document.getElementById('end-text');
    const nextBtn = document.getElementById('next-level-btn');
    const endModal = document.getElementById('end-modal');
    if (titleEl) titleEl.innerText = victory ? '🏆 Рівень пройдено! Слава Україні!' : '💀 Тебе перемогли! Спробуй ще раз!';
    if (textEl) textEl.innerText = victory
        ? `Ви успішно пройшли "${lvl.name}"! Шаблі про волю — рабів до раю не пускають!`
        : `Тебе перемогли на рівні "${lvl.name}". Спробуйте ще раз!`;
    if (nextBtn) nextBtn.classList.toggle('hidden', !victory);
    if (endModal) endModal.classList.remove('hidden');
}

function updateHUD() {
    if (!player) return;
    const lvl = LEVELS[currentLevelIdx];
    const hpEl = document.getElementById('hp-bar');
    const lvlEl = document.getElementById('level-label');
    const coinEl = document.getElementById('coin-count');
    const knifeEl = document.getElementById('knife-count');
    const pistolEl = document.getElementById('pistol-ammo');
    const distEl = document.getElementById('era3-dist');
    const goalEl = document.getElementById('era3-goal');

    if (hpEl) hpEl.innerText = '❤️'.repeat(Math.max(0, player.hp));
    if (lvlEl) lvlEl.innerText = lvl.shortTitle;
    if (coinEl) coinEl.innerText = String(player.coins || 0);
    if (knifeEl) knifeEl.innerText = String(player.knives || 0);
    if (pistolEl) pistolEl.innerText = String(player.pistolAmmo || 0);
    if (distEl) distEl.innerText = String(Math.min(ERA3_GOAL_DISTANCE, Math.floor(era3Distance)));
    if (goalEl) goalEl.innerText = String(ERA3_GOAL_DISTANCE);
}

function drawBackground() {
    const lvl = LEVELS[currentLevelIdx];
    const groundY = getGroundY();

    if (lvl.flyingCar) {
        const bgImg = lvl.bgKey && sprites[lvl.bgKey] && sprites[lvl.bgKey].loaded ? sprites[lvl.bgKey] : null;
        if (bgImg) {
            const offset = ((era3ScrollX * 0.45) % canvas.width + canvas.width) % canvas.width;
            ctx.drawImage(bgImg, -offset, 0, canvas.width, canvas.height);
            ctx.drawImage(bgImg, canvas.width - offset, 0, canvas.width, canvas.height);
        } else {
            const g = ctx.createLinearGradient(0, 0, 0, canvas.height);
            g.addColorStop(0, lvl.sky[0]);
            g.addColorStop(1, lvl.sky[1]);
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        }

        const era3Theme = {
            future_1: { tint: 'rgba(10, 25, 85, 0.16)', accent: '#00e5ff', tag: 'РІВЕНЬ 9 • НІЧНИЙ НЕОНОВИЙ КИЇВ (РУХ ВЛІВО • ЛИШЕ ПІСТОЛЬ)' },
            future_2: { tint: 'rgba(255, 130, 30, 0.18)', accent: '#ffd54f', tag: 'РІВЕНЬ 10 • СВІТАНОК НАД ДНІПРОМ (РУХ ВЛІВО • ЛИШЕ ПІСТОЛЬ)' },
            future_3: { tint: 'rgba(130, 35, 175, 0.20)', accent: '#ea80fc', tag: 'РІВЕНЬ 11 • ВЕЧІРНІЙ МЕГАПОЛІС (РУХ ВЛІВО • ЛИШЕ ПІСТОЛЬ)' },
            future_4: { tint: 'rgba(0, 145, 110, 0.18)', accent: '#69f0ae', tag: 'РІВЕНЬ 12 • ЕКО-СТОЛИЦЯ МАЙБУТНЬОГО (РУХ ВЛІВО • ЛИШЕ ПІСТОЛЬ)' }
        }[lvl.sceneType] || { tint: 'rgba(0,0,0,0.15)', accent: '#00e5ff', tag: lvl.shortTitle };

        ctx.fillStyle = era3Theme.tint;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Смуга руху вліво внизу екрана
        ctx.fillStyle = lvl.ground;
        ctx.fillRect(0, groundY, canvas.width, canvas.height - groundY);
        ctx.strokeStyle = era3Theme.accent;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, groundY);
        ctx.lineTo(canvas.width, groundY);
        ctx.stroke();

        // Стрілки напрямку руху екрана вліво
        ctx.fillStyle = 'rgba(10, 18, 34, 0.72)';
        ctx.fillRect(20, 56, 520, 34);
        ctx.strokeStyle = era3Theme.accent;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(20, 56, 520, 34);
        ctx.fillStyle = era3Theme.accent;
        ctx.font = 'bold 16px Oswald, Arial';
        ctx.fillText('◀ ' + era3Theme.tag, 32, 79);
        return;
    }

    if (lvl.bgKey && sprites[lvl.bgKey] && sprites[lvl.bgKey].loaded) {
        const offset = ((cameraX * 0.25) % canvas.width + canvas.width) % canvas.width;
        ctx.drawImage(sprites[lvl.bgKey], -offset, 0, canvas.width, canvas.height);
        ctx.drawImage(sprites[lvl.bgKey], canvas.width - offset, 0, canvas.width, canvas.height);
    } else if (lvl.sceneType === 'modern_bridge' && bgBridgeVideo && bgBridgeVideo.ready && bgBridgeVideo.readyState >= 2) {
        const offset = ((cameraX * 0.25) % canvas.width + canvas.width) % canvas.width;
        ctx.drawImage(bgBridgeVideo, -offset, 0, canvas.width, canvas.height);
        ctx.drawImage(bgBridgeVideo, canvas.width - offset, 0, canvas.width, canvas.height);
    } else if (lvl.sceneType === 'cossack_sich' && bgSichVideo && bgSichVideo.ready && bgSichVideo.readyState >= 2) {
        const offset = ((cameraX * 0.25) % canvas.width + canvas.width) % canvas.width;
        ctx.drawImage(bgSichVideo, -offset, 0, canvas.width, canvas.height);
        ctx.drawImage(bgSichVideo, canvas.width - offset, 0, canvas.width, canvas.height);
    } else if (bgVillageVideo && bgVillageVideo.ready && bgVillageVideo.readyState >= 2) {
        const offset = ((cameraX * 0.25) % canvas.width + canvas.width) % canvas.width;
        ctx.drawImage(bgVillageVideo, -offset, 0, canvas.width, canvas.height);
        ctx.drawImage(bgVillageVideo, canvas.width - offset, 0, canvas.width, canvas.height);
    } else {
        const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
        grad.addColorStop(0, lvl.sky[0]);
        grad.addColorStop(1, lvl.sky[1]);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    ctx.fillStyle = lvl.ground;
    ctx.fillRect(0, groundY, canvas.width, canvas.height - groundY);
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawBackground();
    if (!player) return;

    const lvl = LEVELS[currentLevelIdx];
    const camX = player.flyingCar ? 0 : cameraX;

    // Платформи (тільки не в 3-й епосі)
    if (!player.flyingCar) {
        for (const pl of platforms) {
            const dx = pl.x - camX;
            if (sprites[pl.tex] && sprites[pl.tex].loaded) {
                ctx.drawImage(sprites[pl.tex], dx, pl.y, pl.w, pl.h);
            } else {
                ctx.fillStyle = '#6d4c41';
                ctx.fillRect(dx, pl.y, pl.w, pl.h);
            }
        }
    }

    // Бонуси
    for (const it of items) {
        if (it.collected) continue;
        const dx = it.x - camX;
        if (it.type === 'heart' && sprites.heart && sprites.heart.loaded) {
            ctx.drawImage(sprites.heart, dx - 16, it.y - 16, 32, 32);
        } else if (it.type === 'knife' && sprites.knife && sprites.knife.loaded) {
            ctx.drawImage(sprites.knife, dx - 16, it.y - 16, 32, 32);
        } else if (it.type === 'vodka' && sprites.vodka && sprites.vodka.loaded) {
            ctx.drawImage(sprites.vodka, dx - 16, it.y - 16, 32, 32);
        } else {
            ctx.font = '26px Arial';
            const icon = it.type === 'diamond' ? '💎' : (it.type === 'pistol' ? '🔫' : '🪙');
            ctx.fillText(icon, dx - 13, it.y + 9);
        }
    }

    // Вороги
    for (const en of enemies) {
        if (en.defeated) continue;
        const dx = en.x - camX;
        const sp = sprites[en.spriteKey];
        if (sp && sp.loaded) {
            ctx.drawImage(sp, dx, en.y, en.w, en.h);
        } else {
            ctx.fillStyle = '#e53935';
            ctx.fillRect(dx, en.y, en.w, en.h);
        }
    }

    // Снаряди
    for (const p of projectiles) {
        const dx = p.x - camX;
        if (p.kind === 'knife' && sprites.knife && sprites.knife.loaded) {
            ctx.drawImage(sprites.knife, dx - 12, p.y - 12, 24, 24);
        } else {
            ctx.fillStyle = player.flyingCar ? '#00e5ff' : '#ffd54f';
            ctx.fillRect(dx - 8, p.y - 3, 16, 6);
        }
    }

    // Герой / літаюча машина у 3-й епосі
    const px = player.x - camX;
    if (player.flyingCar) {
        if (sprites.flying_car && sprites.flying_car.loaded) {
            ctx.drawImage(sprites.flying_car, px, player.y, player.w, player.h);
        } else {
            ctx.fillStyle = '#00e5ff';
            ctx.fillRect(px, player.y, player.w, player.h);
        }
    } else {
        const heroSp = lvl.era === 1 && sprites.hero_era1 && sprites.hero_era1.loaded ? sprites.hero_era1 : sprites.hero;
        ctx.save();
        if (player.facing < 0) {
            ctx.translate(px + player.w, player.y);
            ctx.scale(-1, 1);
            if (heroSp && heroSp.loaded) ctx.drawImage(heroSp, 0, 0, player.w, player.h);
            else { ctx.fillStyle = '#43a047'; ctx.fillRect(0, 0, player.w, player.h); }
        } else {
            if (heroSp && heroSp.loaded) ctx.drawImage(heroSp, px, player.y, player.w, player.h);
            else { ctx.fillStyle = '#43a047'; ctx.fillRect(px, player.y, player.w, player.h); }
        }
        ctx.restore();
    }

    // Частинки
    for (const pt of particles) {
        ctx.fillStyle = pt.color;
        ctx.fillRect(pt.x - camX, pt.y, 5, 5);
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.life--;
    }
    particles = particles.filter(pt => pt.life > 0);
}

function gameLoop() {
    loopScheduled = false;
    if (!gameRunning) return;
    update();
    draw();
    if (gameRunning) scheduleLoop();
}

function scheduleLoop() {
    if (!loopScheduled) {
        loopScheduled = true;
        requestAnimationFrame(gameLoop);
    }
}

function bindHold(id, keyName) {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        try { ensureAudioUnlocked(); } catch (err) {}
        keys[keyName] = true;
    });
    const up = (e) => {
        if (e) e.preventDefault();
        keys[keyName] = false;
    };
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('pointerleave', up);
}

bindHold('btn-left', 'left');
bindHold('btn-right', 'right');
bindHold('btn-up', 'up');
bindHold('btn-down', 'down');
bindHold('btn-boost', 'boost');

const btnJump = document.getElementById('btn-jump');
if (btnJump) {
    btnJump.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        keys.jumpHeld = true;
        jumpOrLift();
    });
    const releaseJump = (e) => {
        if (e) e.preventDefault();
        keys.jumpHeld = false;
    };
    btnJump.addEventListener('pointerup', releaseJump);
    btnJump.addEventListener('pointercancel', releaseJump);
}

const btnSaber = document.getElementById('btn-saber');
if (btnSaber) btnSaber.addEventListener('pointerdown', (e) => { e.preventDefault(); attackMelee(); });

const btnKnife = document.getElementById('btn-knife');
if (btnKnife) btnKnife.addEventListener('pointerdown', (e) => { e.preventDefault(); throwKnife(); });

const btnPistol = document.getElementById('btn-pistol');
if (btnPistol) btnPistol.addEventListener('pointerdown', (e) => { e.preventDefault(); shootPistol(); });

window.addEventListener('keydown', (e) => {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = true;
    if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = true;
    if (e.code === 'ArrowUp' || e.code === 'KeyW') keys.up = true;
    if (e.code === 'ArrowDown' || e.code === 'KeyS') keys.down = true;
    if (e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyB') keys.boost = true;
    if (e.code === 'Space') { e.preventDefault(); keys.jumpHeld = true; jumpOrLift(); }
    if (e.code === 'KeyJ' || e.code === 'KeyZ') attackMelee();
    if (e.code === 'KeyK' || e.code === 'KeyX') throwKnife();
    if (e.code === 'KeyL' || e.code === 'KeyC') shootPistol();
    if (e.code === 'KeyP' || e.code === 'Escape') togglePause();
});

window.addEventListener('keyup', (e) => {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = false;
    if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = false;
    if (e.code === 'ArrowUp' || e.code === 'KeyW') keys.up = false;
    if (e.code === 'ArrowDown' || e.code === 'KeyS') keys.down = false;
    if (e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyB') keys.boost = false;
    if (e.code === 'Space') keys.jumpHeld = false;
});

function toggleFullscreen() {
    const docEl = document.documentElement;
    if (!document.fullscreenElement && !document.webkitFullscreenElement) {
        const req = docEl.requestFullscreen || docEl.webkitRequestFullscreen;
        if (req) req.call(docEl).catch(() => {});
    } else {
        const exit = document.exitFullscreen || document.webkitExitFullscreen;
        if (exit) exit.call(document).catch(() => {});
    }
}

function closeEnemyLore() {
    const m = document.getElementById('enemy-lore-modal');
    if (m) m.classList.add('hidden');
    gameRunning = true;
    scheduleLoop();
}

// ==========================================
// 12 МІНІ-ІГОР (ПО 1 АЛМАЗУ НА РІВЕНЬ)
// ==========================================
let miniGameState = null;
let miniGameRaf = null;
const mgInput = { left: false, right: false, up: false, down: false, action: false };

const MINI_GAME_META = [
    { id: 0, title: "💎 Рівень 1: Козак ловить яйця", hint: "Кнопки ◀/▲/▼/▶ або клік по сектору — 4 позиції козака." },
    { id: 1, title: "💎 Рівень 2: Похід Маріо-козака", hint: "◀/▶ — рух, ▲ / Пробіл / Дія — стрибок через перешкоди." },
    { id: 2, title: "💎 Рівень 3: Прорив крізь стрій", hint: "◀/▶/▲/▼ — ухиляйся від перешкод і збирай монети." },
    { id: 3, title: "💎 Рівень 4: Козацький тетріс", hint: "◀/▶ — зсув, ▲ / Дія — поворот, ▼ — прискорення." },
    { id: 4, title: "💎 Рівень 5: Перископ — Крейсер «Москва»", hint: "◀/▶/▲/▼ або миша — приціл, Пробіл / Дія — залп." },
    { id: 5, title: "💎 Рівень 6: Контра 8-біт", hint: "◀/▶/▲/▼ — рух, Пробіл / Дія — постріл." },
    { id: 6, title: "💎 Рівень 7: Снайперський рубіж", hint: "Наводь приціл та тисни Пробіл / Клік / Дія." },
    { id: 7, title: "💎 Рівень 8: Арканоїд Перемоги", hint: "◀/▶ або миша — платформа, відбивай снаряд по блоках." },
    { id: 8, title: "💎 Рівень 9: Крейзі Таксі Майбутнього", hint: "◀/▶/▲/▼ — кермуй таксі та забирай пасажирів." },
    { id: 9, title: "💎 Рівень 10: Біткоїн-автомати", hint: "Тисни Пробіл / Клік / Дія, щоб крутити барабани." },
    { id: 10, title: "💎 Рівень 11: Ранер на літаючому авто", hint: "▲/▼/◀/▶ — маневруй у небі між перешкодами." },
    { id: 11, title: "💎 Рівень 12: Пошук артефактів майбутнього", hint: "Наводь курсор або ◀/▶/▲/▼ до артефактів." }
];

const TETROMINOES_MG = [
    [[1,1,1,1]],
    [[1,1],[1,1]],
    [[0,1,0],[1,1,1]],
    [[1,0,0],[1,1,1]]
];

function startMiniGameForLevel(lvlIdx) {
    gameRunning = false;
    const modal = document.getElementById('minigame-modal');
    const titleEl = document.getElementById('minigame-title');
    const hintEl = document.getElementById('minigame-hint');
    const cvs = document.getElementById('minigameCanvas');
    const meta = MINI_GAME_META[lvlIdx] || MINI_GAME_META[0];
    if (titleEl) titleEl.innerText = meta.title;
    if (hintEl) hintEl.innerText = meta.hint;
    if (modal) modal.classList.remove('hidden');

    const cols = 8, rows = 12;
    const grid = Array.from({ length: rows }, () => Array(cols).fill(0));
    const blocks = [];
    for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 8; c++) {
            blocks.push({ x: 50 + c * 82, y: 36 + r * 30, w: 72, h: 20, alive: true });
        }
    }

    miniGameState = {
        lvlIdx,
        coins: 0,
        eggsCaught: 0,
        timeLeft: 25,
        lastTs: performance.now(),
        spawnTimer: 0,
        cossackSlot: 1,
        eggs: [],
        blocks,
        catcherX: cvs.width / 2,
        mX: 80, mY: cvs.height - 64, mVy: 0, mOnGround: true, mCoins: [], mObstacles: [],
        dX: cvs.width / 2, dY: 60, dObstacles: [],
        grid, cols, rows, cell: 24,
        piece: TETROMINOES_MG[0], px: 2, py: 0, dropTimer: 0,
        aimX: cvs.width * 0.55, aimY: cvs.height * 0.45,
        shipX: cvs.width * 0.65, shipDir: 1,
        targets: [
            { x: 180, y: 120, r: 22, hit: false },
            { x: 390, y: 165, r: 22, hit: false },
            { x: 570, y: 110, r: 22, hit: false }
        ],
        cX: 90, cY: cvs.height - 64, cBullets: [], cEnemies: [],
        tX: cvs.width / 2, tY: cvs.height - 64, fareX: 580, fareY: 90,
        reels: ['₿', '🔱', '⚡'], spinning: false, spinFrames: 0,
        fY: cvs.height / 2, fObstacles: [],
        hiddenObjs: [
            { x: 115, y: 95, icon: '🔱', found: false },
            { x: 320, y: 245, icon: '₿', found: false },
            { x: 525, y: 120, icon: '🚀', found: false },
            { x: 645, y: 285, icon: '💎', found: false }
        ]
    };

    if (miniGameRaf) cancelAnimationFrame(miniGameRaf);
    miniGameRaf = requestAnimationFrame(stepMiniGame);
}

function handleMiniDirPress(dir) {
    if (!miniGameState) return;
    const st = miniGameState;
    if (st.lvlIdx === 0) {
        const mapDir = { left: 0, down: 1, up: 2, right: 3 };
        if (dir in mapDir) st.cossackSlot = mapDir[dir];
    } else if (st.lvlIdx === 1 && dir === 'up' && st.mOnGround) {
        st.mVy = -11.5;
        st.mOnGround = false;
    } else if (st.lvlIdx === 3) {
        if (dir === 'left' && st.px > 0) st.px--;
        else if (dir === 'right' && st.px + st.piece[0].length < st.cols) st.px++;
        else if (dir === 'up') st.piece = st.piece[0].map((_, idx) => st.piece.map(row => row[idx]).reverse());
    } else if (st.lvlIdx === 9 && !st.spinning) {
        triggerMiniAction();
    }
}

function triggerMiniAction() {
    if (!miniGameState) return;
    const st = miniGameState;
    if (st.lvlIdx === 0) st.cossackSlot = (st.cossackSlot + 1) % 4;
    else if (st.lvlIdx === 1 && st.mOnGround) { st.mVy = -11.5; st.mOnGround = false; }
    else if (st.lvlIdx === 2 || st.lvlIdx === 8) st.coins += 1;
    else if (st.lvlIdx === 3) st.piece = st.piece[0].map((_, idx) => st.piece.map(row => row[idx]).reverse());
    else if (st.lvlIdx === 4 && Math.hypot(st.aimX - st.shipX, st.aimY - 190) < 95) { st.coins += 5; st.shipX = 140 + Math.random() * 480; }
    else if (st.lvlIdx === 5) st.cBullets.push({ x: st.cX + 24, y: st.cY - 14, vx: 9 });
    else if (st.lvlIdx === 6) {
        for (const tg of st.targets) {
            if (!tg.hit && Math.hypot(st.aimX - tg.x, st.aimY - tg.y) <= tg.r + 14) { tg.hit = true; st.coins += 4; }
        }
    } else if (st.lvlIdx === 9 && !st.spinning) { st.spinning = true; st.spinFrames = 24; }
    else if (st.lvlIdx === 10) st.fY = Math.max(35, st.fY - 28);
    else if (st.lvlIdx === 11) {
        for (const ho of st.hiddenObjs) {
            if (!ho.found && Math.hypot(st.aimX - (ho.x + 12), st.aimY - (ho.y - 10)) < 45) { ho.found = true; st.coins += 3; }
        }
    }
}

function stepMiniGame(ts) {
    if (!miniGameState) return;
    const st = miniGameState;
    const dt = Math.min(0.05, (ts - st.lastTs) / 1000);
    st.lastTs = ts;
    st.timeLeft -= dt;

    const cvs = document.getElementById('minigameCanvas');
    const ctxMg = cvs.getContext('2d');
    const W = cvs.width, H = cvs.height;
    ctxMg.fillStyle = '#0f172a';
    ctxMg.fillRect(0, 0, W, H);

    const L = keys.left || mgInput.left;
    const R = keys.right || mgInput.right;
    const U = keys.up || mgInput.up;
    const D = keys.down || mgInput.down;

    if (st.lvlIdx === 0) {
        ctxMg.fillStyle = '#ececec';
        ctxMg.fillRect(40, 24, W - 80, H - 48);
        ctxMg.strokeStyle = '#141414';
        ctxMg.lineWidth = 3;
        ctxMg.strokeRect(40, 24, W - 80, H - 48);
        const slots = [
            { x: W * 0.36, y: H * 0.44 },
            { x: W * 0.36, y: H * 0.64 },
            { x: W * 0.56, y: H * 0.44 },
            { x: W * 0.56, y: H * 0.64 }
        ];
        st.spawnTimer++;
        if (st.spawnTimer % 45 === 0) st.eggs.push({ slot: Math.floor(Math.random() * 4), p: 0 });
        for (let i = st.eggs.length - 1; i >= 0; i--) {
            const eg = st.eggs[i];
            eg.p += 0.02;
            const s = slots[eg.slot];
            const ex = eg.slot < 2 ? (W * 0.22 + (s.x - W * 0.22) * eg.p) : (W * 0.78 - (W * 0.78 - s.x) * eg.p);
            const ey = s.y - 24;
            ctxMg.fillStyle = '#ffffff';
            ctxMg.beginPath();
            ctxMg.ellipse(ex, ey, 8, 12, 0, 0, Math.PI * 2);
            ctxMg.fill();
            if (eg.p >= 1) {
                if (st.cossackSlot === eg.slot) { st.coins += 1; st.eggsCaught += 1; }
                st.eggs.splice(i, 1);
            }
        }
        const cur = slots[st.cossackSlot];
        ctxMg.font = '34px Arial';
        ctxMg.fillText('🥷', cur.x - 16, cur.y + 12);
    } else if (st.lvlIdx === 1) {
        ctxMg.fillStyle = '#2e5927';
        ctxMg.fillRect(0, H - 36, W, 36);
        if (L) st.mX -= 5;
        if (R) st.mX += 5;
        st.mVy += 0.55;
        st.mY += st.mVy;
        if (st.mY >= H - 64) { st.mY = H - 64; st.mVy = 0; st.mOnGround = true; }
        if (st.spawnTimer++ % 70 === 0) st.mObstacles.push({ x: W, y: H - 62, w: 28, h: 26 });
        for (const ob of st.mObstacles) {
            ob.x -= 4.5;
            ctxMg.fillStyle = '#c62828';
            ctxMg.fillRect(ob.x, ob.y, ob.w, ob.h);
            if (ob.x < st.mX && ob.x > st.mX - 10) st.coins += 1;
        }
        ctxMg.font = '32px Arial';
        ctxMg.fillText('🥷', st.mX - 16, st.mY + 6);
    } else if (st.lvlIdx === 2) {
        if (L) st.dX -= 5.5;
        if (R) st.dX += 5.5;
        if (U) st.dY -= 4.5;
        if (D) st.dY += 4.5;
        st.dX = Math.max(24, Math.min(W - 24, st.dX));
        st.dY = Math.max(36, Math.min(H - 24, st.dY));
        if (st.spawnTimer++ % 35 === 0) st.dObstacles.push({ x: 30 + Math.random() * (W - 60), y: 20, r: 15 });
        for (let i = st.dObstacles.length - 1; i >= 0; i--) {
            const o = st.dObstacles[i];
            o.y += 4;
            ctxMg.fillStyle = '#ff7043';
            ctxMg.beginPath(); ctxMg.arc(o.x, o.y, o.r, 0, Math.PI * 2); ctxMg.fill();
            if (o.y > H) { st.coins += 1; st.dObstacles.splice(i, 1); }
        }
        ctxMg.font = '30px Arial';
        ctxMg.fillText('⚔️', st.dX - 15, st.dY + 10);
    } else if (st.lvlIdx === 3) {
        const ox = Math.floor((W - st.cols * st.cell) / 2);
        const oy = 32;
        ctxMg.strokeStyle = '#ffd700';
        ctxMg.strokeRect(ox, oy, st.cols * st.cell, st.rows * st.cell);
        st.dropTimer += D ? 4 : 1;
        if (st.dropTimer >= 24) {
            st.dropTimer = 0;
            st.py++;
            if (st.py + st.piece.length >= st.rows) {
                st.coins += 3; st.py = 0; st.px = 2;
                st.piece = TETROMINOES_MG[Math.floor(Math.random() * TETROMINOES_MG.length)];
            }
        }
        ctxMg.fillStyle = '#00e5ff';
        for (let r = 0; r < st.piece.length; r++) {
            for (let c = 0; c < st.piece[r].length; c++) {
                if (st.piece[r][c]) ctxMg.fillRect(ox + (st.px + c) * st.cell + 1, oy + (st.py + r) * st.cell + 1, st.cell - 2, st.cell - 2);
            }
        }
    } else if (st.lvlIdx === 4) {
        ctxMg.fillStyle = '#0a2e52';
        ctxMg.fillRect(0, H * 0.48, W, H * 0.52);
        st.shipX += st.shipDir * 2.4;
        if (st.shipX < 140 || st.shipX > W - 140) st.shipDir *= -1;
        if (L) st.aimX -= 6; if (R) st.aimX += 6; if (U) st.aimY -= 6; if (D) st.aimY += 6;
        ctxMg.fillStyle = '#546e7a';
        ctxMg.fillRect(st.shipX - 75, H * 0.44, 150, 26);
        ctxMg.strokeStyle = '#00e5ff';
        ctxMg.beginPath(); ctxMg.arc(st.aimX, st.aimY, 24, 0, Math.PI * 2); ctxMg.stroke();
    } else if (st.lvlIdx === 5) {
        if (L) st.cX -= 5; if (R) st.cX += 5; if (U) st.cY -= 4; if (D) st.cY += 4;
        if (st.spawnTimer++ % 45 === 0) st.cEnemies.push({ x: W, y: H - 64 });
        for (let i = st.cEnemies.length - 1; i >= 0; i--) {
            st.cEnemies[i].x -= 3.5;
            ctxMg.fillStyle = '#ef5350';
            ctxMg.fillRect(st.cEnemies[i].x, st.cEnemies[i].y, 26, 28);
            for (let j = st.cBullets.length - 1; j >= 0; j--) {
                if (rectIntersect(st.cBullets[j].x, st.cBullets[j].y, 12, 5, st.cEnemies[i].x, st.cEnemies[i].y, 26, 28)) {
                    st.cBullets.splice(j, 1); st.cEnemies.splice(i, 1); st.coins += 2; break;
                }
            }
        }
        ctxMg.fillStyle = '#ffeb3b';
        for (let i = st.cBullets.length - 1; i >= 0; i--) { st.cBullets[i].x += 9; ctxMg.fillRect(st.cBullets[i].x, st.cBullets[i].y, 12, 5); }
        ctxMg.fillStyle = '#00e676';
        ctxMg.fillRect(st.cX - 13, st.cY, 26, 28);
    } else if (st.lvlIdx === 6) {
        if (L) st.aimX -= 6; if (R) st.aimX += 6; if (U) st.aimY -= 6; if (D) st.aimY += 6;
        for (const tg of st.targets) {
            if (!tg.hit) {
                tg.x += Math.sin(ts * 0.003 + tg.y) * 1.8;
                ctxMg.fillStyle = '#ff5252';
                ctxMg.beginPath(); ctxMg.arc(tg.x, tg.y, tg.r, 0, Math.PI * 2); ctxMg.fill();
            }
        }
        if (st.targets.every(t => t.hit)) st.targets.forEach(t => { t.hit = false; });
        ctxMg.strokeStyle = '#ffd700';
        ctxMg.beginPath(); ctxMg.arc(st.aimX, st.aimY, 20, 0, Math.PI * 2); ctxMg.stroke();
    } else if (st.lvlIdx === 7) {
        if (L) st.catcherX -= 7; if (R) st.catcherX += 7;
        st.catcherX = Math.max(50, Math.min(W - 50, st.catcherX));
        if (!st.ball) st.ball = { x: W / 2, y: H - 90, vx: 4.5, vy: -4.5 };
        const bl = st.ball;
        bl.x += bl.vx; bl.y += bl.vy;
        if (bl.x < 10 || bl.x > W - 10) bl.vx *= -1;
        if (bl.y < 10) bl.vy *= -1;
        if (bl.y > H) { bl.x = st.catcherX; bl.y = H - 80; bl.vy = -4.5; }
        if (bl.y >= H - 56 && bl.y <= H - 40 && Math.abs(bl.x - st.catcherX) < 52) bl.vy = -Math.abs(bl.vy);
        for (const blk of st.blocks) {
            if (blk.alive && rectIntersect(bl.x - 8, bl.y - 8, 16, 16, blk.x, blk.y, blk.w, blk.h)) { blk.alive = false; bl.vy *= -1; st.coins += 2; }
            if (blk.alive) { ctxMg.fillStyle = '#0288d1'; ctxMg.fillRect(blk.x, blk.y, blk.w, blk.h); }
        }
        ctxMg.fillStyle = '#ffd700'; ctxMg.fillRect(st.catcherX - 50, H - 50, 100, 14);
        ctxMg.fillStyle = '#ffffff'; ctxMg.beginPath(); ctxMg.arc(bl.x, bl.y, 8, 0, Math.PI * 2); ctxMg.fill();
    } else if (st.lvlIdx === 8) {
        if (L) st.tX -= 6; if (R) st.tX += 6; if (U) st.tY -= 5; if (D) st.tY += 5;
        ctxMg.font = '26px Arial'; ctxMg.fillText('🙋', st.fareX, st.fareY);
        if (Math.hypot(st.tX - st.fareX, st.tY - st.fareY) < 36) { st.coins += 4; st.fareX = 80 + Math.random() * (W - 160); st.fareY = 60 + Math.random() * (H - 120); }
        ctxMg.font = '30px Arial'; ctxMg.fillText('🚕', st.tX - 15, st.tY + 10);
    } else if (st.lvlIdx === 9) {
        const syms = ['₿', '🔱', '⚡', '💎'];
        if (st.spinning && --st.spinFrames >= 0) {
            st.reels = [syms[Math.floor(Math.random() * 4)], syms[Math.floor(Math.random() * 4)], syms[Math.floor(Math.random() * 4)]];
            if (st.spinFrames === 0) { st.spinning = false; st.coins += (st.reels[0] === st.reels[1] || st.reels[1] === st.reels[2]) ? 5 : 1; }
        }
        ctxMg.font = 'bold 44px Arial'; ctxMg.fillStyle = '#ffd700';
        ctxMg.fillText(st.reels.join('  |  '), W / 2 - 120, H / 2 + 14);
    } else if (st.lvlIdx === 10) {
        if (U) st.fY -= 5.5; if (D) st.fY += 5.5;
        st.fY = Math.max(35, Math.min(H - 35, st.fY));
        if (st.spawnTimer++ % 42 === 0) st.fObstacles.push({ x: W, y: 40 + Math.random() * (H - 80), w: 30, h: 30 });
        for (let i = st.fObstacles.length - 1; i >= 0; i--) {
            st.fObstacles[i].x -= 6;
            ctxMg.fillStyle = '#ff5252'; ctxMg.fillRect(st.fObstacles[i].x, st.fObstacles[i].y, 30, 30);
            if (st.fObstacles[i].x < -40) { st.coins += 2; st.fObstacles.splice(i, 1); }
        }
        ctxMg.font = '32px Arial'; ctxMg.fillText('🛸', 105, st.fY + 10);
    } else if (st.lvlIdx === 11) {
        if (L) st.aimX -= 6; if (R) st.aimX += 6; if (U) st.aimY -= 6; if (D) st.aimY += 6;
        for (const ho of st.hiddenObjs) {
            if (!ho.found && Math.hypot(st.aimX - (ho.x + 12), st.aimY - (ho.y - 10)) < 26) { ho.found = true; st.coins += 3; }
            if (!ho.found) { ctxMg.font = '26px Arial'; ctxMg.fillText(ho.icon, ho.x, ho.y); }
        }
        if (st.hiddenObjs.every(o => o.found)) st.hiddenObjs.forEach(o => { o.found = false; });
        ctxMg.strokeStyle = '#ffd700'; ctxMg.beginPath(); ctxMg.arc(st.aimX, st.aimY, 16, 0, Math.PI * 2); ctxMg.stroke();
    }

    const statsEl = document.getElementById('minigame-hud-stats');
    if (statsEl) statsEl.innerText = `🪙 Монеток: ${st.coins} | Час: ${Math.max(0, Math.ceil(st.timeLeft))}с`;

    if (st.timeLeft <= 0) {
        finishMiniGame(true);
        return;
    }
    miniGameRaf = requestAnimationFrame(stepMiniGame);
}

function finishMiniGame(claimReward) {
    if (miniGameRaf) { cancelAnimationFrame(miniGameRaf); miniGameRaf = null; }
    const modal = document.getElementById('minigame-modal');
    if (modal) modal.classList.add('hidden');
    if (claimReward && miniGameState && player) {
        player.coins = (player.coins || 0) + (miniGameState.coins || 0);
        player.hp = Math.min(player.maxHp, player.hp + 1);
        updateHUD();
    }
    miniGameState = null;
    gameRunning = true;
    scheduleLoop();
}

(function bindMiniGameUi() {
    const cvs = document.getElementById('minigameCanvas');
    if (cvs) {
        cvs.addEventListener('pointermove', (e) => {
            if (!miniGameState) return;
            const r = cvs.getBoundingClientRect();
            miniGameState.aimX = ((e.clientX - r.left) / r.width) * cvs.width;
            miniGameState.aimY = ((e.clientY - r.top) / r.height) * cvs.height;
            if (miniGameState.lvlIdx === 7) miniGameState.catcherX = miniGameState.aimX;
        });
        cvs.addEventListener('pointerdown', (e) => {
            if (!miniGameState) return;
            const r = cvs.getBoundingClientRect();
            miniGameState.aimX = ((e.clientX - r.left) / r.width) * cvs.width;
            miniGameState.aimY = ((e.clientY - r.top) / r.height) * cvs.height;
            triggerMiniAction();
        });
    }
    const bindBtn = (id, prop) => {
        const btn = document.getElementById(id);
        if (!btn) return;
        btn.addEventListener('pointerdown', (e) => {
            e.preventDefault();
            mgInput[prop] = true;
            if (prop === 'action') triggerMiniAction();
            else handleMiniDirPress(prop);
        });
        const rel = (e) => { if (e) e.preventDefault(); mgInput[prop] = false; };
        btn.addEventListener('pointerup', rel);
        btn.addEventListener('pointercancel', rel);
        btn.addEventListener('pointerleave', rel);
    };
    bindBtn('mg-btn-left', 'left');
    bindBtn('mg-btn-right', 'right');
    bindBtn('mg-btn-up', 'up');
    bindBtn('mg-btn-down', 'down');
    bindBtn('mg-btn-action', 'action');
})();

renderLevelsGrid();

(() => {
  'use strict';

  // =========================================================================
  // 1. ASSET MANIFEST (All files sit directly in the root folder for GitHub)
  // =========================================================================
  const IMAGE_FILES = [
    // Backgrounds
    'zaporozhska_sich_bg.jpg',
    'ukraine_village_bg.jpg',
    'khmelnychchyna_bg_6.jpg',
    'crimean_bridge_bg.jpg',
    'future_bg_1.jpg',
    'future_bg_2.jpg',
    'future_bg_3.jpg',
    'future_bg_4.jpg',

    // Platforms & Environment
    'cossack_plat_wide_1.png',
    'cossack_plat_wide_2.png',
    'cossack_plat_wide_3.png',
    'cossack_plat_wide_4.png',
    'cossack_plat_isl_1.png',
    'cossack_plat_isl_2.png',
    'cossack_plat_isl_3.png',
    'cossack_plat_isl_4.png',
    'grass_parallax.png',
    'ladder_sprite.png',
    'rope_sprite.png',
    'crate_sprite.png',
    'barrel_sprite.png',
    'flag_sprite.png',
    'moskva_stamp.png',

    // Items & Weapons
    'heart_sprite.png',
    'vodka_sprite.png',
    'saber_sprite.png',
    'pistol_sprite.png',
    'knife_sprite.png',
    'flying_car.png',

    // Hero Sprites
    'hero_sprite.png',
    'hero_walk_0.png', 'hero_walk_1.png', 'hero_walk_2.png',
    'hero_walk_3.png', 'hero_walk_4.png', 'hero_walk_5.png',
    'hero_jump_0.png', 'hero_jump_1.png', 'hero_jump_2.png',
    'hero_jump_3.png', 'hero_jump_4.png', 'hero_jump_5.png',
    'hero_attack_0.png', 'hero_attack_1.png', 'hero_attack_2.png',
    'hero_attack_3.png', 'hero_attack_4.png', 'hero_attack_5.png',

    // Enemies
    'enemy_b1_1.png', 'enemy_b1_2.png', 'enemy_b1_3.png',
    'enemy_b1_4.png', 'enemy_b1_5.png', 'enemy_b1_6.png',
    'russian_shooter.png',
    'russian_shooter_walk_0.png', 'russian_shooter_walk_1.png',
    'russian_shooter_walk_2.png', 'russian_shooter_walk_3.png',
    'russian_shooter_attack_0.png', 'russian_shooter_attack_1.png',
    'russian_shooter_attack_2.png', 'russian_shooter_attack_3.png',
    'russian_shooter_attack_4.png', 'russian_shooter_attack_5.png',
    'modern_enemy.png',
    'future_enemy.png',

    // Mini-game Elektronika
    'kozak_slot0_up_left.png',
    'kozak_slot1_down_left.png',
    'kozak_slot2_up_right.png',
    'kozak_slot3_down_right.png',
    'cossack_egg_hero.png'
  ];

  const AUDIO_FILES = {
    saber: 'saber.wav',
    pistol: 'pistol.wav',
    knife: 'knife.wav',
    jump: 'jump.wav',
    pickup: 'pickup.wav',
    vodka: 'vodka.wav',
    crate: 'crate_break.wav',
    hit: 'enemy_hit.wav',
    defeat: 'defeat.wav',
    bgm_sich: 'bgm_lvl1_cossack_sich.mp3',
    bgm_modern: 'bgm_modern.wav',
    bgm_future: 'bgm_future.wav'
  };

  const assets = {
    images: {},
    audio: {},
    muted: false,
    currentBgm: null
  };

  // =========================================================================
  // 2. LEVEL DEFINITIONS (4 Rich Historical & Future Chapters)
  // =========================================================================
  const LEVELS = [
    {
      id: 0,
      num: 'Епоха I',
      name: 'Запорозька Січ',
      thumb: 'zaporozhska_sich_bg.jpg',
      bg: 'zaporozhska_sich_bg.jpg',
      bgm: 'bgm_sich',
      width: 4400,
      gravity: 1650,
      tint: 'rgba(255, 220, 140, 0.06)',
      platforms: [
        { x: 0, y: 580, w: 980, h: 160, img: 'cossack_plat_wide_1.png' },
        { x: 1080, y: 580, w: 920, h: 160, img: 'cossack_plat_wide_2.png' },
        { x: 2120, y: 580, w: 1040, h: 160, img: 'cossack_plat_wide_3.png' },
        { x: 3280, y: 580, w: 1120, h: 160, img: 'cossack_plat_wide_4.png' },
        // Elevated floating islands
        { x: 420, y: 410, w: 340, h: 120, img: 'cossack_plat_isl_1.png' },
        { x: 880, y: 310, w: 320, h: 120, img: 'cossack_plat_isl_2.png' },
        { x: 1460, y: 390, w: 360, h: 120, img: 'cossack_plat_isl_3.png' },
        { x: 2020, y: 290, w: 340, h: 120, img: 'cossack_plat_isl_4.png' },
        { x: 2640, y: 400, w: 360, h: 120, img: 'cossack_plat_isl_1.png' },
        { x: 3480, y: 370, w: 380, h: 120, img: 'cossack_plat_isl_2.png' }
      ],
      ladders: [
        { x: 460, y: 410, h: 185 },
        { x: 1500, y: 390, h: 205 },
        { x: 3520, y: 370, h: 225 }
      ],
      ropes: [
        { x: 1040, y: 120, h: 320 },
        { x: 2450, y: 110, h: 340 }
      ],
      crates: [
        { x: 310, y: 516, type: 'crate', drop: 'vodka' },
        { x: 560, y: 346, type: 'barrel', drop: 'heart' },
        { x: 1260, y: 516, type: 'crate', drop: 'ammo' },
        { x: 1630, y: 326, type: 'crate', drop: 'vodka' },
        { x: 2280, y: 516, type: 'barrel', drop: 'heart' },
        { x: 2810, y: 336, type: 'crate', drop: 'ammo' },
        { x: 3660, y: 306, type: 'crate', drop: 'vodka' }
      ],
      enemies: [
        { x: 680, y: 430, kind: 'cossack_foe', hp: 60, patrol: 180 },
        { x: 960, y: 160, kind: 'cossack_foe', hp: 60, patrol: 140 },
        { x: 1380, y: 430, kind: 'cossack_foe', hp: 70, patrol: 220 },
        { x: 1820, y: 430, kind: 'cossack_foe', hp: 75, patrol: 200 },
        { x: 2140, y: 140, kind: 'cossack_foe', hp: 75, patrol: 160 },
        { x: 2560, y: 430, kind: 'cossack_foe', hp: 80, patrol: 240 },
        { x: 2940, y: 430, kind: 'cossack_foe', hp: 80, patrol: 200 },
        { x: 3580, y: 430, kind: 'cossack_foe', hp: 90, patrol: 240 },
        { x: 3920, y: 430, kind: 'cossack_foe', hp: 100, patrol: 180 }
      ],
      goal: { x: 4240, y: 452 }
    },
    {
      id: 1,
      num: 'Епоха II',
      name: 'Хмельниччина',
      thumb: 'khmelnychchyna_bg_6.jpg',
      bg: 'khmelnychchyna_bg_6.jpg',
      bgm: 'bgm_sich',
      width: 4600,
      gravity: 1650,
      tint: 'rgba(255, 195, 110, 0.08)',
      platforms: [
        { x: 0, y: 580, w: 920, h: 160, img: 'cossack_plat_wide_2.png' },
        { x: 1040, y: 580, w: 860, h: 160, img: 'cossack_plat_wide_4.png' },
        { x: 2040, y: 580, w: 980, h: 160, img: 'cossack_plat_wide_1.png' },
        { x: 3160, y: 580, w: 1440, h: 160, img: 'cossack_plat_wide_3.png' },
        { x: 520, y: 400, w: 340, h: 120, img: 'cossack_plat_isl_3.png' },
        { x: 1120, y: 370, w: 350, h: 120, img: 'cossack_plat_isl_4.png' },
        { x: 1640, y: 270, w: 320, h: 120, img: 'cossack_plat_isl_1.png' },
        { x: 2260, y: 380, w: 360, h: 120, img: 'cossack_plat_isl_2.png' },
        { x: 2880, y: 290, w: 340, h: 120, img: 'cossack_plat_isl_3.png' },
        { x: 3620, y: 390, w: 380, h: 120, img: 'cossack_plat_isl_4.png' }
      ],
      ladders: [
        { x: 550, y: 400, h: 195 },
        { x: 2300, y: 380, h: 215 },
        { x: 3660, y: 390, h: 205 }
      ],
      ropes: [
        { x: 980, y: 120, h: 330 },
        { x: 1980, y: 100, h: 350 },
        { x: 3100, y: 110, h: 340 }
      ],
      crates: [
        { x: 360, y: 516, type: 'barrel', drop: 'ammo' },
        { x: 680, y: 336, type: 'crate', drop: 'vodka' },
        { x: 1320, y: 306, type: 'crate', drop: 'heart' },
        { x: 1760, y: 206, type: 'barrel', drop: 'vodka' },
        { x: 2540, y: 516, type: 'crate', drop: 'ammo' },
        { x: 3340, y: 516, type: 'barrel', drop: 'heart' },
        { x: 3820, y: 326, type: 'crate', drop: 'ammo' }
      ],
      enemies: [
        { x: 640, y: 430, kind: 'cossack_foe', hp: 75, patrol: 200 },
        { x: 1240, y: 430, kind: 'cossack_foe', hp: 80, patrol: 210 },
        { x: 1690, y: 120, kind: 'cossack_foe', hp: 80, patrol: 140 },
        { x: 2180, y: 430, kind: 'cossack_foe', hp: 85, patrol: 230 },
        { x: 2680, y: 430, kind: 'cossack_foe', hp: 90, patrol: 220 },
        { x: 3280, y: 430, kind: 'cossack_foe', hp: 95, patrol: 260 },
        { x: 3740, y: 240, kind: 'cossack_foe', hp: 95, patrol: 170 },
        { x: 4120, y: 430, kind: 'cossack_foe', hp: 110, patrol: 220 }
      ],
      goal: { x: 4430, y: 452 }
    },
    {
      id: 2,
      num: 'Епоха III',
      name: 'Битва за Кримський Міст',
      thumb: 'crimean_bridge_bg.jpg',
      bg: 'crimean_bridge_bg.jpg',
      bgm: 'bgm_modern',
      width: 4800,
      gravity: 1650,
      tint: 'rgba(255, 110, 60, 0.08)',
      platforms: [
        { x: 0, y: 580, w: 940, h: 160, img: 'cossack_plat_wide_3.png' },
        { x: 1080, y: 580, w: 920, h: 160, img: 'cossack_plat_wide_1.png' },
        { x: 2160, y: 580, w: 960, h: 160, img: 'cossack_plat_wide_4.png' },
        { x: 3280, y: 580, w: 1520, h: 160, img: 'cossack_plat_wide_2.png' },
        { x: 480, y: 390, w: 340, h: 120, img: 'cossack_plat_isl_2.png' },
        { x: 1180, y: 370, w: 350, h: 120, img: 'cossack_plat_isl_1.png' },
        { x: 1740, y: 280, w: 340, h: 120, img: 'cossack_plat_isl_4.png' },
        { x: 2380, y: 380, w: 360, h: 120, img: 'cossack_plat_isl_3.png' },
        { x: 3040, y: 290, w: 340, h: 120, img: 'cossack_plat_isl_2.png' },
        { x: 3760, y: 380, w: 380, h: 120, img: 'cossack_plat_isl_1.png' }
      ],
      ladders: [
        { x: 520, y: 390, h: 205 },
        { x: 2420, y: 380, h: 215 },
        { x: 3800, y: 380, h: 215 }
      ],
      ropes: [
        { x: 1010, y: 110, h: 340 },
        { x: 2080, y: 100, h: 350 },
        { x: 3200, y: 110, h: 340 }
      ],
      crates: [
        { x: 340, y: 516, type: 'crate', drop: 'ammo' },
        { x: 660, y: 326, type: 'barrel', drop: 'heart' },
        { x: 1360, y: 306, type: 'crate', drop: 'vodka' },
        { x: 1880, y: 216, type: 'crate', drop: 'ammo' },
        { x: 2640, y: 516, type: 'barrel', drop: 'heart' },
        { x: 3460, y: 516, type: 'crate', drop: 'vodka' },
        { x: 3980, y: 316, type: 'crate', drop: 'ammo' }
      ],
      enemies: [
        { x: 720, y: 420, kind: 'shooter', hp: 85, patrol: 180 },
        { x: 1280, y: 420, kind: 'orc', hp: 95, patrol: 220 },
        { x: 1820, y: 130, kind: 'shooter', hp: 85, patrol: 140 },
        { x: 2280, y: 420, kind: 'shooter', hp: 90, patrol: 200 },
        { x: 2780, y: 420, kind: 'orc', hp: 100, patrol: 240 },
        { x: 3420, y: 420, kind: 'shooter', hp: 95, patrol: 220 },
        { x: 3860, y: 230, kind: 'orc', hp: 105, patrol: 160 },
        { x: 4240, y: 420, kind: 'shooter', hp: 120, patrol: 220 }
      ],
      decorations: [
        { x: 4460, y: 420, img: 'moskva_stamp.png', w: 180, h: 90 }
      ],
      goal: { x: 4620, y: 452 }
    },
    {
      id: 3,
      num: 'Епоха IV',
      name: 'Кібер-Київ 2077',
      thumb: 'future_bg_2.jpg',
      bg: 'future_bg_2.jpg',
      bgm: 'bgm_future',
      width: 5000,
      gravity: 1650,
      tint: 'rgba(0, 210, 255, 0.08)',
      platforms: [
        { x: 0, y: 580, w: 960, h: 160, img: 'cossack_plat_wide_4.png' },
        { x: 1120, y: 580, w: 940, h: 160, img: 'cossack_plat_wide_2.png' },
        { x: 2220, y: 580, w: 980, h: 160, img: 'cossack_plat_wide_3.png' },
        { x: 3360, y: 580, w: 1640, h: 160, img: 'cossack_plat_wide_1.png' },
        { x: 500, y: 380, w: 340, h: 120, img: 'cossack_plat_isl_4.png' },
        { x: 1180, y: 360, w: 350, h: 120, img: 'cossack_plat_isl_3.png' },
        { x: 1760, y: 260, w: 340, h: 120, img: 'cossack_plat_isl_2.png' },
        { x: 2420, y: 370, w: 360, h: 120, img: 'cossack_plat_isl_1.png' },
        { x: 3080, y: 270, w: 350, h: 120, img: 'cossack_plat_isl_4.png' },
        { x: 3860, y: 370, w: 380, h: 120, img: 'cossack_plat_isl_3.png' }
      ],
      ladders: [
        { x: 540, y: 380, h: 215 },
        { x: 2460, y: 370, h: 225 },
        { x: 3900, y: 370, h: 225 }
      ],
      ropes: [
        { x: 1040, y: 100, h: 350 },
        { x: 2140, y: 90, h: 360 },
        { x: 3280, y: 100, h: 350 }
      ],
      crates: [
        { x: 360, y: 516, type: 'crate', drop: 'vodka' },
        { x: 680, y: 316, type: 'barrel', drop: 'ammo' },
        { x: 1360, y: 296, type: 'crate', drop: 'heart' },
        { x: 1900, y: 196, type: 'crate', drop: 'vodka' },
        { x: 2680, y: 516, type: 'barrel', drop: 'ammo' },
        { x: 3520, y: 516, type: 'crate', drop: 'heart' },
        { x: 4060, y: 306, type: 'crate', drop: 'ammo' }
      ],
      enemies: [
        { x: 740, y: 320, kind: 'drone', hp: 70, patrol: 240 },
        { x: 1320, y: 420, kind: 'shooter', hp: 100, patrol: 220 },
        { x: 1840, y: 160, kind: 'drone', hp: 75, patrol: 220 },
        { x: 2360, y: 420, kind: 'orc', hp: 115, patrol: 240 },
        { x: 2860, y: 240, kind: 'drone', hp: 80, patrol: 260 },
        { x: 3520, y: 420, kind: 'shooter', hp: 110, patrol: 240 },
        { x: 3960, y: 210, kind: 'drone', hp: 85, patrol: 220 },
        { x: 4380, y: 420, kind: 'orc', hp: 140, patrol: 250 }
      ],
      decorations: [
        { x: 4580, y: 410, img: 'flying_car.png', w: 240, h: 140 }
      ],
      goal: { x: 4840, y: 452 }
    }
  ];

  // =========================================================================
  // 3. DOM ELEMENTS & CANVAS SETUP
  // =========================================================================
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');

  const mainOverlay = document.getElementById('main-overlay');
  const overlayTitle = document.getElementById('overlay-title');
  const overlaySubtitle = document.getElementById('overlay-subtitle');
  const loadingSection = document.getElementById('loading-section');
  const loadingBarFill = document.getElementById('loading-bar-fill');
  const menuSection = document.getElementById('menu-section');
  const levelGrid = document.getElementById('level-grid');

  const hudHearts = document.getElementById('hud-hearts');
  const hudScore = document.getElementById('hud-score');
  const hudStamina = document.getElementById('hud-stamina');
  const hudLevelTitle = document.getElementById('hud-level-title');
  const hudAmmo = document.getElementById('hud-ammo');
  const weaponSlots = document.querySelectorAll('.weapon-slot');

  let viewW = window.innerWidth;
  let viewH = window.innerHeight;
  const WORLD_H = 740;

  function resizeCanvas() {
    viewW = window.innerWidth;
    viewH = window.innerHeight;
    canvas.width = viewW;
    canvas.height = viewH;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // =========================================================================
  // 4. ASSET PRELOADER
  // =========================================================================
  function loadAllAssets(onComplete) {
    const total = IMAGE_FILES.length;
    let loaded = 0;

    IMAGE_FILES.forEach((filename) => {
      const img = new Image();
      img.src = filename;
      img.onload = () => {
        assets.images[filename] = img;
        loaded++;
        loadingBarFill.style.width = `${Math.round((loaded / total) * 100)}%`;
        if (loaded >= total) onComplete();
      };
      img.onerror = () => {
        console.warn('Could not load image:', filename);
        loaded++;
        loadingBarFill.style.width = `${Math.round((loaded / total) * 100)}%`;
        if (loaded >= total) onComplete();
      };
    });

    Object.entries(AUDIO_FILES).forEach(([key, filename]) => {
      const aud = new Audio(filename);
      aud.preload = 'auto';
      if (key.startsWith('bgm_')) {
        aud.loop = true;
        aud.volume = 0.32;
      } else {
        aud.volume = 0.55;
      }
      assets.audio[key] = aud;
    });
  }

  function playSound(key) {
    if (assets.muted) return;
    const snd = assets.audio[key];
    if (!snd) return;
    try {
      const clone = snd.cloneNode();
      clone.volume = snd.volume;
      clone.play().catch(() => {});
    } catch (e) {}
  }

  function playBgm(key) {
    if (assets.currentBgm && assets.currentBgm !== assets.audio[key]) {
      assets.currentBgm.pause();
      assets.currentBgm.currentTime = 0;
    }
    const nextBgm = assets.audio[key];
    if (!nextBgm) return;
    assets.currentBgm = nextBgm;
    if (!assets.muted) {
      nextBgm.play().catch(() => {});
    }
  }

  // =========================================================================
  // 5. GAME STATE & ENTITIES
  // =========================================================================
  const state = {
    mode: 'menu', // 'menu', 'playing', 'paused', 'gameover', 'victory', 'minigame'
    selectedLevel: 0,
    score: 0,
    cameraX: 0,
    shakeTime: 0,
    shakeMag: 0,
    platforms: [],
    ladders: [],
    ropes: [],
    crates: [],
    pickups: [],
    enemies: [],
    projectiles: [],
    particles: [],
    floatingTexts: [],
    decorations: [],
    goal: null
  };

  const player = {
    x: 120,
    y: 380,
    w: 58,
    h: 132,
    vx: 0,
    vy: 0,
    facing: 1,
    hp: 5,
    maxHp: 5,
    stamina: 100,
    ammo: 12,
    weapon: 'saber', // 'saber', 'pistol', 'knife'
    onGround: false,
    onLadder: false,
    onRope: false,
    ropeX: 0,
    invuln: 0,
    attackTimer: 0,
    attackCooldown: 0,
    attackDealt: false,
    animTimer: 0,
    animFrame: 0
  };

  const keys = {};

  // =========================================================================
  // 6. INITIALIZE LEVEL
  // =========================================================================
  function startLevel(idx, keepScore = false) {
    const lvl = LEVELS[idx];
    state.selectedLevel = idx;
    state.mode = 'playing';
    if (!keepScore) state.score = 0;
    state.cameraX = 0;
    state.shakeTime = 0;

    player.x = 120;
    player.y = 380;
    player.vx = 0;
    player.vy = 0;
    player.facing = 1;
    player.hp = player.maxHp;
    player.stamina = 100;
    player.ammo = Math.max(player.ammo, 12);
    player.onGround = false;
    player.onLadder = false;
    player.onRope = false;
    player.invuln = 0;
    player.attackTimer = 0;
    player.attackCooldown = 0;

    state.platforms = lvl.platforms.map(p => ({ ...p }));
    state.ladders = lvl.ladders.map(l => ({ ...l }));
    state.ropes = lvl.ropes.map(r => ({ ...r }));
    state.crates = lvl.crates.map(c => ({ ...c, w: 64, h: 64, hp: 20 }));
    state.pickups = [];
    state.projectiles = [];
    state.particles = [];
    state.floatingTexts = [];
    state.decorations = (lvl.decorations || []).map(d => ({ ...d }));
    state.goal = { ...lvl.goal, w: 92, h: 128 };

    state.enemies = lvl.enemies.map(e => {
      let w = 68, h = 138;
      if (e.kind === 'drone') { w = 96; h = 54; }
      else if (e.kind === 'orc') { w = 78; h = 136; }
      return {
        ...e,
        startX: e.x,
        startY: e.y,
        w,
        h,
        maxHp: e.hp,
        vx: 95,
        vy: 0,
        facing: -1,
        shootTimer: 1.5 + Math.random() * 1.5,
        hurtTimer: 0,
        animTimer: Math.random() * 2,
        animFrame: 0
      };
    });

    hudLevelTitle.textContent = `${lvl.num}: ${lvl.name}`;
    updateHUD();
    mainOverlay.classList.add('hidden');
    playBgm(lvl.bgm);
  }

  function updateHUD() {
    hudHearts.innerHTML = '';
    for (let i = 0; i < player.maxHp; i++) {
      const img = document.createElement('img');
      img.src = 'heart_sprite.png';
      if (i >= player.hp) img.classList.add('lost');
      hudHearts.appendChild(img);
    }
    hudScore.textContent = state.score;
    hudStamina.textContent = `${Math.round(player.stamina)}%`;
    hudAmmo.textContent = player.ammo;

    weaponSlots.forEach(slot => {
      slot.classList.toggle('active', slot.dataset.weapon === player.weapon);
    });
  }

  // =========================================================================
  // 7. INPUT HANDLING (Keyboard, Mouse & Touch)
  // =========================================================================
  window.addEventListener('keydown', (e) => {
    keys[e.code] = true;

    if (state.mode === 'playing') {
      if (e.code === 'Digit1') selectWeapon('saber');
      if (e.code === 'Digit2') selectWeapon('pistol');
      if (e.code === 'Digit3') selectWeapon('knife');
      if (e.code === 'KeyJ' || e.code === 'KeyZ' || e.code === 'Enter') triggerAttack();
      if (e.code === 'Space' || e.code === 'KeyW' || e.code === 'ArrowUp') triggerJump();
    } else if (state.mode === 'minigame') {
      if (e.code === 'KeyQ' || e.code === 'Digit1') moveEggHero(0);
      if (e.code === 'KeyA' || e.code === 'Digit2') moveEggHero(1);
      if (e.code === 'KeyP' || e.code === 'Digit3') moveEggHero(2);
      if (e.code === 'KeyL' || e.code === 'Digit4') moveEggHero(3);
      if (e.code === 'Escape') closeMinigame();
    }
  });

  window.addEventListener('keyup', (e) => {
    keys[e.code] = false;
  });

  canvas.addEventListener('mousedown', (e) => {
    if (state.mode === 'playing' && e.button === 0) {
      triggerAttack();
    }
  });

  function selectWeapon(w) {
    player.weapon = w;
    updateHUD();
  }

  weaponSlots.forEach(slot => {
    slot.addEventListener('click', () => selectWeapon(slot.dataset.weapon));
  });

  // Touch bindings
  function bindTouch(id, keyCode, onDown) {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('touchstart', (e) => {
      e.preventDefault();
      if (keyCode) keys[keyCode] = true;
      if (onDown) onDown();
    });
    el.addEventListener('touchend', (e) => {
      e.preventDefault();
      if (keyCode) keys[keyCode] = false;
    });
  }
  bindTouch('tc-left', 'ArrowLeft');
  bindTouch('tc-right', 'ArrowRight');
  bindTouch('tc-up', 'ArrowUp');
  bindTouch('tc-down', 'ArrowDown');
  bindTouch('tc-jump', null, () => triggerJump());
  bindTouch('tc-attack', null, () => triggerAttack());
  bindTouch('tc-weapon', null, () => {
    const order = ['saber', 'pistol', 'knife'];
    const next = order[(order.indexOf(player.weapon) + 1) % order.length];
    selectWeapon(next);
  });

  // =========================================================================
  // 8. COMBAT, JUMPING & PARTICLES
  // =========================================================================
  function triggerJump() {
    if (state.mode !== 'playing') return;
    if (player.onGround || player.onLadder || player.onRope) {
      player.vy = -730;
      player.onGround = false;
      player.onLadder = false;
      player.onRope = false;
      playSound('jump');
      spawnParticles(player.x + player.w / 2, player.y + player.h, '#cbd5e1', 8);
    }
  }

  function triggerAttack() {
    if (state.mode !== 'playing') return;
    if (player.attackCooldown > 0) return;

    if (player.weapon === 'saber') {
      player.attackTimer = 0.32;
      player.attackCooldown = 0.36;
      player.attackDealt = false;
      playSound('saber');
    } else if (player.weapon === 'pistol') {
      if (player.ammo <= 0) {
        addFloatingText(player.x + 20, player.y - 10, 'Немає набоїв!', '#f87171');
        selectWeapon('saber');
        return;
      }
      player.ammo--;
      player.attackTimer = 0.25;
      player.attackCooldown = 0.42;
      updateHUD();
      playSound('pistol');
      addShake(0.12, 5);

      const bx = player.facing === 1 ? player.x + player.w + 8 : player.x - 18;
      const by = player.y + 52;
      state.projectiles.push({
        x: bx,
        y: by,
        w: 16,
        h: 8,
        vx: player.facing * 980,
        vy: 0,
        fromPlayer: true,
        damage: 45,
        kind: 'bullet'
      });
      spawnParticles(bx, by, '#fbbf24', 10);
    } else if (player.weapon === 'knife') {
      player.attackTimer = 0.26;
      player.attackCooldown = 0.32;
      playSound('knife');

      const kx = player.facing === 1 ? player.x + player.w : player.x - 36;
      const ky = player.y + 46;
      state.projectiles.push({
        x: kx,
        y: ky,
        w: 38,
        h: 16,
        vx: player.facing * 760,
        vy: -40,
        fromPlayer: true,
        damage: 30,
        kind: 'knife',
        rot: 0
      });
    }
  }

  function spawnParticles(x, y, color, count = 10) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 60 + Math.random() * 240;
      state.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 60,
        life: 0.35 + Math.random() * 0.35,
        maxLife: 0.7,
        size: 3 + Math.random() * 4,
        color
      });
    }
  }

  function addFloatingText(x, y, text, color = '#ffd700') {
    state.floatingTexts.push({ x, y, text, color, life: 1.0 });
  }

  function addShake(duration, magnitude) {
    state.shakeTime = Math.max(state.shakeTime, duration);
    state.shakeMag = Math.max(state.shakeMag, magnitude);
  }

  function rectsOverlap(a, b) {
    return (
      a.x < b.x + b.w &&
      a.x + a.w > b.x &&
      a.y < b.y + b.h &&
      a.y + a.h > b.y
    );
  }

  // =========================================================================
  // 9. PHYSICS & UPDATE LOOP
  // =========================================================================
  function update(dt) {
    if (state.mode !== 'playing') return;

    const lvl = LEVELS[state.selectedLevel];

    if (state.shakeTime > 0) state.shakeTime -= dt;
    if (player.invuln > 0) player.invuln -= dt;
    if (player.attackCooldown > 0) player.attackCooldown -= dt;
    if (player.attackTimer > 0) player.attackTimer -= dt;

    // Stamina regen
    player.stamina = Math.min(100, player.stamina + dt * 8);

    // Movement input
    const moveLeft = keys['KeyA'] || keys['ArrowLeft'];
    const moveRight = keys['KeyD'] || keys['ArrowRight'];
    const moveUp = keys['KeyW'] || keys['ArrowUp'];
    const moveDown = keys['KeyS'] || keys['ArrowDown'];

    const speedBonus = player.stamina > 80 ? 1.15 : 1.0;
    const moveSpeed = 330 * speedBonus;

    if (moveLeft && !moveRight) {
      player.vx = -moveSpeed;
      player.facing = -1;
    } else if (moveRight && !moveLeft) {
      player.vx = moveSpeed;
      player.facing = 1;
    } else {
      player.vx = 0;
    }

    // Check Ladder & Rope proximity
    const pCenter = { x: player.x + player.w / 2, y: player.y + player.h / 2 };
    let nearLadder = null;
    for (const l of state.ladders) {
      if (
        Math.abs(pCenter.x - (l.x + 26)) < 34 &&
        player.y + player.h >= l.y &&
        player.y <= l.y + l.h
      ) {
        nearLadder = l;
        break;
      }
    }

    let nearRope = null;
    for (const r of state.ropes) {
      if (
        Math.abs(pCenter.x - r.x) < 28 &&
        player.y + player.h >= r.y &&
        player.y <= r.y + r.h
      ) {
        nearRope = r;
        break;
      }
    }

    if (nearLadder && (moveUp || moveDown)) {
      player.onLadder = true;
      player.onRope = false;
      player.onGround = false;
    } else if (!nearLadder) {
      player.onLadder = false;
    }

    if (nearRope && (moveUp || moveDown) && !player.onGround) {
      player.onRope = true;
      player.onLadder = false;
      player.ropeX = nearRope.x;
    } else if (!nearRope) {
      player.onRope = false;
    }

    // Apply vertical movement
    if (player.onLadder) {
      player.vy = 0;
      if (moveUp) player.y -= 240 * dt;
      if (moveDown) player.y += 240 * dt;
    } else if (player.onRope) {
      player.vy = 0;
      player.x = player.ropeX - player.w / 2;
      if (moveUp) player.y -= 230 * dt;
      if (moveDown) player.y += 230 * dt;
    } else {
      player.vy += lvl.gravity * dt;
      if (player.vy > 1100) player.vy = 1100;
    }

    // Horizontal position & bounds
    player.x += player.vx * dt;
    if (player.x < 10) player.x = 10;
    if (player.x + player.w > lvl.width - 10) player.x = lvl.width - 10 - player.w;

    // Vertical position & one-way / solid platform collisions
    const prevBottom = player.y + player.h;
    player.y += player.vy * dt;
    player.onGround = false;

    if (!player.onLadder && !player.onRope && player.vy >= 0) {
      for (const plat of state.platforms) {
        // Walkable surface is slightly recessed into the grass art (+18px)
        const surfaceY = plat.y + 18;
        if (
          player.x + player.w - 12 > plat.x &&
          player.x + 12 < plat.x + plat.w &&
          prevBottom <= surfaceY + 18 &&
          player.y + player.h >= surfaceY
        ) {
          player.y = surfaceY - player.h;
          player.vy = 0;
          player.onGround = true;
          break;
        }
      }
    }

    // Fall into abyss check
    if (player.y > WORLD_H + 80) {
      damagePlayer(2);
      if (player.hp > 0) {
        // Respawn safely on nearest platform behind
        let safePlat = state.platforms[0];
        for (const p of state.platforms) {
          if (p.y >= 500 && p.x <= player.x) safePlat = p;
        }
        player.x = safePlat.x + 60;
        player.y = safePlat.y - player.h;
        player.vy = 0;
      }
    }

    // Saber melee hitbox check
    if (player.weapon === 'saber' && player.attackTimer > 0.1 && !player.attackDealt) {
      const slashBox = {
        x: player.facing === 1 ? player.x + player.w - 10 : player.x - 86,
        y: player.y + 24,
        w: 96,
        h: 88
      };

      // Hit enemies
      for (const en of state.enemies) {
        if (en.hp > 0 && rectsOverlap(slashBox, en)) {
          damageEnemy(en, 50);
          player.attackDealt = true;
        }
      }

      // Hit crates/barrels
      for (const cr of state.crates) {
        if (cr.hp > 0 && rectsOverlap(slashBox, cr)) {
          breakCrate(cr);
          player.attackDealt = true;
        }
      }
    }

    // Update Projectiles
    for (let i = state.projectiles.length - 1; i >= 0; i--) {
      const pr = state.projectiles[i];
      pr.x += pr.vx * dt;
      pr.y += pr.vy * dt;
      if (pr.kind === 'knife') {
        pr.vy += 320 * dt;
        pr.rot += 14 * dt;
      }

      let remove = false;
      if (pr.x < state.cameraX - 100 || pr.x > state.cameraX + viewW + 100 || pr.y > WORLD_H) {
        remove = true;
      }

      if (!remove && pr.fromPlayer) {
        for (const en of state.enemies) {
          if (en.hp > 0 && rectsOverlap(pr, en)) {
            damageEnemy(en, pr.damage);
            remove = true;
            break;
          }
        }
        if (!remove) {
          for (const cr of state.crates) {
            if (cr.hp > 0 && rectsOverlap(pr, cr)) {
              breakCrate(cr);
              remove = true;
              break;
            }
          }
        }
      } else if (!remove && !pr.fromPlayer) {
        if (rectsOverlap(pr, player)) {
          damagePlayer(1);
          remove = true;
        }
      }

      if (remove) state.projectiles.splice(i, 1);
    }

    // Update Enemies
    for (let i = state.enemies.length - 1; i >= 0; i--) {
      const en = state.enemies[i];
      if (en.hp <= 0) continue;

      if (en.hurtTimer > 0) en.hurtTimer -= dt;
      en.animTimer += dt;

      const distToPlayer = (player.x + player.w / 2) - (en.x + en.w / 2);
      const absDist = Math.abs(distToPlayer);

      if (en.kind === 'drone') {
        // Flying cyber drone patrols horizontally and hovers
        en.x += en.vx * dt;
        en.y = en.startY + Math.sin(en.animTimer * 3.5) * 28;
        if (en.x > en.startX + en.patrol) { en.x = en.startX + en.patrol; en.vx = -Math.abs(en.vx); }
        if (en.x < en.startX - en.patrol) { en.x = en.startX - en.patrol; en.vx = Math.abs(en.vx); }
        en.facing = distToPlayer >= 0 ? 1 : -1;

        en.shootTimer -= dt;
        if (en.shootTimer <= 0 && absDist < 620) {
          en.shootTimer = 2.1;
          const ang = Math.atan2((player.y + 45) - (en.y + en.h / 2), distToPlayer);
          state.projectiles.push({
            x: en.x + en.w / 2,
            y: en.y + en.h / 2,
            w: 14,
            h: 14,
            vx: Math.cos(ang) * 440,
            vy: Math.sin(ang) * 440,
            fromPlayer: false,
            kind: 'plasma'
          });
        }
      } else {
        // Ground enemies
        if (absDist < 420 && Math.abs(player.y - en.y) < 160) {
          en.facing = distToPlayer >= 0 ? 1 : -1;
          if (en.kind === 'shooter' && absDist < 340) {
            en.vx = 0;
            en.shootTimer -= dt;
            if (en.shootTimer <= 0) {
              en.shootTimer = 2.0;
              playSound('pistol');
              state.projectiles.push({
                x: en.facing === 1 ? en.x + en.w : en.x - 14,
                y: en.y + 54,
                w: 14,
                h: 7,
                vx: en.facing * 520,
                vy: 0,
                fromPlayer: false,
                kind: 'enemy_bullet'
              });
            }
          } else {
            en.x += en.facing * 125 * dt;
          }
        } else {
          // Patrol
          en.x += en.vx * dt;
          if (en.x > en.startX + en.patrol) { en.x = en.startX + en.patrol; en.vx = -95; }
          if (en.x < en.startX - en.patrol) { en.x = en.startX - en.patrol; en.vx = 95; }
          en.facing = en.vx >= 0 ? 1 : -1;
        }
      }

      // Contact damage with player
      if (rectsOverlap(player, en)) {
        damagePlayer(1);
      }
    }

    // Update Pickups
    for (let i = state.pickups.length - 1; i >= 0; i--) {
      const pk = state.pickups[i];
      pk.bob += dt * 4;
      if (rectsOverlap(player, pk)) {
        if (pk.kind === 'heart') {
          player.hp = Math.min(player.maxHp, player.hp + 1);
          playSound('pickup');
          addFloatingText(pk.x, pk.y, '+1 Здоров'я', '#4ade80');
        } else if (pk.kind === 'vodka') {
          player.stamina = 100;
          state.score += 150;
          playSound('vodka');
          addFloatingText(pk.x, pk.y, 'Козацька сила! +150', '#38bdf8');
        } else if (pk.kind === 'ammo') {
          player.ammo += 8;
          state.score += 100;
          playSound('pickup');
          addFloatingText(pk.x, pk.y, '+8 Набоїв', '#fbbf24');
        }
        updateHUD();
        state.pickups.splice(i, 1);
      }
    }

    // Check Goal Flag
    if (state.goal && rectsOverlap(player, state.goal)) {
      state.score += 500;
      updateHUD();
      playSound('pickup');
      if (state.selectedLevel + 1 < LEVELS.length) {
        startLevel(state.selectedLevel + 1, true);
        addFloatingText(player.x, player.y - 30, 'Нова епоха! +500', '#ffd700');
      } else {
        endGame(true);
      }
      return;
    }

    // Update Particles & Floating Texts
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const pt = state.particles[i];
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.vy += 450 * dt;
      pt.life -= dt;
      if (pt.life <= 0) state.particles.splice(i, 1);
    }

    for (let i = state.floatingTexts.length - 1; i >= 0; i--) {
      const ft = state.floatingTexts[i];
      ft.y -= 45 * dt;
      ft.life -= dt;
      if (ft.life <= 0) state.floatingTexts.splice(i, 1);
    }

    // Hero Animation Frame
    player.animTimer += dt;
    if (player.animTimer > 0.09) {
      player.animTimer = 0;
      player.animFrame = (player.animFrame + 1) % 6;
    }

    // Smooth Camera Follow
    const scale = viewH / WORLD_H;
    const effectiveViewW = viewW / scale;
    const targetCamX = player.x + player.w / 2 - effectiveViewW * 0.38;
    state.cameraX += (targetCamX - state.cameraX) * Math.min(1, dt * 8);
    state.cameraX = Math.max(0, Math.min(lvl.width - effectiveViewW, state.cameraX));
  }

  function damageEnemy(en, dmg) {
    en.hp -= dmg;
    en.hurtTimer = 0.16;
    playSound('hit');
    spawnParticles(en.x + en.w / 2, en.y + en.h / 2, '#ef4444', 12);
    addFloatingText(en.x + en.w / 2, en.y - 10, `-${dmg}`, '#f87171');

    if (en.hp <= 0) {
      state.score += 250;
      updateHUD();
      addShake(0.15, 6);
      spawnParticles(en.x + en.w / 2, en.y + en.h / 2, '#ffd700', 22);
      addFloatingText(en.x + en.w / 2, en.y - 24, '+250', '#ffd700');

      // Chance to drop item
      if (Math.random() < 0.45) {
        const drops = ['heart', 'ammo', 'vodka'];
        const kind = drops[Math.floor(Math.random() * drops.length)];
        state.pickups.push({ x: en.x + 16, y: en.y + en.h - 44, w: 36, h: 36, kind, bob: 0 });
      }
    }
  }

  function breakCrate(cr) {
    cr.hp = 0;
    playSound('crate');
    addShake(0.12, 5);
    spawnParticles(cr.x + 32, cr.y + 32, '#d97706', 18);
    state.score += 50;
    updateHUD();

    if (cr.drop) {
      state.pickups.push({
        x: cr.x + 14,
        y: cr.y + 18,
        w: 36,
        h: 36,
        kind: cr.drop,
        bob: 0
      });
    }
  }

  function damagePlayer(amount) {
    if (player.invuln > 0) return;
    player.hp = Math.max(0, player.hp - amount);
    player.invuln = 1.15;
    addShake(0.22, 8);
    playSound('hit');
    spawnParticles(player.x + player.w / 2, player.y + player.h / 2, '#ef4444', 14);
    updateHUD();

    if (player.hp <= 0) {
      endGame(false);
    }
  }

  function endGame(victory) {
    state.mode = victory ? 'victory' : 'gameover';
    if (assets.currentBgm) assets.currentBgm.pause();
    if (!victory) playSound('defeat');

    overlayTitle.textContent = victory ? 'СЛАВА УКРАЇНІ! ПЕРЕМОГА!' : 'КОЗАК ПОЛІГ У БОЮ';
    overlaySubtitle.textContent = victory
      ? `Ти пройшов усі епохи та захистив Україну! Фінальний рахунок: ${state.score} очок.`
      : `Вороги виявилися сильнішими цього разу. Твій рахунок: ${state.score} очок. Спробуй ще раз!`;

    mainOverlay.classList.remove('hidden');
  }

  // =========================================================================
  // 10. RENDERING ENGINE
  // =========================================================================
  function render() {
    ctx.clearRect(0, 0, viewW, viewH);

    const lvl = LEVELS[state.selectedLevel];
    const scale = viewH / WORLD_H;

    ctx.save();
    ctx.scale(scale, scale);

    const effectiveViewW = viewW / scale;

    // Camera Shake offset
    let sx = 0, sy = 0;
    if (state.shakeTime > 0) {
      sx = (Math.random() - 0.5) * state.shakeMag * 2;
      sy = (Math.random() - 0.5) * state.shakeMag * 2;
    }

    // 1. Parallax Sky / Background
    const bgImg = assets.images[lvl.bg];
    if (bgImg) {
      const bgScale = WORLD_H / bgImg.height;
      const bgW = bgImg.width * bgScale;
      const parallaxX = -(state.cameraX * 0.25) % bgW;
      for (let x = parallaxX - bgW; x < effectiveViewW + bgW; x += bgW) {
        ctx.drawImage(bgImg, x + sx * 0.3, sy * 0.3, bgW + 1, WORLD_H);
      }
    }

    if (lvl.tint) {
      ctx.fillStyle = lvl.tint;
      ctx.fillRect(0, 0, effectiveViewW, WORLD_H);
    }

    // World Space Transform
    ctx.save();
    ctx.translate(-state.cameraX + sx, sy);

    // 2. Decorations (e.g., Sunken Moskva stamp, Flying Cyber Car)
    for (const dec of state.decorations) {
      const im = assets.images[dec.img];
      if (im) ctx.drawImage(im, dec.x, dec.y, dec.w, dec.h);
    }

    // 3. Ladders & Ropes
    for (const l of state.ladders) {
      const im = assets.images['ladder_sprite.png'];
      if (im) ctx.drawImage(im, l.x, l.y, 52, l.h);
    }
    for (const r of state.ropes) {
      const im = assets.images['rope_sprite.png'];
      if (im) ctx.drawImage(im, r.x - 10, r.y, 20, r.h);
    }

    // 4. Platforms
    for (const p of state.platforms) {
      const im = assets.images[p.img];
      if (im) ctx.drawImage(im, p.x, p.y, p.w, p.h);
    }

    // 5. Crates & Barrels
    for (const cr of state.crates) {
      if (cr.hp <= 0) continue;
      const imgName = cr.type === 'barrel' ? 'barrel_sprite.png' : 'crate_sprite.png';
      const im = assets.images[imgName];
      if (im) ctx.drawImage(im, cr.x, cr.y, cr.w, cr.h);
    }

    // 6. Pickups
    for (const pk of state.pickups) {
      const map = { heart: 'heart_sprite.png', vodka: 'vodka_sprite.png', ammo: 'pistol_sprite.png' };
      const im = assets.images[map[pk.kind]];
      const offsetY = Math.sin(pk.bob) * 5;
      if (im) {
        ctx.save();
        ctx.shadowColor = '#ffd700';
        ctx.shadowBlur = 12;
        ctx.drawImage(im, pk.x, pk.y + offsetY, pk.w, pk.h);
        ctx.restore();
      }
    }

    // 7. Victory Flag
    if (state.goal) {
      const flagImg = assets.images['flag_sprite.png'];
      if (flagImg) {
        ctx.save();
        ctx.shadowColor = '#0057b7';
        ctx.shadowBlur = 16;
        ctx.drawImage(flagImg, state.goal.x, state.goal.y, state.goal.w, state.goal.h);
        ctx.restore();
      }
    }

    // 8. Enemies
    for (const en of state.enemies) {
      if (en.hp <= 0) continue;

      let spriteName = 'enemy_b1_1.png';
      if (en.kind === 'cossack_foe') {
        const f = (Math.floor(en.animTimer * 8) % 6) + 1;
        spriteName = `enemy_b1_${f}.png`;
      } else if (en.kind === 'shooter') {
        if (en.vx === 0) {
          const f = Math.floor(en.animTimer * 8) % 6;
          spriteName = `russian_shooter_attack_${f}.png`;
        } else {
          const f = Math.floor(en.animTimer * 8) % 4;
          spriteName = `russian_shooter_walk_${f}.png`;
        }
      } else if (en.kind === 'orc') {
        spriteName = 'modern_enemy.png';
      } else if (en.kind === 'drone') {
        spriteName = 'future_enemy.png';
      }

      const im = assets.images[spriteName];
      ctx.save();
      if (en.hurtTimer > 0) {
        ctx.filter = 'brightness(2.2) sepia(1) hue-rotate(-50deg) saturate(5)';
      }
      ctx.translate(en.x + en.w / 2, en.y + en.h / 2);
      ctx.scale(en.facing, 1);
      if (im) {
        const drawW = en.kind === 'drone' ? en.w : en.w * 1.45;
        const drawH = en.kind === 'drone' ? en.h : en.h * 1.08;
        ctx.drawImage(im, -drawW / 2, -drawH / 2, drawW, drawH);
      }
      ctx.restore();

      // Enemy HP Bar
      const hpRatio = Math.max(0, en.hp / en.maxHp);
      ctx.fillStyle = 'rgba(0,0,0,0.65)';
      ctx.fillRect(en.x, en.y - 14, en.w, 6);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(en.x + 1, en.y - 13, (en.w - 2) * hpRatio, 4);
    }

    // 9. Player Hero
    ctx.save();
    if (player.invuln > 0 && Math.floor(player.invuln * 16) % 2 === 0) {
      ctx.globalAlpha = 0.45;
    }

    let heroSprite = 'hero_sprite.png';
    if (player.attackTimer > 0) {
      const idx = Math.min(5, Math.floor(((0.32 - player.attackTimer) / 0.32) * 6));
      heroSprite = `hero_attack_${Math.max(0, idx)}.png`;
    } else if (!player.onGround && !player.onLadder && !player.onRope) {
      heroSprite = `hero_jump_${player.animFrame}.png`;
    } else if (Math.abs(player.vx) > 5 || player.onLadder || player.onRope) {
      heroSprite = `hero_walk_${player.animFrame}.png`;
    }

    const hImg = assets.images[heroSprite] || assets.images['hero_sprite.png'];
    ctx.translate(player.x + player.w / 2, player.y + player.h / 2);
    ctx.scale(player.facing, 1);
    if (hImg) {
      ctx.drawImage(hImg, -46, -player.h / 2 - 6, 92, player.h + 10);
    }
    ctx.restore();

    // 10. Projectiles
    for (const pr of state.projectiles) {
      ctx.save();
      if (pr.kind === 'knife') {
        const kImg = assets.images['knife_sprite.png'];
        ctx.translate(pr.x + pr.w / 2, pr.y + pr.h / 2);
        ctx.rotate(pr.rot);
        if (kImg) ctx.drawImage(kImg, -18, -18, 36, 36);
      } else if (pr.kind === 'plasma') {
        ctx.fillStyle = '#38bdf8';
        ctx.shadowColor = '#0284c7';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(pr.x + 7, pr.y + 7, 7, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = pr.fromPlayer ? '#ffd700' : '#ff4d4d';
        ctx.fillRect(pr.x, pr.y, pr.w, pr.h);
      }
      ctx.restore();
    }

    // 11. Particles
    for (const pt of state.particles) {
      ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      ctx.fillStyle = pt.color;
      ctx.fillRect(pt.x, pt.y, pt.size, pt.size);
    }
    ctx.globalAlpha = 1;

    // 12. Foreground Grass Strip Parallax
    const grassImg = assets.images['grass_parallax.png'];
    if (grassImg) {
      const gw = grassImg.width;
      const gh = grassImg.height * 0.75;
      const startG = Math.floor(state.cameraX / gw) * gw;
      for (let gx = startG; gx < state.cameraX + effectiveViewW + gw; gx += gw) {
        ctx.drawImage(grassImg, gx, WORLD_H - gh + 10, gw, gh);
      }
    }

    // 13. Floating Combat Texts
    ctx.font = 'bold 18px "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    for (const ft of state.floatingTexts) {
      ctx.globalAlpha = Math.max(0, ft.life);
      ctx.fillStyle = '#000';
      ctx.fillText(ft.text, ft.x + 1, ft.y + 1);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
    }
    ctx.globalAlpha = 1;

    ctx.restore(); // End world space
    ctx.restore(); // End scale
  }

  // =========================================================================
  // 11. RETRO MINI-GAME: "ЕЛЕКТРОНІКА — КОЗАК ЛОВИТЬ ЯЙЦЯ"
  // =========================================================================
  const minigameOverlay = document.getElementById('minigame-overlay');
  const eggCanvas = document.getElementById('eggCanvas');
  const ectx = eggCanvas.getContext('2d');

  const eggState = {
    slot: 1, // 0: up-left, 1: down-left, 2: up-right, 3: down-right
    score: 0,
    misses: 0,
    eggs: [],
    spawnTimer: 1.0,
    prevMode: 'menu'
  };

  const CHUTES = [
    { startX: 46, startY: 72, endX: 112, endY: 108 },  // 0: up-left
    { startX: 46, startY: 132, endX: 112, endY: 168 }, // 1: down-left
    { startX: 314, startY: 72, endX: 248, endY: 108 }, // 2: up-right
    { startX: 314, startY: 132, endX: 248, endY: 168 } // 3: down-right
  ];

  function openMinigame() {
    eggState.prevMode = state.mode === 'playing' ? 'playing' : 'menu';
    state.mode = 'minigame';
    eggState.score = 0;
    eggState.misses = 0;
    eggState.eggs = [];
    eggState.spawnTimer = 0.8;
    minigameOverlay.classList.remove('hidden');
  }

  function closeMinigame() {
    minigameOverlay.classList.add('hidden');
    state.mode = eggState.prevMode;
    if (state.mode === 'menu') mainOverlay.classList.remove('hidden');
  }

  function moveEggHero(slot) {
    eggState.slot = slot;
    playSound('jump');
  }

  document.getElementById('btn-open-minigame').addEventListener('click', openMinigame);
  document.getElementById('btn-menu-minigame').addEventListener('click', openMinigame);
  document.getElementById('btn-exit-minigame').addEventListener('click', closeMinigame);
  document.getElementById('btn-up-left').addEventListener('click', () => moveEggHero(0));
  document.getElementById('btn-down-left').addEventListener('click', () => moveEggHero(1));
  document.getElementById('btn-up-right').addEventListener('click', () => moveEggHero(2));
  document.getElementById('btn-down-right').addEventListener('click', () => moveEggHero(3));

  function updateAndRenderMinigame(dt) {
    if (state.mode !== 'minigame') return;

    eggState.spawnTimer -= dt;
    if (eggState.spawnTimer <= 0) {
      const speedMult = Math.min(2.2, 1 + eggState.score * 0.02);
      eggState.spawnTimer = Math.max(0.55, 1.45 / speedMult);
      eggState.eggs.push({
        chute: Math.floor(Math.random() * 4),
        progress: 0,
        speed: 0.55 * speedMult
      });
    }

    for (let i = eggState.eggs.length - 1; i >= 0; i--) {
      const eg = eggState.eggs[i];
      eg.progress += eg.speed * dt;
      if (eg.progress >= 1.0) {
        if (eggState.slot === eg.chute) {
          eggState.score++;
          state.score += 25;
          updateHUD();
          playSound('pickup');
        } else {
          eggState.misses++;
          playSound('hit');
          if (eggState.misses >= 3) {
            eggState.score = 0;
            eggState.misses = 0;
            eggState.eggs = [];
            playSound('defeat');
            break;
          }
        }
        eggState.eggs.splice(i, 1);
      }
    }

    // Render LCD Screen
    ectx.clearRect(0, 0, eggCanvas.width, eggCanvas.height);

    // Chutes
    ectx.strokeStyle = '#3f2e21';
    ectx.lineWidth = 4;
    for (const c of CHUTES) {
      ectx.beginPath();
      ectx.moveTo(c.startX, c.startY);
      ectx.lineTo(c.endX, c.endY);
      ectx.stroke();
    }

    // LCD Score & Misses
    ectx.fillStyle = '#18181b';
    ectx.font = 'bold 22px monospace';
    ectx.textAlign = 'right';
    ectx.fillText(String(eggState.score).padStart(4, '0'), 336, 34);

    ectx.textAlign = 'left';
    ectx.font = 'bold 15px monospace';
    ectx.fillText(`ВТРАТИ: ${'✖'.repeat(eggState.misses)}${'·'.repeat(3 - eggState.misses)}`, 24, 30);

    // Hero sprite in LCD style
    const slotSprites = [
      { img: 'kozak_slot0_up_left.png', x: 86, y: 105, w: 120, h: 104 },
      { img: 'kozak_slot1_down_left.png', x: 86, y: 132, w: 114, h: 98 },
      { img: 'kozak_slot2_up_right.png', x: 154, y: 105, w: 120, h: 104 },
      { img: 'kozak_slot3_down_right.png', x: 160, y: 132, w: 114, h: 98 }
    ];
    const sp = slotSprites[eggState.slot];
    const im = assets.images[sp.img];
    if (im) ectx.drawImage(im, sp.x, sp.y, sp.w, sp.h);

    // Rolling Eggs
    for (const eg of eggState.eggs) {
      const c = CHUTES[eg.chute];
      const ex = c.startX + (c.endX - c.startX) * eg.progress;
      const ey = c.startY + (c.endY - c.startY) * eg.progress - 8;

      ectx.save();
      ectx.translate(ex, ey);
      ectx.rotate(eg.progress * Math.PI * 4 * (eg.chute < 2 ? 1 : -1));
      ectx.fillStyle = '#1e293b';
      ectx.beginPath();
      ectx.ellipse(0, 0, 7, 5, 0, 0, Math.PI * 2);
      ectx.fill();
      ectx.restore();
    }
  }

  // =========================================================================
  // 12. UI CONTROLS & MAIN LOOP
  // =========================================================================
  function buildLevelGrid() {
    levelGrid.innerHTML = '';
    LEVELS.forEach((lvl, idx) => {
      const card = document.createElement('div');
      card.className = 'level-card' + (idx === state.selectedLevel ? ' selected' : '');
      card.innerHTML = `
        <img src="${lvl.thumb}" alt="${lvl.name}" />
        <div class="lvl-num">${lvl.num}</div>
        <div class="lvl-name">${lvl.name}</div>
      `;
      card.addEventListener('click', () => {
        state.selectedLevel = idx;
        document.querySelectorAll('.level-card').forEach((c, i) => {
          c.classList.toggle('selected', i === idx);
        });
      });
      levelGrid.appendChild(card);
    });
  }

  document.getElementById('btn-start-game').addEventListener('click', () => {
    startLevel(state.selectedLevel, false);
  });

  document.getElementById('btn-menu').addEventListener('click', () => {
    state.mode = 'menu';
    if (assets.currentBgm) assets.currentBgm.pause();
    overlayTitle.textContent = 'КОЗАЦЬКА ХРОНІКА: КРІЗЬ ЧАС';
    overlaySubtitle.textContent = 'Обери епоху та продовжуй свій героїчний шлях!';
    buildLevelGrid();
    mainOverlay.classList.remove('hidden');
  });

  document.getElementById('btn-mute').addEventListener('click', (e) => {
    assets.muted = !assets.muted;
    e.target.textContent = assets.muted ? '🔇' : '🔊';
    if (assets.currentBgm) {
      if (assets.muted) assets.currentBgm.pause();
      else assets.currentBgm.play().catch(() => {});
    }
  });

  let lastTime = performance.now();
  function gameLoop(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    if (state.mode === 'playing') {
      update(dt);
      render();
    } else if (state.mode === 'minigame') {
      updateAndRenderMinigame(dt);
    }

    requestAnimationFrame(gameLoop);
  }

  // Boot
  loadAllAssets(() => {
    loadingSection.classList.add('hidden');
    menuSection.classList.remove('hidden');
    buildLevelGrid();
    render();
    requestAnimationFrame(gameLoop);
  });
})();

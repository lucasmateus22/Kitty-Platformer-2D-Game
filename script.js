// ============================================================
// SEÇÃO 1 — GAME_TEXTS (Constantes Centralizadas de Texto)
// Edite AQUI todas as mensagens do jogo sem mexer na lógica.
// ============================================================
const GAME_TEXTS = {
  title: {
    name: 'Kitty Adventure',
    tagline: 'Uma aventura encantadora pelo mundo dos animais!',
    start: '🎮 Iniciar Aventura',
    controls: {
      move: 'Setas ← → para mover',
      jump: 'Seta ↑ para pular',
      interact: 'Enter / Espaço para interagir'
    }
  },

  intro: [
    "O mundo cinzento gela sob o avanço da fumaça e das máquinas. A terra, antes pulsante de vida, adormeceu sob o concreto.",
    "Do último broto de uma floresta esquecida, surge Mavida. Escolhida pela própria Terra, ela carrega o poder ancestral da flora.",
    "Sua missão é avançar por territórios instáveis, restaurando a natureza e devolvendo o verde ao mundo."
  ],

  // Mensagens dos modais — cada item interativo no mapa mostra uma dessas
  modalMessages: [
    {
      id: 'flora_1',
      title: '🌸 Flor de Cerejeira',
      body: 'As flores de cerejeira simbolizam a renovação e a beleza da natureza. No Japão, o festival Hanami celebra a floração dessas árvores encantadoras.'
    },
    {
      id: 'fauna_1',
      title: '🦋 Borboletas Migratórias',
      body: 'Algumas borboletas percorrem mais de 4.000 km durante suas migrações! A Borboleta-Monarca é uma das viajantes mais impressionantes do reino animal.'
    },
    {
      id: 'eco_1',
      title: '🌍 Curiosidade Ecológica',
      body: 'As árvores de uma floresta se comunicam entre si através de uma rede subterrânea de fungos, chamada de "Wood Wide Web". Elas compartilham nutrientes e sinais de perigo!'
    },
    {
      id: 'ocean_1',
      title: '🐚 Vida Marinha',
      body: 'Os oceanos cobrem mais de 70% da superfície da Terra, mas apenas 5% deles foram explorados. Quem sabe que criaturas incríveis ainda estão por ser descobertas?'
    },
    {
      id: 'star_1',
      title: '⭐ Estrelas Cadentes',
      body: 'Estrelas cadentes são, na verdade, pequenos fragmentos de rocha espacial que se incendeiam ao entrar na atmosfera terrestre. Faça um pedido!'
    },
    {
      id: 'flora_2',
      title: '🌻 Girassóis Solares',
      body: 'Os girassóis jovens seguem o movimento do sol durante o dia — um fenômeno chamado heliotropismo. Quando maduros, ficam voltados permanentemente para o leste.'
    },
    {
      id: 'fauna_2',
      title: '🐝 Abelhas Arquitetas',
      body: 'As abelhas constroem suas colmeias com hexágonos perfeitos porque essa é a forma geométrica mais eficiente para armazenar mel usando a menor quantidade de cera.'
    },
    {
      id: 'eco_2',
      title: '🌿 Fotossíntese Mágica',
      body: 'Uma única árvore grande pode produzir oxigênio suficiente para 4 pessoas respirarem por um dia inteiro. As florestas são os verdadeiros pulmões do planeta!'
    },
    {
      id: 'crystal_1',
      title: '💎 Cristais Naturais',
      body: 'Cristais de quartzo podem levar milhares de anos para se formar dentro da terra. Cada cristal é único, assim como um floco de neve!'
    },
    {
      id: 'rainbow_1',
      title: '🌈 Arco-Íris Duplo',
      body: 'É possível ver um arco-íris duplo! O segundo arco tem as cores invertidas e é formado por uma dupla reflexão da luz dentro das gotas de chuva.'
    }
  ],

  // Mensagem de vitória
  victory: {
    title: '🎉 Parabéns!',
    subtitle: 'Você completou a aventura!',
    animalsLabel: 'Animais coletados:',
    noAnimals: 'Nenhum animal foi coletado desta vez.',
    playAgain: '🔄 Jogar Novamente',
    finish: '🏠 Tela Inicial'
  },

  // HUD
  hud: {
    animals: '🐾 {count}',
    seeds: '🌱 {count}',
    progress: '📍 {percent}%'
  },

  // Nomes dos animais coletáveis
  animalNames: {
    cat: '🐱 Gatinho',
    dog: '🐶 Cachorrinho',
    rabbit: '🐰 Coelhinho',
    bird: '🐦 Passarinho',
    squirrel: '🐿️ Esquilo',
    fox: '🦊 Raposinha',
    deer: '🦌 Cervinho',
    hedgehog: '🦔 Ouriço'
  }
};

// ============================================================
// SEÇÃO 2 — GAME_CONFIG (Constantes Numéricas)
// ============================================================
const GAME_CONFIG = {
  // Jogador
  PLAYER_WIDTH: 28,
  PLAYER_HEIGHT: 44,
  PLAYER_SPEED: 4.2,
  JUMP_FORCE: -11.5,
  GRAVITY: 0.55,
  MAX_FALL_SPEED: 12,

  // Mundo
  WORLD_END: 3200,
  GROUND_Y: 420,
  WATER_LEVEL: 470,
  SKY_HEIGHT: 0,

  // Geração procedural
  PLATFORM_MIN_WIDTH: 90,
  PLATFORM_MAX_WIDTH: 220,
  PLATFORM_HEIGHT: 24,
  MAX_JUMP_DX: 140,
  MIN_JUMP_DX: 50,
  MAX_JUMP_DY: 90,
  MIN_PLATFORM_Y: 180,
  MAX_PLATFORM_Y: 400,
  SAFE_ZONE_WIDTH: 350,

  // Probabilidades de spawn (cumulativas)
  SPAWN_TERRAIN: 0.60,
  SPAWN_ITEM: 0.85,
  SPAWN_ANIMAL: 1.00,

  // Canvas
  CANVAS_WIDTH: 960,
  CANVAS_HEIGHT: 540,

  // Parallax speeds (0 = fixo, 1 = acompanha câmera)
  PARALLAX: {
    skyGradient: 0,         // fixo
    farClouds: 0.08,        // muito lento
    nearClouds: 0.2,        // lento
    mountains: 0.15,        // background montanhas
    farTrees: 0.35,         // árvores distantes
    midTrees: 0.55,         // árvores intermediárias
    platforms: 1.0           // acompanha 100%
  },

  // Cores
  COLORS: {
    sky: ['#A8D8EA', '#6CB4EE', '#3A7BD5', '#2C3E88'],
    grass: '#5DBE4A',
    grassDark: '#4AA83B',
    grassLight: '#7DD868',
    dirt: '#8B6914',
    dirtDark: '#6B4F10',
    dirtMid: '#7A5C12',
    stone: '#7A7A7A',
    stoneDark: '#5A5A5A',
    stoneLight: '#9A9A9A',
    water: 'rgba(30, 100, 200, 0.55)',
    waterDeep: 'rgba(15, 60, 140, 0.7)',
    waterSurface: 'rgba(100, 180, 255, 0.4)',
    waterFoam: 'rgba(200, 230, 255, 0.5)',
    trunk: '#6B4226',
    trunkDark: '#4A2E1A',
    leaves: '#2D8B2D',
    leavesDark: '#1F6B1F',
    leavesLight: '#4DB84D',
    cloud: 'rgba(255, 255, 255, 0.75)',
    mountainFar: '#6B7FA3',
    mountainNear: '#4A6380',
    playerDress: '#FF6B8A',
    playerDressShade: '#E8527A',
    playerSkin: '#FDDCB5',
    playerHair: '#5C3317',
    playerHairHighlight: '#7A4A2A',
    playerEyes: '#2ECC71',
    playerBow: '#FF1493',
    itemGlow: '#FFD700',
    itemBox: '#FF6B35',
    flagPole: '#888',
    flagColor: '#FF4757'
  }
};

// ============================================================
// SEÇÃO 3 — PRNG (Pseudo-Random Number Generator com Seed)
// ============================================================
class SeededRandom {
  constructor(seed) {
    this.seed = seed || Date.now();
    this.state = this.seed;
  }

  // Mulberry32
  next() {
    let t = this.state += 0x6D2B79F5;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  range(min, max) {
    return min + this.next() * (max - min);
  }

  intRange(min, max) {
    return Math.floor(this.range(min, max + 1));
  }

  pick(arr) {
    return arr[this.intRange(0, arr.length - 1)];
  }
}

// ============================================================
// SEÇÃO 4 — WORLD GENERATOR (Geração Procedural)
// ============================================================
class WorldGenerator {
  constructor(seed) {
    this.rng = new SeededRandom(seed);
    this.platforms = [];
    this.items = [];
    this.animals = [];
    this.trees = [];
    this.farTrees = [];       // Árvores parallax distantes
    this.midTrees = [];       // Árvores parallax intermediárias
    this.clouds = [];
    this.marineFauna = [];
    this.flyingFauna = [];    // NOVO: animais voadores
    this.mountains = [];      // NOVO: montanhas de fundo
    this.goalX = GAME_CONFIG.WORLD_END;
  }

  generate() {
    this._generateMountains();
    this._generateFarTrees();
    this._generateMidTrees();
    this._generateClouds();
    this._generateGround();
    this._generatePlatforms();
    this._generateGoal();
    this._generateMarineFauna();
    this._generateFlyingFauna();
    return {
      platforms: this.platforms,
      items: this.items,
      animals: this.animals,
      trees: this.trees,
      farTrees: this.farTrees,
      midTrees: this.midTrees,
      clouds: this.clouds,
      marineFauna: this.marineFauna,
      flyingFauna: this.flyingFauna,
      mountains: this.mountains,
      goalX: this.goalX
    };
  }

  // Chão inicial seguro
  _generateGround() {
    this.platforms.push({
      x: 0,
      y: GAME_CONFIG.GROUND_Y,
      width: GAME_CONFIG.SAFE_ZONE_WIDTH,
      height: GAME_CONFIG.PLATFORM_HEIGHT,
      isGround: true
    });

    // Adicionar árvore decorativa no início
    this.trees.push({
      x: 80 + this.rng.range(0, 60),
      baseY: GAME_CONFIG.GROUND_Y,
      height: this.rng.range(60, 100),
      crownRadius: this.rng.range(22, 35)
    });
  }

  // Plataformas no ar com validação matemática de alcançabilidade
  _generatePlatforms() {
    const C = GAME_CONFIG;
    let lastX = C.SAFE_ZONE_WIDTH - 40;
    let lastY = C.GROUND_Y;
    let modalIndex = 0;
    const animalTypes = Object.keys(GAME_TEXTS.animalNames);

    // Calcular limites de pulo do jogador
    const tFlight = 2 * Math.abs(C.JUMP_FORCE) / C.GRAVITY;
    const maxReachX = C.PLAYER_SPEED * tFlight;
    const maxReachY = (C.JUMP_FORCE * C.JUMP_FORCE) / (2 * C.GRAVITY);

    while (lastX < this.goalX - 200) {
      // Distância horizontal
      let dx = this.rng.range(C.MIN_JUMP_DX, C.MAX_JUMP_DX);
      // Variação vertical (negativo = mais alto)
      let dy = this.rng.range(-C.MAX_JUMP_DY, C.MAX_JUMP_DY * 0.4);

      // Validação: garantir que o pulo é alcançável
      if (dx > maxReachX * 0.85) dx = maxReachX * 0.8;
      if (-dy > maxReachY * 0.8) dy = -maxReachY * 0.7;

      let newX = lastX + dx;
      let newY = lastY + dy;

      // Clampar dentro dos limites verticais
      newY = Math.max(C.MIN_PLATFORM_Y, Math.min(C.MAX_PLATFORM_Y, newY));

      let width = this.rng.range(C.PLATFORM_MIN_WIDTH, C.PLATFORM_MAX_WIDTH);

      this.platforms.push({
        x: newX,
        y: newY,
        width: width,
        height: C.PLATFORM_HEIGHT,
        isGround: false
      });

      // Decidir o que spawnar nesta plataforma
      const roll = this.rng.next();
      if (roll < C.SPAWN_TERRAIN) {
        // Terreno simples — possível árvore decorativa
        if (this.rng.next() > 0.5 && width > 100) {
          this.trees.push({
            x: newX + this.rng.range(20, width - 30),
            baseY: newY,
            height: this.rng.range(45, 80),
            crownRadius: this.rng.range(18, 30)
          });
        }
      } else if (roll < C.SPAWN_ITEM) {
        // Item interativo (modal)
        if (modalIndex < GAME_TEXTS.modalMessages.length) {
          this.items.push({
            x: newX + width / 2 - 12,
            y: newY - 36,
            width: 24,
            height: 24,
            messageIndex: modalIndex,
            collected: false,
            bobOffset: this.rng.range(0, Math.PI * 2)
          });
          modalIndex++;
        }
      } else {
        // Animal coletável — patrulha procedural sobre a plataforma
        const animalType = this.rng.pick(animalTypes);
        const patrolMargin = 15;
        const animalStartX = newX + patrolMargin + this.rng.range(0, width * 0.3);
        this.animals.push({
          x: animalStartX,
          y: newY - 24,
          width: 20,
          height: 20,
          type: animalType,
          collected: false,
          direction: 1,
          speed: this.rng.range(0.4, 1.0),  // Velocidade de patrulha
          // Limites de patrulha = bordas da plataforma
          patrolMinX: newX + patrolMargin,
          patrolMaxX: newX + width - patrolMargin - 20,
          animFrame: 0,
          // Mantemos para compatibilidade mas agora usa patrulha
          startX: animalStartX,
          moveRange: 0
        });
      }

      lastX = newX + width;
      lastY = newY;
    }
  }

  // Portal/bandeira de chegada
  _generateGoal() {
    this.platforms.push({
      x: this.goalX - 120,
      y: GAME_CONFIG.GROUND_Y - 20,
      width: 180,
      height: GAME_CONFIG.PLATFORM_HEIGHT,
      isGround: true
    });
  }

  // Montanhas de fundo (parallax lento)
  _generateMountains() {
    const count = Math.floor(this.goalX / 250);
    for (let i = 0; i < count; i++) {
      this.mountains.push({
        x: this.rng.range(0, this.goalX),
        baseY: GAME_CONFIG.WATER_LEVEL - 10,
        width: this.rng.range(120, 280),
        height: this.rng.range(100, 220),
        color: this.rng.next() > 0.5
          ? GAME_CONFIG.COLORS.mountainFar
          : GAME_CONFIG.COLORS.mountainNear,
        layer: this.rng.next() > 0.5 ? 'far' : 'near'
      });
    }
  }

  // Árvores distantes (parallax)
  _generateFarTrees() {
    const count = Math.floor(this.goalX / 120);
    for (let i = 0; i < count; i++) {
      this.farTrees.push({
        x: this.rng.range(0, this.goalX),
        baseY: GAME_CONFIG.WATER_LEVEL - this.rng.range(0, 30),
        height: this.rng.range(40, 70),
        crownRadius: this.rng.range(15, 28),
        opacity: this.rng.range(0.25, 0.5)
      });
    }
  }

  // Árvores intermediárias (parallax)
  _generateMidTrees() {
    const count = Math.floor(this.goalX / 180);
    for (let i = 0; i < count; i++) {
      this.midTrees.push({
        x: this.rng.range(0, this.goalX),
        baseY: GAME_CONFIG.WATER_LEVEL - this.rng.range(5, 40),
        height: this.rng.range(55, 90),
        crownRadius: this.rng.range(18, 32),
        opacity: this.rng.range(0.4, 0.7)
      });
    }
  }

  // Nuvens decorativas — duas camadas
  _generateClouds() {
    const count = Math.floor(this.goalX / 150);
    for (let i = 0; i < count; i++) {
      const isFar = this.rng.next() > 0.4;
      this.clouds.push({
        x: this.rng.range(0, this.goalX),
        y: this.rng.range(15, isFar ? 90 : 150),
        radius: this.rng.range(isFar ? 30 : 20, isFar ? 60 : 40),
        speed: isFar ? GAME_CONFIG.PARALLAX.farClouds : GAME_CONFIG.PARALLAX.nearClouds,
        opacity: this.rng.range(isFar ? 0.2 : 0.4, isFar ? 0.45 : 0.7),
        layer: isFar ? 'far' : 'near'
      });
    }
  }

  // Fauna marinha decorativa — com saltos parabólicos
  _generateMarineFauna() {
    const count = Math.floor(this.goalX / 250);
    for (let i = 0; i < count; i++) {
      const isWhale = this.rng.next() > 0.8;
      const isJumper = !isWhale && this.rng.next() > 0.5; // Peixes saltadores
      this.marineFauna.push({
        x: this.rng.range(100, this.goalX - 100),
        baseY: GAME_CONFIG.WATER_LEVEL + this.rng.range(15, 50),
        amplitude: this.rng.range(15, isWhale ? 50 : 30),
        frequency: this.rng.range(0.8, 2.0),
        phase: this.rng.range(0, Math.PI * 2),
        size: isWhale ? this.rng.range(30, 50) : this.rng.range(10, 18),
        isWhale: isWhale,
        isJumper: isJumper,
        // Parâmetros de salto parabólico
        jumpTimer: this.rng.range(0, 10),       // Timer inicial
        jumpInterval: this.rng.range(4, 8),     // Tempo entre saltos (segundos)
        jumpHeight: this.rng.range(40, 80),      // Altura do salto
        jumpDuration: this.rng.range(1.0, 1.8), // Duração do salto (segundos)
        jumpProgress: -1,                        // -1 = não está saltando
        color: isWhale
          ? `hsl(${this.rng.intRange(200, 220)}, 50%, 40%)`
          : `hsl(${this.rng.intRange(0, 50)}, 80%, 55%)`,
        speed: this.rng.range(0.3, 1.0) * (this.rng.next() > 0.5 ? 1 : -1)
      });
    }
  }

  // NOVO: Fauna voadora (pássaros e borboletas no céu)
  _generateFlyingFauna() {
    const count = Math.floor(this.goalX / 350);
    for (let i = 0; i < count; i++) {
      const isButterfly = this.rng.next() > 0.5;
      this.flyingFauna.push({
        x: this.rng.range(100, this.goalX - 100),
        baseY: this.rng.range(40, 180),
        type: isButterfly ? 'butterfly' : 'eagle',
        // Ondas senoidais compostas
        amplitudeX: this.rng.range(30, 80),
        amplitudeY: this.rng.range(15, 35),
        frequencyX: this.rng.range(0.3, 0.8),
        frequencyY: this.rng.range(0.8, 2.0),
        perturbation: this.rng.range(0.1, 0.4),  // Ruído suave
        phase: this.rng.range(0, Math.PI * 2),
        speed: this.rng.range(0.5, 1.5) * (this.rng.next() > 0.5 ? 1 : -1),
        size: isButterfly ? this.rng.range(5, 10) : this.rng.range(12, 20),
        color: isButterfly
          ? `hsl(${this.rng.intRange(270, 340)}, 70%, 60%)`
          : `hsl(${this.rng.intRange(20, 40)}, 40%, 35%)`
      });
    }
  }
}

// ============================================================
// SEÇÃO 5 — PLAYER (Personagem Principal)
// ============================================================
class Player {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = 60;
    this.y = GAME_CONFIG.GROUND_Y - GAME_CONFIG.PLAYER_HEIGHT;
    this.vx = 0;
    this.vy = 0;
    this.width = GAME_CONFIG.PLAYER_WIDTH;
    this.height = GAME_CONFIG.PLAYER_HEIGHT;
    this.onGround = false;
    this.facing = 1; // 1 = direita, -1 = esquerda
    this.animTimer = 0;
    this.animFrame = 0;
    this.collectedAnimals = [];
    this.isJumping = false;
    this.idleTimer = 0;  // NOVO: timer para animação idle/respiração
  }

  update(keys, platforms, dt, particles, audio) {
    // Movimento horizontal
    this.vx = 0;
    if (keys['ArrowLeft']) {
      this.vx = -GAME_CONFIG.PLAYER_SPEED;
      this.facing = -1;
    }
    if (keys['ArrowRight']) {
      this.vx = GAME_CONFIG.PLAYER_SPEED;
      this.facing = 1;
    }

    // Pulo
    if (keys['ArrowUp'] && this.onGround) {
      this.vy = GAME_CONFIG.JUMP_FORCE;
      this.onGround = false;
      this.isJumping = true;

      if (audio) audio.playJump();
      if (particles) {
        particles.emit(
          this.x + this.width / 2,
          this.y + this.height,
          4,
          ['#cccccc', '#dddddd']
        );
      }
    }

    // Gravidade
    this.vy += GAME_CONFIG.GRAVITY * dt;
    if (this.vy > GAME_CONFIG.MAX_FALL_SPEED) this.vy = GAME_CONFIG.MAX_FALL_SPEED;

    // Aplicar movimento
    this.x += this.vx * dt;
    this.y += this.vy * dt;

    // Impedir sair pela esquerda
    if (this.x < 0) this.x = 0;

    // Colisão com plataformas
    this.onGround = false;
    for (const plat of platforms) {
      if (this._collidesWith(plat)) {
        // Colisão por cima (aterrissagem)
        if (this.vy >= 0 && this.y + this.height - this.vy * dt <= plat.y + 4) {
          this.y = plat.y - this.height;
          this.vy = 0;
          this.onGround = true;
          this.isJumping = false;
        }
        // Colisão por baixo
        else if (this.vy < 0 && this.y >= plat.y + plat.height - 4) {
          this.y = plat.y + plat.height;
          this.vy = 0;
        }
      }
    }

    // Animação de caminhada
    if (this.vx !== 0 && this.onGround) {
      this.animTimer += 0.15 * dt;
      this.animFrame = Math.floor(this.animTimer) % 4;
      this.idleTimer = 0;
    } else if (this.onGround) {
      this.animFrame = 0;
      this.animTimer = 0;
      // NOVO: Incrementar timer de idle para respiração
      this.idleTimer += dt * 0.04;
    }
  }

  _collidesWith(rect) {
    return (
      this.x < rect.x + rect.width &&
      this.x + this.width > rect.x &&
      this.y < rect.y + rect.height &&
      this.y + this.height > rect.y
    );
  }

  collidesWithEntity(entity) {
    return (
      this.x < entity.x + entity.width &&
      this.x + this.width > entity.x &&
      this.y < entity.y + entity.height &&
      this.y + this.height > entity.y
    );
  }

  // Desenhar a garota Hello Kitty com primitivas geométricas
  draw(ctx) {
    ctx.save();
    const cx = Math.floor(this.x);
    const cy = Math.floor(this.y);
    const w = this.width;
    const h = this.height;
    const f = this.facing;

    // NOVO: Respiração idle (sutil expansão/contração do corpo)
    const breathe = this.onGround && this.vx === 0 && !this.isJumping
      ? Math.sin(this.idleTimer * 2.5) * 1.2
      : 0;
    const breatheScale = 1 + breathe * 0.008;

    // Offset de animação (balanço de caminhada)
    const walkBob = this.onGround && this.vx !== 0
      ? Math.sin(this.animTimer * 3) * 2
      : 0;
    const jumpStretch = this.isJumping && !this.onGround
      ? (this.vy < 0 ? -2 : 1)
      : 0;

    ctx.translate(cx + w / 2, cy + h + jumpStretch);
    if (f === -1) ctx.scale(-1, 1);
    // Aplicar respiração
    ctx.scale(breatheScale, 1 + breathe * 0.005);

    // --- Pernas ---
    ctx.fillStyle = GAME_CONFIG.COLORS.playerSkin;
    // Perna esquerda
    ctx.fillRect(-8, -10 + walkBob, 5, 10);
    // Perna direita
    ctx.fillRect(3, -10 - walkBob, 5, 10);

    // Sapatos
    ctx.fillStyle = '#D63384';
    ctx.fillRect(-9, -2 + walkBob, 7, 3);
    ctx.fillRect(2, -2 - walkBob, 7, 3);

    // --- Corpo / Vestido ---
    ctx.fillStyle = GAME_CONFIG.COLORS.playerDress;
    // Vestido corpo
    ctx.beginPath();
    ctx.moveTo(-10, -10);
    ctx.lineTo(10, -10);
    ctx.lineTo(12, -22);
    ctx.lineTo(12, -34);
    ctx.lineTo(-12, -34);
    ctx.lineTo(-12, -22);
    ctx.closePath();
    ctx.fill();

    // Sombra do vestido
    ctx.fillStyle = GAME_CONFIG.COLORS.playerDressShade;
    ctx.fillRect(-10, -18, 20, 3);

    // Detalhe Hello Kitty — laço branco no vestido
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(0, -26, 3, 0, Math.PI * 2);
    ctx.fill();

    // --- Braços ---
    ctx.fillStyle = GAME_CONFIG.COLORS.playerSkin;
    const armSwing = this.vx !== 0 && this.onGround ? Math.sin(this.animTimer * 6) * 6 : breathe * 1.5;
    // Braço esquerdo
    ctx.save();
    ctx.translate(-12, -30);
    ctx.rotate((-15 + armSwing) * Math.PI / 180);
    ctx.fillRect(-2, 0, 4, 14);
    ctx.restore();
    // Braço direito
    ctx.save();
    ctx.translate(12, -30);
    ctx.rotate((15 - armSwing) * Math.PI / 180);
    ctx.fillRect(-2, 0, 4, 14);
    ctx.restore();

    // --- Cabeça ---
    const headY = -34 + walkBob * 0.3 + breathe * 0.3;
    ctx.fillStyle = GAME_CONFIG.COLORS.playerSkin;
    ctx.beginPath();
    ctx.ellipse(0, headY - 10, 11, 12, 0, 0, Math.PI * 2);
    ctx.fill();

    // --- Cabelos cacheados ---
    ctx.fillStyle = GAME_CONFIG.COLORS.playerHair;
    // Cabelo topo
    ctx.beginPath();
    ctx.ellipse(0, headY - 20, 12, 7, 0, Math.PI, Math.PI * 2);
    ctx.fill();
    // Cachos laterais
    for (let i = -1; i <= 1; i += 2) {
      ctx.beginPath();
      ctx.arc(i * 10, headY - 12, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(i * 8, headY - 4, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(i * 11, headY - 1, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    // Highlight
    ctx.fillStyle = GAME_CONFIG.COLORS.playerHairHighlight;
    ctx.beginPath();
    ctx.ellipse(-3, headY - 20, 5, 3, -0.3, 0, Math.PI * 2);
    ctx.fill();

    // --- Olhos verdes ---
    // NOVO: Piscada sutil no idle
    const blinkCycle = Math.sin(this.idleTimer * 0.7);
    const eyeScaleY = blinkCycle > 0.95 ? 0.15 : 1; // pisca rapidamente

    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.ellipse(-4, headY - 10, 3.5, 4 * eyeScaleY, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(4, headY - 10, 3.5, 4 * eyeScaleY, 0, 0, Math.PI * 2);
    ctx.fill();

    if (eyeScaleY > 0.5) {
      ctx.fillStyle = GAME_CONFIG.COLORS.playerEyes;
      ctx.beginPath();
      ctx.arc(-4, headY - 9.5, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(4, headY - 9.5, 2.2, 0, Math.PI * 2);
      ctx.fill();

      // Pupilas
      ctx.fillStyle = '#1a1a1a';
      ctx.beginPath();
      ctx.arc(-3.5, headY - 9.5, 1, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(4.5, headY - 9.5, 1, 0, Math.PI * 2);
      ctx.fill();

      // Brilho dos olhos
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(-4.5, headY - 11, 0.7, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(3.5, headY - 11, 0.7, 0, Math.PI * 2);
      ctx.fill();
    }

    // --- Boca ---
    ctx.fillStyle = '#E84393';
    ctx.beginPath();
    ctx.arc(0, headY - 5, 1.8, 0, Math.PI);
    ctx.fill();

    // Bochechas rosadas
    ctx.fillStyle = 'rgba(255, 150, 180, 0.4)';
    ctx.beginPath();
    ctx.ellipse(-7, headY - 7, 3, 2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(7, headY - 7, 3, 2, 0, 0, Math.PI * 2);
    ctx.fill();

    // --- Laço Hello Kitty no cabelo ---
    ctx.fillStyle = GAME_CONFIG.COLORS.playerBow;
    // Laço - lado esquerdo
    ctx.beginPath();
    ctx.moveTo(5, headY - 20);
    ctx.quadraticCurveTo(12, headY - 28, 8, headY - 22);
    ctx.quadraticCurveTo(14, headY - 18, 5, headY - 20);
    ctx.fill();
    // Laço - lado direito
    ctx.beginPath();
    ctx.moveTo(5, headY - 20);
    ctx.quadraticCurveTo(-2, headY - 28, 2, headY - 22);
    ctx.quadraticCurveTo(-1, headY - 18, 5, headY - 20);
    ctx.fill();
    // Centro do laço
    ctx.fillStyle = '#FF69B4';
    ctx.beginPath();
    ctx.arc(5, headY - 20, 2, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}

// ============================================================
// SEÇÃO 6 — CAMERA (Sistema de Câmera)
// ============================================================
class Camera {
  constructor() {
    this.x = 0;
    this.y = 0;
    this.targetX = 0;
    this.smoothing = 0.08;
  }

  update(player, dt) {
    this.targetX = player.x - GAME_CONFIG.CANVAS_WIDTH * 0.35;
    this.targetX = Math.max(0, Math.min(this.targetX, GAME_CONFIG.WORLD_END - GAME_CONFIG.CANVAS_WIDTH + 200));
    this.x += (this.targetX - this.x) * this.smoothing * dt;
  }

  isVisible(x, width) {
    return x + width > this.x - 50 && x < this.x + GAME_CONFIG.CANVAS_WIDTH + 50;
  }

  // Posição parallax: converte coordenada mundial para coordenada de tela com parallax
  parallaxX(worldX, parallaxSpeed) {
    return worldX - this.x * parallaxSpeed;
  }

  applyTransform(ctx) {
    ctx.translate(-Math.floor(this.x), 0);
  }
}

// ============================================================
// SEÇÃO 7 — RENDERER (Renderização de Tudo)
// ============================================================
class Renderer {
  constructor(ctx) {
    this.ctx = ctx;
    this.time = 0;
  }

  // Céu com gradiente melhorado (4 stops)
  drawSky() {
    const ctx = this.ctx;
    const colors = GAME_CONFIG.COLORS.sky;
    const grad = ctx.createLinearGradient(0, 0, 0, GAME_CONFIG.CANVAS_HEIGHT);
    grad.addColorStop(0, colors[0]);
    grad.addColorStop(0.3, colors[1]);
    grad.addColorStop(0.65, colors[2]);
    grad.addColorStop(1, colors[3]);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, GAME_CONFIG.CANVAS_WIDTH, GAME_CONFIG.CANVAS_HEIGHT);
  }

  // Montanhas de fundo (parallax)
  drawMountains(mountains, cameraX) {
    const ctx = this.ctx;
    for (const m of mountains) {
      const px = m.x - cameraX * GAME_CONFIG.PARALLAX.mountains;
      // Wrap around
      const wrapW = GAME_CONFIG.WORLD_END * 1.5;
      const wx = ((px % wrapW) + wrapW) % wrapW;
      if (wx > GAME_CONFIG.CANVAS_WIDTH + m.width || wx < -m.width) continue;

      ctx.fillStyle = m.color;
      ctx.globalAlpha = 0.4;
      ctx.beginPath();
      ctx.moveTo(wx - m.width / 2, m.baseY);
      ctx.lineTo(wx, m.baseY - m.height);
      ctx.lineTo(wx + m.width / 2, m.baseY);
      ctx.closePath();
      ctx.fill();

      // Neve no topo
      ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
      ctx.beginPath();
      ctx.moveTo(wx - m.width * 0.12, m.baseY - m.height * 0.75);
      ctx.lineTo(wx, m.baseY - m.height);
      ctx.lineTo(wx + m.width * 0.12, m.baseY - m.height * 0.75);
      ctx.closePath();
      ctx.fill();

      ctx.globalAlpha = 1;
    }
  }

  // Árvores distantes (parallax)
  drawParallaxTrees(trees, cameraX, parallaxSpeed) {
    const ctx = this.ctx;
    for (const tree of trees) {
      const px = tree.x - cameraX * parallaxSpeed;
      const wrapW = GAME_CONFIG.WORLD_END * 1.5;
      const wx = ((px % wrapW) + wrapW) % wrapW;
      if (wx > GAME_CONFIG.CANVAS_WIDTH + 60 || wx < -60) continue;

      const alpha = tree.opacity || 0.4;
      ctx.globalAlpha = alpha;

      // Tronco
      ctx.fillStyle = '#4A3020';
      ctx.fillRect(wx - 3, tree.baseY - tree.height, 6, tree.height);

      // Copa
      const cr = tree.crownRadius;
      const ty = tree.baseY - tree.height;
      ctx.fillStyle = '#1F5A1F';
      ctx.beginPath();
      ctx.arc(wx, ty - cr * 0.3, cr, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(wx - cr * 0.4, ty, cr * 0.7, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(wx + cr * 0.4, ty - cr * 0.1, cr * 0.65, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = 1;
    }
  }

  // Nuvens com parallax (duas camadas)
  drawClouds(clouds, cameraX) {
    const ctx = this.ctx;
    for (const cloud of clouds) {
      const parallaxX = cloud.x - cameraX * cloud.speed;
      // Wrap around
      const wrapW = GAME_CONFIG.WORLD_END + 400;
      const wx = ((parallaxX % wrapW) + wrapW) % wrapW;
      if (wx > GAME_CONFIG.CANVAS_WIDTH + 100 || wx < -100) continue;

      ctx.fillStyle = `rgba(255, 255, 255, ${cloud.opacity})`;
      ctx.beginPath();
      ctx.arc(wx, cloud.y, cloud.radius, 0, Math.PI * 2);
      ctx.arc(wx - cloud.radius * 0.6, cloud.y + 5, cloud.radius * 0.7, 0, Math.PI * 2);
      ctx.arc(wx + cloud.radius * 0.7, cloud.y + 3, cloud.radius * 0.65, 0, Math.PI * 2);
      // Detalhes extra na nuvem
      ctx.arc(wx + cloud.radius * 0.2, cloud.y - cloud.radius * 0.3, cloud.radius * 0.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // NOVO: Fauna voadora (pássaros e borboletas no céu)
  drawFlyingFauna(fauna, cameraX, time) {
    const ctx = this.ctx;
    for (const f of fauna) {
      // Posição com ondas senoidais compostas + perturbação
      const perturbX = Math.sin(time * 3.7 + f.phase * 2) * f.perturbation * 10;
      const perturbY = Math.cos(time * 2.3 + f.phase * 3) * f.perturbation * 8;
      let fx = f.x + Math.sin(time * f.frequencyX + f.phase) * f.amplitudeX + perturbX - cameraX * 0.3;
      let fy = f.baseY + Math.sin(time * f.frequencyY + f.phase) * f.amplitudeY + perturbY;

      // Wrap around
      const wrapW = GAME_CONFIG.CANVAS_WIDTH + 200;
      fx = ((fx % wrapW) + wrapW) % wrapW - 100;
      if (fx < -50 || fx > GAME_CONFIG.CANVAS_WIDTH + 50) continue;

      ctx.save();
      ctx.translate(fx, fy);

      if (f.type === 'butterfly') {
        this._drawButterfly(ctx, time, f);
      } else {
        this._drawEagle(ctx, time, f);
      }

      ctx.restore();
    }
  }

  _drawButterfly(ctx, time, f) {
    const wingAngle = Math.sin(time * 8 + f.phase) * 0.7;
    const s = f.size;

    // Corpo
    ctx.fillStyle = '#2d1b46';
    ctx.beginPath();
    ctx.ellipse(0, 0, 1.5, s * 0.6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Asas esquerda
    ctx.save();
    ctx.rotate(-wingAngle);
    ctx.fillStyle = f.color;
    ctx.beginPath();
    ctx.ellipse(-s * 0.5, -s * 0.2, s * 0.7, s * 0.5, -0.3, 0, Math.PI * 2);
    ctx.fill();
    // Asa inferior esquerda
    ctx.globalAlpha = 0.7;
    ctx.beginPath();
    ctx.ellipse(-s * 0.3, s * 0.3, s * 0.5, s * 0.35, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.restore();

    // Asas direita
    ctx.save();
    ctx.rotate(wingAngle);
    ctx.fillStyle = f.color;
    ctx.beginPath();
    ctx.ellipse(s * 0.5, -s * 0.2, s * 0.7, s * 0.5, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 0.7;
    ctx.beginPath();
    ctx.ellipse(s * 0.3, s * 0.3, s * 0.5, s * 0.35, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.restore();

    // Detalhes nas asas
    ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.beginPath();
    ctx.arc(-s * 0.4, -s * 0.15, s * 0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(s * 0.4, -s * 0.15, s * 0.15, 0, Math.PI * 2);
    ctx.fill();

    // Antenas
    ctx.strokeStyle = '#2d1b46';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(-1, -s * 0.5);
    ctx.quadraticCurveTo(-3, -s, -5, -s * 0.9);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(1, -s * 0.5);
    ctx.quadraticCurveTo(3, -s, 5, -s * 0.9);
    ctx.stroke();
  }

  _drawEagle(ctx, time, f) {
    const wingFlap = Math.sin(time * 3 + f.phase) * 0.4;
    const s = f.size;

    // Corpo
    ctx.fillStyle = f.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, s * 0.5, s * 0.25, 0, 0, Math.PI * 2);
    ctx.fill();

    // Cabeça
    ctx.fillStyle = '#F5F5DC';
    ctx.beginPath();
    ctx.arc(s * 0.4, -s * 0.1, s * 0.18, 0, Math.PI * 2);
    ctx.fill();

    // Bico
    ctx.fillStyle = '#DAA520';
    ctx.beginPath();
    ctx.moveTo(s * 0.55, -s * 0.08);
    ctx.lineTo(s * 0.75, -s * 0.05);
    ctx.lineTo(s * 0.55, s * 0.02);
    ctx.fill();

    // Asa esquerda
    ctx.save();
    ctx.translate(-s * 0.2, -s * 0.05);
    ctx.rotate(-wingFlap);
    ctx.fillStyle = f.color;
    ctx.beginPath();
    ctx.ellipse(-s * 0.3, 0, s * 0.5, s * 0.15, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Asa direita
    ctx.save();
    ctx.translate(-s * 0.2, -s * 0.05);
    ctx.rotate(wingFlap);
    ctx.fillStyle = f.color;
    ctx.beginPath();
    ctx.ellipse(-s * 0.3, 0, s * 0.5, s * 0.15, 0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Cauda
    ctx.fillStyle = f.color;
    ctx.beginPath();
    ctx.moveTo(-s * 0.5, 0);
    ctx.lineTo(-s * 0.8, -s * 0.15);
    ctx.lineTo(-s * 0.8, s * 0.15);
    ctx.closePath();
    ctx.fill();

    // Olho
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(s * 0.45, -s * 0.12, 1.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Plataformas com grama e textura de pedra/terra melhorada
  drawPlatform(plat, time) {
    const ctx = this.ctx;
    const C = GAME_CONFIG.COLORS;

    const bodyHeight = GAME_CONFIG.CANVAS_HEIGHT - plat.y;

    // Corpo da plataforma (terra com textura de pedras, estendido até a base)
    ctx.fillStyle = C.dirt;
    ctx.fillRect(plat.x, plat.y + 4, plat.width, bodyHeight - 4);

    // Textura de pedras/terra no corpo expandido
    const stoneCols = Math.floor(plat.width / 25);
    const stoneRows = Math.floor((bodyHeight - 10) / 20);
    for (let r = 0; r < stoneRows; r++) {
      for (let c = 0; c < stoneCols; c++) {
        if ((r + c) % 3 !== 0) continue; // Padrão esparso
        const sx = plat.x + 5 + c * 25 + ((c * 7 + r * 3) % 11);
        const sy = plat.y + 8 + r * 20 + ((c * 5 + r * 7) % 10);
        const sw = 6 + ((c * 3) % 5);
        const sh = 4 + ((r * 2) % 3);
        ctx.fillStyle = (c + r) % 2 === 0 ? C.stoneDark : ((c * r) % 3 === 1 ? C.stone : C.dirtMid);
        ctx.beginPath();
        ctx.roundRect(sx, sy, sw, sh, 2);
        ctx.fill();
      }
    }

    // Sombreamento Lateral (profundidade de bloco 3D)
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fillRect(plat.x, plat.y + 4, 4, bodyHeight - 4);
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.fillRect(plat.x + plat.width - 6, plat.y + 4, 6, bodyHeight - 4);

    // Sombra inferior abaixo da grama (superior)
    ctx.fillStyle = C.dirtDark;
    ctx.fillRect(plat.x, plat.y + 8, plat.width, 4);

    // Grama no topo (mais detalhada)
    ctx.fillStyle = C.grass;
    ctx.beginPath();
    ctx.moveTo(plat.x - 2, plat.y + 6);
    ctx.lineTo(plat.x + 4, plat.y);
    ctx.lineTo(plat.x + plat.width - 4, plat.y);
    ctx.lineTo(plat.x + plat.width + 2, plat.y + 6);
    ctx.closePath();
    ctx.fill();

    // Camada de grama clara no topo (highlight)
    ctx.fillStyle = C.grassLight;
    ctx.fillRect(plat.x + 6, plat.y, plat.width - 12, 2);

    // Tufos de grama detalhados
    ctx.fillStyle = C.grassDark;
    const tufts = Math.floor(plat.width / 12);
    for (let i = 0; i < tufts; i++) {
      const tx = plat.x + 6 + i * 12 + ((i * 3) % 5);
      const th = 4 + ((i * 2) % 4); // Alturas variadas
      ctx.beginPath();
      ctx.moveTo(tx, plat.y);
      ctx.lineTo(tx + 2, plat.y - th);
      ctx.lineTo(tx + 4, plat.y);
      ctx.fill();

      // Alguns tufos de grama clara
      if (i % 3 === 0) {
        ctx.fillStyle = C.grassLight;
        ctx.beginPath();
        ctx.moveTo(tx + 5, plat.y);
        ctx.lineTo(tx + 6.5, plat.y - (th - 1));
        ctx.lineTo(tx + 8, plat.y);
        ctx.fill();
        ctx.fillStyle = C.grassDark;
      }
    }

    // Pequenas flores decorativas aleatórias na grama
    if (plat.width > 100) {
      const flowerSeed = Math.floor(plat.x * 0.1) % 7;
      for (let i = 0; i < 2; i++) {
        const fx = plat.x + 20 + i * (plat.width * 0.4) + flowerSeed * 3;
        if (fx > plat.x + plat.width - 10) continue;
        const colors = ['#FF6B8A', '#FFD700', '#FF69B4', '#87CEEB'];
        ctx.fillStyle = colors[(flowerSeed + i) % colors.length];
        ctx.beginPath();
        ctx.arc(fx, plat.y - 2, 2, 0, Math.PI * 2);
        ctx.fill();
        // Centro da flor
        ctx.fillStyle = '#FFD700';
        ctx.beginPath();
        ctx.arc(fx, plat.y - 2, 0.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Árvores com detalhes melhorados
  drawTree(tree, time) {
    const ctx = this.ctx;
    const C = GAME_CONFIG.COLORS;

    // Sombra do tronco
    ctx.fillStyle = C.trunkDark;
    const trunkW = 8;
    ctx.fillRect(tree.x - trunkW / 2 + 1, tree.baseY - tree.height + 2, trunkW, tree.height);

    // Tronco
    ctx.fillStyle = C.trunk;
    ctx.fillRect(tree.x - trunkW / 2, tree.baseY - tree.height, trunkW, tree.height);

    // Textura do tronco (linhas verticais)
    ctx.strokeStyle = 'rgba(0,0,0,0.15)';
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    ctx.moveTo(tree.x - 1, tree.baseY - tree.height + 5);
    ctx.lineTo(tree.x - 1, tree.baseY - 5);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(tree.x + 2, tree.baseY - tree.height + 10);
    ctx.lineTo(tree.x + 2, tree.baseY - 3);
    ctx.stroke();

    // Copa (camadas de círculos)
    const cr = tree.crownRadius;
    const ty = tree.baseY - tree.height;

    // Sombra da copa
    ctx.fillStyle = C.leavesDark;
    ctx.beginPath();
    ctx.arc(tree.x + 2, ty - cr * 0.2, cr * 1.05, 0, Math.PI * 2);
    ctx.fill();

    // Copa principal
    ctx.fillStyle = C.leaves;
    ctx.beginPath();
    ctx.arc(tree.x - cr * 0.3, ty - cr * 0.2, cr * 0.75, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(tree.x + cr * 0.35, ty - cr * 0.35, cr * 0.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(tree.x, ty - cr * 0.7, cr * 0.65, 0, Math.PI * 2);
    ctx.fill();

    // Highlight na copa
    ctx.fillStyle = C.leavesLight;
    ctx.globalAlpha = 0.4;
    ctx.beginPath();
    ctx.arc(tree.x - cr * 0.15, ty - cr * 0.8, cr * 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;

    // Folhas caindo (animação sutil baseada em time)
    if (time) {
      const leafPhase = (tree.x * 0.1 + time) % 8;
      if (leafPhase < 2) {
        const lx = tree.x + Math.sin(time * 2 + tree.x) * 15;
        const ly = ty + leafPhase * 25;
        ctx.fillStyle = C.leavesLight;
        ctx.globalAlpha = 0.6 * (1 - leafPhase / 2);
        ctx.beginPath();
        ctx.ellipse(lx, ly, 2, 1.2, time * 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }
  }

  // Itens interativos — MELHORADO: pulsação suave contínua
  drawItem(item, time) {
    const ctx = this.ctx;
    const bob = Math.sin(time * 3 + item.bobOffset) * 4;
    const ix = item.x;
    const iy = item.y + bob;

    // Pulsação contínua (escala)
    const pulse = 1 + Math.sin(time * 4 + item.bobOffset) * 0.08;

    ctx.save();
    ctx.translate(ix + item.width / 2, iy + item.height / 2);
    ctx.scale(pulse, pulse);

    // Glow externo
    const glowIntensity = 0.15 + Math.sin(time * 3 + item.bobOffset) * 0.1;
    ctx.fillStyle = `rgba(255, 215, 0, ${glowIntensity})`;
    ctx.beginPath();
    ctx.arc(0, 0, item.width * 1.2, 0, Math.PI * 2);
    ctx.fill();

    // Glow médio
    ctx.fillStyle = `rgba(255, 170, 0, ${glowIntensity * 0.6})`;
    ctx.beginPath();
    ctx.arc(0, 0, item.width * 0.9, 0, Math.PI * 2);
    ctx.fill();

    // Caixa
    const halfW = item.width / 2;
    const halfH = item.height / 2;
    const grad = ctx.createLinearGradient(-halfW, -halfH, -halfW, halfH);
    grad.addColorStop(0, '#FFCC00');
    grad.addColorStop(0.4, '#FFAA00');
    grad.addColorStop(1, '#FF6B35');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(-halfW, -halfH, item.width, item.height, 5);
    ctx.fill();

    // Borda brilhante
    ctx.strokeStyle = '#FFD700';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(-halfW, -halfH, item.width, item.height, 5);
    ctx.stroke();

    // Linha de highlight no topo
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-halfW + 4, -halfH + 3);
    ctx.lineTo(halfW - 4, -halfH + 3);
    ctx.stroke();

    // Interrogação com sombra
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.font = 'bold 16px Outfit, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('?', 1, 1);
    ctx.fillStyle = '#fff';
    ctx.fillText('?', 0, 0);

    ctx.restore();

    // Partículas de brilho ao redor
    for (let i = 0; i < 3; i++) {
      const sparkAngle = time * 2 + i * (Math.PI * 2 / 3) + item.bobOffset;
      const sparkDist = 16 + Math.sin(time * 4 + i) * 4;
      const sx = ix + item.width / 2 + Math.cos(sparkAngle) * sparkDist;
      const sy = iy + item.height / 2 + Math.sin(sparkAngle) * sparkDist;
      const sparkAlpha = 0.3 + Math.sin(time * 5 + i * 2) * 0.2;
      ctx.fillStyle = `rgba(255, 215, 0, ${sparkAlpha})`;
      ctx.beginPath();
      ctx.arc(sx, sy, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Animais coletáveis terrestres
  drawAnimal(animal, time) {
    const ctx = this.ctx;
    const bounce = Math.sin(time * 2 + animal.x * 0.1) * 2;
    const ax = animal.x;
    const ay = animal.y + bounce;
    const dir = animal.direction;

    ctx.save();
    ctx.translate(ax + animal.width / 2, ay + animal.height / 2);
    if (dir === -1) ctx.scale(-1, 1);

    switch (animal.type) {
      case 'cat':
        this._drawCat(ctx);
        break;
      case 'dog':
        this._drawDog(ctx);
        break;
      case 'rabbit':
        this._drawRabbit(ctx);
        break;
      case 'bird':
        this._drawBird(ctx, time);
        break;
      case 'squirrel':
        this._drawSquirrel(ctx);
        break;
      case 'fox':
        this._drawFox(ctx);
        break;
      case 'deer':
        this._drawDeer(ctx);
        break;
      case 'hedgehog':
        this._drawHedgehog(ctx);
        break;
      default:
        ctx.fillStyle = '#FFB6C1';
        ctx.beginPath();
        ctx.arc(0, 0, 8, 0, Math.PI * 2);
        ctx.fill();
    }

    ctx.restore();
  }

  _drawCat(ctx) {
    ctx.fillStyle = '#FF9F43';
    ctx.beginPath();
    ctx.ellipse(0, 2, 8, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(5, -3, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(3, -7); ctx.lineTo(2, -12); ctx.lineTo(5, -8);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(7, -7); ctx.lineTo(8, -12); ctx.lineTo(9, -7);
    ctx.fill();
    ctx.fillStyle = '#2d3436';
    ctx.beginPath(); ctx.arc(4, -4, 1, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(7, -4, 1, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#FF9F43';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-7, 0);
    ctx.quadraticCurveTo(-12, -8, -9, -10);
    ctx.stroke();
  }

  _drawDog(ctx) {
    ctx.fillStyle = '#C0A080';
    ctx.beginPath();
    ctx.ellipse(0, 2, 9, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(6, -2, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#8B6914';
    ctx.beginPath();
    ctx.ellipse(3, -2, 3, 5, -0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2d3436';
    ctx.beginPath(); ctx.arc(5.5, -3, 1, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(8, -3, 1, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2d3436';
    ctx.beginPath(); ctx.arc(9.5, -1, 1.2, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#C0A080';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-8, 0);
    ctx.quadraticCurveTo(-13, -5, -10, -8);
    ctx.stroke();
  }

  _drawRabbit(ctx) {
    ctx.fillStyle = '#DDD';
    ctx.beginPath();
    ctx.ellipse(0, 3, 7, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(4, -2, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(2, -12, 2, 7, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(6, -13, 2, 7, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFB6C1';
    ctx.beginPath();
    ctx.ellipse(2, -12, 1, 5, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(6, -13, 1, 5, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e74c3c';
    ctx.beginPath(); ctx.arc(3, -3, 1.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(6, -3, 1.2, 0, Math.PI * 2); ctx.fill();
  }

  _drawBird(ctx, time) {
    ctx.fillStyle = '#74b9ff';
    ctx.beginPath();
    ctx.ellipse(0, 0, 7, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(5, -3, 4, 0, Math.PI * 2);
    ctx.fill();
    const wingAngle = Math.sin(time * 8) * 0.5;
    ctx.fillStyle = '#0984e3';
    ctx.save();
    ctx.translate(-2, -2);
    ctx.rotate(wingAngle);
    ctx.beginPath();
    ctx.ellipse(0, 0, 6, 3, -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#2d3436';
    ctx.beginPath(); ctx.arc(6.5, -3.5, 1, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fdcb6e';
    ctx.beginPath();
    ctx.moveTo(8, -3); ctx.lineTo(12, -2.5); ctx.lineTo(8, -1.5);
    ctx.fill();
  }

  _drawSquirrel(ctx) {
    ctx.fillStyle = '#B5651D';
    ctx.beginPath();
    ctx.ellipse(0, 2, 7, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(5, -2, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#D4892A';
    ctx.beginPath();
    ctx.moveTo(-6, 0);
    ctx.quadraticCurveTo(-14, -5, -10, -14);
    ctx.quadraticCurveTo(-6, -10, -5, -2);
    ctx.fill();
    ctx.fillStyle = '#2d3436';
    ctx.beginPath(); ctx.arc(6, -3, 1.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#F0D9B5';
    ctx.beginPath();
    ctx.ellipse(1, 3, 4, 3, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  _drawFox(ctx) {
    ctx.fillStyle = '#E17055';
    ctx.beginPath();
    ctx.ellipse(0, 2, 8, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(6, -2, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(3, -6); ctx.lineTo(2, -13); ctx.lineTo(5, -7);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(8, -6); ctx.lineTo(10, -13); ctx.lineTo(11, -6);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.strokeStyle = '#E17055';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-7, 0);
    ctx.quadraticCurveTo(-14, -6, -11, -12);
    ctx.stroke();
    ctx.beginPath(); ctx.arc(-11, -12, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2d3436';
    ctx.beginPath(); ctx.arc(5, -3, 1, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(8, -3, 1, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.ellipse(9, 0, 3, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  _drawDeer(ctx) {
    ctx.fillStyle = '#C09050';
    ctx.beginPath();
    ctx.ellipse(0, 2, 9, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(7, -3, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#8B6914';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(5, -7); ctx.lineTo(3, -14); ctx.moveTo(3, -11); ctx.lineTo(1, -13);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(9, -7); ctx.lineTo(11, -14); ctx.moveTo(11, -11); ctx.lineTo(13, -13);
    ctx.stroke();
    ctx.fillStyle = '#2d3436';
    ctx.beginPath(); ctx.arc(6, -4, 1, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(9, -4, 1, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#A07030';
    ctx.beginPath(); ctx.arc(-3, 0, 2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(2, 3, 1.5, 0, Math.PI * 2); ctx.fill();
  }

  _drawHedgehog(ctx) {
    ctx.fillStyle = '#7B6B4A';
    for (let a = -2.5; a < 1.2; a += 0.4) {
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 5, Math.sin(a) * 5);
      ctx.lineTo(Math.cos(a) * 12, Math.sin(a) * 12);
      ctx.lineTo(Math.cos(a + 0.3) * 5, Math.sin(a + 0.3) * 5);
      ctx.fill();
    }
    ctx.fillStyle = '#C09050';
    ctx.beginPath();
    ctx.ellipse(0, 1, 7, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#F0D9B5';
    ctx.beginPath();
    ctx.ellipse(5, 0, 4, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2d3436';
    ctx.beginPath(); ctx.arc(6.5, -1, 1, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(8.5, 1, 1, 0, Math.PI * 2); ctx.fill();
  }

  // Água com ondas senoidais melhoradas e gradiente de profundidade
  drawWater(cameraX, time) {
    const ctx = this.ctx;
    const wl = GAME_CONFIG.WATER_LEVEL;
    const ch = GAME_CONFIG.CANVAS_HEIGHT;
    const cw = GAME_CONFIG.CANVAS_WIDTH;

    // Gradiente de profundidade
    const waterGrad = ctx.createLinearGradient(0, wl, 0, ch);
    waterGrad.addColorStop(0, 'rgba(50, 140, 230, 0.5)');
    waterGrad.addColorStop(0.3, 'rgba(30, 100, 200, 0.6)');
    waterGrad.addColorStop(0.7, 'rgba(15, 60, 160, 0.75)');
    waterGrad.addColorStop(1, 'rgba(5, 30, 100, 0.85)');

    // Superfície ondulante principal
    ctx.fillStyle = waterGrad;
    ctx.beginPath();
    ctx.moveTo(0, ch);
    for (let x = 0; x <= cw; x += 3) {
      const worldX = x + cameraX;
      const wave1 = Math.sin(worldX * 0.02 + time * 2) * 5;
      const wave2 = Math.sin(worldX * 0.035 + time * 1.3) * 3;
      const wave3 = Math.sin(worldX * 0.05 + time * 3.5) * 1.5; // onda de alta frequência
      ctx.lineTo(x, wl + wave1 + wave2 + wave3);
    }
    ctx.lineTo(cw, ch);
    ctx.closePath();
    ctx.fill();

    // Espuma/foam na superfície
    ctx.strokeStyle = GAME_CONFIG.COLORS.waterFoam;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let x = 0; x <= cw; x += 3) {
      const worldX = x + cameraX;
      const wave1 = Math.sin(worldX * 0.02 + time * 2) * 5;
      const wave2 = Math.sin(worldX * 0.035 + time * 1.3) * 3;
      const wave3 = Math.sin(worldX * 0.05 + time * 3.5) * 1.5;
      if (x === 0) ctx.moveTo(x, wl + wave1 + wave2 + wave3 - 1);
      else ctx.lineTo(x, wl + wave1 + wave2 + wave3 - 1);
    }
    ctx.stroke();

    // Brilhos na superfície (shimmer)
    for (let x = 0; x <= cw; x += 30) {
      const worldX = x + cameraX;
      const wave = Math.sin(worldX * 0.02 + time * 2) * 5;
      const shimmer = Math.sin(worldX * 0.1 + time * 4) * 0.5 + 0.5;
      ctx.globalAlpha = shimmer * 0.35;
      ctx.fillStyle = 'rgba(180, 220, 255, 0.6)';
      ctx.beginPath();
      ctx.ellipse(x, wl + wave + 3, 10 + shimmer * 5, 1.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Bolhas ocasionais
    for (let i = 0; i < 5; i++) {
      const bx = ((time * 30 + i * 200 + cameraX * 0.5) % cw);
      const by = wl + 15 + Math.sin(time * 2 + i * 3) * 20;
      const bSize = 2 + Math.sin(time + i) * 1;
      ctx.fillStyle = 'rgba(180, 220, 255, 0.25)';
      ctx.beginPath();
      ctx.arc(bx, by, bSize, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Fauna marinha — MELHORADO: saltos parabólicos
  drawMarineFauna(fauna, cameraX, time) {
    const ctx = this.ctx;
    for (const f of fauna) {
      // Posição X com movimento
      let fx = f.x + Math.sin(time * 0.5 + f.phase) * 30 - cameraX;
      if (fx < -60 || fx > GAME_CONFIG.CANVAS_WIDTH + 60) continue;

      let fy;

      // Salto parabólico para peixes saltadores
      if (f.isJumper && f.jumpProgress >= 0) {
        // Trajetória parabólica: y = baseY - h * (4t - 4t²) onde t vai de 0 a 1
        const t = f.jumpProgress;
        const parabola = 4 * t - 4 * t * t; // Máximo em t=0.5
        fy = f.baseY - f.jumpHeight * parabola;
      } else {
        // Movimento senoidal normal (subaquático)
        fy = f.baseY + Math.sin(time * f.frequency + f.phase) * (f.amplitude * 0.3);
      }

      const isAboveWater = fy < GAME_CONFIG.WATER_LEVEL;

      // Rotação baseada na trajetória para peixes saltadores
      let rotation = 0;
      if (f.isJumper && f.jumpProgress >= 0) {
        const t = f.jumpProgress;
        rotation = Math.atan2(-(4 - 8 * t) * f.jumpHeight * 0.01, 1);
      }

      ctx.save();
      ctx.translate(fx, fy);
      if (rotation) ctx.rotate(rotation);
      ctx.fillStyle = f.color;

      if (f.isWhale) {
        // Baleia
        ctx.beginPath();
        ctx.ellipse(0, 0, f.size, f.size * 0.4, 0, 0, Math.PI * 2);
        ctx.fill();
        // Cauda
        ctx.beginPath();
        ctx.moveTo(-f.size, 0);
        ctx.lineTo(-f.size - 12, -8);
        ctx.lineTo(-f.size - 12, 8);
        ctx.closePath();
        ctx.fill();
        // Barriga clara
        ctx.fillStyle = 'rgba(200, 220, 240, 0.5)';
        ctx.beginPath();
        ctx.ellipse(f.size * 0.1, f.size * 0.15, f.size * 0.6, f.size * 0.2, 0, 0, Math.PI * 2);
        ctx.fill();
        // Olho
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(f.size * 0.5, -f.size * 0.1, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#000';
        ctx.beginPath();
        ctx.arc(f.size * 0.52, -f.size * 0.1, 1.2, 0, Math.PI * 2);
        ctx.fill();
        // Jato de água (quando acima da superfície)
        if (isAboveWater) {
          ctx.strokeStyle = 'rgba(100, 180, 255, 0.6)';
          ctx.lineWidth = 1.5;
          for (let j = 0; j < 3; j++) {
            const jx = f.size * 0.3 + (j - 1) * 4;
            const jh = 12 + Math.sin(time * 5 + j) * 4;
            ctx.beginPath();
            ctx.moveTo(jx, -f.size * 0.4);
            ctx.quadraticCurveTo(jx + (j - 1) * 3, -f.size * 0.4 - jh, jx + (j - 1) * 5, -f.size * 0.4 - jh + 3);
            ctx.stroke();
          }
        }
      } else {
        // Peixe
        ctx.beginPath();
        ctx.ellipse(0, 0, f.size, f.size * 0.5, 0, 0, Math.PI * 2);
        ctx.fill();
        // Cauda
        const tailWag = Math.sin(time * 6 + f.phase) * 0.3;
        ctx.save();
        ctx.rotate(tailWag);
        ctx.beginPath();
        ctx.moveTo(-f.size, 0);
        ctx.lineTo(-f.size - 6, -5);
        ctx.lineTo(-f.size - 6, 5);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
        // Barriga
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.beginPath();
        ctx.ellipse(0, f.size * 0.15, f.size * 0.6, f.size * 0.2, 0, 0, Math.PI * 2);
        ctx.fill();
        // Barbatana dorsal
        ctx.fillStyle = f.color;
        ctx.globalAlpha = 0.7;
        ctx.beginPath();
        ctx.moveTo(-f.size * 0.1, -f.size * 0.4);
        ctx.lineTo(f.size * 0.1, -f.size * 0.6);
        ctx.lineTo(f.size * 0.3, -f.size * 0.4);
        ctx.fill();
        ctx.globalAlpha = 1;
        // Olho
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(f.size * 0.4, -1, 1.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#000';
        ctx.beginPath();
        ctx.arc(f.size * 0.45, -1, 0.9, 0, Math.PI * 2);
        ctx.fill();

        // Respingo de água quando saltando e acima da água
        if (f.isJumper && isAboveWater && f.jumpProgress >= 0) {
          ctx.fillStyle = 'rgba(100, 180, 255, 0.4)';
          for (let d = 0; d < 4; d++) {
            const dropX = (d - 1.5) * 5;
            const dropY = f.size * 0.5 + Math.abs(d - 1.5) * 3;
            ctx.beginPath();
            ctx.ellipse(dropX, dropY, 1.5, 2.5, 0, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      ctx.restore();
    }
  }

  // Bandeira de chegada
  drawGoal(goalX, time) {
    const ctx = this.ctx;
    const gy = GAME_CONFIG.GROUND_Y - 20;
    const poleH = 100;

    // Mastro
    ctx.fillStyle = GAME_CONFIG.COLORS.flagPole;
    ctx.fillRect(goalX, gy - poleH, 4, poleH);

    // Bola no topo
    ctx.fillStyle = '#FFD700';
    ctx.beginPath();
    ctx.arc(goalX + 2, gy - poleH, 5, 0, Math.PI * 2);
    ctx.fill();

    // Bandeira ondulante
    ctx.fillStyle = GAME_CONFIG.COLORS.flagColor;
    ctx.beginPath();
    const waveOffset = Math.sin(time * 3) * 3;
    ctx.moveTo(goalX + 4, gy - poleH + 5);
    ctx.quadraticCurveTo(goalX + 25 + waveOffset, gy - poleH + 15, goalX + 4, gy - poleH + 30);
    ctx.lineTo(goalX + 4, gy - poleH + 5);
    ctx.fill();

    // Estrela na bandeira
    ctx.fillStyle = '#FFD700';
    ctx.font = '10px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('★', goalX + 14 + waveOffset * 0.5, gy - poleH + 21);

    // Brilho/partículas ao redor
    for (let i = 0; i < 4; i++) {
      const angle = time * 2 + i * Math.PI / 2;
      const px = goalX + 2 + Math.cos(angle) * 18;
      const py = gy - poleH + 20 + Math.sin(angle) * 18;
      ctx.fillStyle = `rgba(255, 215, 0, ${0.3 + Math.sin(time * 3 + i) * 0.2})`;
      ctx.beginPath();
      ctx.arc(px, py, 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

// ============================================================
// SEÇÃO 8 — PARTICLE SYSTEM (Efeitos Visuais)
// ============================================================
class Particle {
  constructor(x, y, color, size, vx, vy, life) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.size = size;
    this.vx = vx;
    this.vy = vy;
    this.life = life;
    this.maxLife = life;
  }

  update(dt) {
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    this.vy += 0.1 * dt;
    this.life -= dt;
    return this.life > 0;
  }

  draw(ctx) {
    const alpha = this.life / this.maxLife;
    ctx.globalAlpha = alpha;
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size * alpha, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

class ParticleSystem {
  constructor() {
    this.particles = [];
  }

  emit(x, y, count, colors) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1 + Math.random() * 3;
      this.particles.push(new Particle(
        x, y,
        colors[Math.floor(Math.random() * colors.length)],
        2 + Math.random() * 3,
        Math.cos(angle) * speed,
        Math.sin(angle) * speed - 2,
        30 + Math.random() * 30
      ));
    }
  }

  update(dt) {
    this.particles = this.particles.filter(p => p.update(dt));
  }

  draw(ctx) {
    for (const p of this.particles) {
      p.draw(ctx);
    }
  }
}

// ============================================================
// SEÇÃO 9 — AUDIO (Efeitos Sonoros Web Audio API)
// ============================================================
class AudioSystem {
  constructor() {
    this.ctx = null;
    this.enabled = false;
  }

  init() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.ctx = new AudioContext();
        this.enabled = true;
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playJump() {
    if (!this.enabled) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'square';
    osc.frequency.setValueAtTime(150, t);
    osc.frequency.exponentialRampToValueAtTime(300, t + 0.1);

    gain.gain.setValueAtTime(0.05, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.1);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(t);
    osc.stop(t + 0.1);
  }

  playBling() {
    if (!this.enabled) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, t);
    osc.frequency.setValueAtTime(659.25, t + 0.1);
    osc.frequency.setValueAtTime(783.99, t + 0.2);

    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.1, t + 0.05);
    gain.gain.setValueAtTime(0.1, t + 0.2);
    gain.gain.linearRampToValueAtTime(0, t + 0.4);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(t);
    osc.stop(t + 0.4);
  }
}

// ============================================================
// SEÇÃO MOBILE E CONTROLES TOUCH
// ============================================================
class MobileSupport {
  constructor() {
    this.isMobile = false;
    this._checkDevice();
  }

  _checkDevice() {
    // Usa media query nativa para detectar telas de toque (muito mais confiável que userAgent)
    const mql = window.matchMedia("(pointer: coarse)");
    this.isMobile = mql.matches;

    // Fallback pra telas pequenas
    if (!this.isMobile && window.innerWidth <= 768) {
      this.isMobile = true;
    }

    if (this.isMobile) {
      document.body.classList.add('is-touch-device');
      const touchControls = document.getElementById('touch-controls');
      if (touchControls) {
        touchControls.classList.add('mobile-active');
      }
    }
  }
}

class TouchControls {
  constructor(keysObject) {
    this.keys = keysObject;
    this.btnLeft = document.getElementById('touch-left');
    this.btnRight = document.getElementById('touch-right');
    this.btnJump = document.getElementById('touch-jump');
    this.btnAction = document.getElementById('touch-action');

    if (this.btnLeft && this.btnRight && this.btnJump && this.btnAction) {
      this._bindEvents();
    }
  }

  _bindEvents() {
    const bindButton = (btn, keyMap) => {
      const start = (e) => {
        e.preventDefault();
        btn.classList.add('pressed');
        keyMap.forEach(k => this.keys[k] = true);
      };

      const end = (e) => {
        e.preventDefault();
        btn.classList.remove('pressed');
        keyMap.forEach(k => this.keys[k] = false);
      };

      btn.addEventListener('touchstart', start, { passive: false });
      btn.addEventListener('touchend', end, { passive: false });
      btn.addEventListener('touchcancel', end, { passive: false });
    };

    bindButton(this.btnLeft, ['ArrowLeft']);
    bindButton(this.btnRight, ['ArrowRight']);
    bindButton(this.btnJump, ['ArrowUp']);
    // Botão de ação simula Enter E Espaço
    bindButton(this.btnAction, ['Enter', ' ']);
  }
}

// ============================================================
// SEÇÃO 10 — GAME (Motor Principal do Jogo)
// ============================================================
class Game {
  constructor() {
    // DOM
    this.canvas = document.getElementById('gameCanvas');
    this.ctx = this.canvas.getContext('2d');
    this.canvas.width = GAME_CONFIG.CANVAS_WIDTH;
    this.canvas.height = GAME_CONFIG.CANVAS_HEIGHT;

    // UI
    this.titleScreen = document.getElementById('title-screen');
    this.modalOverlay = document.getElementById('modal-overlay');
    this.modalTitle = document.getElementById('modal-title');
    this.modalBody = document.getElementById('modal-body');
    this.modalBtn = document.getElementById('modal-close-btn');
    this.victoryScreen = document.getElementById('victory-screen');
    this.hudAnimals = document.getElementById('hud-animals');
    this.hudSeeds = document.getElementById('hud-seeds');
    this.hudProgress = document.getElementById('hud-progress');
    this.progressBar = document.getElementById('progress-bar-fill');
    this.animalsList = document.getElementById('animals-collected-list');

    // Estado
    this.state = 'title'; // title, playing, paused, victory
    this.keys = {};
    this.time = 0;
    this.lastTimestamp = 0;
    this.seed = Date.now();

    // Instâncias
    this.player = new Player();
    this.camera = new Camera();
    this.renderer = new Renderer(this.ctx);
    this.particles = new ParticleSystem();
    this.audio = new AudioSystem();
    this.worldData = null;

    // Mobile & Intro
    this.mobileSupport = new MobileSupport();
    this.touchControls = new TouchControls(this.keys);
    this.introTimeouts = [];

    // Iniciar
    this._setupControls();
    this._setupUIEvents();
    this._resizeCanvas();
    window.addEventListener('resize', () => this._resizeCanvas());

    // Loop
    requestAnimationFrame((t) => this._gameLoop(t));
  }

  _setupControls() {
    window.addEventListener('keydown', (e) => {
      this.keys[e.key] = true;

      if (this.state === 'paused' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        this._closeModal();
      }

      if (this.state === 'title' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        this._startGame();
      }

      if (this.state === 'intro' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        this._skipIntro();
      }

      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys[e.key] = false;
    });
  }

  _setupUIEvents() {
    document.getElementById('title-start-btn').addEventListener('click', () => {
      this._startGame();
    });

    this.modalBtn.addEventListener('click', () => {
      this._closeModal();
    });

    document.getElementById('victory-play-again').addEventListener('click', () => {
      this._restartGame();
    });
    document.getElementById('victory-finish').addEventListener('click', () => {
      this._showTitle();
    });
  }

  _resizeCanvas() {
    const container = document.getElementById('game-container');
    const ratio = GAME_CONFIG.CANVAS_WIDTH / GAME_CONFIG.CANVAS_HEIGHT;
    let w = container.clientWidth;
    let h = container.clientHeight;

    if (w / h > ratio) {
      w = h * ratio;
    } else {
      h = w / ratio;
    }

    this.canvas.style.width = `${w}px`;
    this.canvas.style.height = `${h}px`;
  }

  _startGame() {
    if (this.state !== 'title') return;

    this.audio.init();

    // Verifica se já viu o prólogo
    const introShown = localStorage.getItem('kitty_adventure_intro_shown');
    if (!introShown) {
      this._showIntro();
    } else {
      this._startPlaying();
    }
  }

  _showIntro() {
    this.state = 'intro';
    this.titleScreen.classList.add('hidden');

    const introScreen = document.getElementById('intro-screen');
    const text1 = document.getElementById('intro-text-1');
    const text2 = document.getElementById('intro-text-2');
    const text3 = document.getElementById('intro-text-3');
    const skipBtn = document.querySelector('.intro-skip');

    text1.textContent = GAME_TEXTS.intro[0];
    text2.textContent = GAME_TEXTS.intro[1];
    text3.textContent = GAME_TEXTS.intro[2];

    introScreen.classList.add('active');

    // Função auxiliar para agendar exibição e animação
    const schedule = (callback, delay) => {
      const id = setTimeout(callback, delay);
      this.introTimeouts.push(id);
    };

    // Sequência de exibição
    schedule(() => skipBtn.classList.add('visible'), 2000);

    schedule(() => text1.classList.add('visible'), 500);
    schedule(() => { text1.classList.remove('visible'); text1.classList.add('hidden-up'); }, 5000);

    schedule(() => text2.classList.add('visible'), 6000);
    schedule(() => { text2.classList.remove('visible'); text2.classList.add('hidden-up'); }, 10500);

    schedule(() => text3.classList.add('visible'), 11500);
    schedule(() => { text3.classList.remove('visible'); text3.classList.add('hidden-up'); }, 16000);

    // Finaliza a intro
    schedule(() => {
      this._skipIntro();
    }, 17500);

    // Adiciona listener pro toque do botão de pular (mobile)
    const handleSkip = (e) => {
      if (this.state === 'intro') {
        e.preventDefault();
        this._skipIntro();
      }
    };
    skipBtn.addEventListener('touchstart', handleSkip, { passive: false });
    skipBtn.addEventListener('click', handleSkip);
    introScreen.addEventListener('click', handleSkip);
  }

  _skipIntro() {
    this.introTimeouts.forEach(clearTimeout);
    this.introTimeouts = [];

    localStorage.setItem('kitty_adventure_intro_shown', 'true');
    const introScreen = document.getElementById('intro-screen');
    introScreen.classList.remove('active');

    // Limpa estado para não poluir DOM
    setTimeout(() => {
      document.querySelectorAll('.intro-text').forEach(el => {
        el.classList.remove('visible', 'hidden-up');
      });
      document.querySelector('.intro-skip').classList.remove('visible');
    }, 1000);

    this._startPlaying();
  }

  _startPlaying() {
    this.seed = Date.now();
    this._initWorld();
    this.titleScreen.classList.add('hidden');
    this.state = 'playing';
  }

  _initWorld() {
    this.player.reset();
    this.particles = new ParticleSystem();
    const gen = new WorldGenerator(this.seed);
    this.worldData = gen.generate();
    this.time = 0;
    this.seeds = 0;
    this.wasActionPressed = false;
  }

  _restartGame() {
    this.seed = Date.now();
    this._initWorld();
    this.victoryScreen.classList.remove('active');
    this.state = 'playing';
  }

  _showTitle() {
    this.victoryScreen.classList.remove('active');
    this.titleScreen.classList.remove('hidden');
    this.state = 'title';
  }

  _openModal(messageIndex) {
    const msg = GAME_TEXTS.modalMessages[messageIndex];
    if (!msg) return;

    this.state = 'paused';
    this.modalTitle.textContent = msg.title;
    this.modalBody.textContent = msg.body;
    this.modalOverlay.classList.add('active');
  }

  _closeModal() {
    this.modalOverlay.classList.remove('active');
    this.state = 'playing';
  }

  _showVictory() {
    this.state = 'victory';

    const list = this.animalsList;
    list.innerHTML = '';

    const collected = this.player.collectedAnimals;
    if (collected.length === 0) {
      list.innerHTML = `<span class="empty-msg">${GAME_TEXTS.victory.noAnimals}</span>`;
    } else {
      const ul = document.createElement('ul');
      collected.forEach(type => {
        const li = document.createElement('li');
        li.textContent = GAME_TEXTS.animalNames[type] || type;
        ul.appendChild(li);
      });
      list.appendChild(ul);
    }

    document.getElementById('victory-title').textContent = GAME_TEXTS.victory.title;
    document.getElementById('victory-subtitle').textContent = GAME_TEXTS.victory.subtitle;
    document.getElementById('victory-animals-label').textContent = GAME_TEXTS.victory.animalsLabel;
    document.getElementById('victory-play-again').textContent = GAME_TEXTS.victory.playAgain;
    document.getElementById('victory-finish').textContent = GAME_TEXTS.victory.finish;

    this.victoryScreen.classList.add('active');
  }

  _updateHUD() {
    const animalCount = this.player.collectedAnimals.length;
    const progress = Math.min(100, Math.floor((this.player.x / GAME_CONFIG.WORLD_END) * 100));

    this.hudAnimals.textContent = GAME_TEXTS.hud.animals.replace('{count}', animalCount);
    if (this.hudSeeds) this.hudSeeds.textContent = GAME_TEXTS.hud.seeds.replace('{count}', this.seeds);
    this.hudProgress.textContent = GAME_TEXTS.hud.progress.replace('{percent}', progress);

    // Barra de progresso visual
    if (this.progressBar) {
      this.progressBar.style.width = `${progress}%`;
    }
  }

  // ---- GAME LOOP ----
  _gameLoop(timestamp) {
    const rawDt = timestamp - this.lastTimestamp;
    this.lastTimestamp = timestamp;
    const dt = Math.min(rawDt / (1000 / 60), 3);

    if (this.state === 'playing') {
      this.time += dt * 0.016667;
      this._update(dt);
    }

    this._render();
    requestAnimationFrame((t) => this._gameLoop(t));
  }

  _update(dt) {
    const wd = this.worldData;
    if (!wd) return;

    // Player
    this.player.update(this.keys, wd.platforms, dt, this.particles, this.audio);

    // Camera
    this.camera.update(this.player, dt);

    // Ação Especial (Plantar Árvore)
    if (this.keys['Enter'] || this.keys[' ']) {
      if (!this.wasActionPressed) {
        this._useSpecialAction();
        this.wasActionPressed = true;
      }
    } else {
      this.wasActionPressed = false;
    }

    // Animais — MELHORADO: patrulha procedural sobre plataformas
    for (const animal of wd.animals) {
      if (animal.collected) continue;
      animal.animFrame += 0.05 * dt;

      // Patrulha: mover na direção atual
      animal.x += animal.direction * animal.speed * dt;

      // Inverter direção ao chegar nas bordas da plataforma
      if (animal.x <= animal.patrolMinX) {
        animal.x = animal.patrolMinX;
        animal.direction = 1;
      } else if (animal.x >= animal.patrolMaxX) {
        animal.x = animal.patrolMaxX;
        animal.direction = -1;
      }

      // Colisão com jogador
      if (this.player.collidesWithEntity(animal)) {
        animal.collected = true;
        this.player.collectedAnimals.push(animal.type);
        this.audio.playBling();
        this.particles.emit(
          animal.x + animal.width / 2,
          animal.y + animal.height / 2,
          12,
          ['#FFD700', '#FF6B8A', '#74b9ff', '#55efc4']
        );
      }
    }

    // Fauna marinha — atualizar saltos parabólicos
    for (const f of wd.marineFauna) {
      if (f.isJumper) {
        f.jumpTimer += dt * 0.016667;
        if (f.jumpProgress >= 0) {
          // Em salto: avançar progresso
          f.jumpProgress += dt * 0.016667 / f.jumpDuration;
          if (f.jumpProgress >= 1) {
            f.jumpProgress = -1; // Terminou o salto
            f.jumpTimer = 0;
          }
        } else if (f.jumpTimer >= f.jumpInterval) {
          // Iniciar salto
          f.jumpProgress = 0;
        }
      }
    }

    // Itens — colisão com jogador
    for (const item of wd.items) {
      if (item.collected) continue;
      if (this.player.collidesWithEntity(item)) {
        item.collected = true;
        this.seeds++;
        this.audio.playBling();
        this.particles.emit(
          item.x + item.width / 2,
          item.y + item.height / 2,
          8,
          ['#FFD700', '#FFAA00', '#fff']
        );
        this._openModal(item.messageIndex);
      }
    }

    // Partículas
    this.particles.update(dt);

    // Queda na água → respawn
    if (this.player.y > GAME_CONFIG.WATER_LEVEL + 40) {
      this.player.x = 60;
      this.player.y = GAME_CONFIG.GROUND_Y - GAME_CONFIG.PLAYER_HEIGHT - 20;
      this.player.vy = 0;
      this.player.vx = 0;
    }

    // Vitória
    if (this.player.x >= GAME_CONFIG.WORLD_END - 80) {
      this._showVictory();
    }

    // HUD
    this._updateHUD();
  }

  _useSpecialAction() {
    if (this.seeds > 0) {
      this.seeds--;
      
      const feetY = this.player.y + this.player.height;

      // Plant Mega Tree
      this.worldData.trees.push({
        x: this.player.x,
        baseY: feetY,
        height: 180,
        crownRadius: 90
      });
      
      this.particles.emit(
        this.player.x + this.player.width / 2, 
        feetY - 50, 
        20, 
        ['#5DBE4A', '#7DD868']
      );
      this.audio.playBling();
      
      // Spawn Animals
      const numAnimals = Math.floor(Math.random() * 4) + 1;
      const animalTypes = Object.keys(GAME_TEXTS.animalNames);
      
      // Encontrar plataformas próximas
      const nearbyPlats = this.worldData.platforms.filter(p => 
        Math.abs(p.x - this.player.x) < 400
      );

      for (let i = 0; i < numAnimals; i++) {
        const type = animalTypes[Math.floor(Math.random() * animalTypes.length)];
        
        // Escolher uma plataforma próxima aleatória (ou fallback)
        let plat = nearbyPlats.length > 0 
          ? nearbyPlats[Math.floor(Math.random() * nearbyPlats.length)] 
          : { x: this.player.x - 50, y: feetY, width: 100 };
          
        const animalWidth = 20;
        const startX = plat.x + Math.random() * Math.max(0, plat.width - animalWidth);
        
        this.worldData.animals.push({
          x: startX,
          y: plat.y - 24,
          width: animalWidth,
          height: 20,
          type: type,
          collected: false,
          direction: Math.random() > 0.5 ? 1 : -1,
          speed: Math.random() * 0.6 + 0.4,
          patrolMinX: plat.x,
          patrolMaxX: plat.x + plat.width - animalWidth,
          animFrame: 0,
          startX: startX,
          moveRange: 0
        });
      }
    }
  }

  _render() {
    const ctx = this.ctx;
    const wd = this.worldData;
    const r = this.renderer;
    const time = this.time;

    // Limpar
    ctx.clearRect(0, 0, GAME_CONFIG.CANVAS_WIDTH, GAME_CONFIG.CANVAS_HEIGHT);

    if (this.state === 'title') {
      r.drawSky();
      return;
    }

    if (!wd) return;

    const camX = this.camera.x;

    // === CAMADA 1: Céu (fixo) ===
    r.drawSky();

    // === CAMADA 2: Montanhas distantes (parallax muito lento) ===
    r.drawMountains(wd.mountains, camX);

    // === CAMADA 3: Nuvens distantes (parallax lento) ===
    r.drawClouds(wd.clouds, camX);

    // === CAMADA 4: Árvores distantes (parallax) ===
    r.drawParallaxTrees(wd.farTrees, camX, GAME_CONFIG.PARALLAX.farTrees);

    // === CAMADA 5: Fauna voadora (pássaros/borboletas no céu) ===
    r.drawFlyingFauna(wd.flyingFauna, camX, time);

    // === CAMADA 6: Árvores intermediárias (parallax) ===
    r.drawParallaxTrees(wd.midTrees, camX, GAME_CONFIG.PARALLAX.midTrees);

    // === CAMADA 7+: Objetos do mundo (acompanham câmera 100%) ===
    ctx.save();
    this.camera.applyTransform(ctx);

    // Árvores em plataformas
    for (const tree of wd.trees) {
      if (this.camera.isVisible(tree.x - 40, 80)) {
        r.drawTree(tree, time);
      }
    }

    // Plataformas
    for (const plat of wd.platforms) {
      if (this.camera.isVisible(plat.x, plat.width)) {
        r.drawPlatform(plat, time);
      }
    }

    // Itens
    for (const item of wd.items) {
      if (!item.collected && this.camera.isVisible(item.x, item.width)) {
        r.drawItem(item, time);
      }
    }

    // Animais
    for (const animal of wd.animals) {
      if (!animal.collected && this.camera.isVisible(animal.x - 15, animal.width + 30)) {
        r.drawAnimal(animal, time);
      }
    }

    // Bandeira de chegada
    if (this.camera.isVisible(wd.goalX - 20, 60)) {
      r.drawGoal(wd.goalX, time);
    }

    // Jogador
    this.player.draw(ctx);

    // Partículas
    this.particles.draw(ctx);

    ctx.restore();

    // === CAMADA FINAL: Água (sem câmera) ===
    r.drawWater(camX, time);

    // Fauna marinha
    r.drawMarineFauna(wd.marineFauna, camX, time);
  }
}

// ============================================================
// SEÇÃO 11 — INICIALIZAÇÃO
// ============================================================
window.addEventListener('DOMContentLoaded', () => {
  const game = new Game();
});

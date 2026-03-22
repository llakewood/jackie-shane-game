// ═══════════════════════════════════════════════════════
// ANY OTHER WAY — The Jackie Shane Story
// A Phaser 3 storytelling game based on the NFB
// documentary by Mabbott & Rosenberg-Lee
// ═══════════════════════════════════════════════════════

const GAME_W = 800;
const GAME_H = 600;

// Palette — neon-lit nightclub warmth meets Nashville soul
const C = {
  bg:         0x08060E,
  bgWarm:     0x120E1A,
  panel:      0x140F1C,
  panelLight: 0x1E1828,
  stage:      0x1A1028,
  spotlight:  0xF0D870,
  neon:       0xE850A0,
  neonSoft:   0xD4A0C8,
  gold:       0xD4A850,
  goldDim:    0x9A7830,
  skin:       0xC08A58,
  skinLight:  0xD4A068,
  dress:      0xD82860,
  dressAlt:   0x6020C0,
  drumBrown:  0x8A5A2A,
  wood:       0x5A3820,
  brick:      0x7A3828,
  brickDark:  0x4A2018,
  sky:        0x182848,
  skyNight:   0x0A0818,
  nashville:  0xC89868,
  toronto:    0x5888C0,
  vinyl:      0x1A1A1A,
  text:       0xE8DCD0,
  textMuted:  0x9888A8,
  textDim:    0x6A5878,
  accent:     0xE850A0,
  crowd:      0x483858,
};

const FONT_DISPLAY = "'Playfair Display', Georgia, 'Times New Roman', serif";
const FONT_BODY = "'Source Serif 4', Georgia, serif";

// ── Shared UI ──
function createHUD(scene, text) {
  const bar = scene.add.graphics();
  bar.fillStyle(0x000000, 0.6);
  bar.fillRect(0, 0, GAME_W, 54);
  bar.setDepth(100);

  const label = scene.add.text(GAME_W / 2, 27, text, {
    fontSize: '15px', fontFamily: FONT_BODY,
    color: '#e8dcd0', letterSpacing: 1
  }).setOrigin(0.5).setDepth(101);

  return { bar, label };
}

function createQuoteBar(scene) {
  const bar = scene.add.graphics();
  bar.fillStyle(0x000000, 0.5);
  bar.fillRect(0, GAME_H - 48, GAME_W, 48);
  bar.setDepth(100);

  const label = scene.add.text(GAME_W / 2, GAME_H - 24, '', {
    fontSize: '12px', fontFamily: FONT_BODY,
    color: '#9888a8', fontStyle: 'italic', align: 'center'
  }).setOrigin(0.5).setDepth(101);

  return { bar, label };
}

function spawnAmbient(scene, cfg = {}) {
  const {
    count = 15, color = 0xE850A0, minY = 0, maxY = GAME_H,
    minX = 0, maxX = GAME_W, alpha = 0.12, speed = 3000
  } = cfg;
  for (let i = 0; i < count; i++) {
    const p = scene.add.image(
      Phaser.Math.Between(minX, maxX),
      Phaser.Math.Between(minY, maxY),
      'particle'
    ).setScale(Phaser.Math.FloatBetween(0.5, 1.5))
      .setTint(color).setAlpha(0).setDepth(50);
    scene.tweens.add({
      targets: p,
      alpha: { from: 0, to: Phaser.Math.FloatBetween(alpha * 0.3, alpha) },
      y: p.y - Phaser.Math.Between(30, 100),
      x: p.x + Phaser.Math.Between(-15, 15),
      duration: Phaser.Math.Between(speed * 0.7, speed * 1.3),
      delay: Phaser.Math.Between(0, speed),
      repeat: -1, yoyo: true, ease: 'Sine.easeInOut'
    });
  }
}

function drawStars(g, count, maxY) {
  for (let i = 0; i < count; i++) {
    g.fillStyle(0xFFFFFF, 0.1 + Math.random() * 0.4);
    g.fillCircle(
      Phaser.Math.Between(10, GAME_W - 10),
      Phaser.Math.Between(5, maxY),
      Math.random() < 0.1 ? 1.5 : 1
    );
  }
}

// ═══════════════════════════════════════════════════════
// BOOT SCENE
// ═══════════════════════════════════════════════════════
class BootScene extends Phaser.Scene {
  constructor() { super('Boot'); }

  create() {
    this.generateTextures();
    const loader = document.getElementById('loader');
    if (loader) {
      loader.classList.add('hidden');
      setTimeout(() => loader.remove(), 1000);
    }
    this.scene.start('Title');
  }

  generateTextures() {
    const g = this.make.graphics({ add: false });

    // Particle
    g.clear();
    g.fillStyle(0xFFFFFF);
    g.fillCircle(2, 2, 2);
    g.generateTexture('particle', 4, 4);

    // Glow particle
    g.clear();
    g.fillStyle(0xFFFFFF, 0.5);
    g.fillCircle(8, 8, 8);
    g.fillStyle(0xFFFFFF, 0.25);
    g.fillCircle(8, 8, 5);
    g.generateTexture('glow', 16, 16);

    // Drum (top-down snare)
    g.clear();
    g.fillStyle(0x8A5A2A);
    g.fillCircle(20, 20, 18);
    g.fillStyle(0xC8A868);
    g.fillCircle(20, 20, 14);
    g.fillStyle(0xD8C088);
    g.fillCircle(20, 20, 10);
    g.lineStyle(2, 0x8A5A2A);
    g.strokeCircle(20, 20, 14);
    // Drum wire
    g.lineStyle(1, 0x9A7A4A);
    g.lineBetween(8, 12, 32, 28);
    g.lineBetween(8, 28, 32, 12);
    g.generateTexture('drum', 40, 40);

    // Drumstick
    g.clear();
    g.fillStyle(0xC8A868);
    g.fillRoundedRect(2, 0, 4, 28, 2);
    g.fillStyle(0xD8B878);
    g.fillCircle(4, 28, 3);
    g.generateTexture('drumstick', 8, 32);

    // Piano key (white)
    g.clear();
    g.fillStyle(0xF0E8D8);
    g.fillRoundedRect(0, 0, 16, 48, 2);
    g.lineStyle(1, 0xC0B8A0);
    g.strokeRoundedRect(0, 0, 16, 48, 2);
    g.generateTexture('key-white', 16, 48);

    // Piano key (black)
    g.clear();
    g.fillStyle(0x1A1A1A);
    g.fillRoundedRect(0, 0, 10, 30, 2);
    g.generateTexture('key-black', 10, 30);

    // Microphone
    g.clear();
    g.fillStyle(0xA0A0A0);
    g.fillCircle(8, 8, 7);
    g.fillStyle(0x808080);
    g.fillRect(6, 14, 4, 20);
    g.fillStyle(0x606060);
    g.fillCircle(8, 34, 5);
    // Mesh lines on mic head
    g.lineStyle(1, 0x888888);
    g.lineBetween(3, 5, 13, 5);
    g.lineBetween(3, 8, 13, 8);
    g.lineBetween(3, 11, 13, 11);
    g.generateTexture('microphone', 16, 40);

    // Vinyl record
    g.clear();
    g.fillStyle(0x1A1A1A);
    g.fillCircle(24, 24, 22);
    g.fillStyle(0x0A0A0A);
    g.fillCircle(24, 24, 18);
    // Grooves
    g.lineStyle(0.5, 0x2A2A2A);
    g.strokeCircle(24, 24, 16);
    g.strokeCircle(24, 24, 13);
    g.strokeCircle(24, 24, 10);
    // Label
    g.fillStyle(0xD82860);
    g.fillCircle(24, 24, 6);
    g.fillStyle(0xE84878);
    g.fillCircle(24, 24, 2);
    g.generateTexture('vinyl', 48, 48);

    // Dress (simple A-line silhouette)
    g.clear();
    g.fillStyle(0xD82860);
    // Bodice
    g.fillTriangle(16, 8, 10, 24, 22, 24);
    // Skirt
    g.fillTriangle(10, 24, 0, 50, 32, 50);
    g.fillTriangle(22, 24, 0, 50, 32, 50);
    // Neckline
    g.fillStyle(0xE84878);
    g.fillCircle(16, 8, 3);
    g.generateTexture('dress', 32, 52);

    // Lipstick
    g.clear();
    g.fillStyle(0xD82860);
    g.fillRoundedRect(4, 0, 8, 14, 3);
    g.fillStyle(0x808080);
    g.fillRect(4, 14, 8, 16);
    g.fillStyle(0x606060);
    g.fillRect(4, 28, 8, 4);
    g.generateTexture('lipstick', 16, 32);

    // High heels
    g.clear();
    g.fillStyle(0xD82860);
    g.fillEllipse(12, 6, 16, 8);
    g.fillStyle(0xC02050);
    g.fillRect(14, 6, 3, 14);
    g.fillRect(12, 18, 7, 3);
    g.generateTexture('heels', 24, 22);

    // Star (for crowd energy / success)
    g.clear();
    g.fillStyle(0xF0D870);
    const cx = 12, cy = 12, or2 = 11, ir = 5;
    for (let i = 0; i < 5; i++) {
      const a1 = (Math.PI * 2 / 5) * i - Math.PI / 2;
      const a2 = a1 + Math.PI / 5;
      g.fillTriangle(
        cx + Math.cos(a1) * or2, cy + Math.sin(a1) * or2,
        cx + Math.cos(a2) * ir, cy + Math.sin(a2) * ir,
        cx + Math.cos(a1 + Math.PI * 2 / 5) * or2, cy + Math.sin(a1 + Math.PI * 2 / 5) * or2
      );
    }
    g.fillCircle(cx, cy, ir);
    g.generateTexture('star', 24, 24);

    // Heart
    g.clear();
    g.fillStyle(0xE850A0);
    g.fillCircle(7, 6, 6);
    g.fillCircle(17, 6, 6);
    g.fillTriangle(1, 8, 12, 22, 23, 8);
    g.generateTexture('heart', 24, 24);

    // Person silhouette (crowd member)
    g.clear();
    g.fillStyle(0x483858);
    g.fillCircle(8, 6, 5);
    g.fillRoundedRect(3, 10, 10, 16, 3);
    g.generateTexture('person', 16, 28);

    // Suitcase
    g.clear();
    g.fillStyle(0x6A4828);
    g.fillRoundedRect(2, 6, 28, 20, 4);
    g.fillStyle(0x7A5838);
    g.fillRoundedRect(4, 8, 24, 16, 3);
    g.lineStyle(1, 0x5A3818);
    g.lineBetween(4, 16, 28, 16);
    // Handle
    g.fillStyle(0x5A3818);
    g.fillRoundedRect(11, 2, 10, 5, 2);
    // Clasps
    g.fillStyle(0xC0A060);
    g.fillRect(10, 14, 3, 4);
    g.fillRect(19, 14, 3, 4);
    g.generateTexture('suitcase', 32, 28);

    // Photo frame
    g.clear();
    g.fillStyle(0x8A6A30);
    g.fillRoundedRect(0, 0, 32, 36, 3);
    g.fillStyle(0x2A2028);
    g.fillRect(3, 3, 26, 30);
    g.generateTexture('photo-frame', 32, 36);

    // Neon sign piece
    g.clear();
    g.fillStyle(0xE850A0, 0.8);
    g.fillRoundedRect(0, 0, 40, 14, 4);
    g.fillStyle(0xE850A0, 0.3);
    g.fillRoundedRect(-2, -2, 44, 18, 6);
    g.generateTexture('neon-bar', 44, 18);

    // Trumpet
    g.clear();
    g.fillStyle(0xD4A850);
    g.fillRect(4, 10, 24, 4);
    g.fillStyle(0xC09840);
    g.fillTriangle(28, 4, 28, 20, 38, 12);
    // Valves
    g.fillStyle(0xB08830);
    g.fillCircle(12, 8, 2);
    g.fillCircle(18, 8, 2);
    g.fillCircle(24, 8, 2);
    g.generateTexture('trumpet', 40, 24);

    g.destroy();
  }
}

// ═══════════════════════════════════════════════════════
// TITLE SCENE
// ═══════════════════════════════════════════════════════
class TitleScene extends Phaser.Scene {
  constructor() { super('Title'); }

  create() {
    this.cameras.main.setBackgroundColor(C.bg);
    this.cameras.main.fadeIn(1500, 8, 6, 14);

    // Deep gradient bg
    const bg = this.add.graphics();
    bg.fillGradientStyle(0x08060E, 0x08060E, 0x140F1C, 0x140F1C);
    bg.fillRect(0, 0, GAME_W, GAME_H);

    // Subtle noise
    for (let i = 0; i < 50; i++) {
      bg.fillStyle(0xFFFFFF, Math.random() * 0.015);
      bg.fillCircle(Phaser.Math.Between(0, GAME_W), Phaser.Math.Between(0, GAME_H), Phaser.Math.Between(1, 3));
    }

    // Spotlight glow from above
    const glow = this.add.graphics();
    glow.fillStyle(0xF0D870, 0.03);
    glow.fillCircle(GAME_W / 2, GAME_H * 0.35, 250);
    glow.fillStyle(0xE850A0, 0.025);
    glow.fillCircle(GAME_W / 2, GAME_H * 0.35, 160);

    // Floating motes
    spawnAmbient(this, {
      count: 15, color: 0xE850A0, minY: GAME_H * 0.1,
      maxY: GAME_H * 0.7, alpha: 0.15, speed: 3000
    });

    // Vinyl record — slow spin
    const vinyl = this.add.image(GAME_W / 2, GAME_H * 0.55, 'vinyl')
      .setScale(3.5).setAlpha(0.2);
    this.tweens.add({
      targets: vinyl, angle: 360,
      duration: 12000, repeat: -1, ease: 'Linear'
    });

    // Decorative line
    const line = this.add.graphics();
    line.lineStyle(1, 0xE850A0, 0.25);
    line.lineBetween(GAME_W * 0.2, GAME_H * 0.40, GAME_W * 0.8, GAME_H * 0.40);

    // Title — staggered
    const titleText = this.add.text(GAME_W / 2, GAME_H * 0.16, 'ANY OTHER WAY', {
      fontSize: '50px', fontFamily: FONT_DISPLAY,
      color: '#d4a0c8', fontStyle: 'bold', letterSpacing: 6
    }).setOrigin(0.5).setAlpha(0);

    const subtitleText = this.add.text(GAME_W / 2, GAME_H * 0.30, 'The Jackie Shane Story', {
      fontSize: '18px', fontFamily: FONT_BODY,
      color: '#9888a8', fontStyle: 'italic', letterSpacing: 2
    }).setOrigin(0.5).setAlpha(0);

    const quoteText = this.add.text(GAME_W / 2, GAME_H * 0.48, '"When you walk out onstage, I\'m the show."', {
      fontSize: '14px', fontFamily: FONT_BODY,
      color: '#6a5878', fontStyle: 'italic'
    }).setOrigin(0.5).setAlpha(0);

    this.tweens.add({ targets: titleText, alpha: 1, y: GAME_H * 0.18, duration: 1200, delay: 500, ease: 'Quad.easeOut' });
    this.tweens.add({ targets: subtitleText, alpha: 1, duration: 1000, delay: 1400, ease: 'Quad.easeOut' });
    this.tweens.add({ targets: quoteText, alpha: 1, duration: 800, delay: 2200, ease: 'Quad.easeOut' });

    const startText = this.add.text(GAME_W / 2, GAME_H * 0.84, 'CLICK TO BEGIN', {
      fontSize: '11px', fontFamily: FONT_BODY,
      color: '#6a5878', letterSpacing: 4
    }).setOrigin(0.5).setAlpha(0);

    this.tweens.add({
      targets: startText, alpha: 0.7, duration: 800, delay: 3200,
      onComplete: () => {
        this.tweens.add({ targets: startText, alpha: 0.2, duration: 1500, yoyo: true, repeat: -1 });
      }
    });

    this.add.text(GAME_W / 2, GAME_H * 0.94, 'Based on the NFB documentary by Mabbott & Rosenberg-Lee', {
      fontSize: '9px', fontFamily: FONT_BODY, color: '#3a2848', letterSpacing: 1
    }).setOrigin(0.5).setAlpha(0.6);

    this.time.delayedCall(2200, () => {
      this.input.once('pointerdown', () => {
        this.cameras.main.fadeOut(1000, 8, 6, 14);
        this.time.delayedCall(1000, () => this.scene.start('Narrative', {
          lines: [
            '"I was born, but never lived."',
            'Jackie Shane wrote those words in a handwritten autobiography\nfound after her death.',
            'But that\'s not the whole story.',
            'Because Jackie Shane lived more boldly, more brightly,\nmore truthfully than almost anyone.',
            'This is the story of a girl from Nashville\nwho became Toronto\'s greatest soul singer.',
            'And then, one day, simply walked away.',
            'Let\'s start at the beginning.',
          ],
          nextScene: 'Level1_Intro'
        }));
      });
    });
  }
}

// ═══════════════════════════════════════════════════════
// NARRATIVE SCENE — Cinematic letterbox
// ═══════════════════════════════════════════════════════
class NarrativeScene extends Phaser.Scene {
  constructor() { super('Narrative'); }

  create(data) {
    this.cameras.main.setBackgroundColor(C.bg);
    this.cameras.main.fadeIn(800, 8, 6, 14);

    const lines = data.lines || [];
    const nextScene = data.nextScene || 'Title';
    const nextData = data.nextData || {};
    let lineIndex = 0;

    const bg = this.add.graphics();
    bg.fillGradientStyle(0x08060E, 0x08060E, 0x100C18, 0x100C18);
    bg.fillRect(0, 0, GAME_W, GAME_H);

    // Letterbox
    const lbH = 60;
    const topBar = this.add.graphics();
    topBar.fillStyle(0x000000, 0.8);
    topBar.fillRect(0, 0, GAME_W, lbH);
    topBar.setDepth(90);

    const botBar = this.add.graphics();
    botBar.fillStyle(0x000000, 0.8);
    botBar.fillRect(0, GAME_H - lbH, GAME_W, lbH);
    botBar.setDepth(90);

    // Deco lines
    const deco = this.add.graphics();
    deco.lineStyle(1, 0xE850A0, 0.12);
    deco.lineBetween(120, lbH + 18, GAME_W - 120, lbH + 18);
    deco.lineBetween(120, GAME_H - lbH - 18, GAME_W - 120, GAME_H - lbH - 18);

    const textObj = this.add.text(GAME_W / 2, GAME_H / 2, '', {
      fontSize: '18px', fontFamily: FONT_BODY,
      color: '#e8d8d0', align: 'center',
      wordWrap: { width: 520 }, lineSpacing: 10
    }).setOrigin(0.5).setAlpha(0);

    const promptText = this.add.text(GAME_W / 2, GAME_H - lbH / 2, '', {
      fontSize: '10px', fontFamily: FONT_BODY,
      color: '#5a4868', letterSpacing: 2
    }).setOrigin(0.5).setDepth(91);

    // Progress dots
    const dotsY = lbH / 2;
    const dotSpace = 8;
    const dotsX0 = GAME_W / 2 - ((lines.length - 1) * dotSpace) / 2;
    const dots = [];
    for (let i = 0; i < lines.length; i++) {
      const d = this.add.graphics();
      d.fillStyle(0xE850A0, 0.15);
      d.fillCircle(dotsX0 + i * dotSpace, dotsY, 2);
      d.setDepth(91);
      dots.push(d);
    }

    const highlightDot = (idx) => {
      dots.forEach((d, i) => {
        d.clear();
        d.fillStyle(0xE850A0, i <= idx ? 0.6 : 0.15);
        d.fillCircle(dotsX0 + i * dotSpace, dotsY, i === idx ? 2.5 : 2);
      });
    };

    const showLine = () => {
      if (lineIndex >= lines.length) {
        this.cameras.main.fadeOut(800, 8, 6, 14);
        this.time.delayedCall(800, () => this.scene.start(nextScene, nextData));
        return;
      }
      highlightDot(lineIndex);
      textObj.setText(lines[lineIndex]);
      textObj.setAlpha(0);
      textObj.y = GAME_H / 2 + 8;
      this.tweens.add({
        targets: textObj, alpha: 1, y: GAME_H / 2,
        duration: 600, ease: 'Quad.easeOut'
      });
      promptText.setText(lineIndex < lines.length - 1 ? 'click to continue' : 'click to begin');
      lineIndex++;
    };

    showLine();
    this.input.on('pointerdown', showLine);
  }
}

// ═══════════════════════════════════════════════════════
// LEVEL 1 INTRO
// ═══════════════════════════════════════════════════════
class Level1IntroScene extends Phaser.Scene {
  constructor() { super('Level1_Intro'); }
  create() {
    this.scene.start('Narrative', {
      lines: [
        'Chapter One: Nashville, 1940s\u20131950s',
        'Jackie Shane was born May 15, 1940,\nin Nashville, Tennessee.',
        'She knew she was different from the start.',
        'Her aunt and grandmother accepted her.\nThey let Jackie be Jackie.',
        'She studied Mae West \u2014\nthe glamour, the posture, the attitude.',
        '"Jackie, you\'re beautiful, exciting, you\'re talented.\nYou\'ll never become who you could become here.\nGet out of Nashville, Tennessee."',
        '\u2014 Joe Tex',
        'But before she left, she found her rhythm.',
      ],
      nextScene: 'Level1'
    });
  }
}

// ═══════════════════════════════════════════════════════
// LEVEL 1 — NASHVILLE: FIND YOUR VOICE
// Tap drums to learn rhythm, then dress Jackie
// ═══════════════════════════════════════════════════════
class Level1Scene extends Phaser.Scene {
  constructor() { super('Level1'); }

  create() {
    this.cameras.main.fadeIn(800);

    // Nashville night sky
    const bg = this.add.graphics();
    bg.fillGradientStyle(0x182040, 0x182040, 0x281828, 0x281828);
    bg.fillRect(0, 0, GAME_W, GAME_H * 0.5);
    drawStars(bg, 20, GAME_H * 0.35);

    // Nashville buildings silhouette
    bg.fillStyle(0x1A1018);
    const buildings = [
      [0, 180, 80, 120], [80, 200, 60, 100], [140, 160, 100, 140],
      [240, 190, 70, 110], [310, 170, 90, 130], [400, 200, 80, 100],
      [480, 150, 60, 150], [540, 180, 100, 120], [640, 160, 80, 140],
      [720, 190, 80, 110]
    ];
    buildings.forEach(b => bg.fillRect(b[0], b[1], b[2], b[3]));

    // Ground
    bg.fillStyle(0x1A1018);
    bg.fillRect(0, GAME_H * 0.5, GAME_W, GAME_H * 0.5);

    // New Era Club interior feel
    bg.fillStyle(0x201828, 0.9);
    bg.fillRoundedRect(50, GAME_H * 0.35, GAME_W - 100, GAME_H * 0.55, 8);
    bg.lineStyle(1, 0xE850A0, 0.2);
    bg.strokeRoundedRect(50, GAME_H * 0.35, GAME_W - 100, GAME_H * 0.55, 8);

    // Club name
    this.add.text(GAME_W / 2, GAME_H * 0.38, 'THE NEW ERA CLUB', {
      fontSize: '12px', fontFamily: FONT_DISPLAY,
      color: '#e850a0', letterSpacing: 4
    }).setOrigin(0.5).setAlpha(0.6);

    // HUD
    const hud = createHUD(this, 'Tap the drums to find Jackie\'s rhythm');
    this.instructionLabel = hud.label;

    // ── Phase 1: Drum rhythm game ──
    this.phase = 1;
    this.drumHits = 0;
    this.drumTarget = 8;

    // Drum kit layout
    const drumPositions = [
      { x: 300, y: GAME_H * 0.58, label: 'Snare' },
      { x: 420, y: GAME_H * 0.55, label: 'Hi-hat' },
      { x: 500, y: GAME_H * 0.60, label: 'Tom' },
      { x: 360, y: GAME_H * 0.68, label: 'Kick' },
    ];

    this.drums = [];
    drumPositions.forEach((pos, i) => {
      const drum = this.add.image(pos.x, pos.y, 'drum')
        .setScale(1.8 + (i === 3 ? 0.4 : 0))
        .setInteractive({ cursor: 'pointer' });

      this.add.text(pos.x, pos.y + 22, pos.label, {
        fontSize: '9px', fontFamily: FONT_BODY, color: '#7a6a5a'
      }).setOrigin(0.5);

      drum.on('pointerdown', () => this.hitDrum(drum, i));
      this.drums.push(drum);
    });

    // Drumsticks visual
    this.add.image(240, GAME_H * 0.52, 'drumstick').setScale(2).setAngle(-30).setAlpha(0.5);
    this.add.image(550, GAME_H * 0.52, 'drumstick').setScale(2).setAngle(30).setAlpha(0.5).setFlipX(true);

    // Progress
    this.rhythmText = this.add.text(GAME_W / 2, GAME_H * 0.82, '', {
      fontSize: '13px', fontFamily: FONT_BODY, color: '#d4a0c8'
    }).setOrigin(0.5);
    this.updateRhythm();
  }

  updateRhythm() {
    const filled = '\u2B24 '.repeat(this.drumHits);
    const empty = '\u25CB '.repeat(this.drumTarget - this.drumHits);
    this.rhythmText.setText(filled + empty);
  }

  hitDrum(drum, index) {
    if (this.phase !== 1) return;
    this.drumHits++;

    // Visual hit
    this.tweens.add({
      targets: drum, scaleX: drum.scaleX * 1.15, scaleY: drum.scaleY * 1.15,
      duration: 80, yoyo: true
    });

    // Burst
    const colors = [0xF0D870, 0xE850A0, 0xD4A850, 0xD4A0C8];
    for (let i = 0; i < 4; i++) {
      const p = this.add.image(drum.x, drum.y, 'particle')
        .setScale(2).setTint(colors[index]);
      this.tweens.add({
        targets: p,
        x: drum.x + Phaser.Math.Between(-25, 25),
        y: drum.y + Phaser.Math.Between(-30, -50),
        alpha: 0, duration: 400, delay: i * 30,
        onComplete: () => p.destroy()
      });
    }

    this.updateRhythm();

    if (this.drumHits >= this.drumTarget) {
      this.phase = 0;
      this.time.delayedCall(800, () => this.startDressingPhase());
    }
  }

  startDressingPhase() {
    this.phase = 2;

    // Clear drums
    this.drums.forEach(d => d.disableInteractive().setAlpha(0.15));
    this.rhythmText.setVisible(false);

    this.instructionLabel.setText('Now dress Jackie for the stage');

    // Jackie silhouette (center)
    const jackieX = GAME_W / 2;
    const jackieY = GAME_H * 0.58;

    // Simple figure
    const jackie = this.add.graphics();
    jackie.fillStyle(0xC08A58);
    jackie.fillCircle(jackieX, jackieY - 40, 16); // head
    jackie.fillStyle(0x483858);
    jackie.fillRoundedRect(jackieX - 14, jackieY - 22, 28, 45, 6); // body
    jackie.fillStyle(0xC08A58);
    jackie.fillRect(jackieX - 4, jackieY + 23, 8, 18); // legs
    this.jackie = jackie;

    // Items to dress
    this.itemsApplied = 0;
    this.itemsNeeded = 3;

    const items = [
      { key: 'dress', x: 160, y: GAME_H * 0.55, label: 'Dress', target: 'body' },
      { key: 'lipstick', x: 160, y: GAME_H * 0.68, label: 'Lipstick', target: 'face' },
      { key: 'heels', x: 160, y: GAME_H * 0.78, label: 'Heels', target: 'feet' },
    ];

    items.forEach((item) => {
      const img = this.add.image(item.x, item.y, item.key)
        .setScale(2).setInteractive({ draggable: true, cursor: 'pointer' }).setAlpha(0);

      const label = this.add.text(item.x + 24, item.y, item.label, {
        fontSize: '11px', fontFamily: FONT_BODY, color: '#9888a8'
      }).setOrigin(0, 0.5).setAlpha(0);

      this.tweens.add({ targets: [img, label], alpha: 1, duration: 400 });

      img.origX = item.x;
      img.origY = item.y;

      img.on('drag', (p, x, y) => { img.x = x; img.y = y; });

      img.on('dragend', () => {
        const dist = Phaser.Math.Distance.Between(img.x, img.y, jackieX, jackieY);
        if (dist < 60) {
          img.disableInteractive();
          this.tweens.add({
            targets: img, x: jackieX, y: jackieY, alpha: 0, scaleX: 0.5, scaleY: 0.5,
            duration: 400,
            onComplete: () => {
              img.destroy();
              this.itemsApplied++;
              this.applyItem(item.target, jackieX, jackieY);

              if (this.itemsApplied >= this.itemsNeeded) {
                this.time.delayedCall(1000, () => this.levelComplete());
              }
            }
          });
        } else {
          img.x = img.origX;
          img.y = img.origY;
        }
      });
    });
  }

  applyItem(type, jx, jy) {
    // Sparkle burst
    for (let i = 0; i < 8; i++) {
      const p = this.add.image(jx, jy, 'particle')
        .setScale(2).setTint(0xE850A0);
      this.tweens.add({
        targets: p,
        x: jx + Phaser.Math.Between(-30, 30),
        y: jy + Phaser.Math.Between(-40, -60),
        alpha: 0, duration: 600, delay: i * 30,
        onComplete: () => p.destroy()
      });
    }

    // Recolor Jackie based on item
    if (type === 'body') {
      this.jackie.clear();
      this.jackie.fillStyle(0xC08A58);
      this.jackie.fillCircle(GAME_W / 2, GAME_H * 0.58 - 40, 16);
      this.jackie.fillStyle(0xD82860);
      this.jackie.fillTriangle(GAME_W / 2 - 14, GAME_H * 0.58 - 18, GAME_W / 2 + 14, GAME_H * 0.58 - 18, GAME_W / 2 - 20, GAME_H * 0.58 + 28);
      this.jackie.fillTriangle(GAME_W / 2 - 14, GAME_H * 0.58 - 18, GAME_W / 2 + 14, GAME_H * 0.58 - 18, GAME_W / 2 + 20, GAME_H * 0.58 + 28);
      this.jackie.fillStyle(0xC08A58);
      this.jackie.fillRect(GAME_W / 2 - 4, GAME_H * 0.58 + 28, 8, 14);
    }
    if (type === 'face') {
      this.jackie.fillStyle(0xD82860);
      this.jackie.fillEllipse(GAME_W / 2, GAME_H * 0.58 - 35, 8, 3);
    }
    if (type === 'feet') {
      this.jackie.fillStyle(0xD82860);
      this.jackie.fillEllipse(GAME_W / 2 - 4, GAME_H * 0.58 + 42, 10, 4);
      this.jackie.fillEllipse(GAME_W / 2 + 4, GAME_H * 0.58 + 42, 10, 4);
    }
  }

  levelComplete() {
    this.instructionLabel.setText('');

    const readyText = this.add.text(GAME_W / 2, GAME_H * 0.82,
      '"Show business is glamour."', {
      fontSize: '16px', fontFamily: FONT_BODY,
      color: '#d4a0c8', fontStyle: 'italic'
    }).setOrigin(0.5).setAlpha(0);

    this.tweens.add({ targets: readyText, alpha: 1, duration: 800 });

    // Spotlight glow on Jackie
    const glow = this.add.graphics();
    glow.fillStyle(0xF0D870, 0.06);
    glow.fillCircle(GAME_W / 2, GAME_H * 0.55, 80);

    this.time.delayedCall(3000, () => {
      this.cameras.main.fadeOut(1000);
      this.time.delayedCall(1000, () => {
        this.scene.start('Narrative', {
          lines: [
            'Jackie found her rhythm at the New Era Club.',
            'She was a teenage drummer \u2014 the house band\'s heartbeat.',
            'Then she met Little Richard\nthrough Nashville\'s Black gay networks.',
            '"The Empress is here, where be the Emperor?"',
            'Richard would visit her home every day.\nShe styled his hairpieces.',
            'But Jim Crow was closing in.',
            'Joe Tex said go north.\nSo she went.',
          ],
          nextScene: 'Level2_Intro'
        });
      });
    });
  }
}

// ═══════════════════════════════════════════════════════
// LEVEL 2 INTRO
// ═══════════════════════════════════════════════════════
class Level2IntroScene extends Phaser.Scene {
  constructor() { super('Level2_Intro'); }
  create() {
    this.scene.start('Narrative', {
      lines: [
        'Chapter Two: The Journey North',
        'Jackie left Nashville for Montreal around 1960.',
        'She met trumpeter Frank Motley,\nwho played two trumpets at once.',
        'She joined his band \u2014 the Motley Crew \u2014\nand became their lead singer.',
        'Then they moved to Toronto.',
        '"You can\'t choose where you\'re born,\nbut you can choose what you call home."',
        '"When I got to Toronto, I just knew I was home."',
      ],
      nextScene: 'Level2'
    });
  }
}

// ═══════════════════════════════════════════════════════
// LEVEL 2 — THE JOURNEY NORTH
// Pack suitcases, travel through cities
// ═══════════════════════════════════════════════════════
class Level2Scene extends Phaser.Scene {
  constructor() { super('Level2'); }

  create() {
    this.cameras.main.fadeIn(800);

    // Night sky
    const bg = this.add.graphics();
    bg.fillGradientStyle(0x0A0818, 0x0A0818, 0x182040, 0x182040);
    bg.fillRect(0, 0, GAME_W, GAME_H);
    drawStars(bg, 35, GAME_H * 0.6);

    const hud = createHUD(this, 'Pack Jackie\'s trunk for the journey');
    this.instructionLabel = hud.label;

    const quote = createQuoteBar(this);
    this.quoteLabel = quote.label;
    this.quoteLabel.setText('"I would travel with about 20 trunks."');

    // ── Phase 1: Pack the trunk ──
    this.phase = 1;
    this.packed = 0;
    this.packNeeded = 5;

    // Big open trunk (center)
    const trunkX = GAME_W / 2;
    const trunkY = GAME_H * 0.5;

    const trunk = this.add.graphics();
    trunk.fillStyle(0x6A4828);
    trunk.fillRoundedRect(trunkX - 70, trunkY - 30, 140, 80, 8);
    trunk.fillStyle(0x7A5838);
    trunk.fillRoundedRect(trunkX - 65, trunkY - 25, 130, 70, 6);
    // Lid open
    trunk.fillStyle(0x5A3818);
    trunk.fillRoundedRect(trunkX - 70, trunkY - 60, 140, 35, 6);
    trunk.lineStyle(1, 0xC0A060, 0.5);
    trunk.strokeRoundedRect(trunkX - 70, trunkY - 30, 140, 80, 8);
    // Clasps
    trunk.fillStyle(0xC0A060);
    trunk.fillRect(trunkX - 30, trunkY + 45, 8, 6);
    trunk.fillRect(trunkX + 22, trunkY + 45, 8, 6);

    this.add.text(trunkX, trunkY + 60, 'Jackie\'s Trunk', {
      fontSize: '11px', fontFamily: FONT_BODY, color: '#7a6848'
    }).setOrigin(0.5);

    // Items scattered around to pack
    const packItems = [
      { key: 'dress', x: 120, y: GAME_H * 0.4, label: 'Stage dress' },
      { key: 'heels', x: 140, y: GAME_H * 0.6, label: 'Heels' },
      { key: 'lipstick', x: 650, y: GAME_H * 0.4, label: 'Makeup' },
      { key: 'microphone', x: 660, y: GAME_H * 0.58, label: 'Microphone' },
      { key: 'vinyl', x: 130, y: GAME_H * 0.78, label: 'Records' },
    ];

    packItems.forEach((item, i) => {
      const img = this.add.image(item.x, item.y, item.key)
        .setScale(2).setInteractive({ draggable: true, cursor: 'pointer' }).setAlpha(0);

      this.add.text(item.x, item.y + 24, item.label, {
        fontSize: '9px', fontFamily: FONT_BODY, color: '#7a6a5a'
      }).setOrigin(0.5).setAlpha(0);

      this.tweens.add({ targets: img, alpha: 1, duration: 400, delay: i * 100 });

      img.origX = item.x;
      img.origY = item.y;

      img.on('drag', (p, x, y) => { img.x = x; img.y = y; });

      img.on('dragend', () => {
        const dist = Phaser.Math.Distance.Between(img.x, img.y, trunkX, trunkY);
        if (dist < 80) {
          img.disableInteractive();
          this.tweens.add({
            targets: img, x: trunkX, y: trunkY, alpha: 0, scaleX: 0.5, scaleY: 0.5,
            duration: 400,
            onComplete: () => {
              img.destroy();
              this.packed++;

              for (let s = 0; s < 4; s++) {
                const sp = this.add.image(trunkX, trunkY, 'particle')
                  .setScale(1.5).setTint(0xD4A850);
                this.tweens.add({
                  targets: sp, y: trunkY - 30 - s * 10, alpha: 0,
                  duration: 400, delay: s * 40,
                  onComplete: () => sp.destroy()
                });
              }

              if (this.packed >= this.packNeeded) {
                this.time.delayedCall(800, () => this.startJourney());
              }
            }
          });
        } else {
          img.x = img.origX;
          img.y = img.origY;
        }
      });
    });
  }

  startJourney() {
    this.phase = 2;
    this.instructionLabel.setText('Click each city to travel north');
    this.quoteLabel.setText('');

    // Clear packing area
    this.children.each(child => {
      if (child.type === 'Graphics' && child.depth < 90) child.setAlpha(0.15);
    });

    // Road/path
    const road = this.add.graphics();
    road.lineStyle(3, 0xD4A850, 0.3);
    road.beginPath();
    road.moveTo(130, GAME_H * 0.75);
    road.lineTo(300, GAME_H * 0.55);
    road.lineTo(530, GAME_H * 0.45);
    road.lineTo(680, GAME_H * 0.35);
    road.strokePath();

    const cities = [
      { x: 130, y: GAME_H * 0.75, name: 'Nashville', color: 0xC89868,
        quote: '"Get out of Nashville, Tennessee."' },
      { x: 300, y: GAME_H * 0.55, name: 'Montreal', color: 0x6888B0,
        quote: 'She joined Frank Motley and His Motley Crew.' },
      { x: 530, y: GAME_H * 0.45, name: 'On the road', color: 0x9878A8,
        quote: 'Touring with Marvin Gaye and The Temptations.' },
      { x: 680, y: GAME_H * 0.35, name: 'Toronto', color: 0x5888C0,
        quote: '"When I got to Toronto, I just knew I was home."' },
    ];

    this.citiesVisited = 0;
    this.cityDots = [];

    cities.forEach((city, i) => {
      // City dot
      const dot = this.add.graphics();
      dot.fillStyle(city.color, 0.3);
      dot.fillCircle(city.x, city.y, 18);
      dot.fillStyle(city.color, 0.5);
      dot.fillCircle(city.x, city.y, 10);
      dot.setAlpha(i === 0 ? 1 : 0.3);
      this.cityDots.push(dot);

      this.add.text(city.x, city.y + 24, city.name, {
        fontSize: '11px', fontFamily: FONT_DISPLAY,
        color: '#e8dcd0', fontStyle: 'bold', letterSpacing: 1
      }).setOrigin(0.5).setAlpha(i === 0 ? 1 : 0.3);

      const zone = this.add.zone(city.x, city.y, 40, 40)
        .setInteractive({ cursor: 'pointer' });

      zone.on('pointerdown', () => {
        if (i !== this.citiesVisited) return;
        zone.disableInteractive();

        // Light up city
        dot.clear();
        dot.fillStyle(city.color, 0.6);
        dot.fillCircle(city.x, city.y, 22);
        dot.fillStyle(city.color, 0.9);
        dot.fillCircle(city.x, city.y, 12);
        dot.setAlpha(1);

        // Star burst
        for (let s = 0; s < 6; s++) {
          const p = this.add.image(city.x, city.y, 'star')
            .setScale(0.8).setTint(city.color);
          this.tweens.add({
            targets: p,
            x: city.x + Phaser.Math.Between(-40, 40),
            y: city.y + Phaser.Math.Between(-40, -60),
            alpha: 0, scaleX: 0.3, scaleY: 0.3,
            duration: 600, delay: s * 40,
            onComplete: () => p.destroy()
          });
        }

        this.quoteLabel.setText(city.quote);

        this.citiesVisited++;

        // Light up next city
        if (this.citiesVisited < cities.length) {
          this.cityDots[this.citiesVisited].setAlpha(1);
          this.children.each(child => {
            if (child.type === 'Text' && child.text === cities[this.citiesVisited].name) {
              child.setAlpha(1);
            }
          });
        }

        if (this.citiesVisited >= cities.length) {
          this.time.delayedCall(2000, () => this.levelComplete());
        }
      });
    });
  }

  levelComplete() {
    this.instructionLabel.setText('');

    const arriveText = this.add.text(GAME_W / 2, GAME_H * 0.2,
      'Toronto. Home.', {
      fontSize: '24px', fontFamily: FONT_DISPLAY,
      color: '#d4a0c8', fontStyle: 'bold', letterSpacing: 2
    }).setOrigin(0.5).setAlpha(0).setDepth(110);

    this.tweens.add({ targets: arriveText, alpha: 1, duration: 1000 });

    this.time.delayedCall(3000, () => {
      this.cameras.main.fadeOut(1000);
      this.time.delayedCall(1000, () => {
        this.scene.start('Narrative', {
          lines: [
            'Toronto in the 1960s was alive.',
            'Yonge Street \u2014 the longest street in the world \u2014\nwas lined with clubs, neon, and soul music.',
            'Jackie found the Saphire Tavern\nin the Financial District.',
            'She played there night after night.\nSold out every show.',
            '"When you walk out onstage, I\'m the show."',
            'And what a show it was.',
          ],
          nextScene: 'Level3_Intro'
        });
      });
    });
  }
}

// ═══════════════════════════════════════════════════════
// LEVEL 3 INTRO
// ═══════════════════════════════════════════════════════
class Level3IntroScene extends Phaser.Scene {
  constructor() { super('Level3_Intro'); }
  create() {
    this.scene.start('Narrative', {
      lines: [
        'Chapter Three: I\'m The Show',
        'The Saphire Tavern, Toronto.\nNight after night, standing room only.',
        '"I humble myself before my audience.\nI am going to sing to you and talk to you\nand do all the things I can\nso when you leave here, you\'ll be back here again."',
        'Tonight, Jackie performs her signature song.',
        '"Any Other Way."',
      ],
      nextScene: 'Level3'
    });
  }
}

// ═══════════════════════════════════════════════════════
// LEVEL 3 — SAPHIRE TAVERN PERFORMANCE
// Build crowd energy, deal with hecklers, fill the house
// ═══════════════════════════════════════════════════════
class Level3Scene extends Phaser.Scene {
  constructor() { super('Level3'); }

  create() {
    this.cameras.main.fadeIn(800);

    // ── Stage / club background ──
    const bg = this.add.graphics();
    bg.fillGradientStyle(0x0A0818, 0x0A0818, 0x1A1028, 0x1A1028);
    bg.fillRect(0, 0, GAME_W, GAME_H);

    // Stage floor
    bg.fillStyle(0x2A1838);
    bg.fillRect(0, GAME_H * 0.45, GAME_W, 8);
    bg.fillStyle(0x1E1428);
    bg.fillRect(0, GAME_H * 0.46, GAME_W, GAME_H * 0.54);

    // Back wall
    bg.fillStyle(0x140F1C);
    bg.fillRect(100, GAME_H * 0.12, GAME_W - 200, GAME_H * 0.34);

    // Neon sign: SAPHIRE
    const neon = this.add.text(GAME_W / 2, GAME_H * 0.15, 'SAPHIRE', {
      fontSize: '22px', fontFamily: FONT_DISPLAY,
      color: '#e850a0', letterSpacing: 8, fontStyle: 'bold'
    }).setOrigin(0.5).setAlpha(0.7);

    this.tweens.add({
      targets: neon, alpha: 0.4,
      duration: 2000, yoyo: true, repeat: -1, ease: 'Sine.easeInOut'
    });

    // Spotlight cone
    const spot = this.add.graphics();
    spot.fillStyle(0xF0D870, 0.03);
    spot.fillTriangle(GAME_W / 2 - 5, 0, GAME_W / 2 - 80, GAME_H * 0.45, GAME_W / 2 + 80, GAME_H * 0.45);
    spot.fillStyle(0xF0D870, 0.04);
    spot.fillCircle(GAME_W / 2, GAME_H * 0.35, 70);

    // Jackie on stage
    const jx = GAME_W / 2;
    const jy = GAME_H * 0.32;

    const jackie = this.add.graphics();
    // Hair
    jackie.fillStyle(0x1A1A1A);
    jackie.fillEllipse(jx, jy - 30, 24, 14);
    // Head
    jackie.fillStyle(0xC08A58);
    jackie.fillCircle(jx, jy - 22, 14);
    // Eyes
    jackie.fillStyle(0x1A1A1A);
    jackie.fillCircle(jx - 5, jy - 24, 2);
    jackie.fillCircle(jx + 5, jy - 24, 2);
    // Lips
    jackie.fillStyle(0xD82860);
    jackie.fillEllipse(jx, jy - 18, 6, 2.5);
    // Dress
    jackie.fillStyle(0xD82860);
    jackie.fillTriangle(jx - 16, jy - 6, jx + 16, jy - 6, jx - 22, jy + 30);
    jackie.fillTriangle(jx - 16, jy - 6, jx + 16, jy - 6, jx + 22, jy + 30);
    // Arm reaching up
    jackie.fillStyle(0xC08A58);
    jackie.fillRect(jx + 12, jy - 14, 5, 20);

    // Microphone in hand
    this.add.image(jx + 16, jy - 18, 'microphone').setScale(1.2);

    // ── HUD ──
    const hud = createHUD(this, 'Tap the music notes to build the crowd\'s energy');
    this.instructionLabel = hud.label;

    const quote = createQuoteBar(this);
    this.quoteLabel = quote.label;

    // ── Energy bar ──
    this.energy = 0;
    this.energyMax = 100;

    const barBg = this.add.graphics();
    barBg.fillStyle(0x000000, 0.4);
    barBg.fillRoundedRect(GAME_W - 60, GAME_H * 0.15, 20, 200, 4);
    barBg.setDepth(80);

    this.energyBar = this.add.graphics().setDepth(80);
    this.energyLabel = this.add.text(GAME_W - 50, GAME_H * 0.13, 'ENERGY', {
      fontSize: '7px', fontFamily: FONT_BODY, color: '#9888a8', letterSpacing: 2
    }).setOrigin(0.5).setDepth(80);

    this.updateEnergyBar();

    // ── Crowd (seated rows) ──
    this.crowdPeople = [];
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 10; col++) {
        const px = 100 + col * 65 + (row % 2) * 30;
        const py = GAME_H * 0.56 + row * 45;
        const person = this.add.image(px, py, 'person')
          .setScale(1.8 + row * 0.2)
          .setTint(Phaser.Utils.Array.GetRandom([0x483858, 0x584868, 0x685878, 0x3A2848]))
          .setAlpha(0.4 + row * 0.1);
        this.crowdPeople.push(person);
      }
    }

    // ── Spawn clickable notes ──
    this.noteSpawnTimer = this.time.addEvent({
      delay: 900, repeat: -1,
      callback: () => this.spawnNote()
    });

    // ── Heckler timer ──
    this.hecklerTimer = this.time.addEvent({
      delay: 5000, repeat: -1,
      callback: () => this.spawnHeckler()
    });

    this.hecklerCount = 0;
  }

  updateEnergyBar() {
    this.energyBar.clear();
    const barH = 200;
    const fillH = (this.energy / this.energyMax) * barH;
    const color = this.energy < 40 ? 0x9888A8 : this.energy < 70 ? 0xD4A850 : 0xE850A0;
    this.energyBar.fillStyle(color, 0.8);
    this.energyBar.fillRoundedRect(GAME_W - 60, GAME_H * 0.15 + barH - fillH, 20, fillH, 4);
  }

  spawnNote() {
    if (this.energy >= this.energyMax) return;

    const noteChars = ['\u266A', '\u266B', '\u2669'];
    const x = Phaser.Math.Between(120, GAME_W - 120);
    const y = GAME_H * 0.35;

    const note = this.add.text(x, y, Phaser.Utils.Array.GetRandom(noteChars), {
      fontSize: '28px', fontFamily: FONT_DISPLAY,
      color: '#f0d870'
    }).setOrigin(0.5).setInteractive({ cursor: 'pointer' }).setAlpha(0);

    this.tweens.add({
      targets: note, alpha: 0.8, y: y - 20,
      duration: 400, ease: 'Quad.easeOut'
    });

    // Auto-remove if not clicked
    this.time.delayedCall(2000, () => {
      if (note.active) {
        this.tweens.add({
          targets: note, alpha: 0, duration: 300,
          onComplete: () => note.destroy()
        });
      }
    });

    note.on('pointerdown', () => {
      note.disableInteractive();
      this.energy = Math.min(this.energy + 8, this.energyMax);
      this.updateEnergyBar();

      // Note burst
      this.tweens.add({
        targets: note, scaleX: 2, scaleY: 2, alpha: 0,
        duration: 300,
        onComplete: () => note.destroy()
      });

      for (let i = 0; i < 3; i++) {
        const p = this.add.image(note.x, note.y, 'particle')
          .setScale(2).setTint(0xF0D870);
        this.tweens.add({
          targets: p,
          x: note.x + Phaser.Math.Between(-20, 20),
          y: note.y - Phaser.Math.Between(10, 30),
          alpha: 0, duration: 400, delay: i * 30,
          onComplete: () => p.destroy()
        });
      }

      // Crowd reacts at thresholds
      this.updateCrowdMood();

      if (this.energy >= this.energyMax) {
        this.noteSpawnTimer.remove();
        this.hecklerTimer.remove();
        this.time.delayedCall(1500, () => this.performanceComplete());
      }
    });
  }

  updateCrowdMood() {
    const pct = this.energy / this.energyMax;
    // Crowd gets brighter / more active
    this.crowdPeople.forEach((p) => {
      p.setAlpha(0.4 + pct * 0.5);
    });

    if (pct >= 0.3 && !this.quote1) {
      this.quote1 = true;
      this.quoteLabel.setText('"Any other way... I don\'t think I could make it..."');
    }
    if (pct >= 0.6 && !this.quote2) {
      this.quote2 = true;
      this.quoteLabel.setText('The crowd is on their feet.');
      // Bounce some crowd
      for (let i = 0; i < 5; i++) {
        const cp = Phaser.Utils.Array.GetRandom(this.crowdPeople);
        this.tweens.add({
          targets: cp, y: cp.y - 8,
          duration: 300, yoyo: true, delay: i * 100
        });
      }
    }
    if (pct >= 0.85 && !this.quote3) {
      this.quote3 = true;
      this.quoteLabel.setText('Etta James: "If I had known what Jackie does, I would have gone on first."');
    }
  }

  spawnHeckler() {
    if (this.energy >= this.energyMax) return;

    const x = Phaser.Math.Between(120, GAME_W - 120);
    const y = GAME_H * 0.6;

    const heckle = this.add.text(x, y, '?!', {
      fontSize: '22px', fontFamily: FONT_DISPLAY,
      color: '#ff4444', fontStyle: 'bold',
      backgroundColor: '#1a0a0a', padding: { x: 8, y: 4 }
    }).setOrigin(0.5).setInteractive({ cursor: 'pointer' }).setAlpha(0);

    this.tweens.add({ targets: heckle, alpha: 1, duration: 300 });

    // If not dismissed, drain energy
    const drainEvent = this.time.delayedCall(2500, () => {
      if (heckle.active) {
        this.energy = Math.max(0, this.energy - 10);
        this.updateEnergyBar();
        this.updateCrowdMood();
        this.tweens.add({
          targets: heckle, alpha: 0, duration: 300,
          onComplete: () => heckle.destroy()
        });
      }
    });

    heckle.on('pointerdown', () => {
      heckle.disableInteractive();
      drainEvent.remove();

      // Jackie's witty dismissal
      const quips = [
        '"That don\'t worry Jackie."',
        '"Honey, I know I look good."',
        '"You\'ll be back tomorrow."',
      ];

      this.quoteLabel.setText(Phaser.Utils.Array.GetRandom(quips));

      this.tweens.add({
        targets: heckle, scaleX: 0, scaleY: 0, alpha: 0,
        duration: 300,
        onComplete: () => heckle.destroy()
      });

      // Small energy bonus for handling it
      this.energy = Math.min(this.energy + 3, this.energyMax);
      this.updateEnergyBar();
    });
  }

  performanceComplete() {
    this.instructionLabel.setText('');

    // Standing ovation
    this.crowdPeople.forEach((p, i) => {
      this.tweens.add({
        targets: p, y: p.y - 12,
        duration: 300, yoyo: true, repeat: 3, delay: i * 30
      });
    });

    // Stars burst everywhere
    for (let i = 0; i < 20; i++) {
      const s = this.add.image(
        Phaser.Math.Between(80, GAME_W - 80),
        Phaser.Math.Between(GAME_H * 0.3, GAME_H * 0.7),
        'star'
      ).setScale(1).setTint(Phaser.Utils.Array.GetRandom([0xF0D870, 0xE850A0, 0xD4A850]));
      this.tweens.add({
        targets: s, y: s.y - Phaser.Math.Between(30, 80),
        alpha: 0, scaleX: 0.3, scaleY: 0.3,
        duration: 1200, delay: i * 60,
        onComplete: () => s.destroy()
      });
    }

    this.quoteLabel.setText('"Any Other Way" \u2014 #2 on the CHUM charts');

    this.time.delayedCall(4000, () => {
      this.cameras.main.fadeOut(1200);
      this.time.delayedCall(1200, () => {
        this.scene.start('Narrative', {
          lines: [
            'The Saphire was packed every night.',
            '"Any Other Way" hit #2 on the CHUM radio charts.',
            'Jackie recorded a live album at the Saphire in 1967 \u2014\nmusic that was ecstatic, monologues that were fearless.',
            '"When I\'m walkin\' down Yonge Street...\nsome of them funny people point and whisper.\nBut that don\'t worry Jackie,\nbecause I know I look good."',
            'George Clinton offered her a spot in Funkadelic.\nShe turned it down.',
            'Then, in 1971, Jackie simply... left.',
            'She went home to Nashville to care for her mother.',
            'And she didn\'t come back.',
          ],
          nextScene: 'Level4_Intro'
        });
      });
    });
  }
}

// ═══════════════════════════════════════════════════════
// LEVEL 4 INTRO
// ═══════════════════════════════════════════════════════
class Level4IntroScene extends Phaser.Scene {
  constructor() { super('Level4_Intro'); }
  create() {
    this.scene.start('Narrative', {
      lines: [
        'Chapter Four: Let God Be My Judge',
        'For forty years, Jackie Shane disappeared.',
        'She lost touch with her own bandmates.\nNo one knew where she was.',
        'She lived quietly in Nashville,\njust blocks from where she was born.',
        'Her niece didn\'t even know\nJackie had been famous.',
        'Then, in 2010, the CBC came calling.',
        'Jackie\'s second act was about to begin.',
      ],
      nextScene: 'Level4'
    });
  }
}

// ═══════════════════════════════════════════════════════
// LEVEL 4 — LEGACY: ARRANGE THE MEMORIES
// Reflective scrapbook / rediscovery
// ═══════════════════════════════════════════════════════
class Level4Scene extends Phaser.Scene {
  constructor() { super('Level4'); }

  create() {
    this.cameras.main.fadeIn(1000);

    // Quiet, warm background
    const bg = this.add.graphics();
    bg.fillGradientStyle(0x0A0818, 0x0A0818, 0x18120A, 0x18120A);
    bg.fillRect(0, 0, GAME_W, GAME_H);

    const hud = createHUD(this, 'Place each memory where it belongs');
    this.instructionLabel = hud.label;

    const quote = createQuoteBar(this);
    this.quoteLabel = quote.label;
    this.quoteLabel.setText('Nashville, Tennessee. Forty years of silence.');

    // ── Scrapbook page (center) ──
    const pageX = GAME_W / 2;
    const pageY = GAME_H / 2 + 10;

    const page = this.add.graphics();
    page.fillStyle(0x201818);
    page.fillRoundedRect(pageX - 180, pageY - 150, 360, 280, 8);
    page.lineStyle(1, 0xD4A850, 0.2);
    page.strokeRoundedRect(pageX - 180, pageY - 150, 360, 280, 8);

    // Title on page
    this.add.text(pageX, pageY - 135, '"Let God Be My Judge"', {
      fontSize: '14px', fontFamily: FONT_DISPLAY,
      color: '#d4a0c8', fontStyle: 'italic'
    }).setOrigin(0.5);

    // ── Memory slots on the page ──
    this.memoriesPlaced = 0;
    this.memoriesNeeded = 5;

    const slots = [
      { x: pageX - 100, y: pageY - 70, label: 'The Music', icon: 'vinyl',
        quote: '"Any Other Way" \u2014 a Grammy-nominated compilation, 2018.' },
      { x: pageX + 80, y: pageY - 70, label: 'The Stage', icon: 'microphone',
        quote: '"I humble myself before my audience."' },
      { x: pageX - 100, y: pageY + 20, label: 'The Glamour', icon: 'dress',
        quote: '"Show business is glamour. I would travel with about 20 trunks."' },
      { x: pageX + 80, y: pageY + 20, label: 'The Truth', icon: 'heart',
        quote: 'Jackie\'s identity as a trans woman was confirmed in a 2017 Globe & Mail interview.' },
      { x: pageX, y: pageY + 100, label: 'The Legacy', icon: 'star',
        quote: '"To give strength and courage to other people going through similar things."' },
    ];

    // Draw slot outlines
    slots.forEach((slot) => {
      const outline = this.add.graphics();
      outline.lineStyle(1, 0xD4A850, 0.2);
      outline.strokeRoundedRect(slot.x - 28, slot.y - 22, 56, 44, 4);

      this.add.text(slot.x, slot.y + 28, slot.label, {
        fontSize: '8px', fontFamily: FONT_BODY, color: '#6a5878',
        letterSpacing: 1
      }).setOrigin(0.5);

      // Drop zone
      slot.zone = this.add.zone(slot.x, slot.y, 60, 48)
        .setInteractive({ dropZone: true });
      slot.filled = false;
    });

    // ── Draggable memory items (scattered on sides) ──
    const memoryItems = [
      { key: 'vinyl', x: 80, y: GAME_H * 0.35 },
      { key: 'microphone', x: 80, y: GAME_H * 0.5 },
      { key: 'dress', x: 720, y: GAME_H * 0.35 },
      { key: 'heart', x: 720, y: GAME_H * 0.5 },
      { key: 'star', x: 80, y: GAME_H * 0.65 },
    ];

    memoryItems.forEach((mem, i) => {
      const img = this.add.image(mem.x, mem.y, mem.key)
        .setScale(2).setAlpha(0);

      this.tweens.add({ targets: img, alpha: 1, duration: 400, delay: i * 100 });

      img.setInteractive({ draggable: true, cursor: 'pointer' });
      img.memKey = mem.key;
      img.origX = mem.x;
      img.origY = mem.y;

      img.on('drag', (p, x, y) => { img.x = x; img.y = y; });

      img.on('dragend', () => {
        img.x = img.origX;
        img.y = img.origY;
      });
    });

    // Drop handler
    this.input.on('drop', (pointer, gameObject, dropZone) => {
      const slot = slots.find(s => s.zone === dropZone);
      if (slot && !slot.filled && gameObject.memKey === slot.icon) {
        slot.filled = true;
        gameObject.disableInteractive();

        this.tweens.add({
          targets: gameObject,
          x: slot.x, y: slot.y, scaleX: 1.5, scaleY: 1.5,
          duration: 400, ease: 'Back.easeOut',
          onComplete: () => {
            this.memoriesPlaced++;
            this.quoteLabel.setText(slot.quote);

            // Glow
            for (let s = 0; s < 6; s++) {
              const p = this.add.image(slot.x, slot.y, 'particle')
                .setScale(2).setTint(0xD4A850);
              this.tweens.add({
                targets: p,
                x: slot.x + Phaser.Math.Between(-20, 20),
                y: slot.y + Phaser.Math.Between(-25, -45),
                alpha: 0, duration: 600, delay: s * 30,
                onComplete: () => p.destroy()
              });
            }

            if (this.memoriesPlaced >= this.memoriesNeeded) {
              this.time.delayedCall(2500, () => this.scrapbookComplete());
            }
          }
        });
      } else {
        // Return to original
        this.tweens.add({
          targets: gameObject, x: gameObject.origX, y: gameObject.origY,
          duration: 300
        });
      }
    });
  }

  scrapbookComplete() {
    this.instructionLabel.setText('');
    this.quoteLabel.setText('');

    // Warm glow over page
    const glow = this.add.graphics();
    glow.fillStyle(0xE850A0, 0.04);
    glow.fillRect(0, 0, GAME_W, GAME_H);
    this.tweens.add({ targets: glow, alpha: 0.08, duration: 1500 });

    const finalText = this.add.text(GAME_W / 2, GAME_H * 0.15,
      'The story is whole.', {
      fontSize: '22px', fontFamily: FONT_DISPLAY,
      color: '#d4a0c8', fontStyle: 'bold', letterSpacing: 2
    }).setOrigin(0.5).setAlpha(0).setDepth(110);

    this.tweens.add({ targets: finalText, alpha: 1, duration: 1000 });

    this.time.delayedCall(4000, () => {
      this.cameras.main.fadeOut(1500, 8, 6, 14);
      this.time.delayedCall(1500, () => {
        this.scene.start('Narrative', {
          lines: [
            'In 2017, the Numero Group released\n"Any Other Way" \u2014 a collection of Jackie\'s recordings.',
            'It was nominated for a Grammy\nfor Best Historical Album.',
            '"I had been discovered.\nIt wasn\'t what I wanted,\nbut I felt good about it."',
            'A mural appeared on Yonge Street.\nA Heritage Minute told her story.\nA documentary carried her voice.',
            'Jackie Shane died peacefully in her sleep\non February 21, 2019, in Nashville.\nShe was 78.',
            '"People still cared."',
            'She believed hatred was rooted in fear,\nnot malice.',
            'She wanted her story told\n"to give strength and courage\nto other people going through similar things."',
            'A Peabody Award-winning documentary.\nA Nashville historical marker.\nA legacy that cannot be erased.',
            '"It wasn\'t just about the music.\nIt was about the courage to be yourself\nin any other way."',
            'Thank you, Jackie.',
          ],
          nextScene: 'Title'
        });
      });
    });
  }
}

// ═══════════════════════════════════════════════════════
// GAME CONFIG
// ═══════════════════════════════════════════════════════
const config = {
  type: Phaser.AUTO,
  width: GAME_W,
  height: GAME_H,
  parent: 'game-container',
  backgroundColor: '#08060E',
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  scene: [
    BootScene,
    TitleScene,
    NarrativeScene,
    Level1IntroScene,
    Level1Scene,
    Level2IntroScene,
    Level2Scene,
    Level3IntroScene,
    Level3Scene,
    Level4IntroScene,
    Level4Scene,
  ]
};

const game = new Phaser.Game(config);

import { ROUTE_THEMES } from "../data/themes";

function makeRng(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rgbCache = new Map();
function hexToRgb(hex) {
  let cached = rgbCache.get(hex);
  if (cached) return cached;
  const raw = hex.replace("#", "");
  const full = raw.length === 3 ? raw.split("").map((c) => c + c).join("") : raw;
  cached = [
    parseInt(full.slice(0, 2), 16),
    parseInt(full.slice(2, 4), 16),
    parseInt(full.slice(4, 6), 16),
  ];
  rgbCache.set(hex, cached);
  return cached;
}

function rgba(hex, alpha) {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r},${g},${b},${alpha})`;
}

const glowCache = new Map();
function getGlowSprite(color) {
  let sprite = glowCache.get(color);
  if (sprite) return sprite;
  const size = 64;
  sprite = document.createElement("canvas");
  sprite.width = size;
  sprite.height = size;
  const g = sprite.getContext("2d");
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, rgba(color, 1));
  grad.addColorStop(0.28, rgba(color, 0.62));
  grad.addColorStop(0.62, rgba(color, 0.2));
  grad.addColorStop(1, rgba(color, 0));
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  glowCache.set(color, sprite);
  return sprite;
}

const SEEDS = {
  menu: 101,
  about: 211,
  resume: 307,
  github: 401,
  sideproj: 503,
  socials: 601,
};

function createMenuScene(p, rng) {
  const bubbles = Array.from({ length: 36 }, () => ({
    x: rng(),
    y: rng(),
    r: 1.6 + rng() * 6.4,
    speed: 0.012 + rng() * 0.028,
    sway: 0.006 + rng() * 0.022,
    wobble: 0.5 + rng() * 0.9,
    phase: rng() * Math.PI * 2,
    alpha: 0.14 + rng() * 0.34,
  }));

  return {
    update(dt) {
      for (const b of bubbles) {
        b.y -= b.speed * dt;
        if (b.y < -0.05) {
          b.y = 1.05;
          b.x = rng();
        }
      }
    },
    draw(ctx, w, h, t) {
      const scale = Math.min(1.35, Math.max(0.72, Math.min(w, h) / 880));
      for (const b of bubbles) {
        const px = (b.x + Math.sin(t * b.wobble + b.phase) * b.sway) * w;
        const py = b.y * h;
        const rad = b.r * scale;
        ctx.beginPath();
        ctx.arc(px, py, rad, 0, Math.PI * 2);
        ctx.fillStyle = rgba(p.accent, b.alpha * 0.18);
        ctx.fill();
        ctx.lineWidth = 1;
        ctx.strokeStyle = rgba(p.paper, b.alpha);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(px - rad * 0.32, py - rad * 0.34, Math.max(0.6, rad * 0.2), 0, Math.PI * 2);
        ctx.fillStyle = rgba(p.paper, Math.min(0.72, b.alpha * 1.5));
        ctx.fill();
      }
    },
  };
}

function createAboutScene(p, rng) {
  const motes = Array.from({ length: 34 }, () => ({
    x: rng(),
    y: rng(),
    speed: 0.022 + rng() * 0.055,
    drift: (rng() - 0.5) * 0.04,
    size: 1.2 + rng() * 2.1,
    glow: rng() > 0.84,
    streak: rng() > 0.7,
    phase: rng() * Math.PI * 2,
  }));

  return {
    update(dt) {
      for (const m of motes) {
        m.x += m.speed * dt;
        m.y += m.drift * dt;
        if (m.x > 1.04) m.x = -0.04;
        if (m.y > 1.04) m.y = -0.04;
        if (m.y < -0.04) m.y = 1.04;
      }
    },
    draw(ctx, w, h, t) {
      ctx.globalCompositeOperation = "lighter";
      for (const m of motes) {
        const px = m.x * w;
        const py = m.y * h;
        const pulse = 0.3 + 0.7 * Math.pow(Math.sin(t * 1.45 + m.phase), 2);
        const color = m.glow ? p.accent2 : p.accent;
        const alpha = (m.glow ? 0.22 : 0.42) * pulse;
        if (m.streak) {
          ctx.strokeStyle = rgba(color, alpha);
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(px - m.size * 4.5, py);
          ctx.lineTo(px, py);
          ctx.stroke();
        } else {
          ctx.fillStyle = rgba(color, alpha);
          ctx.fillRect(px, py, m.size, m.size);
        }
      }
      ctx.globalCompositeOperation = "source-over";
    },
  };
}

function createResumeScene(p, rng) {
  const shards = Array.from({ length: 20 }, () => {
    const sides = rng() > 0.42 ? 4 : 3;
    const verts = [];
    for (let i = 0; i < sides; i++) {
      const a = (i / sides) * Math.PI * 2 + (rng() - 0.5) * 0.75;
      const rad = 0.55 + rng() * 0.55;
      verts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return {
      x: rng(),
      y: rng(),
      vx: (rng() - 0.38) * 0.018,
      vy: 0.007 + rng() * 0.02,
      size: 7 + rng() * 22,
      rot: rng() * Math.PI * 2,
      vr: (rng() - 0.5) * 0.75,
      alpha: 0.1 + rng() * 0.2,
      filled: rng() > 0.42,
      color: rng() > 0.55 ? p.accent : p.hot,
      verts,
    };
  });

  return {
    update(dt) {
      for (const s of shards) {
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.rot += s.vr * dt;
        if (s.x > 1.08) s.x = -0.08;
        if (s.x < -0.08) s.x = 1.08;
        if (s.y > 1.08) s.y = -0.08;
      }
    },
    draw(ctx, w, h) {
      for (const s of shards) {
        ctx.save();
        ctx.translate(s.x * w, s.y * h);
        ctx.rotate(s.rot);
        ctx.beginPath();
        s.verts.forEach(([vx, vy], i) => {
          if (i === 0) ctx.moveTo(vx * s.size, vy * s.size);
          else ctx.lineTo(vx * s.size, vy * s.size);
        });
        ctx.closePath();
        if (s.filled) {
          ctx.fillStyle = rgba(s.color, s.alpha * 0.55);
          ctx.fill();
        }
        ctx.lineWidth = 1;
        ctx.strokeStyle = rgba(s.color, s.alpha);
        ctx.stroke();
        ctx.restore();
      }
    },
  };
}

function createGithubScene(p, rng) {
  const triangleColors = [p.accent, p.accent2, p.hot];
  const triangles = Array.from({ length: 24 }, () => ({
    x: rng(),
    y: rng(),
    vx: (rng() - 0.25) * 0.024,
    vy: -(0.012 + rng() * 0.03),
    size: 7 + rng() * 16,
    rot: rng() * Math.PI * 2,
    vr: (rng() - 0.5) * 1.05,
    alpha: 0.14 + rng() * 0.3,
    filled: rng() > 0.68,
    color: triangleColors[Math.floor(rng() * triangleColors.length)],
  }));

  return {
    update(dt) {
      for (const tr of triangles) {
        tr.x += tr.vx * dt;
        tr.y += tr.vy * dt;
        tr.rot += tr.vr * dt;
        if (tr.x > 1.08) tr.x = -0.08;
        if (tr.x < -0.08) tr.x = 1.08;
        if (tr.y < -0.08) {
          tr.y = 1.08;
          tr.x = rng();
        }
      }
    },
    draw(ctx, w, h) {
      for (const tr of triangles) {
        ctx.save();
        ctx.translate(tr.x * w, tr.y * h);
        ctx.rotate(tr.rot);
        const s = tr.size;
        ctx.beginPath();
        ctx.moveTo(0, -s * 0.62);
        ctx.lineTo(s * 0.56, s * 0.46);
        ctx.lineTo(-s * 0.56, s * 0.46);
        ctx.closePath();
        if (tr.filled) {
          ctx.fillStyle = rgba(tr.color, tr.alpha * 0.45);
          ctx.fill();
        }
        ctx.lineWidth = 1.1;
        ctx.strokeStyle = rgba(tr.color, tr.alpha);
        ctx.stroke();
        ctx.restore();
      }
    },
  };
}

function createSideprojScene(p, rng) {
  const sparks = Array.from({ length: 38 }, () => ({
    x: rng(),
    y: rng(),
    vx: (rng() - 0.5) * 0.016,
    vy: -(0.024 + rng() * 0.055),
    size: 5 + rng() * 12,
    phase: rng() * Math.PI * 2,
    flicker: 1.5 + rng() * 2.8,
    alpha: 0.36 + rng() * 0.46,
    sway: 0.004 + rng() * 0.014,
    color: rng() > 0.74 ? p.accent2 : rng() > 0.52 ? p.hot : p.accent,
  }));

  return {
    update(dt) {
      for (const s of sparks) {
        s.x += (s.vx + Math.sin(s.phase) * s.sway) * dt;
        s.y += s.vy * dt;
        if (s.y < -0.05) {
          s.y = 1.05;
          s.x = rng();
        }
        if (s.x < -0.05) s.x = 1.05;
        if (s.x > 1.05) s.x = -0.05;
      }
    },
    draw(ctx, w, h, t) {
      ctx.globalCompositeOperation = "lighter";
      for (const s of sparks) {
        const px = s.x * w;
        const py = s.y * h;
        const flicker = 0.5 + 0.5 * Math.sin(t * s.flicker + s.phase);
        const alpha = s.alpha * (0.4 + 0.6 * flicker);
        const size = s.size * (0.72 + 0.4 * flicker);
        const glow = getGlowSprite(s.color);
        ctx.globalAlpha = Math.min(1, alpha);
        ctx.drawImage(glow, px - size / 2, py - size / 2, size, size);
        ctx.globalAlpha = Math.min(1, alpha * 0.85);
        ctx.fillStyle = rgba(p.paper, 1);
        ctx.fillRect(px - 0.7, py - 0.7, 1.4, 1.4);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    },
  };
}

function createSocialsScene(p, rng) {
  const streakColors = [p.accent, p.accent, p.hot, p.accent2];
  const streaks = Array.from({ length: 28 }, () => ({
    progress: rng(),
    speed: 0.1 + rng() * 0.24,
    jitterX: (rng() - 0.5) * 0.32,
    jitterY: (rng() - 0.5) * 0.36,
    len: 16 + rng() * 48,
    width: 1 + rng() * 1.8,
    alpha: 0.16 + rng() * 0.32,
    color: streakColors[Math.floor(rng() * streakColors.length)],
  }));

  return {
    update(dt) {
      for (const s of streaks) {
        s.progress += s.speed * dt;
        if (s.progress > 1) s.progress -= 1;
      }
    },
    draw(ctx, w, h) {
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      for (const s of streaks) {
        const px = (-0.18 + s.progress * 1.42 + s.jitterX) * w;
        const py = (1.1 - s.progress * 1.0 + s.jitterY) * h;
        const dx = 1.42 * w;
        const dy = -1.0 * h;
        const mag = Math.hypot(dx, dy) || 1;
        const ux = dx / mag;
        const uy = dy / mag;
        const tailX = px - ux * s.len;
        const tailY = py - uy * s.len;
        ctx.strokeStyle = rgba(s.color, s.alpha * 0.35);
        ctx.lineWidth = s.width * 3.4;
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(px, py);
        ctx.stroke();
        ctx.strokeStyle = rgba(s.color, s.alpha);
        ctx.lineWidth = s.width;
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(px, py);
        ctx.stroke();
      }
      ctx.globalCompositeOperation = "source-over";
    },
  };
}

const SCENE_BUILDERS = {
  menu: createMenuScene,
  about: createAboutScene,
  resume: createResumeScene,
  github: createGithubScene,
  sideproj: createSideprojScene,
  socials: createSocialsScene,
};

export function createBackgroundScene(variant) {
  const theme = ROUTE_THEMES[variant] || ROUTE_THEMES.menu;
  const seed = SEEDS[variant] || SEEDS.menu;
  const builder = SCENE_BUILDERS[variant] || createMenuScene;
  return builder(theme.palette, makeRng(seed));
}

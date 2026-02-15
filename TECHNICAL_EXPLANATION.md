# STRING THEORY — Complete Technical Explanation

## Introduction

This document contains **detailed explanations** of all aspects of the STRING THEORY website. Here you will find:
- Line-by-line JavaScript code explanations
- CSS architecture analysis
- Algorithm and formula descriptions
- Component workflow diagrams

---

## PART 1: JavaScript Components

### 1.1 Custom Cursor — Dual Following System

#### Code:
```javascript
const cur = document.getElementById('cur'), cur2 = document.getElementById('cur2');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
(function loop() {
    cur.style.left = mx + 'px'; cur.style.top = my + 'px';
    rx += (mx - rx) * .13; ry += (my - ry) * .13;
    cur2.style.left = rx + 'px'; cur2.style.top = ry + 'px';
    requestAnimationFrame(loop);
})();
document.addEventListener('mouseleave', () => { cur.style.opacity = '0'; cur2.style.opacity = '0'; });
document.addEventListener('mouseenter', () => { cur.style.opacity = '1'; cur2.style.opacity = '1'; });
```

#### Detailed Explanation:

**Line 2:**
```javascript
const cur = document.getElementById('cur'), cur2 = document.getElementById('cur2');
```
- Get references to two cursor DOM elements
- `cur` — small filled circle (10px)
- `cur2` — large circle with border (32px)

**Line 3:**
```javascript
let mx = 0, my = 0, rx = 0, ry = 0;
```
Variable initialization:
- `mx, my` — **Mouse X/Y** (current mouse coordinates)
- `rx, ry` — **Render X/Y** (current second cursor coordinates)

**Line 4:**
```javascript
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
```
- Listen to mouse movement
- Update `mx` and `my` on each movement
- `clientX/Y` — coordinates relative to viewport

**Lines 5-10: Animation Loop**
```javascript
(function loop() {
    // First cursor — instant following
    cur.style.left = mx + 'px'; 
    cur.style.top = my + 'px';
    
    // Second cursor — smooth following (KEY ALGORITHM)
    rx += (mx - rx) * .13; 
    ry += (my - ry) * .13;
    
    cur2.style.left = rx + 'px'; 
    cur2.style.top = ry + 'px';
    
    requestAnimationFrame(loop);
})();
```

#### Mathematics of "Chasing" Effect:

**Formula:** `rx += (mx - rx) * 0.13`

**Step-by-step Breakdown:**

1. `(mx - rx)` — **distance** between mouse and cursor
   - If mouse is to the right: positive number
   - If mouse is to the left: negative number

2. `* 0.13` — **speed coefficient**
   - 0.13 = 13% of distance per frame
   - Larger coefficient → faster catching up
   - Smaller coefficient → smoother movement

3. `rx +=` — **add** to current position

**Calculation Example:**
```
Frame 1: mx=100, rx=0
  → distance = 100 - 0 = 100
  → step = 100 * 0.13 = 13
  → rx = 0 + 13 = 13

Frame 2: mx=100, rx=13
  → distance = 100 - 13 = 87
  → step = 87 * 0.13 = 11.31
  → rx = 13 + 11.31 = 24.31

Frame 3: mx=100, rx=24.31
  → distance = 100 - 24.31 = 75.69
  → step = 75.69 * 0.13 = 9.84
  → rx = 24.31 + 9.84 = 34.15
  ...
```

**Result:** Exponential approximation — never reaches, but infinitely close.

#### Why requestAnimationFrame?

```javascript
requestAnimationFrame(loop);
```

**Benefits:**
1. **Monitor synchronization** — 60 FPS on 60Hz, 120 FPS on 120Hz
2. **Automatic pause** — doesn't work in inactive tabs (battery saving)
3. **Browser optimization** — groups layout/paint operations
4. **Smoothness** — avoids setInterval "jankiness"

**Comparison:**
```javascript
// BAD: setInterval
setInterval(() => { /* code */ }, 16); // ~60 FPS, but unsynchronized

// GOOD: requestAnimationFrame
requestAnimationFrame(loop);
```

---

### 1.2 Canvas Waves — Mathematical Art

#### Full Code:
```javascript
(function () {
    const canvas = document.getElementById('waveCanvas');
    const ctx = canvas.getContext('2d');
    let W, H;
    
    function resize() { 
        W = canvas.width = window.innerWidth; 
        H = canvas.height = 180; 
    }
    resize();
    window.addEventListener('resize', resize);

    const waves = [
        { amp: 28, freq: .018, speed: .018, phase: 0, color: 'rgba(201,123,42,', width: 2 },
        { amp: 18, freq: .025, speed: .024, phase: 2.1, color: 'rgba(232,168,50,', width: 1.2 },
        { amp: 38, freq: .012, speed: .012, phase: 0.7, color: 'rgba(160,80,26,', width: 1.5 },
        { amp: 12, freq: .04, speed: .035, phase: 4.2, color: 'rgba(232,168,50,', width: .7 },
    ];
    
    let t = 0;
    
    function draw() {
        ctx.clearRect(0, 0, W, H);
        
        waves.forEach((w, i) => {
            ctx.beginPath();
            
            for (let x = 0; x <= W; x += 2) {
                const yOff = Math.sin(x * w.freq + t * w.speed + w.phase) * w.amp
                    + Math.sin(x * w.freq * .5 + t * w.speed * .7) * w.amp * .4;
                const y = H * 0.55 + yOff;
                
                x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
            }
            
            const alpha = .18 + i * .04;
            ctx.strokeStyle = w.color + alpha + ')';
            ctx.lineWidth = w.width;
            ctx.stroke();
        });
        
        t++;
        requestAnimationFrame(draw);
    }
    draw();
})();
```

#### Wave Function Mathematics

**Main Formula:**
```javascript
const yOff = Math.sin(x * w.freq + t * w.speed + w.phase) * w.amp
    + Math.sin(x * w.freq * .5 + t * w.speed * .7) * w.amp * .4;
```

**Component Breakdown:**

##### First Wave (Primary):
```javascript
Math.sin(x * w.freq + t * w.speed + w.phase) * w.amp
```

1. **`x * w.freq`** — spatial frequency
   - `x` — position on X axis (0 to screen width)
   - `freq = 0.018` — how "compressed" the wave is
   - Larger freq = more peaks on screen

2. **`t * w.speed`** — temporal shift
   - `t` — frame counter (increases each frame)
   - `speed = 0.018` — wave movement speed
   - Larger speed = moves faster

3. **`w.phase`** — initial offset
   - Shifts wave along X axis
   - For first wave: `phase = 0`
   - For second: `phase = 2.1` (almost π/2, ~90°)

4. **`* w.amp`** — amplitude
   - Multiplies by wave height
   - `amp = 28` pixels

##### Second Wave (Harmonic):
```javascript
Math.sin(x * w.freq * .5 + t * w.speed * .7) * w.amp * .4
```

**Why is it needed?**
- Creates **complex, natural form**
- Single sine wave looks artificial
- Adding harmonics = realism

**Parameters:**
- Frequency 2x lower: `* .5`
- Slower speed: `* .7`
- Smaller amplitude: `* .4` (40% of primary)

#### Wave Parameter Visualization:

```
Wave 1: amp=28  freq=0.018  speed=0.018  phase=0     → Slow, medium height
Wave 2: amp=18  freq=0.025  speed=0.024  phase=2.1   → Fast, low
Wave 3: amp=38  freq=0.012  speed=0.012  phase=0.7   → Very slow, high
Wave 4: amp=12  freq=0.040  speed=0.035  phase=4.2   → Very fast, small
```

**Layering Effect:**
```
          ╱╲    ╱╲    ╱╲         ← Wave 4 (fast)
       ╱─╱  ╲──╱  ╲──╱  ╲─╲      ← Wave 2
    ╱─╱                  ╲─╲     ← Wave 1
 ╱─╱                        ╲─╲  ← Wave 3 (slow)
═══════════════════════════════  ← Baseline (H * 0.55)
```

#### Canvas Rendering:

```javascript
ctx.clearRect(0, 0, W, H);  // Clear entire canvas
```

**Drawing Loop:**
```javascript
for (let x = 0; x <= W; x += 2) {  // 2px step for performance
    const yOff = /* wave formula */;
    const y = H * 0.55 + yOff;  // Baseline at 55% height
    
    x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
}
```

**Why 2px step?**
- Fewer points = faster rendering
- On 1920px wide screen: `1920 / 2 = 960` points
- Visually smooth (eye doesn't see difference)

**Wave Styling:**
```javascript
const alpha = .18 + i * .04;  // Opacity increases for each wave
ctx.strokeStyle = w.color + alpha + ')';  // Dynamic rgba string
ctx.lineWidth = w.width;  // Thickness from 0.7 to 2px
ctx.stroke();
```

---

### 1.3 Intersection Observer — Smart Appearance Tracking

#### Code:
```javascript
const io = new IntersectionObserver(entries => {
    entries.forEach(e => { 
        if (e.isIntersecting) e.target.classList.add('vis'); 
    });
}, { threshold: .1 });

document.querySelectorAll('.reveal,.tl-item,.legend-row').forEach(el => io.observe(el));
```

#### How Intersection Observer Works:

**1. Creating Observer:**
```javascript
const io = new IntersectionObserver(callback, options);
```

**Callback Function:**
```javascript
entries => {
    entries.forEach(e => { 
        if (e.isIntersecting) e.target.classList.add('vis'); 
    });
}
```

**`entries` Parameter:**
```javascript
[
    {
        isIntersecting: true,          // Element visible
        intersectionRatio: 0.45,       // 45% of element in viewport
        target: <div class="reveal">,  // DOM element
        time: 1234.56                  // Timestamp
    },
    // ... other elements
]
```

**2. Options:**
```javascript
{ threshold: .1 }
```

**threshold (trigger point):**
- `0.0` — triggers as soon as 1px of element appears
- `0.1` — triggers at 10% visibility
- `0.5` — triggers at 50% visibility
- `1.0` — triggers only at 100% visibility

**3. Element Registration:**
```javascript
document.querySelectorAll('.reveal,.tl-item,.legend-row').forEach(el => io.observe(el));
```
- Finds all elements with classes
- Adds them to observation list
- Observer automatically tracks scroll

#### CSS Part of Animation:

```css
.reveal {
    opacity: 0;
    transform: translateY(28px);
    transition: opacity .8s, transform .8s;
}

.reveal.vis {
    opacity: 1;
    transform: none;
}
```

**Process:**
1. Element in HTML: `<div class="reveal">`
2. CSS: invisible, shifted down 28px
3. User scrolls → element enters viewport
4. JavaScript adds class: `<div class="reveal vis">`
5. CSS transition smoothly animates opacity and transform

---

### 1.4 Staggered Animation — Domino Effect

#### Timeline Code:
```javascript
document.querySelectorAll('.tl-item').forEach((el, i) => {
    el.style.transitionDelay = (i * .12) + 's';
});
```

#### Cascade Mathematics:

**For 5 elements:**
```javascript
Element 0: delay = 0 * 0.12 = 0.00s   ──────────────────▶ Appears immediately
Element 1: delay = 1 * 0.12 = 0.12s   ────────────────────────▶ +120ms
Element 2: delay = 2 * 0.12 = 0.24s   ──────────────────────────────▶ +240ms
Element 3: delay = 3 * 0.12 = 0.36s   ────────────────────────────────────▶ +360ms
Element 4: delay = 4 * 0.12 = 0.48s   ──────────────────────────────────────────▶ +480ms
```

**Visually:**
```
Timeline:
   0ms  120ms  240ms  360ms  480ms
    ▼     ▼      ▼      ▼      ▼
    █     █      █      █      █
   [1]   [2]    [3]    [4]    [5]
```

#### Legends Code:
```javascript
document.querySelectorAll('.legend-row').forEach((el, i) => {
    el.style.transitionDelay = (i * .08) + 's';
    el.style.transition = 'opacity .7s, transform .7s, border-color .3s';
});
```

**Speed Difference:**
- Timeline: 120ms between elements (slower cascade)
- Legends: 80ms between elements (faster)

**Why different speeds?**
- Timeline has fewer elements → can be slower
- Legends have more elements → faster so not too long wait

---

### 1.5 Parallax — Depth Illusion

#### Code:
```javascript
const guitarWrap = document.querySelector('.guitar-wrap');

window.addEventListener('scroll', () => {
    if (guitarWrap) {
        const sy = window.scrollY;
        guitarWrap.style.transform = `translateY(${sy * .22}px)`;
    }
});
```

#### How Parallax Works:

**Basic Concept:**
```
User scrolls 100px down
│
├─ Background (body): doesn't move (0%)
├─ Guitar: moves 22px (22%)
└─ Foreground: would move 100px (100%)

Result: guitar appears "farther"
```

**Formula:**
```javascript
const sy = window.scrollY;  // How much user has scrolled
guitarWrap.style.transform = `translateY(${sy * .22}px)`;
```

**Examples:**
```javascript
Scroll:    0px → Guitar Y:    0px  (0 * 0.22)
Scroll:  100px → Guitar Y:   22px  (100 * 0.22)
Scroll:  500px → Guitar Y:  110px  (500 * 0.22)
Scroll: 1000px → Guitar Y:  220px  (1000 * 0.22)
```

**Parallax Coefficients:**
```
1.0 = moves at same speed (no effect)
0.5 = moves 2x slower
0.22 = moves ~4.5x slower (our case)
0.0 = doesn't move (fixed background)
```

#### Visual Effect:

```
Start (scroll = 0):
┌─────────────────────┐
│      GUITAR         │  ← Guitar in place
│         │           │
│         │           │
│         ▼           │
│         O           │
└─────────────────────┘

After scroll (scroll = 500px):
┌─────────────────────┐
│      (GUITAR)       │  ← Title scrolled up
│                     │
│         │           │
│         ▼           │  ← Guitar moves slower
│         O           │     (only 110px instead of 500px)
└─────────────────────┘

Result: guitar appears "in depth"
```

---

## PART 2: CSS Architecture

### 2.1 CSS Custom Properties — Centralized Palette

```css
:root {
    --ink: #0e0a06;           /* Almost black (main background) */
    --paper: #f5ede0;         /* Cream paper */
    --aged: #ede0cc;          /* Aged paper */
    --amber: #c97b2a;         /* Amber (primary accent) */
    --amber-dk: #8b4f12;      /* Dark amber */
    --gold: #e8a832;          /* Gold */
    --warm-wt: #fdf6ec;       /* Warm white */
    --rust: #a03a1a;          /* Rust */
    --cream: #f0e6d3;         /* Cream */
    --text-dk: #1a1208;       /* Dark text */
    --text-md: #4a3520;       /* Medium text */
    --text-lt: #7a6248;       /* Light text */
    --rule: rgba(139, 79, 18, 0.25);  /* Lines */
}
```

**Usage:**
```css
.hero-title {
    color: var(--warm-wt);  /* Instead of: color: #fdf6ec; */
}

.btn-fill {
    background: var(--amber);
}

.btn-fill:hover {
    background: var(--gold);
}
```

**Benefits:**
1. **Single source of truth** — change in one place, updates everywhere
2. **Semantic names** — `--amber` clearer than `#c97b2a`
3. **Easy theme switching** — can redefine via media query
4. **JavaScript access** — `document.documentElement.style.setProperty('--amber', '#ff0000')`

---

### 2.2 Cursor — CSS Magic

```css
body {
    cursor: none;  /* Hide system cursor */
}

#cur {
    position: fixed;         /* Doesn't scroll */
    width: 10px;
    height: 10px;
    background: var(--amber);
    border-radius: 50%;
    transform: translate(-50%, -50%);  /* Centering */
    mix-blend-mode: multiply;          /* Blending with background */
    pointer-events: none;              /* Clicks pass through */
}

#cur2 {
    position: fixed;
    width: 32px;
    height: 32px;
    border: 1.5px solid rgba(201, 123, 42, .5);
    border-radius: 50%;
    transform: translate(-50%, -50%);
    transition: transform .18s ease, width .3s, height .3s;
}
```

**Hover Interactivity:**
```css
body:has(a:hover) #cur {
    width: 18px;
    height: 18px;
    background: var(--rust);  /* Changes color */
}

body:has(a:hover) #cur2 {
    width: 50px;
    height: 50px;
    border-color: var(--rust);
}
```

**`:has()` selector:**
- Modern CSS (2023+)
- Reads: "body that contains a in hover state"
- No JavaScript!

---

### 2.3 Noise Texture — Vintage Effect

```css
body::after {
    content: '';
    position: fixed;
    inset: 0;  /* Shorthand for: top: 0; right: 0; bottom: 0; left: 0; */
    z-index: 1;
    pointer-events: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E");
    opacity: .028;
    mix-blend-mode: overlay;
}
```

**Breakdown:**

1. **`::after` pseudo-element** — creates virtual element without HTML
2. **Inline SVG** — base64-encoded SVG with noise filter
3. **feTurbulence** — SVG filter for generating Perlin noise
4. **`baseFrequency='.85'`** — grain size
5. **`numOctaves='4'`** — noise complexity (more = more detailed)
6. **`opacity: .028`** — barely noticeable (2.8%)
7. **`mix-blend-mode: overlay`** — blends with content below

**Effect:** Site looks like printed on old paper

---

### 2.4 Hero Animations — Sequential Appearance

```css
.hero-kicker {
    opacity: 0;
    animation: riseIn .9s .4s forwards;
}

.hero-title {
    opacity: 0;
    animation: riseIn .9s .6s forwards;
}

.hero-sub {
    opacity: 0;
    animation: riseIn .9s .8s forwards;
}

.hero-actions {
    opacity: 0;
    animation: riseIn .9s 1s forwards;
}

@keyframes riseIn {
    from {
        opacity: 0;
        transform: translateY(22px);
    }
    to {
        opacity: 1;
        transform: none;
    }
}
```

**Appearance Timeline:**
```
0.0s ────────────────────────────────
     [Page loading]

0.4s ────▶ hero-kicker appears
          "A Complete History"

0.6s ────▶ hero-title appears
          "THE ART OF SIX STRINGS"

0.8s ────▶ hero-sub appears
          "From ancient oud..."

1.0s ────▶ hero-actions appears
          [Read the Story] [Timeline]
```

**`forwards`:**
- Keeps last frame of animation
- Without it, element would return to `opacity: 0`

---

### 2.5 Guitar — SVG + CSS Effects

```css
.guitar-svg {
    filter: drop-shadow(0 0 80px rgba(201, 123, 42, .3)) 
            drop-shadow(0 0 140px rgba(139, 79, 18, .25));
}
```

**Drop shadows:**
- **First shadow:** 80px blur, amber
- **Second shadow:** 140px blur, darker
- **Effect:** Soft glow around guitar

**Glow Rings:**
```css
.guitar-glow-ring {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 115%;
    aspect-ratio: 1;  /* Square */
    border-radius: 50%;
    border: 1px solid rgba(201, 123, 42, .12);
    animation: slowSpin 30s linear infinite;
}

@keyframes slowSpin {
    to {
        transform: translate(-50%, -50%) rotate(360deg);
    }
}
```

**Two Rings:**
```css
.guitar-glow-ring:nth-child(2) {
    width: 130%;              /* Larger */
    border-color: rgba(201, 123, 42, .07);  /* More transparent */
    animation-duration: 50s;  /* Slower */
    animation-direction: reverse;  /* Counter-clockwise */
}
```

---

### 2.6 Grid Layout — Modern Layout

```css
#hero {
    display: grid;
    grid-template-columns: 1fr 1fr;  /* 50% + 50% */
    align-items: center;
}
```

**Responsiveness:**
```css
@media (max-width: 960px) {
    #hero {
        grid-template-columns: 1fr;  /* Single column */
    }
    .hero-right {
        display: none;  /* Hide guitar on mobile */
    }
}
```

**Timeline:**
```css
.tl-grid {
    display: grid;
    grid-template-columns: 80px 1fr;  /* Year | Description */
    gap: 24px;
}
```

**Brands:**
```css
.brands-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);  /* 3 columns */
    gap: 2px;
}

.brand-card:first-child,
.brand-card:last-child {
    grid-column: span 2;  /* First and last span 2 columns */
}
```

---

## PART 3: Advanced Techniques

### 3.1 Fluid Typography — Responsive Font Size

```css
.hero-title {
    font-size: clamp(4.5rem, 8.5vw, 9.5rem);
}
```

**Formula:** `clamp(minimum, preferred, maximum)`

**How it works:**
```
Screen 320px (mobile):
  8.5vw = 8.5% of 320px = 27.2px = 1.7rem < 4.5rem
  → Uses minimum: 4.5rem (72px)

Screen 800px (tablet):
  8.5vw = 8.5% of 800px = 68px = 4.25rem
  → Uses preferred: 4.25rem

Screen 2000px (large desktop):
  8.5vw = 8.5% of 2000px = 170px = 10.625rem > 9.5rem
  → Uses maximum: 9.5rem (152px)
```

**Advantage:** One CSS rule for all screen sizes!

---

### 3.2 Scroll-triggered Grid Stagger

```css
.tl-item {
    opacity: 0;
    transform: translateY(20px);
    transition: opacity .7s, transform .7s;
}

.tl-item.vis {
    opacity: 1;
    transform: none;
}
```

**JavaScript adds delays:**
```javascript
document.querySelectorAll('.tl-item').forEach((el, i) => {
    el.style.transitionDelay = (i * .12) + 's';
});
```

**Result:**
```
     [1]      [2]      [3]      [4]      [5]
      ↓        ↓        ↓        ↓        ↓
   0.00s    0.12s    0.24s    0.36s    0.48s
```

---

### 3.3 Performance: will-change

```css
.guitar-wrap {
    will-change: transform;
}
```

**What it does:**
- Tells browser: "This property will change frequently"
- Browser creates separate GPU layer
- Animations work smoother

**Don't overuse:**
```css
/* BAD */
* { will-change: transform; }  /* Overloads GPU */

/* GOOD */
.animated-element { will-change: transform; }  /* Only where needed */
```

---

### 3.4 Accessibility: prefers-reduced-motion

```css
@media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
    }
}
```

**For whom:**
- Users with vestibular disorders
- People who get motion sick from animations
- OS setting: "Reduce motion"

---

## PART 4: Mathematics and Algorithms

### 4.1 Cursor Easing Function

**Formula:** `rx += (target - current) * factor`

**Approach Graph:**
```
Position
   100 ┤                        ╭────────
       │                    ╭───╯
    75 ┤                ╭───╯
       │            ╭───╯
    50 ┤        ╭───╯
       │    ╭───╯
    25 ┤╭───╯
       │╯
     0 └─────────────────────────────────► Time
        0   5   10  15  20  25  30  35
              (frames at 60 FPS)
```

**Mathematical Explanation:**

This is **exponential interpolation** or **exponential ease-out**.

**Formula in expanded form:**
```
rx(t+1) = rx(t) + (mx - rx(t)) * 0.13

Simplifies to:
rx(t+1) = rx(t) * 0.87 + mx * 0.13
```

**Where:**
- `0.87 = 1 - 0.13` (current position coefficient)
- `0.13` (target position coefficient)

**Decay speed:**
```
After n frames: distance = initial_distance * (0.87)^n

n=10: distance = 1.0 * 0.87^10 ≈ 0.25 (75% completed)
n=20: distance = 1.0 * 0.87^20 ≈ 0.06 (94% completed)
n=30: distance = 1.0 * 0.87^30 ≈ 0.015 (98.5% completed)
```

---

### 4.2 Sinusoidal Waves

**Standard Wave:**
```
y = A * sin(ωx + φ)

Where:
A = amplitude (wave height)
ω = angular frequency (2π * frequency)
φ = phase (horizontal shift)
```

**Our Version:**
```javascript
y = sin(x * freq + t * speed + phase) * amp
```

**Comparison:**
- `x * freq` ≡ `ωx` (spatial frequency)
- `t * speed` — adds movement
- `phase` ≡ `φ` (initial shift)
- `amp` ≡ `A` (amplitude)

**Wave Period:**
```
T = 2π / ω = 2π / freq

For freq = 0.018:
T = 2π / 0.018 ≈ 349 pixels

On 1920px screen: 1920 / 349 ≈ 5.5 complete waves
```

---

### 4.3 Threshold in Intersection Observer

**Formula:**
```
isIntersecting = (visible_area / total_area) >= threshold
```

**Example:**
```
Element 200px tall:
  - Visible part: 50px
  - Ratio: 50 / 200 = 0.25 (25%)
  
If threshold = 0.1:
  0.25 >= 0.1 → true → add .vis class
```

---

## Final Knowledge Map

### JavaScript Concepts:
Event listeners (mousemove, scroll, resize)
DOM manipulation (classList, style)
Canvas 2D API
requestAnimationFrame loop
Intersection Observer API
ES6+ syntax (arrow functions, const/let, template literals)
IIFE (Immediately Invoked Function Expression)

### CSS Concepts:
Custom Properties (CSS Variables)
Grid and Flexbox
Keyframe animations
Transitions
Transform (translate, rotate)
Pseudo-elements (::before, ::after)
Pseudo-classes (:hover, :nth-child)
Media queries
Blend modes
Filters (drop-shadow)
Clamp() for responsive typography

### Mathematics:
Trigonometry (sin, cos)
Interpolation (linear interpolation)
Easing functions
Exponential decay

### Design:
Typographic hierarchy
Color palette
Spacing and rhythm
Visual hierarchy
Microinteractions
Responsive design

---

## Conclusion

This website demonstrates:

1. **Deep understanding of web technologies** — from low-level APIs to high-level design
2. **Mathematical skills** — application of trigonometry and interpolation in real project
3. **Performance** — using modern APIs for optimal operation
4. **Attention to detail** — micro-animations, typography, spacing
5. **Clean code** — readable, structured, commented

**Technical Level:** Senior Frontend Developer

---

<div align="center">

**Documentation prepared to demonstrate deep project understanding**

</div>

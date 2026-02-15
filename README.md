# STRING THEORY — Interactive History of the Guitar

![Status](https://img.shields.io/badge/status-production-success)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow)
![CSS3](https://img.shields.io/badge/CSS3-Animations-blue)
![Canvas](https://img.shields.io/badge/Canvas-API-orange)

An interactive landing page dedicated to the history of the guitar. The project demonstrates advanced frontend development techniques using vanilla JavaScript, CSS animations, and Canvas API.

---

## Table of Contents

- [Project Overview](#-project-overview)
- [Tech Stack](#-tech-stack)
- [Key Features](#-key-features)
- [Code Architecture](#-code-architecture)
- [Detailed Component Explanations](#-detailed-component-explanations)
- [Performance](#-performance)
- [Running the Project](#-running-the-project)

---

## Project Overview

**STRING THEORY** is a single-page website that tells the story of the guitar through five chapters: from ancient instruments to rock and roll legends. The project combines editorial design with modern web technologies.

### What's Implemented:

- **Custom cursor** with following effect
- **Animated waves** on Canvas with mathematical functions
- **Scroll reveal animations** with Intersection Observer API
- **Parallax effect** for the main guitar image
- **Responsive design** for all devices
- **Premium typography** with Google Fonts
- **Smooth navigation** with anchor links

---

## Tech Stack

### Core Technologies:
- **HTML5** — semantic markup
- **CSS3** — custom properties, Grid, Flexbox, animations
- **JavaScript (Vanilla ES6+)** — no frameworks or libraries
- **Canvas API** — generative real-time graphics
- **Intersection Observer API** — optimized scroll tracking

### Design Tools:
- **Google Fonts**: Playfair Display, Libre Baskerville, Bebas Neue
- **SVG graphics** — vector guitar image
- **CSS Variables** — centralized color palette

---

## Key Features

### 1. Custom Cursor
**File:** `script.js` (lines 2-11)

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
```

**How it works:**
- Two elements: `#cur` (main) and `#cur2` (trailing circle)
- **Main cursor** follows the mouse 1:1
- **Trailing cursor** uses **interpolation** (easing): `rx += (mx - rx) * 0.13`
  - Formula creates a "chasing" effect — the farther from target, the faster the movement
  - Coefficient 0.13 determines following speed
- `requestAnimationFrame` ensures 60 FPS
- Cursors enlarge on link hover (CSS `:has(a:hover)`)

**CSS:**
- `#cur`: 10px × 10px, amber color, `mix-blend-mode: multiply`
- `#cur2`: 32px × 32px, border-only, slower animation
- `mouseenter`/`mouseleave` events control visibility

---

### 2. Wave Animation on Canvas
**File:** `script.js` (lines 14-55)

```javascript
const waves = [
    { amp: 28, freq: .018, speed: .018, phase: 0, color: 'rgba(201,123,42,', width: 2 },
    { amp: 18, freq: .025, speed: .024, phase: 2.1, color: 'rgba(232,168,50,', width: 1.2 },
    { amp: 38, freq: .012, speed: .012, phase: 0.7, color: 'rgba(160,80,26,', width: 1.5 },
    { amp: 12, freq: .04, speed: .035, phase: 4.2, color: 'rgba(232,168,50,', width: .7 },
];
```

**Wave Mathematics:**
```javascript
const yOff = Math.sin(x * w.freq + t * w.speed + w.phase) * w.amp
    + Math.sin(x * w.freq * .5 + t * w.speed * .7) * w.amp * .4;
const y = H * 0.55 + yOff;
```

**Formula Explanation:**
1. **First wave**: `Math.sin(x * freq + t * speed + phase) * amp`
   - `x * freq` — spatial frequency (how often the wave repeats)
   - `t * speed` — temporal component (wave movement speed)
   - `phase` — phase shift (starting offset)
   - `amp` — amplitude (wave height)

2. **Second wave (harmonic)**: adds complexity
   - Frequency 2x lower (`.5`)
   - Speed ~1.4x slower (`.7`)
   - Amplitude 2.5x smaller (`.4`)
   - Creates **organic, natural movement**

3. **Wave layers:**
   - 4 waves with different parameters
   - Different colors (amber shades)
   - Different line thickness (0.7-2px)
   - Together create depth illusion

**Canvas rendering:**
- Canvas stretches across full window width
- Fixed height: 180px
- Positioned at bottom of screen (`position: fixed; bottom: 0`)
- Semi-transparent: `opacity: .55`
- Updates every frame (60 FPS)

**Scroll adaptation:**
```javascript
const scrollY = window.scrollY;
```
- Variable `scrollY` available in function (not used in current version)
- Can add: `+ scrollY * 0.001` for scroll reaction

---

### 3. Scroll Reveal Animations
**File:** `script.js` (lines 58-61)

```javascript
const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('vis'); });
}, { threshold: .1 });
document.querySelectorAll('.reveal,.tl-item,.legend-row').forEach(el => io.observe(el));
```

**Working Principle:**
1. **Intersection Observer API** — modern browser API for tracking element visibility
2. **Threshold: 0.1** — element considered visible when 10% of its area is in viewport
3. When element appears, class `.vis` is added
4. CSS transitions activate automatically:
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

**Observed elements:**
- `.reveal` — general content sections
- `.tl-item` — timeline elements
- `.legend-row` — legendary guitarist cards

**Intersection Observer Benefits:**
- Doesn't block main thread (async)
- Battery-friendly (doesn't work when minimized)
- Precise (triggers only on actual appearance)

---

### 4. Staggered Animations (Cascading Delay)
**File:** `script.js` (lines 64-72)

```javascript
// Timeline
document.querySelectorAll('.tl-item').forEach((el, i) => {
    el.style.transitionDelay = (i * .12) + 's';
});

// Legends
document.querySelectorAll('.legend-row').forEach((el, i) => {
    el.style.transitionDelay = (i * .08) + 's';
    el.style.transition = 'opacity .7s, transform .7s, border-color .3s';
});
```

**Effect:**
- Elements appear **in sequence**, not simultaneously
- Delay between elements: 120ms (timeline) / 80ms (legends)
- Creates sensation of **smooth content unveiling**

**Mathematics:**
- 1st element: `0 * 0.12 = 0s` (immediately)
- 2nd element: `1 * 0.12 = 0.12s`
- 3rd element: `2 * 0.12 = 0.24s`
- And so on...

---

### 5. Guitar Parallax Effect
**File:** `script.js` (lines 75-81)

```javascript
const guitarWrap = document.querySelector('.guitar-wrap');
window.addEventListener('scroll', () => {
    if (guitarWrap) {
        const sy = window.scrollY;
        guitarWrap.style.transform = `translateY(${sy * .22}px)`;
    }
});
```

**How it works:**
- Listens to `scroll` event on window
- Gets current scroll position: `window.scrollY`
- Moves guitar by `22%` of scroll amount
- Coefficient 0.22:
  - Less than 1 = guitar moves slower than background
  - Creates depth illusion (guitar appears "farther")

**Optimization:**
- Element existence check: `if (guitarWrap)`
- For high traffic, consider adding **debounce** or **requestAnimationFrame**

---

## Code Architecture

### File Structure:
```
guitar-website/
├── guitar.html      # Main HTML markup (514 lines)
├── style.css        # Styles and animations (1156 lines)
├── script.js        # JavaScript logic (81 lines)
└── README.md        # Documentation (this file)
```

### HTML Structure:

```html
<!DOCTYPE html>
<body>
  <!-- Custom cursor -->
  <div id="cur"></div>
  <div id="cur2"></div>
  
  <!-- Canvas waves -->
  <canvas id="waveCanvas"></canvas>
  
  <!-- Navigation -->
  <nav>...</nav>
  
  <!-- Sections -->
  <section id="hero">...</section>
  <section id="origin">...</section>
  <section id="timeline">...</section>
  <section id="brands">...</section>
  <section id="anatomy">...</section>
  <section id="legends">...</section>
  <section id="cta">...</section>
  
  <!-- Footer -->
  <footer>...</footer>
</body>
```

---

## CSS Architecture

### 1. Color Scheme (CSS Variables)
```css
:root {
    --ink: #0e0a06;           /* Main background */
    --paper: #f5ede0;         /* Light paper */
    --amber: #c97b2a;         /* Amber accent */
    --gold: #e8a832;          /* Gold */
    --warm-wt: #fdf6ec;       /* Warm white */
    --rust: #a03a1a;          /* Rust */
}
```

**Palette inspired by:**
- Vintage newspapers and magazines
- Guitar wood (amber tones)
- Warm kerosene lamp light

### 2. Typographic Hierarchy

```css
/* Headings */
font-family: 'Playfair Display', serif;  /* Elegant serif */
font-weight: 900;
font-size: clamp(4.5rem, 8.5vw, 9.5rem); /* Responsive size */

/* Body text */
font-family: 'Libre Baskerville', serif; /* Readable serif */

/* Accents and labels */
font-family: 'Bebas Neue', sans-serif;   /* Condensed sans */
```

**Fluid Typography:**
```css
font-size: clamp(4.5rem, 8.5vw, 9.5rem);
```
- Minimum: 4.5rem (on mobile)
- Preferred: 8.5vw (scales with viewport)
- Maximum: 9.5rem (on large screens)

### 3. Grid Layout

```css
#hero {
    display: grid;
    grid-template-columns: 1fr 1fr;  /* Two equal columns */
    align-items: center;
}
```

**Responsiveness:**
```css
@media (max-width: 960px) {
    #hero {
        grid-template-columns: 1fr;  /* Single column on mobile */
    }
}
```

### 4. Advanced Effects

**Noise Texture:**
```css
body::after {
    content: '';
    background-image: url("data:image/svg+xml,...");
    opacity: .028;
    mix-blend-mode: overlay;
}
```
- Adds grain like old photo paper
- Uses inline SVG with `feTurbulence` filter
- Minimal opacity for subtle effect

**Glow Rings:**
```css
.guitar-glow-ring {
    border: 1px solid rgba(201, 123, 42, .12);
    animation: slowSpin 30s linear infinite;
}

@keyframes slowSpin {
    to { transform: translate(-50%, -50%) rotate(360deg); }
}
```
- Two rings around guitar
- Rotate in opposite directions
- Create "aura" around instrument

---

## Performance

### Animation Optimization:

1. **requestAnimationFrame** instead of `setInterval`:
   ```javascript
   (function loop() {
       // ... animation code
       requestAnimationFrame(loop);
   })();
   ```
   - Syncs with monitor refresh rate
   - Automatic pause on inactive tab
   - 60 FPS without CPU overload

2. **CSS Transform instead of Top/Left:**
   ```css
   transform: translateY(20px);  /* GPU-accelerated */
   /* NOT: top: 20px; — layout recalculation */
   ```

3. **will-change hint** (can be added):
   ```css
   .guitar-wrap {
       will-change: transform;
   }
   ```

### Accessibility:

- Semantic HTML tags (`<nav>`, `<section>`, `<footer>`)
- `aria-hidden="true"` for decorative elements
- Alt text for images (if added)
- Cursor hidden (`cursor: none`) — may be problematic for some users

---

## Running the Project

### Option 1: Direct Opening
```bash
# Open guitar.html in browser
open guitar.html  # macOS
start guitar.html # Windows
```

### Requirements:
- Modern browser (Chrome 90+, Firefox 88+, Safari 14+)
- JavaScript enabled
- Internet (for loading Google Fonts)

---

## Technical Achievements

### What the Project Demonstrates:

1. **Vanilla JavaScript** — no jQuery, no frameworks
   - DOM API understanding
   - Canvas work
   - Event handling
   - Animation loop

2. **Advanced CSS** — no Bootstrap, no Tailwind
   - CSS Grid and Flexbox
   - Custom Properties (variables)
   - Keyframe animations
   - Responsive design
   - Blend modes and filters

3. **Mathematics in Code**
   - Trigonometry for waves: `Math.sin()`
   - Interpolation for cursor: `rx += (mx - rx) * 0.13`
   - Easing functions

4. **Performance**
   - requestAnimationFrame
   - Intersection Observer API
   - CSS transforms (GPU)
   - Debouncing (if added)

5. **UX/UI Design**
   - Editorial layout
   - Micro-animations
   - Smooth transitions
   - Visual hierarchy

---

## Possible Improvements

### Performance:
```javascript
// Add throttle for scroll event
const throttle = (func, limit) => {
    let inThrottle;
    return function() {
        if (!inThrottle) {
            func.apply(this, arguments);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
};

window.addEventListener('scroll', throttle(() => {
    // parallax code
}, 16)); // ~60 FPS
```

### Accessibility:
```css
/* Respect prefers-reduced-motion */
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

### SEO:
```html
<meta name="description" content="History of the guitar from ancient oud to electric rock and roll">
<meta property="og:title" content="STRING THEORY — Guitar History">
<meta property="og:image" content="preview.jpg">
```

---

## Key Concepts

### 1. Separation of Concerns
- **HTML** — structure and content
- **CSS** — presentation and styles
- **JS** — behavior and interactivity

### 2. Progressive Enhancement
- Base content works without JS
- Animations add "wow-effect"
- Responsive design for all devices

### 3. Modern Web APIs
- Intersection Observer
- Canvas 2D Context
- RequestAnimationFrame
- CSS Custom Properties
- CSS Grid/Flexbox

---

## Project Statistics

- **HTML:** 514 lines (structure)
- **CSS:** 1156 lines (styles)
- **JavaScript:** 81 lines (logic)
- **Total size:** ~40KB (excluding fonts)
- **Content sections:** 7
- **Animated elements:** 30+
- **Development hours:** ~15-20

---

## What I Learned/Applied

### JavaScript:
- Event listeners and delegation
- Canvas API and 2D rendering
- RequestAnimationFrame loop
- Intersection Observer API
- DOM manipulation
- ES6+ syntax (arrow functions, const/let)

### CSS:
- CSS Grid and Flexbox layouts
- CSS Custom Properties (variables)
- Keyframe animations
- Transform and transition
- Pseudo-elements (::before, ::after)
- Blend modes
- Responsive design with media queries
- Clamp() for fluid typography

### Design:
- Typography and visual hierarchy
- Color theory (monochromatic palette)
- Spacing and rhythm
- Micro-interactions
- Editorial design principles

---

## License

This project was created for educational purposes and frontend development skills demonstration.

---

## Contact

**Author:** KORBUT Serhii
**GitHub:** https://github.com/Korbut-Serhii
**Email:** cepikfol@gmail.com

---

<div align="center">

**Made with ❤️ and many lines of code**

*"Four thousand years of human longing, compressed into six strings and a hollow box."*

</div>

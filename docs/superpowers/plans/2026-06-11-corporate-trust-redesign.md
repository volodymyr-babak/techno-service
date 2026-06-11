# ТехноСервіс Corporate Trust Redesign — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restyle the single-page ТехноСервіс landing into a "Corporate Trust" look — a disciplined navy + teal system that feels established and professional — without changing content, stack, or hosting.

**Architecture:** Pure restyle of the existing three-file static site (`index.html`, `css/styles.css`, `js/main.js`). The bulk of work is replacing the `:root` design tokens and component CSS. HTML changes are limited to three structural additions (utility bar, hero request-card, no markup change to brands). One JS change lets the mailto handler bind to both forms.

**Tech Stack:** Vanilla HTML5, CSS (custom properties), vanilla JS. Rubik + Manrope (Google Fonts). GitHub Pages (`.nojekyll`). No build step, no test runner.

**Verification model:** This is a static site with no test framework. Each task is verified by (a) `grep` checks for token/color correctness and (b) opening `index.html` in a browser to confirm the section renders correctly. "Expected" describes what you should see. Commit after each task.

**Branch:** Work on `redesign/corporate-trust` (already created; the design spec is committed there). Commit with inline identity — this repo has no git user configured:
`git -c user.name="Volodymyr Babak" -c user.email="vbabak@thingsboard.io" commit ...`

**Reference spec:** `docs/superpowers/specs/2026-06-11-corporate-trust-redesign-design.md`

---

## File Structure

- `css/styles.css` — all visual changes. Modified throughout (tokens + every component block).
- `index.html` — structural additions only: utility bar (before `<header>`), hero request-card (replaces `.hero-visual` illustration), hero background grid (replaces blobs). All other sections keep markup.
- `js/main.js` — one change: bind the mailto submit handler to all `form[data-mailto]` instead of the first.

---

## Task 1: Design tokens & primitives

Replace the color/shape system at the root. This repaints buttons, eyebrows, and the hero text-accent because they reference these tokens.

**Files:**
- Modify: `css/styles.css:7-44` (`:root`), `css/styles.css:74-82` (`.eyebrow`/`.lead`), `css/styles.css:99-106` (button colors)

- [ ] **Step 1: Replace the `:root` block**

Replace `css/styles.css` lines 7-44 (the entire `:root { ... }`) with:

```css
:root {
  --ink:        #13224f;
  --ink-soft:   #4a5578;
  --ink-mute:   #8a92ad;

  --navy-900:   #0f1c40;
  --navy-800:   #122047;
  --navy:       #13224f;
  --navy-700:   #1b2c5e;

  --teal-700:   #0f766e;
  --teal:       #0d9488;
  --teal-500:   #14b8a6;
  --teal-300:   #5eead4;
  --teal-50:    #effcf9;

  --paper:      #f4f6fb;
  --surface:    #ffffff;
  --surface-2:  #f8f9fe;
  --line:       #e7eaf3;
  --line-soft:  #eef1f7;
  --ok:         #0d9488;

  --shadow-sm:  0 1px 2px rgba(18, 32, 79, .05), 0 2px 6px rgba(18, 32, 79, .05);
  --shadow:     0 6px 16px rgba(18, 32, 79, .07), 0 18px 40px -22px rgba(18, 32, 79, .28);
  --shadow-lg:  0 12px 30px rgba(18, 32, 79, .10), 0 40px 80px -34px rgba(15, 28, 64, .45);
  --shadow-navy: 0 12px 26px -10px rgba(19, 34, 79, .5);
  --shadow-teal: 0 12px 24px -10px rgba(13, 148, 136, .5);

  --grad-navy:  linear-gradient(135deg, #17284f 0%, #0d1730 100%);
  --grad-teal:  linear-gradient(135deg, #14b8a6 0%, #0d9488 100%);

  --font-display: 'Rubik', system-ui, sans-serif;
  --font-body:    'Manrope', system-ui, -apple-system, sans-serif;

  --wrap: 1200px;
  --radius: 12px;
  --radius-sm: 8px;
  --radius-lg: 16px;
  --ease: cubic-bezier(.22, 1, .36, 1);
}
```

- [ ] **Step 2: Repaint eyebrow + heading color**

Replace `css/styles.css` lines 67 and 74-82. Line 67 (`h1, h2, h3, h4 { ... color: var(--indigo-900); }`) — change `var(--indigo-900)` to `var(--navy)`. Then replace the `.eyebrow`/`.lead` block (74-82) with:

```css
.eyebrow {
  display: inline-flex; align-items: center; gap: .55em;
  font-family: var(--font-body); font-weight: 700; font-size: .8rem;
  letter-spacing: .16em; text-transform: uppercase; color: var(--teal-700);
}
.eyebrow::before { content: ""; width: 24px; height: 3px; background: var(--grad-teal); border-radius: 3px; }
.eyebrow.on-dark { color: var(--teal-300); }
.lead { font-size: clamp(1.1rem, 1rem + .4vw, 1.28rem); color: var(--ink-soft); }
.text-orange { color: var(--teal); }
```

- [ ] **Step 3: Repaint buttons**

Replace `css/styles.css` lines 99-106 with:

```css
.btn-primary { background: var(--navy); color: #fff; box-shadow: var(--shadow-navy); }
.btn-primary:hover { transform: translateY(-2px); box-shadow: 0 16px 30px -10px rgba(19,34,79,.6); }
.btn-accent { background: var(--grad-teal); color: #fff; box-shadow: var(--shadow-teal); }
.btn-accent:hover { transform: translateY(-2px); box-shadow: 0 16px 30px -10px rgba(13,148,136,.62); }
.btn-ghost { background: var(--surface); color: var(--navy); box-shadow: inset 0 0 0 1.5px var(--line); }
.btn-ghost:hover { box-shadow: inset 0 0 0 1.5px var(--teal); color: var(--teal-700); transform: translateY(-2px); }
.btn-light { background: rgba(255,255,255,.12); color: #fff; box-shadow: inset 0 0 0 1.5px rgba(255,255,255,.4); backdrop-filter: blur(6px); }
.btn-light:hover { background: rgba(255,255,255,.2); transform: translateY(-2px); }
```

Also soften the button radius: line ~94 `border-radius: 100px;` → `border-radius: 10px;`.

- [ ] **Step 4: Verify no broken references remain to old indigo tokens used in this task**

Run: `grep -nE "var\(--indigo|var\(--orange|--grad-indigo|--grad-orange|--grad-dark|--shadow-indigo|--shadow-orange" css/styles.css`
Expected: matches still exist in later sections (hero, svc, prices, etc.) — that's fine, later tasks fix them. Confirm the `:root`, `.eyebrow`, and `.btn-*` lines you edited are NOT in the output.

- [ ] **Step 5: Browser check**

Open `index.html`. Expected: headings are navy, eyebrow label + its dash are teal, primary CTA buttons are teal, "Подивитися ціни" ghost button has a hairline border with teal hover. Buttons are rounded-rectangles, not full pills. (Hero background and illustration still look old — fixed in Task 3.)

- [ ] **Step 6: Commit**

```bash
git -c user.name="Volodymyr Babak" -c user.email="vbabak@thingsboard.io" \
  add css/styles.css && \
git -c user.name="Volodymyr Babak" -c user.email="vbabak@thingsboard.io" \
  commit -m "feat: navy + teal design tokens and button/eyebrow primitives"
```

---

## Task 2: Utility bar + header

Add the thin navy "established business" bar above the sticky header and refine the header to the new system.

**Files:**
- Modify: `index.html:20-21` (insert before `<header>`)
- Modify: `css/styles.css:109-110` (header bg), add `.topbar` block; `css/styles.css:113` (logo-mark), `css/styles.css:118-119` (nav link hover, nav-phone color)

- [ ] **Step 1: Add the utility bar markup**

In `index.html`, immediately after `<body>` (line 18) and before the `<!-- HEADER -->` comment, insert:

```html
  <!-- ============ TOP UTILITY BAR ============ -->
  <div class="topbar">
    <div class="wrap topbar-inner">
      <span class="tb-item tb-loc">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" stroke-linejoin="round"/><circle cx="12" cy="10" r="3"/></svg>
        Київ, вул. Бориспільська 11А
      </span>
      <span class="tb-item tb-hours">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        Пн–Сб 9:00–19:00
      </span>
      <a class="tb-item tb-phone" href="tel:+380505460077">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8.1 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z" stroke-linecap="round" stroke-linejoin="round"/></svg>
        +380 (50) 546 00 77
      </a>
    </div>
  </div>
```

- [ ] **Step 2: Add `.topbar` CSS**

Insert immediately before the `/* ---------- Header ---------- */` comment (before line 108) in `css/styles.css`:

```css
/* ---------- Top utility bar ---------- */
.topbar { background: var(--navy-900); color: rgba(255,255,255,.72); font-size: .82rem; }
.topbar-inner { display: flex; align-items: center; gap: 1.6rem; height: 38px; }
.tb-item { display: inline-flex; align-items: center; gap: .45em; }
.tb-item svg { width: 15px; height: 15px; color: var(--teal-300); }
.tb-phone { margin-left: auto; font-weight: 700; color: #fff; }
.tb-phone:hover { color: var(--teal-300); }
@media (max-width: 620px) {
  .topbar-inner { height: auto; gap: .4rem 1.1rem; flex-wrap: wrap; padding-block: .5rem; justify-content: center; font-size: .76rem; }
  .tb-phone { margin-left: 0; }
}
```

- [ ] **Step 3: Refine header to the new system**

In `css/styles.css`:
- Line 109: change `.site-header { ... top: 0; ...` background tokens stay (they reference `--paper`/`--surface` which are fine). No change needed unless desired.
- Line 113 `.brand .logo-mark`: change `background: var(--grad-indigo);` → `background: var(--navy); color: var(--teal-300);`.
- Line 118 `.nav-links a:hover, .nav-links a[aria-current="page"]`: change `color: var(--indigo-700); background: var(--indigo-50);` → `color: var(--teal-700); background: var(--teal-50);`.
- Line 119 `.nav-phone`: change `color: var(--indigo-700);` → `color: var(--navy);`.
- Line 132 `.nav-toggle span { ... background: var(--indigo-900); ... }` → `background: var(--navy);`.

- [ ] **Step 4: Browser check**

Open `index.html`. Expected: a thin dark navy bar across the very top with location (left), hours, and a white phone number (right). Logo mark tile is navy with a teal icon. Nav link hover is teal on a pale teal background. On a narrow window (<620px) the utility bar wraps and centers.

- [ ] **Step 5: Commit**

```bash
git -c user.name="Volodymyr Babak" -c user.email="vbabak@thingsboard.io" \
  add index.html css/styles.css && \
git -c user.name="Volodymyr Babak" -c user.email="vbabak@thingsboard.io" \
  commit -m "feat: add top utility bar and refine header colors"
```

---

## Task 3: Hero — navy panel, grid texture, request-card

Replace the blob background with a navy hero panel + grid texture, and swap the decorative SVG illustration for a working quick-request card. Update JS so both forms submit via mailto.

**Files:**
- Modify: `index.html:46-109` (hero section)
- Modify: `css/styles.css:137-167` (hero + illustration blocks)
- Modify: `js/main.js:37-52` (form handler)

- [ ] **Step 1: Replace the hero background markup**

In `index.html`, replace the `<div class="hero-bg" aria-hidden="true">...</div>` block (lines 47-51) with:

```html
      <div class="hero-bg" aria-hidden="true"><span class="grid-tex"></span></div>
```

- [ ] **Step 2: Replace the hero visual with a request-card form**

In `index.html`, replace the entire `<div class="hero-visual reveal d2"> ... </div>` block (lines 73-107) with:

```html
        <div class="hero-visual reveal d2">
          <form class="request-card" data-mailto="stymulation.kyiv@gmail.com" novalidate>
            <span class="rc-tag">Заявка на ремонт</span>
            <h2 class="rc-title">Опишіть проблему — ми передзвонимо</h2>
            <div class="field">
              <label for="h-name">Імʼя</label>
              <input type="text" id="h-name" name="name" placeholder="Ваше імʼя" required>
            </div>
            <div class="field">
              <label for="h-phone">Телефон</label>
              <input type="tel" id="h-phone" name="phone" placeholder="+380 __ ___ __ __" required>
            </div>
            <div class="field">
              <label for="h-device">Тип техніки / проблема</label>
              <input type="text" id="h-device" name="device" placeholder="Напр.: ноутбук Lenovo, не вмикається">
            </div>
            <button type="submit" class="btn btn-accent">
              Надіслати заявку
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m22 2-7 20-4-9-9-4 20-7Z" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
            <p class="rc-note">Безкоштовна консультація. Або просто зателефонуйте.</p>
          </form>
        </div>
```

- [ ] **Step 3: Replace hero CSS (background + visual)**

In `css/styles.css`, replace lines 138-167 (from `.hero {` through the `.hero-chip.c2` rules) with:

```css
.hero { position: relative; background: var(--grad-navy); color: #fff; padding-top: clamp(2.8rem, 5vw, 4.5rem); padding-bottom: clamp(3.2rem, 6vw, 5.5rem); overflow: clip; }
.hero-bg { position: absolute; inset: 0; z-index: 0; pointer-events: none; }
.hero-bg .grid-tex { position: absolute; inset: 0; background-image: linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px); background-size: 34px 34px; mask-image: radial-gradient(ellipse 90% 80% at 60% 30%, #000 30%, transparent 78%); }
.hero-inner { position: relative; z-index: 1; display: grid; grid-template-columns: 1.1fr .9fr; gap: clamp(2rem, 5vw, 4rem); align-items: center; }
.hero-copy h1 { margin: 1.1rem 0 0; color: #fff; }
.hero-copy h1 .accent { color: var(--teal-300); -webkit-text-fill-color: currentColor; }
.hero-copy .lead { margin-top: 1.3rem; max-width: 48ch; color: rgba(231,236,248,.85); }
.hero-actions { display: flex; flex-wrap: wrap; gap: .9rem; margin-top: 2rem; }
.hero-trust { display: flex; flex-wrap: wrap; gap: 1.5rem; margin-top: 2.4rem; }
.hero-trust .ti { display: flex; align-items: center; gap: .6rem; }
.hero-trust .ti .ic { width: 38px; height: 38px; flex: none; border-radius: 10px; display: grid; place-items: center; background: rgba(94,234,212,.14); color: var(--teal-300); }
.hero-trust .ti .ic svg { width: 20px; height: 20px; }
.hero-trust .ti b { display: block; font-weight: 800; font-family: var(--font-display); font-size: 1rem; color: #fff; line-height: 1.1; }
.hero-trust .ti span { font-size: .82rem; color: rgba(231,236,248,.6); }

/* hero request card */
.hero-visual { position: relative; z-index: 1; }
.request-card { background: var(--surface); border-radius: var(--radius-lg); padding: clamp(1.4rem, 3vw, 2rem); box-shadow: var(--shadow-lg); border: 1px solid rgba(255,255,255,.5); }
.request-card .rc-tag { display: inline-block; font-size: .72rem; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--teal-700); }
.request-card .rc-title { font-size: 1.2rem; margin: .4rem 0 1.2rem; color: var(--navy); }
.request-card .field { margin-bottom: .85rem; }
.request-card .btn { width: 100%; justify-content: center; margin-top: .3rem; }
.request-card .rc-note { font-size: .8rem; color: var(--ink-mute); margin-top: .9rem; text-align: center; }
```

- [ ] **Step 4: Update the mobile hero breakpoint**

`css/styles.css` line 155 currently: `@media (max-width: 920px) { .hero-inner { grid-template-columns: 1fr; } .hero-visual { max-width: 480px; margin-inline: auto; } }` — keep as-is (it already stacks and centers). No change required.

- [ ] **Step 5: Make the mailto handler bind to all forms**

In `js/main.js`, replace lines 37-52 (the `const form = ...` block) with:

```javascript
  const forms = document.querySelectorAll('form[data-mailto]');
  forms.forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const to = form.getAttribute('data-mailto');
      const v = (n) => (form.elements[n] && form.elements[n].value || '').trim();
      const subject = encodeURIComponent('Заявка на ремонт з сайту ТехноСервіс' + (v('name') ? ' — ' + v('name') : ''));
      const body = encodeURIComponent(
        'Імʼя: ' + v('name') + '\n' +
        'Телефон: ' + v('phone') + '\n' +
        'Тип техніки / послуга: ' + v('device') + '\n\n' +
        'Опис проблеми:\n' + v('message')
      );
      window.location.href = 'mailto:' + to + '?subject=' + subject + '&body=' + body;
    });
  });
```

- [ ] **Step 6: Browser check**

Open `index.html`. Expected: hero is now a deep navy panel with a faint technical grid; headline is white with "офісної техніки" in teal; lead text is light; three trust items show teal icon tiles with white labels (no numbers). On the right is a white request card with name/phone/device fields and a teal "Надіслати заявку" button. Fill the hero card and submit — your mail client opens with the prefilled заявка. Resize below 920px — card drops below the copy and centers.

- [ ] **Step 7: Commit**

```bash
git -c user.name="Volodymyr Babak" -c user.email="vbabak@thingsboard.io" \
  add index.html css/styles.css js/main.js && \
git -c user.name="Volodymyr Babak" -c user.email="vbabak@thingsboard.io" \
  commit -m "feat: navy hero panel with grid texture and request-card form"
```

---

## Task 4: Brands strip

Restyle the brand list into a tidy strip with a teal hover. Markup unchanged.

**Files:**
- Modify: `css/styles.css:170-174`

- [ ] **Step 1: Replace the brands CSS**

Replace `css/styles.css` lines 170-174 with:

```css
.brands { border-block: 1px solid var(--line); background: var(--surface); }
.brands .wrap { display: flex; align-items: center; flex-wrap: wrap; gap: 1rem 2rem; padding-block: 1.5rem; justify-content: center; }
.brands span.lbl { font-size: .8rem; letter-spacing: .12em; text-transform: uppercase; color: var(--ink-mute); font-weight: 700; padding-right: 1.6rem; border-right: 1px solid var(--line); }
.brands .b { font-family: var(--font-display); font-weight: 700; font-size: 1.1rem; color: var(--ink-mute); opacity: .85; transition: color .2s, opacity .2s; }
.brands .b:hover { color: var(--teal-700); opacity: 1; }
@media (max-width: 620px) { .brands span.lbl { border-right: 0; padding-right: 0; width: 100%; text-align: center; } }
```

- [ ] **Step 2: Browser check**

Open `index.html`. Expected: a centered row — "Обслуговуємо" label with a hairline divider on its right, then brand names that turn teal on hover.

- [ ] **Step 3: Commit**

```bash
git -c user.name="Volodymyr Babak" -c user.email="vbabak@thingsboard.io" \
  add css/styles.css && \
git -c user.name="Volodymyr Babak" -c user.email="vbabak@thingsboard.io" \
  commit -m "feat: restyle brands strip with divider and teal hover"
```

---

## Task 5: Services cards

Squared cards, hairline border, teal icon tile, teal "від" tag.

**Files:**
- Modify: `css/styles.css:183-197`

- [ ] **Step 1: Replace the services CSS**

Replace `css/styles.css` lines 183-197 (`.svc { ... }` through `.svc .from { ... }`) with:

```css
.svc {
  background: var(--surface); border-radius: var(--radius); padding: clamp(1.5rem, 3vw, 2rem);
  box-shadow: var(--shadow-sm); border: 1px solid var(--line);
  transition: transform .35s var(--ease), box-shadow .35s var(--ease), border-color .35s;
  position: relative; overflow: hidden;
}
.svc::after { content: ""; position: absolute; left: 0; top: 0; height: 3px; width: 100%; background: var(--grad-teal); transform: scaleX(0); transform-origin: left; transition: transform .35s var(--ease); }
.svc:hover { transform: translateY(-4px); box-shadow: var(--shadow); border-color: var(--teal-50); }
.svc:hover::after { transform: scaleX(1); }
.svc .ico { width: 54px; height: 54px; border-radius: 12px; display: grid; place-items: center; background: var(--teal-50); color: var(--teal-700); margin-bottom: 1.2rem; transition: background .35s, color .35s; }
.svc:hover .ico { background: var(--grad-teal); color: #fff; }
.svc .ico svg { width: 28px; height: 28px; }
.svc h3 { margin-bottom: .5rem; }
.svc p { font-size: .96rem; }
.svc .from { display: inline-block; margin-top: 1rem; font-weight: 700; color: var(--teal-700); font-size: .92rem; }
```

- [ ] **Step 2: Browser check**

Open `index.html` → Services. Expected: six cards with hairline borders and squared (12px) corners; teal-tinted icon tiles that fill teal on hover; a teal top-edge accent slides in on hover; "від X грн" tags are teal.

- [ ] **Step 3: Commit**

```bash
git -c user.name="Volodymyr Babak" -c user.email="vbabak@thingsboard.io" \
  add css/styles.css && \
git -c user.name="Volodymyr Babak" -c user.email="vbabak@thingsboard.io" \
  commit -m "feat: restyle service cards to navy + teal system"
```

---

## Task 6: Process steps

Teal numbers and icons; keep the layout.

**Files:**
- Modify: `css/styles.css:204-205`

- [ ] **Step 1: Replace the step number + icon CSS**

Replace `css/styles.css` lines 204-205 with:

```css
.step .num { font-family: var(--font-display); font-weight: 800; font-size: 2.6rem; line-height: 1; color: transparent; -webkit-text-stroke: 2px var(--teal-500); margin-bottom: .8rem; }
.step .ico { width: 50px; height: 50px; border-radius: 12px; display: grid; place-items: center; background: var(--surface); color: var(--teal-700); box-shadow: var(--shadow-sm); margin-bottom: 1rem; }
```

- [ ] **Step 2: Browser check**

Open `index.html` → "Чотири прості кроки". Expected: large outlined step numbers in teal; step icons in white tiles with teal glyphs.

- [ ] **Step 3: Commit**

```bash
git -c user.name="Volodymyr Babak" -c user.email="vbabak@thingsboard.io" \
  add css/styles.css && \
git -c user.name="Volodymyr Babak" -c user.email="vbabak@thingsboard.io" \
  commit -m "feat: restyle process steps with teal accents"
```

---

## Task 7: Prices

Navy header strips, teal values, neutral disclaimer note (was orange).

**Files:**
- Modify: `css/styles.css:212-213`, `css/styles.css:222`, `css/styles.css:224-225`

- [ ] **Step 1: Replace the price header CSS**

Replace `css/styles.css` lines 212-213 with:

```css
.price-block .ph { display: flex; align-items: center; gap: .8rem; padding: 1.1rem 1.5rem; background: var(--navy); border-bottom: 1px solid var(--line-soft); }
.price-block .ph .ico { width: 40px; height: 40px; flex: none; border-radius: 10px; display: grid; place-items: center; background: rgba(94,234,212,.16); color: var(--teal-300); }
```

Then add immediately after line 215 (`.price-block .ph h3 { font-size: 1.15rem; }`): change that h3 rule to set white text:

```css
.price-block .ph h3 { font-size: 1.15rem; color: #fff; }
```

- [ ] **Step 2: Repaint the price value color**

Replace `css/styles.css` line 222 with:

```css
.price-row .val { font-family: var(--font-display); font-weight: 700; color: var(--teal-700); white-space: nowrap; }
```

- [ ] **Step 3: Neutralize the disclaimer note (remove orange)**

Replace `css/styles.css` lines 224-225 with:

```css
.price-note { display: flex; gap: .8rem; align-items: flex-start; margin-top: 1.8rem; background: var(--teal-50); border: 1px solid #c8efe9; color: #0f5f59; border-radius: var(--radius-sm); padding: 1rem 1.3rem; font-size: .92rem; }
.price-note svg { flex: none; width: 22px; height: 22px; margin-top: 1px; color: var(--teal-700); }
```

- [ ] **Step 4: Browser check**

Open `index.html` → Prices. Expected: each price block has a navy header strip with white title and a teal icon tile; price values are teal; the disclaimer note at the bottom is a soft teal tint (no orange).

- [ ] **Step 5: Commit**

```bash
git -c user.name="Volodymyr Babak" -c user.email="vbabak@thingsboard.io" \
  add css/styles.css && \
git -c user.name="Volodymyr Babak" -c user.email="vbabak@thingsboard.io" \
  commit -m "feat: restyle prices with navy headers and teal values"
```

---

## Task 8: Why-us band

Navy gradient panel; replace the indigo+orange glow blobs with a subtle grid; teal eyebrow.

**Files:**
- Modify: `css/styles.css:228-232`

- [ ] **Step 1: Replace the why-band CSS**

Replace `css/styles.css` lines 228-232 with:

```css
.why { background: var(--grad-navy); color: #fff; border-radius: var(--radius-lg); padding: clamp(2rem, 5vw, 3.6rem); position: relative; overflow: hidden; }
.why::before { content: ""; position: absolute; inset: 0; background-image: linear-gradient(rgba(255,255,255,.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.045) 1px, transparent 1px); background-size: 34px 34px; mask-image: radial-gradient(ellipse 80% 70% at 70% 20%, #000 20%, transparent 75%); }
.why h2 { color: #fff; }
.why .eyebrow { color: var(--teal-300); }
```

Note: the old `.why::after` rule (line 230) is removed by the replacement above (it was part of lines 228-232). Confirm no stray `.why::after` remains.

- [ ] **Step 2: Browser check**

Open `index.html` → "Чому обирають нас". Expected: a navy gradient panel with a faint grid (no colored blur blobs); teal eyebrow; four white trust items with translucent icon tiles.

- [ ] **Step 3: Commit**

```bash
git -c user.name="Volodymyr Babak" -c user.email="vbabak@thingsboard.io" \
  add css/styles.css && \
git -c user.name="Volodymyr Babak" -c user.email="vbabak@thingsboard.io" \
  commit -m "feat: restyle why-us band to navy gradient with grid texture"
```

---

## Task 9: CTA band

Navy panel, grid texture, teal removed-orange glow.

**Files:**
- Modify: `css/styles.css:242-244`

- [ ] **Step 1: Replace the CTA CSS**

Replace `css/styles.css` lines 242-244 with:

```css
.cta { background: var(--grad-navy); color: #fff; border-radius: var(--radius-lg); padding: clamp(2.5rem, 6vw, 4.2rem); text-align: center; position: relative; overflow: hidden; }
.cta::before { content: ""; position: absolute; inset: 0; background-image: linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px); background-size: 30px 30px; mask-image: radial-gradient(ellipse 70% 100% at 50% 0%, #000, transparent 72%); }
.cta::after { content: ""; position: absolute; width: 320px; height: 320px; bottom: -150px; right: -60px; background: radial-gradient(circle, rgba(20,184,166,.35), transparent 70%); filter: blur(50px); }
```

- [ ] **Step 2: Browser check**

Open `index.html` → "Зламалася техніка?". Expected: navy panel with grid texture and a soft teal glow lower-right; white heading; the "+380…" light button and teal "Залишити заявку" button.

- [ ] **Step 3: Commit**

```bash
git -c user.name="Volodymyr Babak" -c user.email="vbabak@thingsboard.io" \
  add css/styles.css && \
git -c user.name="Volodymyr Babak" -c user.email="vbabak@thingsboard.io" \
  commit -m "feat: restyle CTA band to navy + teal"
```

---

## Task 10: Contact — list, form, map card

Teal icon tiles and focus rings; repaint the map pin and "go" link from orange to teal.

**Files:**
- Modify: `css/styles.css:255`, `css/styles.css:259`, `css/styles.css:266`, `css/styles.css:274`, `css/styles.css:281`

- [ ] **Step 1: Repaint contact-item icon + link**

`css/styles.css` line 255 `.contact-item .ico`: change `background: var(--indigo-50); color: var(--indigo);` → `background: var(--teal-50); color: var(--teal-700);`.
Line 259 `.contact-item .v a:hover`: change `color: var(--indigo-700);` → `color: var(--teal-700);`.

- [ ] **Step 2: Repaint form focus ring**

`css/styles.css` line 266 `.field input:focus, .field textarea:focus`: change `border-color: var(--indigo); ... box-shadow: 0 0 0 4px rgba(58,71,255,.12);` → `border-color: var(--teal); ... box-shadow: 0 0 0 4px rgba(13,148,136,.14);`. Full rule:

```css
.field input:focus, .field textarea:focus { outline: none; border-color: var(--teal); background: #fff; box-shadow: 0 0 0 4px rgba(13,148,136,.14); }
```

- [ ] **Step 3: Repaint map pin + go link**

`css/styles.css` line 274 `.map-card .pin`: change `background: var(--grad-orange);` → `background: var(--grad-teal);`.
Line 281 `.map-card .label .go`: change `color: var(--orange);` → `color: var(--teal-300);`.
Also line 273 `.map-card::before` and line 271 `.map-card` use `--grad-dark` / indigo grid — change `--grad-dark` to `--grad-navy` (line 271), and on line 273 change `rgba(107,118,255,.18)` (both occurrences) to `rgba(94,234,212,.18)`.

- [ ] **Step 4: Browser check**

Open `index.html` → Contacts. Expected: contact-item icon tiles are teal-tinted; focusing a form field shows a teal ring; the map card is navy with a teal map-pin and a teal "Відкрити в Google Maps" link.

- [ ] **Step 5: Commit**

```bash
git -c user.name="Volodymyr Babak" -c user.email="vbabak@thingsboard.io" \
  add css/styles.css && \
git -c user.name="Volodymyr Babak" -c user.email="vbabak@thingsboard.io" \
  commit -m "feat: restyle contact list, form focus, and map card to teal"
```

---

## Task 11: Footer

Repaint footer link hover and brand mark from orange/indigo to the new system.

**Files:**
- Modify: `css/styles.css:285`, `css/styles.css:294`

- [ ] **Step 1: Repaint footer**

`css/styles.css` line 285 `.site-footer`: change `background: var(--indigo-900);` → `background: var(--navy-900);`.
Line 294 `.footer-col a:hover`: change `color: var(--orange);` → `color: var(--teal-300);`.

Also the footer brand logo-mark inherits `.brand .logo-mark` from Task 2 (navy + teal) — confirm it renders navy with teal glyph in the footer too.

- [ ] **Step 2: Browser check**

Open `index.html` → footer. Expected: deep navy footer; footer links turn teal on hover; the footer brand mark matches the header (navy tile, teal glyph).

- [ ] **Step 3: Commit**

```bash
git -c user.name="Volodymyr Babak" -c user.email="vbabak@thingsboard.io" \
  add css/styles.css && \
git -c user.name="Volodymyr Babak" -c user.email="vbabak@thingsboard.io" \
  commit -m "feat: restyle footer to navy + teal"
```

---

## Task 12: Final sweep — remove all orange/indigo leftovers, responsive & a11y pass

Catch any token references this plan missed and verify the whole page.

**Files:**
- Modify: `css/styles.css` (any remaining stragglers)
- Modify: `index.html:8` (theme-color)

- [ ] **Step 1: Hunt remaining old tokens**

Run: `grep -nE "indigo|orange|grad-dark" css/styles.css`
Expected: ideally no matches. For each match, replace per the mapping:
- `--indigo-900` → `--navy-900`; `--indigo-700` / `--indigo` / `--indigo-400` → `--navy` or `--teal-700` (use `--teal-700` for interactive/link color, `--navy` for structural fills);
- `--indigo-50` → `--teal-50`;
- `--grad-indigo` → `--grad-teal` (buttons/accents) or `--grad-navy` (panels);
- `--grad-dark` → `--grad-navy`;
- any `--orange*` → teal equivalent;
- `--shadow-indigo`/`--shadow-orange` → `--shadow-navy`/`--shadow-teal`.
Re-run grep until clean (note: the variable definitions for these were already removed in Task 1, so any remaining reference is a real straggler that would render as an invalid/empty value).

- [ ] **Step 2: Update theme-color meta**

In `index.html` line 8, change `<meta name="theme-color" content="#11163a">` → `<meta name="theme-color" content="#0f1c40">`.

- [ ] **Step 3: Full responsive check**

Open `index.html` and resize through these widths, confirming no overflow or broken layout:
- ~1200px (desktop): utility bar one row, hero two columns.
- ~900px: services 2-up, hero stacked.
- ~600px: utility bar wraps/centers, single-column grids, brands label divider hidden, nav collapses to the hamburger (open/close still works).

- [ ] **Step 4: Accessibility check**

- Tab through the page: header links, hero card fields, and the contact form all show a visible focus indicator.
- Confirm the teal "Надіслати заявку" / "Викликати майстра" button text on teal, and white text on navy, are legible.
- In browser devtools, emulate `prefers-reduced-motion: reduce` and reload — scroll-reveal should not animate (content visible immediately).

- [ ] **Step 5: Submit both forms**

Submit the hero request-card and the contact form. Expected: each opens the mail client with the заявка prefilled (name/phone/device, plus message for the contact form).

- [ ] **Step 6: Commit**

```bash
git -c user.name="Volodymyr Babak" -c user.email="vbabak@thingsboard.io" \
  add css/styles.css index.html && \
git -c user.name="Volodymyr Babak" -c user.email="vbabak@thingsboard.io" \
  commit -m "chore: remove orange/indigo leftovers, update theme-color, final a11y pass"
```

---

## Done

The landing now presents the Corporate Trust look: navy + teal, utility bar, navy hero with a working request-card, sharper edges, hairline borders, and no fabricated trust signals — same content and static stack. Open a PR from `redesign/corporate-trust` into `main` when ready.
```

# Premium CSS Hover Magic Button — Runnable Project

Recreation of the uploaded **“PREMIUM CSS BUTTON — Hover = Magic”** video.

## Video UI recreated

### Basic Button
- Rounded “Get Offer” button.
- Blue/purple gradient background.
- Soft blue glow and lift on hover.

### Premium CSS Button
- Gradient “Get Offer” pill button.
- Small top information card (“expires in...” / “24 HOURS”).
- Bottom purple information card (“... 8 hours”).
- Hover lifts and scales the button.
- Animated gradient movement on hover.
- Strong blue glow and layered shadow.
- Decorative floating particles burst around the button.
- Top and bottom info cards shift/tilt outward on hover.
- Responsive layout and keyboard focus styling.

## Working interactions
- Hover or keyboard-focus the premium button to trigger the CSS effects.
- Click the premium button to show a short “Offer Selected!” confirmation.
- The basic button has its own simple hover lift.

## Readable source code transcribed from the video

### CSS (legible on-screen portions)

```css
.offer-btn {
  width: 330px;
  height: 112px;
  border: none;
  border-radius: 999px;
  background: linear-gradient(
    135deg, #4b35ff, #6489ff, #47dcff, #ff61d2
  );
}

.offer-btn:hover {
  transform: translateY(-10px) scale(1.04);
  animation: gradientMove 4s linear infinite;
  box-shadow: 0 30px 65px rgba(84, 95, 255, .34);
}

.particles span {
  opacity: 1;
}

.offer-wrap:has(.offer-btn:hover) .particles span:nth-child(1) {
  animation: blast1 1.8s infinite;
}
```

### HTML (visible structure, reconstructed where text was clipped)

```html
<div class="info-card top-card">
  ...
</div>

<button class="offer-btn">
  <span>Get Offer</span>
</button>

<div class="particles">
  <!-- decorative particles -->
</div>

<div class="info-card bottom-card">
  ...
</div>
```

The CSS values above are transcribed from legible video frames. The original CSS uses additional rules and keyframes that are not fully readable in the recording; the complete runnable styling and HTML are reconstructed to match the visible result. The particle animation names/remaining definitions are implementation details and may differ from the creator's source.

## Run locally

No dependencies or build step required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Project structure

```text
premium-css-hover-magic-button-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Accuracy note

This is a functional recreation based on the video and readable source fragments, not a byte-for-byte extraction of the creator's complete original source project.

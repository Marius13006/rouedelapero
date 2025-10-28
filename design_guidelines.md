# Design Guidelines: La Roue de l'Apéro 🍻

## Design Approach

**Selected Approach**: Reference-Based (Entertainment/Gaming)

Drawing inspiration from interactive gaming apps and festive party platforms, with emphasis on playful user experience and celebratory aesthetics. The design prioritizes immediate engagement, clear game mechanics, and joyful interactions.

**Key References**: Party game apps, casino-style wheel interfaces, social gaming platforms

**Design Principles**:
- Celebratory and inviting atmosphere
- Immediate clarity of game modes and actions
- Playful, oversized interactive elements
- Mobile-first responsive design
- Clear visual hierarchy for game flow

## User-Specified Visual Treatment
- Orange-to-red gradient theme (as requested)
- Fun, festive typography
- Party atmosphere throughout

---

## Core Design Elements

### A. Typography

**Primary Font**: Quicksand (Google Fonts) - rounded, friendly, perfect for party atmosphere
**Secondary Font**: Poppins (Google Fonts) - clean, modern for body text

**Type Scale**:
- Hero Title: 3xl to 5xl (48-72px), extra bold weight
- Section Headers: 2xl to 4xl (32-48px), bold weight
- Mode Buttons: xl to 2xl (24-32px), semibold
- Challenge Text: lg to xl (18-24px), medium weight
- Body/Actions: base to lg (16-18px), regular weight
- Labels/Meta: sm to base (14-16px), regular weight

**Emoji Integration**: Large emoji icons (text-4xl to text-6xl) as visual markers for game modes

### B. Layout System

**Spacing Primitives**: Tailwind units of 4, 6, 8, 12, 16
- Tight spacing: p-4, gap-4
- Standard spacing: p-6, m-8, gap-6
- Generous spacing: p-12, py-16
- Extra breathing room: py-20 (between major sections)

**Container Strategy**:
- Full viewport height sections for game pages (min-h-screen)
- Maximum content width: max-w-2xl for mobile-first
- Centered content: mx-auto with px-4 to px-8 padding
- Flexible containers that adapt to content

**Grid System**:
- HomePage: Single column stack (gap-6)
- Mode buttons: Full-width on mobile, can use 2-column on tablet (md:grid-cols-2)
- Result page actions: Flex row with gap-4 (wrap on mobile)

---

## C. Component Library

### HomePage Components

**Hero Section**:
- Full viewport centered layout (min-h-screen flex flex-col justify-center)
- Large emoji + title combination (centered)
- Subtitle with clear instruction (text-lg to text-xl)
- Generous top/bottom padding (py-12 to py-20)

**Mode Selection Buttons** (4 buttons):
- Oversized, prominent buttons (h-16 to h-20)
- Large text with leading emoji (text-xl to text-2xl)
- Full-width on mobile with consistent gap-6 spacing
- Rounded corners (rounded-2xl)
- Shadow for depth (shadow-lg)
- Premium button: Includes lock emoji and distinct visual treatment
- Hover/Active states with subtle scale transform

### WheelPage Components

**Wheel Container**:
- Centered layout with generous padding
- Large circular area (w-80 h-80 on mobile, w-96 h-96 on desktop)
- Fixed arrow indicator above wheel (absolute positioning)
- Wheel graphic/illustration as primary visual (can use SVG or image)

**Spin Button**:
- Large, prominent CTA below wheel (h-14 to h-16)
- Wide button (min-w-64)
- Animated emoji + action text (text-xl)
- Distinct from mode buttons (different treatment)

**Navigation Elements**:
- Back button: Top-left corner (absolute positioning p-4)
- Minimalist icon or text link

### ResultPage Components

**Challenge Display Card**:
- Large card container (rounded-3xl, shadow-2xl)
- Prominent padding (p-8 to p-12)
- Challenge text: Large, centered, bold (text-xl to text-2xl)
- Emoji decoration for visual interest

**Action Button Group**:
- Three buttons in vertical stack (gap-4)
- Primary: "Refaire tourner" (full-width, h-14)
- Secondary: "Accueil" (full-width, h-12, subtle treatment)
- Tertiary: "Partager" (full-width, h-12, with share icon)
- Consistent rounded-xl corners

### PremiumPage Components

**Benefits List**:
- Card-based layout with icons/emoji
- Each benefit: Flex row with icon + text (gap-4)
- Generous spacing between items (gap-6)
- Padding: p-6 to p-8 per card

**Unlock CTA**:
- Prominent, centered button (h-16)
- Large text with sparkle/star emoji
- Shadow and emphasis treatment

---

## D. Interactive Elements

### Buttons Hierarchy

**Primary Actions** (Spin, Unlock Premium):
- Height: h-14 to h-16
- Padding: px-8 to px-12
- Rounded: rounded-2xl
- Shadow: shadow-lg
- Transform: Active state scale-95

**Mode Selection** (Game mode buttons):
- Height: h-16 to h-20
- Full-width with icon + text layout
- Rounded: rounded-2xl
- Shadow: shadow-md

**Secondary Actions** (Back, Home, Share):
- Height: h-12 to h-14
- Padding: px-6 to px-8
- Rounded: rounded-xl
- Lighter visual weight

**Disabled State** (Premium locked):
- Reduced opacity (opacity-60)
- Lock icon indicator
- No hover effects

### Wheel Animation

**Rotation Animation**:
- CSS transform: rotate() with easing
- Duration: 3-4 seconds for spin
- Easing: ease-out for natural deceleration
- Spring physics for final settle (optional)

**Arrow Indicator**:
- Fixed position above wheel
- Slight drop shadow for depth
- Can include subtle bounce animation when wheel stops

---

## E. Page-Specific Layouts

### HomePage
```
[Full viewport centered container]
  [Large title with emoji (py-8)]
  [Subtitle instruction (pb-12)]
  [4 Mode buttons stack (gap-6, max-w-md)]
  [Optional: Footer with credits (mt-auto, pb-8)]
```

### WheelPage
```
[Full viewport flex column]
  [Back button (absolute top-left)]
  [Mode indicator text (pt-8)]
  [Wheel container (flex-grow, centered)]
    [Arrow (absolute top)]
    [Wheel image/SVG]
  [Spin button (pb-12)]
```

### ResultPage
```
[Full viewport centered container]
  [Result card (max-w-lg, p-8)]
    [Challenge icon/emoji (text-5xl)]
    [Challenge text (text-center, py-6)]
  [Action buttons group (gap-4, max-w-sm, pt-8)]
```

### PremiumPage
```
[Full viewport container (px-6, py-12)]
  [Header with crown emoji (text-center, pb-8)]
  [Benefits cards (gap-6, max-w-md)]
  [Unlock button (sticky bottom or pt-12)]
```

---

## F. Responsive Behavior

**Breakpoints**:
- Mobile-first base styles
- md: 768px (tablet landscape, 2-column mode buttons optional)
- lg: 1024px (larger wheel, more generous spacing)

**Mobile Optimizations**:
- Single column layouts throughout
- Full-width buttons for easy tapping
- Larger touch targets (min h-14)
- Reduced spacing on small screens (p-4 vs p-8)

**Desktop Enhancements**:
- Larger wheel animation (w-96+ h-96+)
- More generous padding (py-20 vs py-12)
- Potential for subtle background decorations
- Hover states more prominent

---

## G. Micro-interactions

**Keep Minimal and Purposeful**:
- Button press: Scale-95 on active
- Wheel spin: Smooth rotation animation only
- Page transitions: Simple fade or slide (200-300ms)
- Result reveal: Optional scale-in animation (scale-95 to scale-100)

**Avoid**: Excessive bouncing, sliding, or distracting effects that detract from game flow

---

## Images

**Wheel Graphic**: 
- Central hero element for WheelPage
- Large circular wheel with segments (can be colorful illustration or photo-realistic)
- Suggested: Festive party-themed wheel with drink icons/elements
- Size: 320x320px minimum, scalable SVG preferred
- Placement: Center of WheelPage, contained within wheel container

**Optional Decorative Elements**:
- Small party-themed icons (confetti, drinks) as background decorations
- Emoji already handle most visual interest, images not required elsewhere

No large hero image needed - the app is game-focused with the wheel as the primary visual.
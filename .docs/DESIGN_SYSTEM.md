# Design System — VFPilot v2

---

## Color Palette

### Brand
| Token | Hex | Usage |
|-------|-----|-------|
| **Emerald** | `#00D4A5` | Primary CTAs, Journal board accent, positive |
| **Purple** | `#8B5CF6` | Arcade board accent, premium features |
| **Cyan** | `#00B8D9` | Secondary accent, links |

### Semantic
| Token | Hex | Usage |
|-------|-----|-------|
| **Red** | `#EF4444` | Errors, wrong answers |
| **Amber** | `#F59E0B` | Warnings, streaks 🔥 |
| **Blue** | `#3B82F6` | Info states |
| **Green** | `#22C55E` | Correct answers |

### Surfaces (Dark Theme)
| Token | Hex | Usage |
|-------|-----|-------|
| Surface 0 | `#0A0A0A` | Page background |
| Surface 1 | `#0F0F0F` | Alt sections |
| Surface 2 | `#111111` | Cards |
| Surface 3 | `#1A1A1A` | Modals, elevated |
| Border | `rgba(255,255,255,0.05)` | Dividers |

### Board Identity

**Journal Board:** Emerald gradients, calm feel
```
bg-gradient-to-br from-emerald-500/5 to-teal-500/5
border-emerald-500/20
```

**Trade Arcade:** Purple gradients, energetic feel
```
bg-gradient-to-br from-purple-500/5 to-blue-500/5
border-purple-500/20
```

---

## Typography

- **Font:** Inter (sans-serif) — all weights 400-800
- **Mono:** JetBrains Mono — XP numbers, scores, prices
- **Scale:** text-xs (12) → text-sm (14) → text-base (16) → text-lg (18) → text-xl (20) → text-2xl (24) → text-3xl (30) → text-4xl (36)

---

## Key Components

### Board Card (Home Page)
```tsx
<Link href="/journal" className="block rounded-3xl p-10 bg-gradient-to-br from-emerald-500/5 to-teal-500/5 border border-emerald-500/20 hover:border-emerald-500/40 hover:scale-[1.02] transition-all">
```

### Button Primary
```tsx
<button className="px-6 py-3 bg-emerald-500 text-black font-bold rounded-xl hover:bg-emerald-400 transition">
```

### Input
```tsx
<input className="w-full px-4 py-3 bg-[#141414] border border-zinc-800 rounded-xl text-white focus:border-emerald-500 focus:outline-none" />
```

### Card
```tsx
<div className="p-5 rounded-2xl bg-[#111] border border-white/5">
```

### Game Card
```tsx
<div className="p-4 rounded-xl bg-[#111] border border-white/5 hover:border-purple-500/30 transition cursor-pointer">
```

### Badge/Pill
```tsx
<span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-400/10 text-emerald-400">
```

### Emotion Selector
```tsx
// 6 emojis: 😤 😰 😐 😊 😎 🔥
<button className={`text-2xl p-2 rounded-xl transition ${selected ? 'ring-2 ring-emerald-500 scale-110 bg-emerald-500/10' : 'hover:bg-white/5'}`}>
```

---

## Responsive
- Mobile: default (0-767px) — stack vertically
- Tablet: `md:` (768px+) — 2 columns
- Desktop: `lg:` (1024px+) — sidebar layouts
- Max width: `max-w-[1280px]` for content

---

## Motion
- Transitions: 200ms ease
- Hover: translateY(-2px) or scale(1.02) for cards
- Page load: fade-in 300ms
- Toast: slide-down, auto-dismiss 4000ms

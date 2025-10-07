## 🧠 **Brand Essence**

**Tagline:**

> _“Bold presence. Clear mind. Authentic impact.”_

**Tone:**
Minimalist, emotionally intelligent, and powerful — like a confident handshake in visual form.
It should feel **driven and grounded**, not flashy. Think: **discipline + individuality.**

---

## 🎨 **COLOR SYSTEM**

| Role              | Color     | Notes                                                                                         |
| ----------------- | --------- | --------------------------------------------------------------------------------------------- |
| **Primary Red**   | `#E63946` | Signature color — emotion, power, life. Used for highlights, buttons, and accents.            |
| **Primary Black** | `#111111` | Your grounding color — authority, sophistication, and clarity. Backgrounds and hero sections. |
| **White**         | `#FFFFFF` | Clean canvas — negative space, typography clarity.                                            |
| **Mid Gray**      | `#CCCCCC` | Borders, subtle dividers, minimalist polish.                                                  |
| **Charcoal**      | `#1E1E1E` | Secondary background for depth and layering.                                                  |

**Best combinations:**

- Hero: **Black background + white text + red accent**
- Secondary sections: **White background + black text + red buttons**
- Quotes or highlights: **Red background + white text**

---

## ✍️ **TYPOGRAPHY**

| Role                          | Font                                 | Style                                                             |
| ----------------------------- | ------------------------------------ | ----------------------------------------------------------------- |
| **Heading**                   | `Sora` / `Montserrat Alternates`     | Bold, geometric, with wide letter spacing. Commanding and modern. |
| **Body**                      | `Inter` / `Source Sans Pro`          | Clean, legible, approachable.                                     |
| **Accent (Signature / Name)** | `Playfair Display` italic or cursive | Adds warmth and personality — sparingly used in logo or footer.   |

**Visual hierarchy example:**

```css
h1 {
  font-family: "Sora";
  font-weight: 800;
  letter-spacing: -0.02em;
  color: white;
}
h2 {
  font-weight: 700;
  color: #e63946;
}
p {
  font-family: "Inter";
  font-weight: 400;
  line-height: 1.7;
  color: #f5f5f5;
}
```

---

## 🧩 **UI STYLE**

| Element      | Style                                                                                          |
| ------------ | ---------------------------------------------------------------------------------------------- |
| **Buttons**  | Solid red background, white text, rounded-full, small shadow; hover → darker red + scale(1.02) |
| **Links**    | Red text, underline on hover                                                                   |
| **Cards**    | Black or white background with subtle red line accent                                          |
| **Dividers** | 1px gray line or thin red bar                                                                  |
| **Icons**    | Thin-line white or red icons (Lucide / Feather style)                                          |

---

## 📸 **IMAGERY DIRECTION**

| Category        | Description                                                                                       |
| --------------- | ------------------------------------------------------------------------------------------------- |
| **Photography** | Portraits with soft lighting, black or white backdrop, one red accent (shirt, object, line, etc.) |
| **Textures**    | Minimal — focus on light and shadow.                                                              |
| **Graphics**    | Thin red lines, geometric shapes, grids — evoke structure and clarity.                            |
| **Mood**        | Quiet confidence, clarity, energy, and precision.                                                 |

---

## 🧭 **LAYOUT MOOD**

| Section             | Design Principle                                                                          |
| ------------------- | ----------------------------------------------------------------------------------------- |
| **Hero Section**    | Large white or red name/logo over a black background. Clear tagline or mission statement. |
| **About Section**   | White background, red accent underline, expressive photography.                           |
| **Work / Projects** | Black background, clean grids, red hover states.                                          |
| **Contact / CTA**   | Red background with white text and black button.                                          |

---

## 🌐 **TAILWIND CONFIG SNIPPET**

```js
// tailwind.config.js
theme: {
  extend: {
    colors: {
      brand: {
        red: '#E63946',
        black: '#111111',
        white: '#FFFFFF',
        gray: '#CCCCCC',
        charcoal: '#1E1E1E',
      },
    },
    fontFamily: {
      heading: ['Sora', 'sans-serif'],
      body: ['Inter', 'sans-serif'],
      accent: ['Playfair Display', 'serif'],
    },
    boxShadow: {
      subtle: '0 4px 14px rgba(0,0,0,0.1)',
    },
  },
}
```

---

## ✨ **PERSONAL BRAND FEELING**

| Trait            | Description                                      |
| ---------------- | ------------------------------------------------ |
| **Clarity**      | Clean structure, white space, strong typography. |
| **Confidence**   | Bold color contrast and visual hierarchy.        |
| **Warmth**       | Subtle red accents bring emotion and passion.    |
| **Authenticity** | Natural imagery and grounded tone.               |
| **Discipline**   | Balanced alignment, grids, and symmetry.         |

---
name: Terra & Hearth
colors:
  surface: '#fbf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fbf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0eded'
  surface-container-high: '#eae8e7'
  surface-container-highest: '#e4e2e1'
  on-surface: '#1b1c1c'
  on-surface-variant: '#434843'
  inverse-surface: '#303030'
  inverse-on-surface: '#f3f0f0'
  outline: '#737872'
  outline-variant: '#c3c8c1'
  surface-tint: '#506354'
  primary: '#334537'
  on-primary: '#ffffff'
  primary-container: '#4a5d4e'
  on-primary-container: '#c0d5c2'
  inverse-primary: '#b7ccb9'
  secondary: '#924a28'
  on-secondary: '#ffffff'
  secondary-container: '#ffa278'
  on-secondary-container: '#783615'
  tertiary: '#41423e'
  on-tertiary: '#ffffff'
  tertiary-container: '#595955'
  on-tertiary-container: '#d1d0cb'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d3e8d5'
  primary-fixed-dim: '#b7ccb9'
  on-primary-fixed: '#0e1f13'
  on-primary-fixed-variant: '#394b3d'
  secondary-fixed: '#ffdbcd'
  secondary-fixed-dim: '#ffb596'
  on-secondary-fixed: '#360f00'
  on-secondary-fixed-variant: '#753413'
  tertiary-fixed: '#e4e2dd'
  tertiary-fixed-dim: '#c8c6c2'
  on-tertiary-fixed: '#1b1c19'
  on-tertiary-fixed-variant: '#474744'
  background: '#fbf9f8'
  on-background: '#1b1c1c'
  surface-variant: '#e4e2e1'
  earth-moss: '#4A5D4E'
  clay-terracotta: '#D27D56'
  paper-cream: '#F9F7F2'
  charcoal-soot: '#333333'
  sage-highlight: '#BFE982'
  sunset-accent: '#FE9358'
typography:
  display-lg:
    fontFamily: Bricolage Grotesque
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Bricolage Grotesque
    fontSize: 36px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Bricolage Grotesque
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-sm:
    fontFamily: Bricolage Grotesque
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Lexend
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Lexend
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: Lexend
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.05em
  button:
    fontFamily: Bricolage Grotesque
    fontSize: 18px
    fontWeight: '600'
    lineHeight: '1'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1200px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
  stack-sm: 12px
  stack-md: 24px
  stack-lg: 48px
---

## Brand & Style

This design system is built upon an organic, "earth-first" philosophy. It intentionally pivots away from the cold, clinical nature of modern SaaS, favoring a tactile and friendly aesthetic that feels human-made. The target audience values sustainability, craftsmanship, and a slower, more intentional pace of life.

The visual style is **Tactile Minimalism**. It combines the breathing room of minimalist layouts with the warmth of physical materials. By utilizing soft shadows and paper-like textures, the UI creates an emotional response of comfort and reliability. It is approachable, grounded, and avoids rigid corporate structures in favor of fluid, hand-crafted layouts.

## Colors

The palette is derived from natural elements: moss, clay, and stone. 

- **Primary (Earth Moss):** A muted olive green used for primary actions, success states, and brand-heavy elements.
- **Secondary (Clay Terracotta):** Used for accents, calls to action, and highlighting important interactive elements.
- **Background (Paper Cream):** The canvas of the design system. It should be used for the main background to reduce eye strain and provide a warm, inviting atmosphere.
- **Typography (Charcoal Soot):** A softened black that maintains high legibility while appearing less harsh than pure hex #000000.

Avoid using vibrant, neon colors. When gradients are necessary, they should be subtle, mimicking natural light falls across a surface.

## Typography

The typography strategy pairs the quirky, expressive nature of **Bricolage Grotesque** with the hyper-legible and friendly **Lexend**.

- **Headlines:** Use Bricolage Grotesque for all display and heading levels. Its unique character terminals provide the "non-corporate" personality the brand requires.
- **Body:** Lexend is used for all long-form text and interface labels. Its wide apertures and balanced proportions ensure clarity even on smaller devices.
- **Hierarchy:** Maintain generous line heights (1.5 - 1.6) for body text to ensure an airy, readable flow. Headings should be tightly tracked and leaded to create strong visual anchors.

## Layout & Spacing

This design system uses a **Fluid Grid** model with an emphasis on "Safe Margins" to create a centered, editorial feel on larger screens.

- **Grid Model:** A 12-column grid for desktop, a 6-column grid for tablet, and a 2-column grid for mobile.
- **Rhythm:** All spacing is based on an 8px base unit. Component internal padding should favor larger values (e.g., 24px or 32px) to reinforce the "breathable" nature of the design.
- **Reflow:** On mobile, margins reduce to 16px, and stack spacing increases to ensure hit targets are easily accessible. Content should prioritize vertical stacking to maintain the organic flow.

## Elevation & Depth

Depth is communicated through **Tonal Layering** and **Ambient Shadows**. Surfaces should never feel "floating" in a digital void; they should feel like layers of paper or textured materials stacked on top of one another.

- **Shadows:** Use extremely soft, low-opacity shadows with a slight warm tint (`rgba(210, 125, 86, 0.1)`). Shadows should have a large blur radius and minimal offset to mimic soft, overhead natural light.
- **Surfaces:** The primary background is `Paper Cream`. Elevated elements like cards should use the same color or a slightly lighter shade, differentiated by the shadow and a subtle 1px border in a slightly darker cream or muted olive.
- **No Harsh Depth:** Avoid high-contrast shadows or deep inner shadows that break the flat, tactile aesthetic.

## Shapes

The shape language is defined by extreme softness. There are no sharp corners in this design system.

- **Corner Radius:** A standard radius of `1.5rem` (24px) is applied to all primary containers and buttons. 
- **Icons:** Should use rounded terminals and a consistent stroke weight (medium/2px) to match the friendly vibe of the typography.
- **Dashed Lines:** For 'Add' or 'Draft' actions, use a 2px dashed border with a 6px gap, rounded caps. This reinforces the "work-in-progress" or "hand-crafted" feel.

## Components

- **Buttons:** Large, pill-like or heavily rounded shapes. Use `Earth Moss` for primary buttons with white or `Paper Cream` text. Use `Bricolage Grotesque` for button labels to differentiate them from body content.
- **Cards:** These are the centerpiece. Use `1.5rem` corner radius, a subtle warm shadow, and 24px - 32px internal padding. They should feel substantial, like a physical piece of cardstock.
- **Add/Empty States:** Use the dashed border style mentioned in the Shapes section. These containers should have a `Clay Terracotta` or `Earth Moss` dashed stroke to encourage interaction.
- **Input Fields:** Soft rounded corners with a subtle inset shadow or a solid 2px border in a muted tone. Use a warm background color slightly darker than the page background to indicate interactivity.
- **Chips/Badges:** Small, fully rounded (pill) containers using secondary or named accent colors with high contrast text.
- **Lists:** Instead of standard bullet points, use organic shapes like small hand-drawn circles or custom leafy icons to reinforce the brand theme.
---
name: Institutional Kinetic
colors:
  surface: '#f7f9ff'
  surface-dim: '#d6dae2'
  surface-bright: '#f7f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f0f4fc'
  surface-container: '#eaeef6'
  surface-container-high: '#e4e8f1'
  surface-container-highest: '#dee3eb'
  on-surface: '#171c22'
  on-surface-variant: '#434656'
  inverse-surface: '#2c3137'
  inverse-on-surface: '#edf1f9'
  outline: '#737688'
  outline-variant: '#c3c5d9'
  surface-tint: '#004ced'
  primary: '#003ec7'
  on-primary: '#ffffff'
  primary-container: '#0052ff'
  on-primary-container: '#dfe3ff'
  inverse-primary: '#b7c4ff'
  secondary: '#006e2a'
  on-secondary: '#ffffff'
  secondary-container: '#5cfd80'
  on-secondary-container: '#00732c'
  tertiary: '#a10007'
  on-tertiary: '#ffffff'
  tertiary-container: '#cc0d11'
  on-tertiary-container: '#ffddd8'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dde1ff'
  primary-fixed-dim: '#b7c4ff'
  on-primary-fixed: '#001452'
  on-primary-fixed-variant: '#0038b6'
  secondary-fixed: '#69ff87'
  secondary-fixed-dim: '#3ce36a'
  on-secondary-fixed: '#002108'
  on-secondary-fixed-variant: '#00531e'
  tertiary-fixed: '#ffdad5'
  tertiary-fixed-dim: '#ffb4aa'
  on-tertiary-fixed: '#410001'
  on-tertiary-fixed-variant: '#930005'
  background: '#f7f9ff'
  on-background: '#171c22'
  surface-variant: '#dee3eb'
typography:
  headline-xl:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  label-mono:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
  button:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  container-max: 1440px
  gutter: 16px
  margin-mobile: 16px
  margin-desktop: 24px
  stack-xs: 4px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 24px
---

## Brand & Style
The design system is engineered for a high-stakes cryptocurrency trading environment where speed, clarity, and trust are paramount. The brand personality is **Institutional yet Kinetic**—it combines the rock-solid reliability of traditional finance with the rapid, 24/7 pulse of the crypto market.

The visual style is a refined **Corporate Modern** aesthetic. It prioritizes data density without sacrificing legibility, utilizing expansive white space to frame complex financial information. Subtle glassmorphism is used sparingly for overlays to maintain a sense of depth, while high-contrast typography ensures that critical price movements are immediately actionable. The emotional response should be one of "controlled urgency"—providing the user with all the tools needed for fast execution within a secure, professional framework.

## Colors
The palette is dominated by **Trade Blue (#0052FF)**, a color associated with institutional security and digital innovation. 

- **Primary Blue**: Reserved for primary actions, active states, and brand-critical touchpoints.
- **Success & Danger**: These are functional colors. Success Green and Danger Red are calibrated for high legibility against white and light gray backgrounds to signal market trends and execution status.
- **Neutrals**: The Dark Gray (#1E2329) is used for primary text and navigation backgrounds to provide a "heavy" anchor to the layout. Surface Gray (#F0F2F5) provides the necessary tonal separation for dashboard widgets and table headers.

## Typography
This design system utilizes **Inter** as the primary typeface for its exceptional readability in UI environments and its neutral, systematic character. To complement the technical nature of crypto-assets, **JetBrains Mono** is introduced for tabular data, wallet addresses, and price tickers to ensure character distinction (e.g., distinguishing between '0' and 'O').

Hierarchy is strictly enforced through weight and scale. Headlines use tight letter spacing and bold weights to feel impactful. Body text stays at 14px for the majority of dashboard views to allow for high data density. All numerical market data should default to the `label-mono` style to prevent "jumping" characters during rapid price updates.

## Layout & Spacing
The layout follows a **Fluid Grid** model with a 12-column structure for desktop. A 4px base unit (the "Atomic Unit") governs all padding and margin decisions.

- **Desktop (1280px+):** 12 columns, 24px margins, 16px gutters. Dashboard widgets typically span 3, 4, or 6 columns.
- **Tablet (768px - 1279px):** 8 columns, 24px margins, 16px gutters. Sidebars collapse into icons or hidden drawers.
- **Mobile (Up to 767px):** 4 columns, 16px margins, 12px gutters. Content stacks vertically, with horizontal scrolling enabled for large data tables.

Spacing is designed to be "compact but clear." Use `stack-sm` (8px) for related elements (labels and inputs) and `stack-md` (16px) for separating logical sections within a card.

## Elevation & Depth
Hierarchy is established using **Tonal Layers** supplemented by **Ambient Shadows**.

1.  **Level 0 (Background):** Pure White (#FFFFFF).
2.  **Level 1 (Cards/Widgets):** White surface with a 1px border of Surface Gray (#F0F2F5).
3.  **Level 2 (Hover/Active):** Adds an ambient shadow: `0px 4px 12px rgba(30, 35, 41, 0.08)`.
4.  **Level 3 (Modals/Popovers):** Higher elevation shadow: `0px 12px 32px rgba(30, 35, 41, 0.12)`.

Avoid heavy shadows. The goal is to make the interface feel like a series of organized, flat planes that lift slightly when interaction is required.

## Shapes
The shape language balances the friendliness of consumer apps with the structure of enterprise software. 

- **Standard Elements**: Inputs, buttons, and small cards use a **8px (0.5rem)** radius.
- **Containers**: Large dashboard widgets and main content areas use a **16px (1rem)** radius to soften the high-density data.
- **Selection Indicators**: Active tabs or pills use a fully rounded (pill-shaped) radius to clearly distinguish them from static structural elements.

## Components

- **Buttons**:
    - *Primary*: Solid Primary Blue with white text. 8px radius.
    - *Success/Danger*: Used for "Buy" and "Sell" actions. Solid background with white text.
    - *Ghost*: Primary Blue outline, transparent background. Used for secondary navigation or "Cancel" actions.
- **Data Tables**:
    - Headers: Surface Gray background, uppercase Mono labels at 12px.
    - Rows: 48px minimum height. Subtle divider line (#F0F2F5). Use `label-mono` for all price/balance columns.
- **Input Fields**:
    - Default: White background, 1px Surface Gray border. 8px radius.
    - Focus: 2px Primary Blue border with a soft blue outer glow.
- **Chips/Badges**:
    - Used for status (e.g., "Verified," "Pending"). Low-saturation backgrounds with high-saturation text (e.g., Light Green bg with Dark Green text).
- **Cards**:
    - Dashboard widgets must have a consistent 16px internal padding. Titles should be `headline-md` and aligned top-left.
- **Trade Sliders**:
    - Custom range inputs for percentage-based trading (25%, 50%, 75%, 100%). Use Primary Blue for the track and a white thumb with a subtle shadow.
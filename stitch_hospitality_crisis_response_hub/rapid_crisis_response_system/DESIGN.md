---
name: Rapid Crisis Response System
colors:
  surface: '#fcf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fcf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0eded'
  surface-container-high: '#eae7e7'
  surface-container-highest: '#e5e2e1'
  on-surface: '#1b1c1c'
  on-surface-variant: '#5b403d'
  inverse-surface: '#303030'
  inverse-on-surface: '#f3f0ef'
  outline: '#8f6f6c'
  outline-variant: '#e4beba'
  surface-tint: '#ba1a20'
  primary: '#af101a'
  on-primary: '#ffffff'
  primary-container: '#d32f2f'
  on-primary-container: '#fff2f0'
  inverse-primary: '#ffb3ac'
  secondary: '#005faf'
  on-secondary: '#ffffff'
  secondary-container: '#54a0fe'
  on-secondary-container: '#003567'
  tertiary: '#715300'
  on-tertiary: '#ffffff'
  tertiary-container: '#8f6a00'
  on-tertiary-container: '#fff3e3'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad6'
  primary-fixed-dim: '#ffb3ac'
  on-primary-fixed: '#410003'
  on-primary-fixed-variant: '#930010'
  secondary-fixed: '#d4e3ff'
  secondary-fixed-dim: '#a5c8ff'
  on-secondary-fixed: '#001c3a'
  on-secondary-fixed-variant: '#004786'
  tertiary-fixed: '#ffdfa0'
  tertiary-fixed-dim: '#f8bd2a'
  on-tertiary-fixed: '#261a00'
  on-tertiary-fixed-variant: '#5c4300'
  background: '#fcf9f8'
  on-background: '#1b1c1c'
  surface-variant: '#e5e2e1'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 57px
    fontWeight: '700'
    lineHeight: 64px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-md:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
  title-lg:
    fontFamily: Inter
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 28px
  title-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '500'
    lineHeight: 24px
    letterSpacing: 0.15px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: 0.5px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0.25px
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '700'
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.5px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  gutter: 16px
  margin: 24px
---

## Brand & Style

The brand personality of the design system is anchored in **high-stakes reliability** and **unwavering precision**. It is designed for hospitality professionals—from front-desk clerks to security leads—who must transition from guest service to emergency management in seconds. The UI evokes a sense of calm authority through a structured, utilitarian aesthetic.

The design style is a hybrid of **Corporate / Modern** and **High-Contrast / Bold**. It utilizes the rigorous structure of Material Design 3 to ensure familiarity and speed, while employing aggressive contrast ratios to ensure legibility in high-stress environments, smoke-filled rooms, or low-light night shifts. The interface prioritizes "Time-to-Action" over ornamental flair, ensuring every pixel serves a functional purpose.

## Colors

The color palette is engineered for **instant cognitive processing**. 

- **Primary (Emergency Red):** Reserved exclusively for active crises, life-safety alerts, and "Stop" actions. It demands immediate attention.
- **Secondary (Safety Blue):** Used for authoritative information, navigation, and administrative tasks. It provides a stabilizing contrast to the red.
- **Tertiary (Caution Yellow):** Utilized for warnings or non-life-threatening issues (e.g., maintenance delays or system sync errors).
- **Neutral:** A range of clean whites for clarity and deep grays for high-contrast dark mode. 

The design system supports a seamless transition between light and dark modes, maintaining a minimum contrast ratio of 7:1 for all critical text and icons to meet AAA accessibility standards.

## Typography

The typography system utilizes **Inter** for its exceptional legibility and systematic spacing. In a crisis, users must parse information rapidly; therefore, weight and scale are used to create a strict information hierarchy.

- **Headlines:** Set in Semi-Bold or Bold to anchor the page and identify the current incident state.
- **Body:** Set with generous line heights to ensure long-form procedure lists are readable under stress.
- **Labels:** Heavily emphasized with Bold weights and increased letter spacing for "at-a-glance" status indicators (e.g., ROOM CLEARED, EVACUATION IN PROGRESS).
- **Numeric Data:** Uses the tabular lining of Inter to ensure room numbers and floor counts align vertically for quick scanning.

## Layout & Spacing

The layout is based on a **fluid 12-column grid** for desktop and tablet, collapsing to a **single-column "Action Stack"** for mobile devices. 

The rhythm follows an **8px base unit**. Margins are intentionally generous (24px) to prevent accidental taps on critical buttons when users are moving or under physical duress. 

- **Touch Targets:** All interactive elements maintain a minimum size of 48x48px, with 56px preferred for primary actions.
- **Action Zones:** Critical response triggers are placed in the "Thumb Zone" (bottom third of mobile screens) to allow for one-handed operation while staff navigate hallways or stairs.

## Elevation & Depth

This design system uses **Tonal Layers** rather than heavy shadows to denote hierarchy. This minimizes visual clutter and keeps the UI feeling "flat" and fast.

- **Level 0 (Surface):** The lowest layer, usually the background.
- **Level 1-3 (Containers):** Increasingly lighter (in dark mode) or slightly tinted surfaces used to group related information like incident logs or staff checklists.
- **High-Contrast Outlines:** Critical alerts do not rely on depth alone; they use a 2px solid border in the Primary color to "break" the layout and capture the eye.
- **Overlays:** Full-screen modals are used for "Panic" triggers, utilizing a heavy backdrop blur (10px) to focus all cognitive load on the immediate decision at hand.

## Shapes

The shape language is **Soft (0.25rem/4px)**. 

While Material Design 3 often uses highly rounded corners, this design system pulls back to a more "Industrial" and "Technical" feel. The tighter corner radius suggests stability and precision. 

- **Standard Components:** 4px radius (Buttons, Input Fields, Cards).
- **Status Chips:** 16px radius (Pill-shaped) to distinguish them from interactive buttons.
- **FABs (Floating Action Buttons):** 12px radius to make them slightly softer and more prominent as the primary point of interaction.

## Components

The component library is optimized for **speed and error-prevention**:

- **Buttons:** Large (Min-height: 56px) with uppercase label styles for high-priority actions. "Emergency" buttons use the Primary Red with a high-contrast white label.
- **Input Fields:** Outlined style with persistent labels. Error states must include both a color change (Red) and an icon (Alert) to ensure clarity.
- **Crisis Cards:** Incident summaries that use color-coded top-borders (Red, Blue, or Yellow) to indicate severity without requiring the user to read text.
- **Checklists:** Large tap targets with haptic-feedback cues. Completed items should visually recede (lower opacity) to emphasize remaining tasks.
- **Status Chips:** High-contrast background with bold text. For example, a "LOCKED DOWN" status chip uses a Red background with White text.
- **Progress Bars:** Thick (8px) bars used for evacuation tallies or system uploads, ensuring visibility from a distance.
- **Incident FAB:** A persistent, large Floating Action Button for "New Incident" reporting, using the Safety Blue to stand out against white surfaces.
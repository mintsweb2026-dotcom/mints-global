# Mints Global — Design System

## Colour Palette (`src/index.css`)
- **Primary Deep Forest**: `#10251B` (`--color-deep-forest`)
- **Primary Mints Green**: `#42633A` (`--color-mints-green`)
- **Secondary Olive**: `#687A3B` (`--color-secondary-olive`) / `#687838`
- **Soft Sage**: `#E4EBDD` (`--color-soft-sage`)
- **Warm Ivory**: `#F8F8F4` (`--color-warm-ivory`)
- **Primary Text**: `#191D19` (`--color-text-primary`)
- **Secondary Text**: `#616860` (`--color-text-secondary`)
- **Near Black**: `#0B100D` (`--color-near-black`)
- **Subtle Border**: `#DDE3DC` (`--color-border-subtle`)

## Typography
- **Display**: `Plus Jakarta Sans`, `Inter`, sans-serif
- **Body**: `Inter`, `Plus Jakarta Sans`, sans-serif
- **Technical**: `ui-monospace` / `font-mono`
- **Arabic**: `Cairo`, sans-serif (`dir="rtl"` handled in `Layout.tsx`)
- **Fluid Headings**: `clamp()` sizing with sentence-case hierarchy and a single visible `<h1>` per page.

## Layout & Components
- **Max Container Width**: `1440px` (`max-w-[1440px] mx-auto px-5 md:px-[5vw]`)
- **Buttons**: `h-11` to `h-14` (`44–56px`), `rounded-lg` (`8px`), high-contrast hover/focus states.
- **Motion**: `prefers-reduced-motion` respected globally in `src/index.css`; `Preloader` and `SmoothScroll` removed.

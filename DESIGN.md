---
name: "Whiskerware"
theme: "light"

colors:
  neutral:
    shade-0: "#FFFFFF"
    shade-1: "#F2F2F2"
    shade-2: "#D9D9D9"
    shade-3: "#B3B3B3"
    shade-4: "#808181"
    shade-5: "#4D4F4F"
    shade-6: "#1B1D1D"
    shade-7: "#020404"
    white: "#FFFFFF"
  malibu:
    shade-1: "#F0F6FF"
    shade-2: "#E1EEFF"
    shade-3: "#98C6FF"
    shade-4: "#6CAEFF"
    shade-5: "#568BCC"
    shade-6: "#2B4566"
    shade-7: "#20344C"
  jungle-green:
    shade-1: "#E9F5F3"
    shade-2: "#D4EBE8"
    shade-3: "#69BAB0"
    shade-4: "#2A9D8F"
    shade-5: "#217D72"
    shade-6: "#103E39"
    shade-7: "#0C2F2A"
  blue-dianne:
    shade-1: "#E9ECED"
    shade-2: "#D3DADC"
    shade-3: "#677D86"
    shade-4: "#264653"
    shade-5: "#1E3842"
    shade-6: "#0F1C21"
    shade-7: "#0B1518"

typography:
  heading:
    fontFamily: "Comfortaa"
    fontWeight: 700
  body:
    fontFamily: "Nunito Sans"
    fontWeight: 400
  sizes:
    desktop:
      h1: 84px
      h2: 60px
      h3: 48px
      h4: 40px
      h5: 32px
      h6: 26px
      text-large: 26px
      text-medium: 20px
      text-regular: 18px
      text-small: 16px
      text-tiny: 12px
    mobile:
      h1: 48px
      h2: 44px
      h3: 32px
      h4: 24px
      h5: 20px
      h6: 18px
      text-large: 18px
      text-medium: 16px
      text-regular: 14px
      text-small: 12px
      text-tiny: 10px

ui:
  style: "bubble"
  buttonRadius: 6px
  tagRadius: 4px
  inputRadius: 6px

cards:
  style: "outlined"
  borderWidth: 1px
  dividerWidth: 1px
  radiusLarge: 8px
  radiusMedium: 8px
  radiusSmall: 8px

schemes:
  - name: "Scheme 1"
    background: "neutral-shade-0"
    backgroundHex: "#FFFFFF"
    foregroundHex: "#FFFFFF"
    textHex: "#020404"
    accentHex: "#020404"
    borderValue: "#02040426"
    useLogoVariant: light
    cssClass: "scheme-1"
  - name: "Scheme 2"
    background: "chromatic1-shade-7"
    backgroundHex: "#20344C"
    foregroundHex: "#20344C"
    textHex: "#ffffff"
    accentHex: "#ffffff"
    borderValue: "#ffffff33"
    useLogoVariant: dark
    cssClass: "scheme-2"
  - name: "Scheme 3"
    background: "chromatic1-shade-6"
    backgroundHex: "#2B4566"
    foregroundHex: "#2B4566"
    textHex: "#ffffff"
    accentHex: "#ffffff"
    borderValue: "#ffffff33"
    useLogoVariant: dark
    cssClass: "scheme-3"
  - name: "Scheme 4"
    background: "neutral-shade-2"
    backgroundHex: "#D9D9D9"
    foregroundHex: "#D9D9D9"
    textHex: "#020404"
    accentHex: "#020404"
    borderValue: "#02040426"
    useLogoVariant: light
    cssClass: "scheme-4"
---

# Whiskerware — Design Specification

This file contains machine-readable design tokens in the YAML frontmatter above, and human-readable guidance below.

## Colors

The design uses a **light** theme with a neutral palette and 3 chromatic palettes.

- **Neutral shades** range from shade-0 (darkest) to shade-7 (lightest), plus white
- **Malibu** — primary shade: `#6CAEFF`
- **Jungle Green** — primary shade: `#2A9D8F`
- **Blue Dianne** — primary shade: `#264653`

Use the CSS custom properties from `react/globals.css` for all colors (e.g. `--color-neutral-darkest`, `--color-blue-ribbon`).

## Typography

Headings use **Comfortaa** at weight 700. Body text uses **Nunito Sans** at weight 400.

The type scale has desktop and mobile sizes. Apply mobile sizes at smaller breakpoints. All values are in `react/globals.css`.

## UI Elements

UI style is **bubble** with button radius 6px. Cards use the **outlined** style with border-width 1px.

## Color Schemes

Sections use color schemes to control their visual appearance. Each scheme is derived from a single background color — all other colors (text, foreground, accent, border) are automatically computed for optimal contrast.

| Scheme | Background | Text | Accent | Logo | CSS class |
|--------|-----------|------|--------|------|-----------|
| Scheme 1 | Neutral White (#FFFFFF) | #020404 | #020404 | light | `.scheme-1` |
| Scheme 2 | Malibu Darkest (#20344C) | #ffffff | #ffffff | dark | `.scheme-2` |
| Scheme 3 | Malibu Darker (#2B4566) | #ffffff | #ffffff | dark | `.scheme-3` |
| Scheme 4 | Neutral Lighter (#D9D9D9) | #020404 | #020404 | light | `.scheme-4` |

Apply a scheme by adding its CSS class to the section element. See `sitemap.md` for which scheme each section uses.

### Tweaking Schemes

To create visual variation, you can change which scheme a section uses. When switching schemes:

- Swap the CSS class (e.g. change `.scheme-1` to `.scheme-2`)
- All child elements automatically inherit the correct text, accent, and border colors
- Use the matching logo variant (`logo-light.svg` or `logo-dark.svg`) based on the scheme's `useLogoVariant`
- Alternate between light and dark schemes to create visual rhythm

# PIXIE Beauty Salon

## Mood

PIXIE is a ladies’ beauty salon in Al Taawun, Sharjah. Alabaster and blush frame arched rose-gold mirrors and fluted plaster. The crossed loops in the wordmark give the tidy, light interiors a playful detail.

## Palette

Use alabaster, blush veil and mauve mist across full-width sections. Keep deep mauve-taupe for controls and small details.

| Token | Hex | Use |
|---|---|---|
| alabaster | #FCF9F7 | main page background |
| blush veil | #F5E6E3 | alternating section bands |
| mauve mist | #EBDFE0 | calm panels, image mats, footer |
| deep mauve-taupe | #3D2F33 | primary buttons, floating WhatsApp icon (never a full-width dark band) |
| dusty rose | #D3A7A5 | decorative accents |
| rose gold | #C9A27E | decorative fine frames and hairlines |
| taupe ink | #33272B | headings, body text, links |
| rosewood | #7F4553 | small labels, numerals, captions |
| soft taupe | #5C4E52 | secondary text |

### Contrast (WCAG, calculated)
| Text | alabaster #FCF9F7 | blush veil #F5E6E3 | mauve mist #EBDFE0 |
|---|---:|---:|---:|
| taupe ink #33272B | 13.67 | 11.81 | 11.03 |
| rosewood #7F4553 | 6.96 | 6.01 | 5.62 |
| soft taupe #5C4E52 | 7.51 | 6.49 | 6.06 |

On deep mauve-taupe, alabaster has a contrast ratio of 12.12:1 and pale blush (#F0CFCB) reaches 8.77:1. The lowest text contrast in the palette is 5.62:1, above the AA threshold of 4.5:1. Dusty rose and rose gold are reserved for decoration.

## Typography

**Aboreto Regular** sets the wordmark, headings and step numerals. Its subtly flared strokes and open counterforms keep the capitals light. The X has enough space for a fine crossing flourish. **Questrial Regular** sets the reading text at 17–19px and the controls and captions at 16px or larger. Its circular forms echo the loops. Keep natural spacing on labels. The Latin WOFF2 subsets are in `fonts/`, with notices in `fonts/licenses/`. The site uses English.

## Layout signature

The X in PIXIE opens into two fine loops like a pair of crossed ribbons. The same curves shape the page from the first wordmark to the last.

- The full-bleed home portrait ends in a broad PIXIE lockup. Beauty Salon nearly matches its width in smaller lettering. The location and story link sit side by side on a phone. On wider screens the name, salon line and story link share a low horizontal composition. Inner titles sit low against a clear photograph. A short fade sits at each text edge.
- The wordmark and its double loop sit opposite a left-hand Menu control. The menu opens as a light spread, with the four services inset together on a curved thread. Its second leaf moves below the first for phones.
- A fine rose-gold line meets the crossed loops at selected seams. Other sections meet through air or a change from alabaster to soft blush. Large cuts on opposite corners turn the portrait frames in alternating directions.
- Four linked service portraits rise and fall in pairs, with the name and a short description in the open space below each one. A staggered pair of columns carries them on a phone. The guide opens into practical prompts. Details can be moved by hand, with no automatic motion.
- Visit pictures cross the centre line on alternate steps, with tall rosewood numbers in the margin and a short line leading to the text. On a phone each 4:5 portrait comes first. Gallery images are set in uneven pairs with separate captions.
- The salon invitation stays light with one deep mauve-taupe action. Three sets of footer links sit over the address bar and a very large, fading PIXIE with the looped X on mauve mist. Only small gestures move on interaction. Reduced motion removes these.

## Awwwards design references

| Reference | URL | Design detail |
|---|---|---|
| Hair Me Up | https://www.awwwards.com/sites/hair-me-up | Each treatment has its own story and a guide to the visit. |
| Andersen Beauty | https://www.awwwards.com/sites/andersen-beauty | A light grid pairs service portraits with short descriptions. |
| Professional Hairdresser | https://www.awwwards.com/sites/proffesional-hairdresser | Step-by-step guides and a separate inspiration gallery help visitors choose a look. |

## 21st.dev design references

| Section | Awwwards reference | 21st.dev component | URL | Status |
|---|---|---|---|---|
| Header + menu | Hair Me Up | Menu Toggle (@shaban) | https://21st.dev/@shaban/components/menu-toggle | design followed, coded fresh |
| Home hero (full-bleed photo, no box) | Andersen Beauty | Hero Section (@redrob-labs) | https://21st.dev/@redrob-labs/components/hero | design followed, coded fresh |
| Brand story / About | Professional Hairdresser | Story (@youcefbnm) | https://21st.dev/@youcefbnm/components/story | design followed, coded fresh |
| Services (home + index) | Hair Me Up | Bento Grid (@kokonutd) | https://21st.dev/@kokonutd/components/bento-grid | design followed, coded fresh |
| Process steps (zig-zag, 4:5) | Andersen Beauty | Stepper (@ebnsina) | https://21st.dev/@ebnsina/components/stepper | design followed, coded fresh |
| What's included | Professional Hairdresser | Feature Section with hover effects (@manuarora700) | https://21st.dev/@manuarora700/components/feature-section-with-hover-effects | design followed, coded fresh |
| Details row (CSS scroll-snap, no autoscroll) | Hair Me Up | Scroll Split Product Slider (@kedhareswer) | https://21st.dev/@kedhareswer/components/split-photo-slider | design followed, coded fresh |
| Guide page / who it's for | Andersen Beauty | Expandable Content Card (@cnippet-dev) | https://21st.dev/@cnippet-dev/components/v-card-11 | design followed, coded fresh |
| Style inspiration gallery | Professional Hairdresser | Hover Image Gallery (@isaiahbjork) | https://21st.dev/@isaiahbjork/components/hover-image-gallery | design followed, coded fresh |
| FAQ & booking | Hair Me Up | Focus accordion (@aadixc0de) | https://21st.dev/@aadixc0de/components/focus-accordion | design followed, coded fresh |
| Closing + contact | Andersen Beauty | call to action (@mokshithgujjeti) | https://21st.dev/@mokshithgujjeti/components/call-to-action | design followed, coded fresh |
| Section ornament / divider | Professional Hairdresser | Marquee (@serafimcloud) | https://21st.dev/@serafimcloud/components/marquee | design followed, coded fresh |
| Floating WhatsApp (plain <a>) | Hair Me Up | Dynamic Button (@dqnamo) | https://21st.dev/@dqnamo/components/dynamic-button | design followed, coded fresh |
| Footer | Hair Me Up | Footer with Big Wordmark (@vilqor/wordmark-footer, id 46554) | https://21st.dev/@vilqor/components/wordmark-footer | Code fetched and restyled in the PIXIE palette and typefaces |

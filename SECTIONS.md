# PIXIE Beauty Salon

## Art direction

The X in PIXIE carries two fine loops. Their curves return at selected seams, at the corners of portraits and in the menu. The service portraits rise and fall in pairs. At each turn of the visit the photograph crosses the page, with the number and short vertical rule in the opposite margin. Phones put the photograph first. The large closing signature fades into mauve mist.

Aboreto Regular sets the wordmark, headings and step numbers. Questrial Regular sets the text, links, captions and navigation. Both are local Latin WOFF2 subsets. See fonts/licenses for the notices.

Alabaster #FCF9F7, blush veil #F5E6E3 and mauve mist #EBDFE0 support taupe ink #33272B, rosewood #7F4553 and soft taupe #5C4E52. Deep mauve-taupe #3D2F33 carries the main booking controls. Dusty rose #D3A7A5 and rose gold #C9A27E are decorative. Pale blush #F0CFCB is reserved for fine accents on dark details.

The lowest palette text contrast is rosewood on mauve mist at 5.62:1. The [palette check](qa/contrast.py), [hero contrast test](qa/hero-contrast.mjs) and [brightness test](qa/hero-brightness.mjs) use the styles and images in this repository.

## Content and photography

- PIXIE Beauty Salon in Al Taawun, Sharjah offers hair colour, toner, nail extensions and lashes for women.
- The owner still needs to confirm the WhatsApp number. The closing section displays 4.9 on Google beside the reviews link. Recheck the live listing before sharing.
- The 32 images illustrate possible treatments, surroundings and finishes. “Style inspiration” shows examples and makes no claim that the salon created the looks.
- Each service hero shows the treatment in progress. The other opening photographs show details or interiors. Contact opens with the image used in the closing section elsewhere, so its own closing uses `about-salon`.
- The wide Hair colour crop follows the brush, both hands and the section of hair. Phones show the stylist in portrait. The nail detail turns on tall screens to keep the tip visible. [The stylesheet](site.css) controls these crops.

## Image map in page order

| Page | Hero | Body in reading order | Closing |
|---|---|---|---|
| [Home](index.html) | hero-mobile / hero-wide | about-salon, detail-1, svc-colour, svc-toner, svc-nails, svc-lashes, step-colour-consult, gallery-1, gallery-2 | closing |
| [Services](services.html) | nails-set | svc-colour, svc-toner, svc-nails, svc-lashes, colour-roots | closing |
| [Hair colour](services/hair-colour.html) | svc-colour | step-colour-consult, step-colour-apply, step-colour-finish, colour-roots, detail-1, gallery-1 | closing |
| [Toner](services/toner.html) | svc-toner | step-toner-mix, step-toner-apply, step-toner-gloss, toner-bowls | closing |
| [Nail extensions](services/nail-extensions.html) | svc-nails | step-nails-form, step-nails-shape, step-nails-finish, nails-set, detail-2, gallery-2 | closing |
| [Lashes](services/lashes.html) | svc-lashes | step-lashes-prep, step-lashes-apply, step-lashes-reveal, lashes-tray | closing |
| [How a visit works](how-a-visit-works.html) | step-toner-mix | step-message, step-welcome, step-colour-consult, step-toner-apply, step-nails-shape, step-lashes-apply, step-colour-finish, step-mirror | closing |
| [Planning your look](planning-your-look.html) | guide-look | colour-roots, toner-bowls, nails-set, lashes-tray | closing |
| [Style inspiration](style-inspiration.html) | detail-2 | gallery-1, gallery-2, detail-1, step-toner-gloss, step-lashes-reveal, step-nails-finish | closing |
| [About](about.html) | about-salon | step-colour-consult, step-mirror | closing |
| [FAQ & booking](faq.html) | detail-1 | Booking links and questions | closing |
| [Contact](contact.html) | closing | step-welcome | about-salon |

## Home

| Section | Awwwards site | 21st.dev component + URL | Code fetched |
|---|---|---|---|
| Header and menu | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Menu Toggle (@shaban)](https://21st.dev/@shaban/components/menu-toggle) | design followed, coded fresh |
| Hero | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [Hero Section (@redrob-labs)](https://21st.dev/@redrob-labs/components/hero) | design followed, coded fresh |
| Crossed loops and stationary divider | [Professional Hairdresser](https://www.awwwards.com/sites/proffesional-hairdresser) | [Marquee (@serafimcloud)](https://21st.dev/@serafimcloud/components/marquee) | design followed, coded fresh |
| A shade of your own | [Professional Hairdresser](https://www.awwwards.com/sites/proffesional-hairdresser) | [Story (@youcefbnm)](https://21st.dev/@youcefbnm/components/story) | design followed, coded fresh |
| Salon services | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Bento Grid (@kokonutd)](https://21st.dev/@kokonutd/components/bento-grid) | design followed, coded fresh |
| Your first visit | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [Stepper (@ebnsina)](https://21st.dev/@ebnsina/components/stepper) | design followed, coded fresh |
| What caught your eye? | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [Expandable Content Card (@cnippet-dev)](https://21st.dev/@cnippet-dev/components/v-card-11) | design followed, coded fresh |
| Style inspiration | [Professional Hairdresser](https://www.awwwards.com/sites/proffesional-hairdresser) | [Hover Image Gallery (@isaiahbjork)](https://21st.dev/@isaiahbjork/components/hover-image-gallery) | design followed, coded fresh |
| A visit to PIXIE | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [call to action (@mokshithgujjeti)](https://21st.dev/@mokshithgujjeti/components/call-to-action) | design followed, coded fresh |
| Floating WhatsApp | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Dynamic Button (@dqnamo)](https://21st.dev/@dqnamo/components/dynamic-button) | design followed, coded fresh |
| Footer | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Footer with Big Wordmark (@vilqor, id 46554)](https://21st.dev/@vilqor/components/wordmark-footer) | Yes, adapted for PIXIE |

## Services

| Section | Awwwards site | 21st.dev component + URL | Code fetched |
|---|---|---|---|
| Header and menu | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Menu Toggle (@shaban)](https://21st.dev/@shaban/components/menu-toggle) | design followed, coded fresh |
| Hero | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [Hero Section (@redrob-labs)](https://21st.dev/@redrob-labs/components/hero) | design followed, coded fresh |
| Crossed loops and stationary divider | [Professional Hairdresser](https://www.awwwards.com/sites/proffesional-hairdresser) | [Marquee (@serafimcloud)](https://21st.dev/@serafimcloud/components/marquee) | design followed, coded fresh |
| What would you like to change? | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Bento Grid (@kokonutd)](https://21st.dev/@kokonutd/components/bento-grid) | design followed, coded fresh |
| Colour or toner? | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [Expandable Content Card (@cnippet-dev)](https://21st.dev/@cnippet-dev/components/v-card-11) | design followed, coded fresh |
| At the mirror | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [Stepper (@ebnsina)](https://21st.dev/@ebnsina/components/stepper) | design followed, coded fresh |
| A visit to PIXIE | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [call to action (@mokshithgujjeti)](https://21st.dev/@mokshithgujjeti/components/call-to-action) | design followed, coded fresh |
| Floating WhatsApp | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Dynamic Button (@dqnamo)](https://21st.dev/@dqnamo/components/dynamic-button) | design followed, coded fresh |
| Footer | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Footer with Big Wordmark (@vilqor, id 46554)](https://21st.dev/@vilqor/components/wordmark-footer) | Yes, adapted for PIXIE |

## Hair colour

| Section | Awwwards site | 21st.dev component + URL | Code fetched |
|---|---|---|---|
| Header and menu | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Menu Toggle (@shaban)](https://21st.dev/@shaban/components/menu-toggle) | design followed, coded fresh |
| Hero | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [Hero Section (@redrob-labs)](https://21st.dev/@redrob-labs/components/hero) | design followed, coded fresh |
| Crossed loops and stationary divider | [Professional Hairdresser](https://www.awwwards.com/sites/proffesional-hairdresser) | [Marquee (@serafimcloud)](https://21st.dev/@serafimcloud/components/marquee) | design followed, coded fresh |
| Brown with a hint of rose | [Professional Hairdresser](https://www.awwwards.com/sites/proffesional-hairdresser) | [Story (@youcefbnm)](https://21st.dev/@youcefbnm/components/story) | design followed, coded fresh |
| What’s included | [Professional Hairdresser](https://www.awwwards.com/sites/proffesional-hairdresser) | [Feature Section with hover effects (@manuarora700)](https://21st.dev/@manuarora700/components/feature-section-with-hover-effects) | design followed, coded fresh |
| At the salon | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [Stepper (@ebnsina)](https://21st.dev/@ebnsina/components/stepper) | design followed, coded fresh |
| In the details | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Scroll Split Product Slider (@kedhareswer)](https://21st.dev/@kedhareswer/components/split-photo-slider) | design followed, coded fresh |
| Who it’s for | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [Expandable Content Card (@cnippet-dev)](https://21st.dev/@cnippet-dev/components/v-card-11) | design followed, coded fresh |
| Hair colour questions | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Focus accordion (@aadixc0de)](https://21st.dev/@aadixc0de/components/focus-accordion) | design followed, coded fresh |
| Service enquiry | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [call to action (@mokshithgujjeti)](https://21st.dev/@mokshithgujjeti/components/call-to-action) | design followed, coded fresh |
| A visit to PIXIE | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [call to action (@mokshithgujjeti)](https://21st.dev/@mokshithgujjeti/components/call-to-action) | design followed, coded fresh |
| Floating WhatsApp | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Dynamic Button (@dqnamo)](https://21st.dev/@dqnamo/components/dynamic-button) | design followed, coded fresh |
| Footer | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Footer with Big Wordmark (@vilqor, id 46554)](https://21st.dev/@vilqor/components/wordmark-footer) | Yes, adapted for PIXIE |

## Toner

| Section | Awwwards site | 21st.dev component + URL | Code fetched |
|---|---|---|---|
| Header and menu | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Menu Toggle (@shaban)](https://21st.dev/@shaban/components/menu-toggle) | design followed, coded fresh |
| Hero | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [Hero Section (@redrob-labs)](https://21st.dev/@redrob-labs/components/hero) | design followed, coded fresh |
| Crossed loops and stationary divider | [Professional Hairdresser](https://www.awwwards.com/sites/proffesional-hairdresser) | [Marquee (@serafimcloud)](https://21st.dev/@serafimcloud/components/marquee) | design followed, coded fresh |
| A shift in tone | [Professional Hairdresser](https://www.awwwards.com/sites/proffesional-hairdresser) | [Story (@youcefbnm)](https://21st.dev/@youcefbnm/components/story) | design followed, coded fresh |
| What’s included | [Professional Hairdresser](https://www.awwwards.com/sites/proffesional-hairdresser) | [Feature Section with hover effects (@manuarora700)](https://21st.dev/@manuarora700/components/feature-section-with-hover-effects) | design followed, coded fresh |
| At the salon | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [Stepper (@ebnsina)](https://21st.dev/@ebnsina/components/stepper) | design followed, coded fresh |
| Pearl, beige or rose | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Scroll Split Product Slider (@kedhareswer)](https://21st.dev/@kedhareswer/components/split-photo-slider) | design followed, coded fresh |
| Who it’s for | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [Expandable Content Card (@cnippet-dev)](https://21st.dev/@cnippet-dev/components/v-card-11) | design followed, coded fresh |
| Toner questions | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Focus accordion (@aadixc0de)](https://21st.dev/@aadixc0de/components/focus-accordion) | design followed, coded fresh |
| Service enquiry | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [call to action (@mokshithgujjeti)](https://21st.dev/@mokshithgujjeti/components/call-to-action) | design followed, coded fresh |
| A visit to PIXIE | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [call to action (@mokshithgujjeti)](https://21st.dev/@mokshithgujjeti/components/call-to-action) | design followed, coded fresh |
| Floating WhatsApp | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Dynamic Button (@dqnamo)](https://21st.dev/@dqnamo/components/dynamic-button) | design followed, coded fresh |
| Footer | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Footer with Big Wordmark (@vilqor, id 46554)](https://21st.dev/@vilqor/components/wordmark-footer) | Yes, adapted for PIXIE |

## Nail extensions

| Section | Awwwards site | 21st.dev component + URL | Code fetched |
|---|---|---|---|
| Header and menu | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Menu Toggle (@shaban)](https://21st.dev/@shaban/components/menu-toggle) | design followed, coded fresh |
| Hero | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [Hero Section (@redrob-labs)](https://21st.dev/@redrob-labs/components/hero) | design followed, coded fresh |
| Crossed loops and stationary divider | [Professional Hairdresser](https://www.awwwards.com/sites/proffesional-hairdresser) | [Marquee (@serafimcloud)](https://21st.dev/@serafimcloud/components/marquee) | design followed, coded fresh |
| An almond in profile | [Professional Hairdresser](https://www.awwwards.com/sites/proffesional-hairdresser) | [Story (@youcefbnm)](https://21st.dev/@youcefbnm/components/story) | design followed, coded fresh |
| What’s included | [Professional Hairdresser](https://www.awwwards.com/sites/proffesional-hairdresser) | [Feature Section with hover effects (@manuarora700)](https://21st.dev/@manuarora700/components/feature-section-with-hover-effects) | design followed, coded fresh |
| At the salon | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [Stepper (@ebnsina)](https://21st.dev/@ebnsina/components/stepper) | design followed, coded fresh |
| In the details | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Scroll Split Product Slider (@kedhareswer)](https://21st.dev/@kedhareswer/components/split-photo-slider) | design followed, coded fresh |
| Who it’s for | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [Expandable Content Card (@cnippet-dev)](https://21st.dev/@cnippet-dev/components/v-card-11) | design followed, coded fresh |
| Nail extensions questions | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Focus accordion (@aadixc0de)](https://21st.dev/@aadixc0de/components/focus-accordion) | design followed, coded fresh |
| Service enquiry | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [call to action (@mokshithgujjeti)](https://21st.dev/@mokshithgujjeti/components/call-to-action) | design followed, coded fresh |
| A visit to PIXIE | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [call to action (@mokshithgujjeti)](https://21st.dev/@mokshithgujjeti/components/call-to-action) | design followed, coded fresh |
| Floating WhatsApp | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Dynamic Button (@dqnamo)](https://21st.dev/@dqnamo/components/dynamic-button) | design followed, coded fresh |
| Footer | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Footer with Big Wordmark (@vilqor, id 46554)](https://21st.dev/@vilqor/components/wordmark-footer) | Yes, adapted for PIXIE |

## Lashes

| Section | Awwwards site | 21st.dev component + URL | Code fetched |
|---|---|---|---|
| Header and menu | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Menu Toggle (@shaban)](https://21st.dev/@shaban/components/menu-toggle) | design followed, coded fresh |
| Hero | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [Hero Section (@redrob-labs)](https://21st.dev/@redrob-labs/components/hero) | design followed, coded fresh |
| Crossed loops and stationary divider | [Professional Hairdresser](https://www.awwwards.com/sites/proffesional-hairdresser) | [Marquee (@serafimcloud)](https://21st.dev/@serafimcloud/components/marquee) | design followed, coded fresh |
| The view from the side | [Professional Hairdresser](https://www.awwwards.com/sites/proffesional-hairdresser) | [Story (@youcefbnm)](https://21st.dev/@youcefbnm/components/story) | design followed, coded fresh |
| What’s included | [Professional Hairdresser](https://www.awwwards.com/sites/proffesional-hairdresser) | [Feature Section with hover effects (@manuarora700)](https://21st.dev/@manuarora700/components/feature-section-with-hover-effects) | design followed, coded fresh |
| At the salon | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [Stepper (@ebnsina)](https://21st.dev/@ebnsina/components/stepper) | design followed, coded fresh |
| A fine line | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Scroll Split Product Slider (@kedhareswer)](https://21st.dev/@kedhareswer/components/split-photo-slider) | design followed, coded fresh |
| Who it’s for | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [Expandable Content Card (@cnippet-dev)](https://21st.dev/@cnippet-dev/components/v-card-11) | design followed, coded fresh |
| Lashes questions | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Focus accordion (@aadixc0de)](https://21st.dev/@aadixc0de/components/focus-accordion) | design followed, coded fresh |
| Service enquiry | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [call to action (@mokshithgujjeti)](https://21st.dev/@mokshithgujjeti/components/call-to-action) | design followed, coded fresh |
| A visit to PIXIE | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [call to action (@mokshithgujjeti)](https://21st.dev/@mokshithgujjeti/components/call-to-action) | design followed, coded fresh |
| Floating WhatsApp | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Dynamic Button (@dqnamo)](https://21st.dev/@dqnamo/components/dynamic-button) | design followed, coded fresh |
| Footer | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Footer with Big Wordmark (@vilqor, id 46554)](https://21st.dev/@vilqor/components/wordmark-footer) | Yes, adapted for PIXIE |

## How a visit works

| Section | Awwwards site | 21st.dev component + URL | Code fetched |
|---|---|---|---|
| Header and menu | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Menu Toggle (@shaban)](https://21st.dev/@shaban/components/menu-toggle) | design followed, coded fresh |
| Hero | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [Hero Section (@redrob-labs)](https://21st.dev/@redrob-labs/components/hero) | design followed, coded fresh |
| Crossed loops and stationary divider | [Professional Hairdresser](https://www.awwwards.com/sites/proffesional-hairdresser) | [Marquee (@serafimcloud)](https://21st.dev/@serafimcloud/components/marquee) | design followed, coded fresh |
| Your visit to PIXIE | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [Stepper (@ebnsina)](https://21st.dev/@ebnsina/components/stepper) | design followed, coded fresh |
| Before you come in | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [Expandable Content Card (@cnippet-dev)](https://21st.dev/@cnippet-dev/components/v-card-11) | design followed, coded fresh |
| A visit to PIXIE | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [call to action (@mokshithgujjeti)](https://21st.dev/@mokshithgujjeti/components/call-to-action) | design followed, coded fresh |
| Floating WhatsApp | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Dynamic Button (@dqnamo)](https://21st.dev/@dqnamo/components/dynamic-button) | design followed, coded fresh |
| Footer | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Footer with Big Wordmark (@vilqor, id 46554)](https://21st.dev/@vilqor/components/wordmark-footer) | Yes, adapted for PIXIE |

## Planning your look

| Section | Awwwards site | 21st.dev component + URL | Code fetched |
|---|---|---|---|
| Header and menu | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Menu Toggle (@shaban)](https://21st.dev/@shaban/components/menu-toggle) | design followed, coded fresh |
| Hero | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [Hero Section (@redrob-labs)](https://21st.dev/@redrob-labs/components/hero) | design followed, coded fresh |
| Crossed loops and stationary divider | [Professional Hairdresser](https://www.awwwards.com/sites/proffesional-hairdresser) | [Marquee (@serafimcloud)](https://21st.dev/@serafimcloud/components/marquee) | design followed, coded fresh |
| One picture is enough | [Professional Hairdresser](https://www.awwwards.com/sites/proffesional-hairdresser) | [Story (@youcefbnm)](https://21st.dev/@youcefbnm/components/story) | design followed, coded fresh |
| Hold two shades together | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [Expandable Content Card (@cnippet-dev)](https://21st.dev/@cnippet-dev/components/v-card-11) | design followed, coded fresh |
| Name the reflection | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [Expandable Content Card (@cnippet-dev)](https://21st.dev/@cnippet-dev/components/v-card-11) | design followed, coded fresh |
| Try the length in your mind | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [Expandable Content Card (@cnippet-dev)](https://21st.dev/@cnippet-dev/components/v-card-11) | design followed, coded fresh |
| Look beyond length | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [Expandable Content Card (@cnippet-dev)](https://21st.dev/@cnippet-dev/components/v-card-11) | design followed, coded fresh |
| What to send | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [call to action (@mokshithgujjeti)](https://21st.dev/@mokshithgujjeti/components/call-to-action) | design followed, coded fresh |
| A visit to PIXIE | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [call to action (@mokshithgujjeti)](https://21st.dev/@mokshithgujjeti/components/call-to-action) | design followed, coded fresh |
| Floating WhatsApp | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Dynamic Button (@dqnamo)](https://21st.dev/@dqnamo/components/dynamic-button) | design followed, coded fresh |
| Footer | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Footer with Big Wordmark (@vilqor, id 46554)](https://21st.dev/@vilqor/components/wordmark-footer) | Yes, adapted for PIXIE |

## Style inspiration

| Section | Awwwards site | 21st.dev component + URL | Code fetched |
|---|---|---|---|
| Header and menu | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Menu Toggle (@shaban)](https://21st.dev/@shaban/components/menu-toggle) | design followed, coded fresh |
| Hero | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [Hero Section (@redrob-labs)](https://21st.dev/@redrob-labs/components/hero) | design followed, coded fresh |
| Crossed loops and stationary divider | [Professional Hairdresser](https://www.awwwards.com/sites/proffesional-hairdresser) | [Marquee (@serafimcloud)](https://21st.dev/@serafimcloud/components/marquee) | design followed, coded fresh |
| Colour and light | [Professional Hairdresser](https://www.awwwards.com/sites/proffesional-hairdresser) | [Hover Image Gallery (@isaiahbjork)](https://21st.dev/@isaiahbjork/components/hover-image-gallery) | design followed, coded fresh |
| An eye for the finish | [Professional Hairdresser](https://www.awwwards.com/sites/proffesional-hairdresser) | [Hover Image Gallery (@isaiahbjork)](https://21st.dev/@isaiahbjork/components/hover-image-gallery) | design followed, coded fresh |
| A visit to PIXIE | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [call to action (@mokshithgujjeti)](https://21st.dev/@mokshithgujjeti/components/call-to-action) | design followed, coded fresh |
| Floating WhatsApp | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Dynamic Button (@dqnamo)](https://21st.dev/@dqnamo/components/dynamic-button) | design followed, coded fresh |
| Footer | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Footer with Big Wordmark (@vilqor, id 46554)](https://21st.dev/@vilqor/components/wordmark-footer) | Yes, adapted for PIXIE |

## About

| Section | Awwwards site | 21st.dev component + URL | Code fetched |
|---|---|---|---|
| Header and menu | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Menu Toggle (@shaban)](https://21st.dev/@shaban/components/menu-toggle) | design followed, coded fresh |
| Hero | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [Hero Section (@redrob-labs)](https://21st.dev/@redrob-labs/components/hero) | design followed, coded fresh |
| Crossed loops and stationary divider | [Professional Hairdresser](https://www.awwwards.com/sites/proffesional-hairdresser) | [Marquee (@serafimcloud)](https://21st.dev/@serafimcloud/components/marquee) | design followed, coded fresh |
| A salon for women | [Professional Hairdresser](https://www.awwwards.com/sites/proffesional-hairdresser) | [Story (@youcefbnm)](https://21st.dev/@youcefbnm/components/story) | design followed, coded fresh |
| The part you keep | [Professional Hairdresser](https://www.awwwards.com/sites/proffesional-hairdresser) | [Story (@youcefbnm)](https://21st.dev/@youcefbnm/components/story) | design followed, coded fresh |
| A familiar reflection | [Professional Hairdresser](https://www.awwwards.com/sites/proffesional-hairdresser) | [Story (@youcefbnm)](https://21st.dev/@youcefbnm/components/story) | design followed, coded fresh |
| A visit to PIXIE | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [call to action (@mokshithgujjeti)](https://21st.dev/@mokshithgujjeti/components/call-to-action) | design followed, coded fresh |
| Floating WhatsApp | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Dynamic Button (@dqnamo)](https://21st.dev/@dqnamo/components/dynamic-button) | design followed, coded fresh |
| Footer | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Footer with Big Wordmark (@vilqor, id 46554)](https://21st.dev/@vilqor/components/wordmark-footer) | Yes, adapted for PIXIE |

## FAQ & booking

| Section | Awwwards site | 21st.dev component + URL | Code fetched |
|---|---|---|---|
| Header and menu | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Menu Toggle (@shaban)](https://21st.dev/@shaban/components/menu-toggle) | design followed, coded fresh |
| Hero | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [Hero Section (@redrob-labs)](https://21st.dev/@redrob-labs/components/hero) | design followed, coded fresh |
| Crossed loops and stationary divider | [Professional Hairdresser](https://www.awwwards.com/sites/proffesional-hairdresser) | [Marquee (@serafimcloud)](https://21st.dev/@serafimcloud/components/marquee) | design followed, coded fresh |
| How to book | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Focus accordion (@aadixc0de)](https://21st.dev/@aadixc0de/components/focus-accordion) | design followed, coded fresh |
| Before you book | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Focus accordion (@aadixc0de)](https://21st.dev/@aadixc0de/components/focus-accordion) | design followed, coded fresh |
| A visit to PIXIE | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [call to action (@mokshithgujjeti)](https://21st.dev/@mokshithgujjeti/components/call-to-action) | design followed, coded fresh |
| Floating WhatsApp | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Dynamic Button (@dqnamo)](https://21st.dev/@dqnamo/components/dynamic-button) | design followed, coded fresh |
| Footer | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Footer with Big Wordmark (@vilqor, id 46554)](https://21st.dev/@vilqor/components/wordmark-footer) | Yes, adapted for PIXIE |

## Contact

| Section | Awwwards site | 21st.dev component + URL | Code fetched |
|---|---|---|---|
| Header and menu | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Menu Toggle (@shaban)](https://21st.dev/@shaban/components/menu-toggle) | design followed, coded fresh |
| Hero | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [Hero Section (@redrob-labs)](https://21st.dev/@redrob-labs/components/hero) | design followed, coded fresh |
| Crossed loops and stationary divider | [Professional Hairdresser](https://www.awwwards.com/sites/proffesional-hairdresser) | [Marquee (@serafimcloud)](https://21st.dev/@serafimcloud/components/marquee) | design followed, coded fresh |
| Find the salon | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [call to action (@mokshithgujjeti)](https://21st.dev/@mokshithgujjeti/components/call-to-action) | design followed, coded fresh |
| Write to PIXIE | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [call to action (@mokshithgujjeti)](https://21st.dev/@mokshithgujjeti/components/call-to-action) | design followed, coded fresh |
| A visit to PIXIE | [Andersen Beauty](https://www.awwwards.com/sites/andersen-beauty) | [call to action (@mokshithgujjeti)](https://21st.dev/@mokshithgujjeti/components/call-to-action) | design followed, coded fresh |
| Floating WhatsApp | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Dynamic Button (@dqnamo)](https://21st.dev/@dqnamo/components/dynamic-button) | design followed, coded fresh |
| Footer | [Hair Me Up](https://www.awwwards.com/sites/hair-me-up) | [Footer with Big Wordmark (@vilqor, id 46554)](https://21st.dev/@vilqor/components/wordmark-footer) | Yes, adapted for PIXIE |

## Page not found

[404.html](404.html) uses the Home header, menu, divider, closing contact section, floating WhatsApp link and footer with the same design references. The text hero keeps the Home typography on alabaster and links to Home, Services and Contact.

## Image sizes and alternatives

The first dimension pair gives the original size and the second gives the largest WebP variant in [images](images/). The 4:5 portraits keep the hands and tools in view. The 1200×630 [sharing preview](images/whatsapp-preview.jpg) uses the wide Home image.

| Slot | Original pixels | WebP pixels | Alt text |
|---|---|---|---|
| hero-mobile | 720 × 1280 | 720 × 1280 | A rose-gold arched mirror above a blush styling chair, with fluted plaster and a vase of peonies. |
| hero-wide | 1280 × 720 | 1280 × 720 | Arched mirrors and pale chairs lead to a lash bed and a nail table in soft daylight. |
| svc-colour | 864 × 1152 | 864 × 1080 | A colourist brushes rose brown through a long section of hair above a blush cape. |
| svc-toner | 864 × 1152 | 864 × 1080 | Gloved hands brush pearl gloss onto blonde lengths at a basin. |
| svc-nails | 864 × 1152 | 864 × 1080 | A nail technician shapes a long blush extension into an almond tip. |
| svc-lashes | 864 × 1152 | 864 × 1080 | A lash technician places one fine lash with tweezers on a closed eye. |
| step-colour-consult | 864 × 1152 | 864 × 1080 | A colourist shows a seated woman a fan of hair swatches beside an arched mirror. |
| step-colour-apply | 864 × 1152 | 864 × 1080 | A fine brush applies soft brown colour along the roots of a parting. |
| step-colour-finish | 864 × 1152 | 864 × 1080 | A stylist smooths rose-brown hair with a round brush and a dryer. |
| step-toner-mix | 864 × 1152 | 864 × 1080 | A tint brush rests in a bowl of pearl-beige toner beside gloves and a comb. |
| step-toner-apply | 864 × 1152 | 864 × 1080 | Gloved hands work a pearly gloss through blonde hair at a basin. |
| step-toner-gloss | 864 × 1152 | 864 × 1080 | Light reflects off straight pearl-blonde hair against a blush blouse. |
| step-nails-form | 864 × 1152 | 864 × 1080 | A technician fits a clear nail form under a fingertip. |
| step-nails-shape | 864 × 1152 | 864 × 1080 | A technician files a long extension into an almond shape beside a pink dust brush. |
| step-nails-finish | 864 × 1152 | 864 × 1080 | Milky blush almond nails catch the light on a pink towel. |
| step-lashes-prep | 864 × 1152 | 864 × 1080 | A technician places soft pads below the eyes of a woman on a lash bed. |
| step-lashes-apply | 864 × 1152 | 864 × 1080 | Slim tweezers place an individual extension between separated lashes. |
| step-lashes-reveal | 864 × 1152 | 864 × 1080 | A close side view of fine, softly curved lash extensions on an open eye. |
| colour-roots | 864 × 1152 | 864 × 1080 | Hair swatches range from beige blonde to rose brown and deep espresso beside a tint brush. |
| toner-bowls | 864 × 1152 | 864 × 1080 | Three bowls of pearl, beige and rose toner with tint brushes. |
| nails-set | 864 × 1152 | 864 × 1080 | Almond nail samples in milky blush, nude and mauve on a pale plush tray. |
| lashes-tray | 864 × 1152 | 864 × 1080 | Rows of lashes, tweezers, a mirror and a jar of brushes on white linen. |
| step-message | 864 × 1152 | 864 × 1080 | Hands hold a phone with a blurred chat beside a small vase of peonies. |
| step-welcome | 864 × 1152 | 864 × 1080 | A receptionist welcomes a woman at a curved pale desk with peonies. |
| step-mirror | 864 × 1152 | 864 × 1080 | A woman in an abaya and shayla studies her blush nails in a rose-gold mirror. |
| guide-look | 864 × 1152 | 864 × 1080 | Colour swatches, blush nail samples, lashes and a rose-gold comb on linen beside a peony. |
| about-salon | 864 × 1152 | 864 × 1080 | A plush blush bench and an arched mirror beside a trolley of peonies. |
| detail-1 | 1024 × 1024 | 1024 × 1024 | A close view of rose-brown strands reflecting soft light. |
| detail-2 | 1024 × 1024 | 1024 × 1024 | A single milky almond nail extension rests on pink silk. |
| gallery-1 | 864 × 1152 | 864 × 1080 | Caramel waves fall across the back of a cream blouse in daylight. |
| gallery-2 | 864 × 1152 | 864 × 1080 | Mauve almond nails with fine chrome tips rest on the edge of a cushion. |
| closing | 864 × 1152 | 864 × 1080 | A warm wall light beside a rose-gold mirror, blush chair and peonies on a brass trolley. |

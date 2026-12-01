# Adarsh Shah portfolio design system

## Brief

- Subject: Adarsh Shah, a Vadodara-based computer engineer and freelance full-stack developer.
- Audience: teams and clients looking for a developer who can combine product thinking, interface craft, automation, and systems work.
- Job: make the work memorable, establish technical credibility quickly, and turn interest into a project enquiry.
- Existing assets: two honest portraits, a handwritten signature, three project illustrations, a resume, live social links, a Play Store link, and an existing Formspree endpoint.
- Stack: Astro with static HTML, TypeScript, GSAP, Lenis, and local assets. Astro suits a content-led portfolio whose motion is part of the message, while keeping JavaScript and page weight low.
- Constraint: no invented clients, awards, or metrics. Project narratives use only facts visible in the existing site and artwork. Where dates or outcomes are not documented, the page describes what shipped without claiming results.

## Concept exploration

| Concept | Territory | Idea | Signature moment | Emotion | Screenshot | Anchor | O / Fit / Feasibility / Portability |
|---|---|---|---|---|---|---|---|
| Signed signal | Identity + professional material | Adarsh's real signature releases one continuous engineering trace that routes through every system he has built. | The signature draws in, its final stroke becomes a live route line, and one signal packet travels through project nodes as the page moves. | Precise, personal, quietly electric. | The cutout portrait, giant name, and cobalt route line locking into the first project node. | The provided handwritten signature plus Adarsh's computer-engineering work. | 5 / 5 / 4 / 1 |
| Command stack | Professional material | The portfolio behaves like a command session in which each section resolves an instruction into working output. | A persistent prompt compiles the hero statement into project rows. | Fast, capable, technical. | A full-screen command resolving into the Trackmania interface. | Gemini Assistant is a real command-line project. | 3 / 4 / 5 / 4 |
| Bench notes | Process metaphor | The site is an engineer's test bench, with every project presented as a specimen, test condition, and observed result. | Project media snaps into a measuring stage while labels update around it. | Investigative, tactile, considered. | Portrait and project imagery pinned to an asymmetric measurement grid. | Adarsh's mix of experiments and shipped applications. | 4 / 4 / 4 / 3 |

Selected: **Signed signal**. It is the most specific to Adarsh, combines the personal and technical sides of the portfolio, and produces a complete rule system without requiring heavyweight 3D.

## Concept card

Idea: Adarsh's signature becomes the live route through the systems he builds.

Metaphor: A signed engineering schematic with one continuous signal path.

Signature: The signature draws, passes its line into the hero, and routes a cobalt signal through project nodes. One scroll-progress driver controls the route, packet, node state, and project preview emphasis.

Emotion: Personal first, technically assured second, all within the opening three seconds.

Motion verb: Trace, route, resolve.

Screenshot: A large `ADARSH SHAH` wordmark split by the portrait, with the handwritten signature at the origin of a cobalt path that lands on `APDATE / 01`.

## Art direction

### Palette

- Ground, lab white: `#F4F6F8`
- Ink, carbon: `#0B0D10`
- Muted, graphite: `#5E6672`
- Line, schematic: `rgba(11, 13, 16, 0.15)`
- Accent, live cobalt: `#3157FF`
- Curtain, carbon: `#0B0D10`

The base comes from engineering paper and carbon marks. Cobalt is sampled from the existing APDATE artwork and appears only where the system is active.

### Type

- Display and body: Archivo Variable, locally hosted. Expanded heavy cuts make the name a graphic object; normal-width regular cuts keep reading calm.
- Data and labels: IBM Plex Mono, locally hosted, reserved for state, platform, and routing information.
- Mega: `clamp(4.75rem, 2rem + 13vw, 14rem)`, 0.82 line-height, `-0.07em` tracking.
- XL: `clamp(3rem, 1.5rem + 6vw, 7.5rem)`, 0.9 line-height, `-0.055em` tracking.
- Body: `clamp(1rem, .96rem + .18vw, 1.125rem)`, 1.55 line-height, maximum 62 characters.

### Grid and rhythm

- Desktop: 12 columns, fluid gutter `clamp(1rem, .5rem + 2.2vw, 3rem)`.
- Phone: 4 columns with the same outer gutter.
- Alignment rule: primary type starts on columns 1, 5, or 9. The route line may cross the grid but nodes always lock to those starts.
- Rhythms: hero 100 svh, work airy 22 units, about normal 16 units, contact full viewport.
- Shape: one 18 px radius for media and filled action surfaces; lines, labels, and page chrome stay square.

### Motion language

- Shared ease: `expo.out` for arrivals, `expo.inOut` for routes and page curtains, `power3.out` for controls.
- Hovers respond in 250 to 450 ms. Project rows trace a line, shift their index, and reveal media.
- Page transitions draw a cobalt route across a carbon curtain, then clear the next page in under one second.
- Idle state: the signal packet makes a slow, subtle pass along the visible hero trace using GSAP's ticker. It pauses off-screen and is disabled for reduced motion.
- Reduced motion: no smooth scroll, no route scrubbing, no loader theatrics; all paths and content render in their final, readable states.

## Composition plan

### Home

Hero, poster family

```text
┌ AS / CREATIVE ENGINEER                WORK  ABOUT  CONTACT ┐
│                                                           │
│ ADARSH                                                    │
│      [cutout portrait]                  22.3072° N         │
│                         SHAH                              │
│ [signature]──────●──────────── one trace / live status    │
└ scroll 01/04                         Vadodara, India ───────┘
```

Selected work, index family

```text
┌ SELECTED SYSTEMS                                           ┐
│ 01  APDATE             Android / production       [media] │
│ 02  TRACKMANIA_AI      Vision / experiment        [media] │
│ 03  GEMINI ASSISTANT   CLI / tool                 [media] │
└ cobalt route connects the active row nodes ────────────────┘
```

About, asymmetric pair family

```text
┌ [portrait 7 columns]          I build useful systems.      ┐
│                               freelance since 2024         │
│                               skills / education / CV      │
└────────────────────────────────────────────────────────────┘
```

Contact, footer-finale family

```text
┌ HAVE A SYSTEM                                              ┐
│ WORTH BUILDING?                              [Start a brief]│
│                                                             │
│ LinkedIn  GitHub  Play Store        Vadodara, Gujarat       │
│ ADARSH SHAH (large, cropped)                                │
└─────────────────────────────────────────────────────────────┘
```

### Case study

- Hero: title poster plus project media.
- Body: sticky media on the left, context, idea, build, and outcome chapters on the right.
- Next project: a full-width routed link whose image grows into the next page.

### 404

- Diagnostic frame: `404 / route unresolved` with a broken trace that reconnects when the visitor focuses or hovers `Return to signal`.

## Content and assumptions

- APDATE is treated as a real Android productivity application with an existing Play Store listing because the current site links to that listing.
- Trackmania_AI is described as a computer-vision driving experiment because the supplied artwork shows live steering, throttle, and confidence data.
- Gemini Assistant is described as a Gemini-powered Linux command assistant because the supplied artwork and existing copy show natural-language and voice input resolving to shell commands.
- No dates, metrics, team sizes, clients, or awards are added to these projects.
- The production URL is assumed to remain `https://adarsh-shah.netlify.app/`; replace it before deployment if the final domain is different.
- No public email address is assumed. The existing Formspree form remains the contact path.

## Genericness test

- Rejected: an all-dark interface with acid green terminal text. It is the default visual answer for a developer portfolio and would overfit only one project.
- Rejected: glass cards, a gradient hero, and floating tech logos. None comes from Adarsh's work.
- Changed: the existing directory and terminal motifs are reduced to supporting labels. The personal signature now creates the system, and the cobalt route ties the portrait, navigation, work list, case pages, and 404 together.
- Changed: motion is carried by one trace and one signal packet, not unrelated floating elements.

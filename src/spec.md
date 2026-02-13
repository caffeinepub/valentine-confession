# Specification

## Summary
**Goal:** Build a React single-page “Valentine Confession” interactive experience that matches the provided HTML/CSS/JS flow, styling, and sound toggle behavior.

**Planned changes:**
- Create a full-viewport page with a dark multi-stop gradient background, a centered interactive shape, an options area below, and a fixed right-side sound toggle button.
- Implement the click-through 5-step message flow on the interactive shape, including state-based styling changes (default/state-red/state-deep-red) and border-radius transitions.
- Implement the step-5 branching options (Yes/No, misclick loops, and final forced two “yes” buttons) with exact English text as provided.
- Embed the provided YouTube URL as visually hidden background music and add a React-state-driven sound toggle that pauses/resumes playback and switches 🔊/🔇.
- Match the provided visual styling (Patrick Hand font, shape sizing/shadows/transitions, button hover scale) using Tailwind or equivalent project CSS.

**User-visible outcome:** Users see a centered interactive shape they can click through a Valentine confession sequence; at the final question they can interact with Yes/No branching options, while optionally toggling background music on/off via a fixed sound button.

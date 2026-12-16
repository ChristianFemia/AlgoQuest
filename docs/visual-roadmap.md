# Visual design

AlgoQuest uses a balanced pastel palette, tactile controls, topic-specific glyphs, and Pip, an original SVG companion. The audience is beginners ages 13–17. The homepage is a mission hub; lessons use the same panel, board, and control language.

## Implemented experience

- A saved-progress Start/Continue action, preview of the suggested mission, ordered path through eight lessons, and final boss destination.
- One activity per lesson screen, with persistent Back/Continue controls and separate Notes/Sandbox views.
- Actual engine snapshots drive stacks, queue slots, sorting gaps, merge runs, search intervals, and hash buckets. Motion highlights data changes and never substitutes for the algorithm.
- Pip reacts to valid actions, retries, and completion. Feedback remains available as text after the finite animation ends.
- No timers, lost lives, artificial urgency, streak pressure, or invented XP. Completion and the boss badge represent implemented activities.
- Shared focus rings, selected-answer markers, readable labels, code numerals, tinted shadows, eased gradients, and branded social previews.

## Accessibility and motion

Keyboard controls, semantic regions, labelled inputs, and non-colour state text accompany the visuals. A header motion toggle applies for the current visit and respects system reduced-motion preferences. CSS and layout-motion hooks cancel effects when motion is disabled. Small viewport units keep lesson navigation available; individual activities may scroll internally on short screens. Performance varies by device; no universal frame-rate guarantee is made.

Current screenshots: `design-polish-preview.jpg`, `boss-mission-preview.jpg`, and `social-preview.png`. Earlier design explorations and browser evidence remain in the numbered checkpoint files.

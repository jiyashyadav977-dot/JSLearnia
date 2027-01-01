# JSLearnia Visual and Interaction Guidelines

## Topic-matched imagery
- Use a relevant illustration or image whenever an article, lesson, topic, resource, or learning pathway card has a visual/thumbnail area.
- The visual must represent the actual subject of the card; do not use unrelated generic artwork or repeat one image across unrelated topics.
- Preferred visual direction: clean, bold, polished technology illustrations with blue-purple gradients, electric-blue highlights, soft glow, and rounded image areas, consistent with the Helpful Articles Python-to-Windows-EXE cover.
- Use descriptive alt text and lazy-load below-the-fold images.
- Keep image crops responsive and use `object-fit: cover`; avoid text-heavy artwork where possible.
- For new articles, create a dedicated topic-specific cover and use it on both the article listing card and the article detail page.

## Whole-card interaction
- Make the complete card surface clickable when it represents one destination.
- Prefer wrapping the card content in a single anchor. If nested controls are required, use an accessible card interaction pattern that does not intercept links, buttons, copy controls, search fields, or other controls.
- Provide visible hover and keyboard focus states.

## Preserve existing design
- Reuse the current JSLearnia spacing, typography, theme variables, and responsive breakpoints.
- Do not introduce unrelated imagery or alter existing content structure without a clear reason.

## Selective visual representations
- Add diagrams, flowcharts, process illustrations, comparison visuals, architecture sketches, or other visual explanations when they make a concept easier to understand or help users navigate a learning path.
- Use visuals selectively in genuinely useful locations, such as multi-step workflows, automation pipelines, system architectures, decision processes, comparisons, and complex relationships.
- Do not force a visual into every section or card. Avoid decorative repetition, clutter, and visuals that merely restate nearby text.
- Keep diagrams legible, responsive, accessible, and consistent with the site's visual language. Include a concise caption or surrounding explanation where it improves comprehension, and provide meaningful alternative text for informative images.
- Prefer a simple, accurate diagram over a decorative illustration when the goal is to explain a process or relationship.

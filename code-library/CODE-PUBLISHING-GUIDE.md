# Add a JSLearnia code entry

1. Choose a category folder under `code-library/entries/`.
2. Copy `entry-template.html` into that folder and give it a descriptive filename.
3. Replace every bracketed placeholder with verified information.
4. Put downloadable scripts in `code-library/downloads/` and update the download link.
5. Review code for secrets, private data and destructive operations. Never publish credentials.
6. If code deletes or overwrites files or data, add a prominent warning before the code block.
7. Add the entry to `data/search-index.json` with title, description, category, tags, code and URL.
8. Test its direct URL, copy control and download before publishing.

Never invent requirements, output or common errors. Unknown information must remain marked `[TEAM: ...]` until verified.

Required: title, purpose, requirements, code, usage steps, actual output, common errors, tags, author, last-updated date, shareable URL and download where applicable.

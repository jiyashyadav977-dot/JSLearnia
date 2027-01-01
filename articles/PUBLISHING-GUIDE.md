# Publishing an article on JSLearnia

JSLearnia is a static HTML site. There is no admin panel or database. Each published article is an individual HTML file.

## Existing starter articles

- `what-is-python.html`
- `sql-basics.html`
- `publish-static-website-github-pages.html`

## Publish another article

1. Copy `article-template.html` and rename the copy to a short, lowercase slug, for example `my-new-guide.html`.
2. Replace every square-bracket placeholder in the copied file. Remove the template reminder and the `noindex` meta tag.
3. Set a unique page title and description. Add a canonical URL and social metadata using the final GitHub Pages URL.
4. Replace the article heading, category, author, publication date, updated date and reading time. Use ISO dates (`YYYY-MM-DD`) in each `time datetime` attribute.
5. Write meaningful sections with unique IDs. Update the sidebar table-of-contents links so each points to a matching section ID. Remove the code example section if it is not relevant.
6. Replace or remove the cover-image figure. Never leave `your-article-image.webp` as the image path. Use descriptive alt text and ensure the image file is included in the repository.
7. Add an article card inside `#article-results` in `index.html`. Set `data-category` to one of: `news` (Trending Topics), `guides` (How-to Guides), `solutions` (Problems & Solutions), `insights` (Personal Insights), or `reviews` (Reviews). The page calculates category counts automatically and hides categories with zero articles. Include `data-title` and `data-tags` so search can find it. Link the card to the article file.
8. Add the new article URL to `sitemap.xml`.
9. Test the article and listing page locally, then commit and push the files to GitHub.

## Editorial checks before publishing

- Verify technical claims and code examples.
- Use your own words and cite reliable sources when needed.
- Check spelling, links, headings and mobile layout.
- Ensure title and description accurately describe the article.
- Update `dateModified`/updated date only when the article is materially revised.
- Do not publish placeholder author details, images, dates or links.

## Current setup

The listing page filters cards by category and searches each card's title, tags and visible text. The `articles.js` file handles this behavior. Article pages share `style.css`, `article-page.css` and the global `script.js`.

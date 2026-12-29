# Deploy JSLearnia with GitHub Pages

This project is a static HTML/CSS/JavaScript website and can be hosted directly on GitHub Pages.

## 1. Put the website files in the repository root

Open the `05 JSLearnia` folder from this ZIP. Upload the **contents** of that folder to the root of your GitHub repository `JSLearnia`.

The repository root should contain:

- `index.html`
- `articles/`
- `programming/`
- `resources/`
- `useful-codes/`
- `pages/`
- `css/`
- `js/`
- `robots.txt`
- `sitemap.xml`
- `.nojekyll`

Do not upload only the outer ZIP or leave the website nested inside an extra `05 JSLearnia/` directory. GitHub Pages must find `index.html` at the published root.

## 2. Configure GitHub Pages

1. Open the `JSLearnia` repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Select the `main` branch (or the branch where you uploaded the files).
5. Select the `/ (root)` folder.
6. Save and wait for the deployment workflow to finish.

## 3. Verify the live site

The current project metadata is configured for:

`https://jiyashyadav977-dot.github.io/JSLearnia/`

After deployment, check that:
- The homepage loads at that URL.
- CSS and JavaScript load without 404 errors.
- Every navigation link opens the intended page.
- The mobile menu opens and closes.
- Search and category filters work.
- Copy buttons work over HTTPS.
- `https://jiyashyadav977-dot.github.io/JSLearnia/sitemap.xml` loads.
- `https://jiyashyadav977-dot.github.io/JSLearnia/robots.txt` loads.

If the repository name, GitHub username, or custom domain changes, update canonical URLs, Open Graph URLs, structured data, sitemap URLs, and `robots.txt` consistently.

## 4. Search indexing

After the live website is stable:
1. Add the site to Google Search Console.
2. Verify ownership.
3. Submit the sitemap URL.
4. Inspect the homepage and important content pages.
5. Fix any indexing or canonical URL warnings.

## 5. Before public launch

Publish real articles and resources, replace the article-template image placeholder, and configure a monitored contact email and official LinkedIn URL. Confirm whether GitHub Issues are enabled before presenting them as an active reporting channel.

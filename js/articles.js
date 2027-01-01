"use strict";

/* JSLearnia — Helpful Articles category filters and search. */
document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById("article-search");
    const filterButtons = [...document.querySelectorAll(".filter-button")];
    const cards = [...document.querySelectorAll(".article-card")];
    const countLabel = document.getElementById("article-count");
    const results = document.getElementById("article-results");
    const emptyState = document.getElementById("article-empty-state");
    const emptyHeading = document.getElementById("empty-heading");
    const emptyDescription = document.getElementById("empty-description");
    if (!results) return;

    // Keep legacy article category keys compatible with the new category names.
    const categoryAliases = {
        "tech-news": "news", "trending": "news",
        "solutions": "solutions", "problem-solutions": "solutions",
        "personal-insights": "insights", "insights": "insights",
        "how-to": "guides", "how-to-guides": "guides"
    };
    const categoryOf = card => {
        const raw = (card.dataset.category || "").trim().toLowerCase();
        return categoryAliases[raw] || raw;
    };

    // Derive counts from the article cards so counts stay current as articles are added.
    const counts = { news: 0, guides: 0, solutions: 0, insights: 0, reviews: 0 };
    cards.forEach(card => {
        const category = categoryOf(card);
        if (Object.prototype.hasOwnProperty.call(counts, category)) counts[category] += 1;
        card.dataset.category = category;
    });
    filterButtons.forEach(button => {
        const key = button.dataset.filter || "all";
        const count = key === "all" ? cards.length : (counts[key] || 0);
        const countNode = button.querySelector(".filter-count");
        if (countNode) countNode.textContent = String(count);
        // Keep every category visible so readers can see the planned sections.
        // Empty categories show a coming-soon message when selected.
    });
    if (countLabel) countLabel.textContent = String(cards.length);

    let activeCategory = "all";
    let searchText = "";
    function filterArticles() {
        let visible = 0;
        cards.forEach(card => {
            const searchable = [card.dataset.title, card.dataset.tags, card.textContent]
                .filter(Boolean).join(" ").toLowerCase();
            const matchesCategory = activeCategory === "all" || categoryOf(card) === activeCategory;
            const matchesSearch = searchable.includes(searchText);
            const show = matchesCategory && matchesSearch;
            card.hidden = !show;
            if (show) visible += 1;
        });
        if (emptyState) {
            emptyState.classList.toggle("hidden", visible !== 0);
            if (visible === 0) {
                if (cards.length === 0) {
                    emptyHeading.textContent = "A library of ideas is taking shape.";
                    emptyDescription.textContent = "New articles will appear here as JSLearnia publishes useful guides, technology updates and practical solutions.";
                } else if (activeCategory !== "all" && (counts[activeCategory] || 0) === 0 && !searchText) {
                    emptyHeading.textContent = "More articles coming soon.";
                    emptyDescription.textContent = "We're preparing articles for this category. Please check back soon.";
                } else {
                    emptyHeading.textContent = "No matching articles found.";
                    emptyDescription.textContent = "Try another search term or choose a different article category.";
                }
            }
        }
    }
    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            activeCategory = button.dataset.filter || "all";
            filterButtons.forEach(item => {
                const active = item === button;
                item.classList.toggle("active", active);
                item.setAttribute("aria-pressed", String(active));
            });
            filterArticles();
        });
    });
    // Make the complete article card clickable while preserving normal link behaviour.
    cards.forEach(card => {
        const openArticle = () => {
            const url = card.dataset.url || card.querySelector("h3 a[href], .article-card-link[href]")?.getAttribute("href");
            if (url) window.location.href = url;
        };

        card.addEventListener("click", event => {
            // Let links inside the card keep their own native navigation and context-menu behaviour.
            if (event.target.closest("a, button, input, select, textarea")) return;
            openArticle();
        });

        card.addEventListener("keydown", event => {
            if (event.target !== card || (event.key !== "Enter" && event.key !== " ")) return;
            event.preventDefault();
            openArticle();
        });
    });

    if (searchInput) {
        searchInput.addEventListener("input", () => {
            searchText = searchInput.value.trim().toLowerCase();
            filterArticles();
        });
    }
    filterArticles();
});


"use strict";

/* =========================================
   JSLearnia — ARTICLES PAGE
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const searchInput = document.getElementById("article-search");

    const clearButton = document.getElementById("clear-search");

    const filterButtons = document.querySelectorAll(".filter-button");

    const topicCards = document.querySelectorAll(".topic-card");

    const articleCards = document.querySelectorAll(".article-card");

    const articleCount = document.getElementById("article-count");

    const emptyState = document.getElementById("article-empty-state");

    const emptyHeading = document.getElementById("empty-heading");

    const emptyDescription = document.getElementById("empty-description");

    const articleResults = document.getElementById("article-results");

    if (!articleResults || !emptyState) {
        return;
    }


    let activeCategory = "all";

    let searchText = "";


    /* -------------------------------------
       UPDATE ARTICLE COUNT
    ------------------------------------- */

    if (articleCount) {

        articleCount.textContent = articleCards.length;

    }


    /* -------------------------------------
       FILTER ARTICLES
    ------------------------------------- */

    function filterArticles() {

        let visibleCount = 0;

        articleCards.forEach((card) => {

            const category = card.dataset.category || "";

            const searchableText = [

                card.dataset.title || "",

                card.dataset.tags || "",

                card.textContent || ""

            ].join(" ").toLowerCase();


            const matchesCategory =

                activeCategory === "all" ||

                category === activeCategory;


            const matchesSearch =

                searchableText.includes(searchText);


            const shouldShow =

                matchesCategory && matchesSearch;


            card.hidden = !shouldShow;

            if (shouldShow) {

                visibleCount++;

            }

        });


        /* ---------------------------------
           SHOW THE APPROPRIATE EMPTY STATE
        --------------------------------- */

        if (visibleCount === 0) {

            emptyState.classList.remove("hidden");

            if (articleCards.length === 0) {

                emptyHeading.textContent =
                    "A library of ideas is taking shape.";

                emptyDescription.textContent =
                    "New articles will appear here as JSLearnia publishes technology updates, practical solutions and helpful guides.";

            } else {

                emptyHeading.textContent =
                    "No matching articles found.";

                emptyDescription.textContent =
                    "Try another search term or choose a different article category.";

            }

        } else {

            emptyState.classList.add("hidden");

        }

    }


    /* -------------------------------------
       SEARCH FIELD
    ------------------------------------- */

    if (searchInput) {

        searchInput.addEventListener("input", () => {

            searchText = searchInput.value
                .trim()
                .toLowerCase();

            if (clearButton) {

                clearButton.classList.toggle(
                    "visible",
                    searchText.length > 0
                );

            }

            filterArticles();

        });

    }


    /* -------------------------------------
       CLEAR SEARCH
    ------------------------------------- */

    if (clearButton && searchInput) {

        clearButton.addEventListener("click", () => {

            searchInput.value = "";

            searchText = "";

            clearButton.classList.remove("visible");

            filterArticles();

            searchInput.focus();

        });

    }


    /* -------------------------------------
       CATEGORY FILTER BUTTONS
    ------------------------------------- */

    function setCategory(category) {

        activeCategory = category;

        filterButtons.forEach((button) => {

            button.classList.toggle(
                "active",
                button.dataset.filter === category
            );

        });

        filterArticles();

    }


    filterButtons.forEach((button) => {

        button.addEventListener("click", () => {

            setCategory(button.dataset.filter || "all");

        });

    });


    /* -------------------------------------
       CATEGORY CARDS
    ------------------------------------- */

    topicCards.forEach((card) => {

        card.addEventListener("click", () => {

            const selectedCategory = card.dataset.topic || "all";

            setCategory(selectedCategory);


            const library = document.getElementById("article-library");

            if (library) {

                library.scrollIntoView({

                    behavior: window.matchMedia(
                        "(prefers-reduced-motion: reduce)"
                    ).matches ? "auto" : "smooth"

                });

            }

        });

    });


    /* -------------------------------------
       INITIAL PAGE STATE
    ------------------------------------- */

    filterArticles();

});

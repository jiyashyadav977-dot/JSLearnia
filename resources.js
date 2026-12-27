
"use strict";

/* =========================================
   JSLearnia — FREE RESOURCE LIBRARY
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const resourcePage = document.querySelector(".resource-library-section");

    // Do not run on unrelated website pages.
    if (!resourcePage) return;


    const searchInput = document.getElementById("resource-search");

    const clearButton = document.getElementById("clear-resource-search");

    const filterButtons = document.querySelectorAll(".resource-filter");

    const categoryCards = document.querySelectorAll("[data-resource-topic]");

    const resourceCards = document.querySelectorAll("[data-resource-card]");

    const resourceCount = document.getElementById("resource-count");

    const emptyState = document.getElementById("resource-empty-state");

    const emptyHeading = document.getElementById("resource-empty-heading");

    const emptyDescription = document.getElementById("resource-empty-description");


    let activeCategory = "all";

    let searchText = "";


    /* =====================================
       1. UPDATE AVAILABLE RESOURCE COUNT
    ====================================== */

    if (resourceCount) {

        resourceCount.textContent = String(resourceCards.length);

    }


    /* =====================================
       2. FILTER RESOURCE CARDS
    ====================================== */

    function filterResources() {

        let visibleCount = 0;


        resourceCards.forEach((card) => {

            const category = card.dataset.category || "";

            const title = card.dataset.title || "";

            const tags = card.dataset.tags || "";

            const searchableText = [

                title,

                tags,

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
           HANDLE EMPTY STATE
        --------------------------------- */

        if (emptyState) {

            emptyState.classList.toggle(
                "hidden",
                visibleCount > 0
            );


            if (visibleCount === 0) {

                const hasSearchOrFilter =
                    searchText.length > 0 ||
                    activeCategory !== "all";


                if (resourceCards.length === 0) {

                    emptyHeading.textContent =
                        "Your free resource library is growing.";

                    emptyDescription.textContent =
                        "New templates, documents, guides and learning materials will appear here as JSLearnia adds resources.";

                } else if (hasSearchOrFilter) {

                    emptyHeading.textContent =
                        "No matching resources found.";

                    emptyDescription.textContent =
                        "Try a different search term or choose another resource category.";

                }

            }

        }

    }


    /* =====================================
       3. SEARCH RESOURCES
    ====================================== */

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


            filterResources();

        });

    }


    /* =====================================
       4. CLEAR SEARCH
    ====================================== */

    if (clearButton && searchInput) {

        clearButton.addEventListener("click", () => {

            searchInput.value = "";

            searchText = "";


            clearButton.classList.remove("visible");


            filterResources();

            searchInput.focus();

        });

    }


    /* =====================================
       5. SELECT RESOURCE CATEGORY
    ====================================== */

    function selectCategory(category) {

        activeCategory = category;


        filterButtons.forEach((button) => {

            button.classList.toggle(
                "active",
                button.dataset.filter === category
            );

        });


        filterResources();

    }


    /* =====================================
       6. FILTER BUTTON EVENTS
    ====================================== */

    filterButtons.forEach((button) => {

        button.addEventListener("click", () => {

            const category = button.dataset.filter || "all";

            selectCategory(category);

        });

    });


    /* =====================================
       7. RESOURCE CATEGORY CARD EVENTS
    ====================================== */

    categoryCards.forEach((card) => {

        card.addEventListener("click", () => {

            const category = card.dataset.resourceTopic || "all";


            selectCategory(category);


            const library = document.getElementById("resource-library");

            if (library) {

                const reduceMotion = window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches;

                library.scrollIntoView({

                    behavior: reduceMotion ? "auto" : "smooth"

                });

            }

        });

    });


    /* =====================================
       8. INITIAL PAGE STATE
    ====================================== */

    filterResources();

});

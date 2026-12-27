
"use strict";

/* =========================================
   JSLearnia — PROGRAMMING LIBRARY
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const library = document.querySelector(".programming-library");

    // Do nothing on pages outside the language libraries.
    if (!library) return;


    const searchInput = library.querySelector(".topic-search");

    const clearButton = library.querySelector(".clear-topic-search");

    const filterButtons = library.querySelectorAll(".language-filter");

    const topicCards = library.querySelectorAll("[data-topic-card]");

    const emptyState = library.querySelector(".topic-empty-state");

    const topicCount = library.querySelector(
        "#python-topic-count, #sql-topic-count"
    );


    let activeCategory = "all";

    let searchText = "";


    /* =====================================
       INITIAL TOPIC COUNT
    ====================================== */

    if (topicCount) {
        topicCount.textContent = String(topicCards.length);
    }


    /* =====================================
       FILTER TOPICS
    ====================================== */

    function filterTopics() {

        let visibleCount = 0;

        topicCards.forEach((card) => {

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


        // Show or hide the empty-search message.

        if (emptyState) {

            emptyState.hidden = visibleCount > 0;

        }

    }


    /* =====================================
       SEARCH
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


            filterTopics();

        });

    }


    /* =====================================
       CLEAR SEARCH
    ====================================== */

    if (clearButton && searchInput) {

        clearButton.addEventListener("click", () => {

            searchInput.value = "";

            searchText = "";

            clearButton.classList.remove("visible");


            filterTopics();

            searchInput.focus();

        });

    }


    /* =====================================
       CATEGORY FILTERS
    ====================================== */

    filterButtons.forEach((button) => {

        button.addEventListener("click", () => {

            activeCategory = button.dataset.filter || "all";


            filterButtons.forEach((item) => {

                item.classList.toggle(
                    "active",
                    item === button
                );

            });


            filterTopics();

        });

    });


    /* =====================================
       INITIALISE THE LIBRARY
    ====================================== */

    filterTopics();

});

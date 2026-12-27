
"use strict";

/* =========================================
   JSLearnia — USEFUL CODES LIBRARY
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const codePage = document.querySelector(".code-library-section");

    // Do not run on unrelated website pages.
    if (!codePage) return;


    const searchInput = document.getElementById("code-search");

    const clearButton = document.getElementById("clear-code-search");

    const filterButtons = document.querySelectorAll(".code-filter");

    const categoryCards = document.querySelectorAll("[data-code-topic]");

    const codeCards = document.querySelectorAll("[data-code-card]");

    const codeCount = document.getElementById("code-count");

    const emptyState = document.getElementById("code-empty-state");

    const emptyHeading = document.getElementById("code-empty-heading");

    const emptyDescription = document.getElementById("code-empty-description");

    const codeResults = document.getElementById("code-results");


    let activeCategory = "all";

    let searchText = "";


    /* =====================================
       1. UPDATE CODE COUNT
    ====================================== */

    if (codeCount) {

        codeCount.textContent = String(codeCards.length);

    }


    /* =====================================
       2. FILTER CODE CARDS
    ====================================== */

    function filterCodes() {

        let visibleCount = 0;


        codeCards.forEach((card) => {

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
           EMPTY STATE
        --------------------------------- */

        if (emptyState) {

            emptyState.classList.toggle(
                "hidden",
                visibleCount > 0
            );


            if (visibleCount === 0) {

                const hasActiveSearch =
                    searchText.length > 0 ||
                    activeCategory !== "all";


                if (codeCards.length === 0) {

                    emptyHeading.textContent =
                        "Useful code is coming soon.";

                    emptyDescription.textContent =
                        "Tested scripts, SQL queries and practical programming examples will be added to this collection.";

                } else if (hasActiveSearch) {

                    emptyHeading.textContent =
                        "No matching code found.";

                    emptyDescription.textContent =
                        "Try another keyword or select a different programming language.";

                }

            }

        }

    }


    /* =====================================
       3. SEARCH CODE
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


            filterCodes();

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


            filterCodes();

            searchInput.focus();

        });

    }


    /* =====================================
       5. SELECT CATEGORY
    ====================================== */

    function selectCategory(category) {

        activeCategory = category;


        filterButtons.forEach((button) => {

            button.classList.toggle(
                "active",
                button.dataset.filter === category
            );

        });


        filterCodes();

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
       7. CATEGORY CARD EVENTS
    ====================================== */

    categoryCards.forEach((card) => {

        card.addEventListener("click", () => {

            const category = card.dataset.codeTopic || "all";


            selectCategory(category);


            const library = document.getElementById("code-library");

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
       8. COPY CODE FUNCTION
    ====================================== */

    async function copyCode(button) {

        const card = button.closest(".code-card");

        if (!card) return;


        const codeElement = card.querySelector("pre code");

        if (!codeElement) {

            button.textContent = "Code unavailable";

            return;

        }


        // textContent preserves the actual code rather
        // than copying the HTML markup.

        const codeText = codeElement.textContent;


        if (!codeText.trim()) {

            button.textContent = "No code available";

            return;

        }


        try {

            // Modern browser clipboard API.

            if (navigator.clipboard && window.isSecureContext) {

                await navigator.clipboard.writeText(codeText);

            } else {

                // Fallback for older local/browser contexts.

                const temporaryTextArea = document.createElement("textarea");

                temporaryTextArea.value = codeText;

                temporaryTextArea.setAttribute("readonly", "");

                temporaryTextArea.style.position = "fixed";
                temporaryTextArea.style.left = "-9999px";

                document.body.appendChild(temporaryTextArea);

                temporaryTextArea.select();

                const copySuccessful = document.execCommand("copy");

                temporaryTextArea.remove();


                if (!copySuccessful) {

                    throw new Error("Copy command was unsuccessful.");

                }

            }


            const originalText = button.textContent;

            button.textContent = "Copied!";

            button.classList.add("copied");

            window.setTimeout(() => {

                button.textContent = originalText;

                button.classList.remove("copied");

            }, 1800);


        } catch (error) {

            console.error("Unable to copy code:", error);

            button.textContent = "Copy failed";

            window.setTimeout(() => {

                button.textContent = "Copy Code";

            }, 1800);

        }

    }


    /* =====================================
       9. COPY BUTTON EVENT DELEGATION
    ====================================== */

    if (codeResults) {

        codeResults.addEventListener("click", (event) => {

            const copyButton = event.target.closest(".copy-code");

            if (!copyButton) return;

            copyCode(copyButton);

        });

    }


    /* =====================================
       10. INITIALISE THE PAGE
    ====================================== */

    filterCodes();

});


const genreMap = {
    28: "Action",
    80: "Action",
    878: "Sifi",
    53: "Thriller",
    9648: "Suspense",
    27: "Horror",
    10749: "Romantic",
    35: "Comedy",
    14: "Fantasy",
    12: "Adventure"
};

const categoryRows = {
    Action: document.getElementById("actionMovies"),
    Sifi: document.getElementById("sifiMovies"),
    Suspense: document.getElementById("suspenseMovies"),
    Romantic: document.getElementById("romanticMovies"),
    Comedy: document.getElementById("comedyMovies"),
    Fantasy: document.getElementById("fantasyMovies"),
    Horror: document.getElementById("horrorMovies"),
    Adventure: document.getElementById("adventureMovies"),
    Thriller: document.getElementById("thrillerMovies")
};

const categoryViewport = document.getElementById("categoryViewport");
const searchResultsSection = document.getElementById("searchResultsSection");
const searchResultsRow = document.getElementById("searchResultsRow");
const searchResultsEmpty = document.getElementById("searchResultsEmpty");
const searchResultsTitle = document.getElementById("searchResultsTitle");
const searchCloseBtn = document.getElementById("searchCloseBtn");

let categoryBlocks = [];
let isSearchActive = false;

const CATEGORY_PREVIEW_LIMIT = 10;

let allMoviesData = []; //apiden gelen bütün filmler

let moviesByCategory = {};

let lastSearchQuery = "";

const translations = {
    tr: {
        nav_home: "Anasayfa",
        nav_movies: "Filmler",
        nav_kids: "Çocuk",
        search_placeholder: "Film ara...",
        category_title: "Kategoriler",
        cat_Action: "Aksiyon",
        cat_Sifi: "Bilim Kurgu",
        cat_Suspense: "Gerilim",
        cat_Romantic: "Romantik",
        cat_Comedy: "Komedi",
        cat_Fantasy: "Fantastik",
        cat_Horror: "Korku",
        cat_Adventure: "Macera",
        cat_Thriller: "Heyecan",
        view_all: "Tümünü Gör",
        all_movies_title: "Tüm Filmler",
        back_home: "Ana Sayfa",
        search_results_prefix: "için sonuçlar",
        no_results: "Sonuç bulunamadı. Farklı bir kelime dene.",
        no_movies: "Bu kategoride film bulunamadı.",
        watch_later: "Daha Sonra İzle",
        share: "Paylaş",
        cast: "OYUNCULAR",
        also_like: "Bunları da Beğenebilirsin",
        footer_connect: "Bize Ulaşın",
        footer_about: "-Hakkımızda",
        footer_contact: "-İletişim",
        footer_help: "-Yardım Merkezi",
        footer_career: "-Kariyer",
        footer_manage: "Hesap Yönetimi",
        footer_account: "-Hesap",
        footer_manage_account: "-Hesabı Yönet",
        footer_buy_gift: "-Hediye Kartı Al",
        footer_redeem_gift: "-Hediye Kartı Kullan",
        footer_info: "Bilgi",
        footer_privacy: "-Gizlilik",
        footer_terms: "-Kullanım Koşulları",
        footer_cookies: "-Çerezler",
        footer_faq: "-SSS"
    },
    en: {
        nav_home: "Home",
        nav_movies: "Movies",
        nav_kids: "Kids",
        search_placeholder: "Search movies...",
        category_title: "Category",
        cat_Action: "Action",
        cat_Sifi: "Sci-Fi",
        cat_Suspense: "Suspense",
        cat_Romantic: "Romance",
        cat_Comedy: "Comedy",
        cat_Fantasy: "Fantasy",
        cat_Horror: "Horror",
        cat_Adventure: "Adventure",
        cat_Thriller: "Thriller",
        view_all: "View All",
        all_movies_title: "All Movies",
        back_home: "Home",
        search_results_prefix: "results for",
        no_results: "No results found. Try a different keyword.",
        no_movies: "No movies found in this category.",
        watch_later: "Watch Later",
        share: "Share",
        cast: "CAST",
        also_like: "You May Also Like",
        footer_connect: "Connect Us",
        footer_about: "-About",
        footer_contact: "-Contact Us",
        footer_help: "-Help Center",
        footer_career: "-Career",
        footer_manage: "Manage",
        footer_account: "-Account",
        footer_manage_account: "-Manage Account",
        footer_buy_gift: "-Buy Gift Card",
        footer_redeem_gift: "-Redeem Gift Card",
        footer_info: "Information",
        footer_privacy: "-Privacy",
        footer_terms: "-Terms & Condition",
        footer_cookies: "-Cookies",
        footer_faq: "-FAQ"
    }
};

let currentLang = localStorage.getItem("chillax_lang") || "tr";

function t(key) {
    return (translations[currentLang] && translations[currentLang][key]) || key;
}

function applyLanguage(lang) { //dili değiştirme

    if (!translations[lang]) return;

    currentLang = lang;
    localStorage.setItem("chillax_lang", lang); //dili kadyeder

    document.querySelectorAll("[data-i18n]").forEach((el) => {
        el.textContent = t(el.dataset.i18n);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
        el.placeholder = t(el.dataset.i18nPlaceholder);
    });

    if (allMoviesData.length > 0) {
        renderCatalog(allMoviesData);
    }

    if (isSearchActive && lastSearchQuery) {
        performSearch(lastSearchQuery);
    }

    const fullListSection = document.getElementById("fullListSection");

    if (fullListSection && !fullListSection.hidden) {
        handleRoute();
    }
}

function enableDragScroll(row) {

    if (!row) return;

    if (row.dataset.dragEnabled === "true") return;

    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;

    row.addEventListener("mousedown", (e) => {
        isDown = true;
        row.classList.add("active");
        startX = e.pageX - row.offsetLeft;
        scrollLeft = row.scrollLeft;
    });

    row.addEventListener("mouseleave", () => {
        isDown = false;
        row.classList.remove("active");
    });

    row.addEventListener("mouseup", () => {
        isDown = false;
        row.classList.remove("active");
    });

    row.addEventListener("mousemove", (e) => {

        if (!isDown) return;

        e.preventDefault();

        const x = e.pageX - row.offsetLeft;
        const walk = (x - startX) * 1.5;

        row.scrollLeft = scrollLeft - walk;
    });

    row.addEventListener("touchstart", (e) => {
        isDown = true;
        startX = e.touches[0].pageX - row.offsetLeft;
        scrollLeft = row.scrollLeft;
    }, { passive: true });

    row.addEventListener("touchmove", (e) => {

        if (!isDown) return;

        const x = e.touches[0].pageX - row.offsetLeft;
        const walk = (x - startX) * 1.5;

        row.scrollLeft = scrollLeft - walk;
    }, { passive: true });

    row.addEventListener("touchend", () => {
        isDown = false;
    });

    row.dataset.dragEnabled = "true";
}

function createPosterCard(movie) {

    const card = document.createElement("article"); //film kartı olutşur

    card.className = "poster-card";

    card.innerHTML = `
        <img
            src="https://image.tmdb.org/t/p/w500${movie.poster_path}"
            alt="${movie.title}"
            loading="lazy" 
        >
    `; // Görselin, kullanıcı sayfayı aşağı kaydırıp görsel ekrana yaklaşana kadar yüklenmesini engeller

    card.addEventListener("click", () => openPopup(movie));

    return card;
}

function createViewAllCard(category, remainingCount) {

    const card = document.createElement("article");

    card.className = "poster-card view-all-card"; //scroll sonu cardı

    card.innerHTML = `
        <div class="view-all-content">
            <span class="view-all-plus">+${remainingCount}</span> 
            <span class="view-all-text">${t("view_all")}</span>
        </div>
    `; //view kısmına kaç tane geriye kalığını hesaplar

    card.addEventListener("click", () => goToCategoryPage(category));

    return card;
}

function renderCatalog(movies) {

    Object.values(categoryRows).forEach((row) => {

        if (row) {
            row.innerHTML = "";
            row.dataset.initialized = "false";
        }

    });

    moviesByCategory = {};

    Object.keys(categoryRows).forEach((cat) => {
        moviesByCategory[cat] = [];
    });

    movies.forEach((movie) => {

        if (!movie.genre_ids) return;

        const addedCategories = new Set();

        movie.genre_ids.forEach((genreId) => {

            const category = genreMap[genreId];

            if (!category) return;
            if (addedCategories.has(category)) return;
            if (!moviesByCategory[category]) return;

            moviesByCategory[category].push(movie);

            addedCategories.add(category);
        });

    });

    Object.entries(moviesByCategory).forEach(([category, categoryMovies]) => {

        const container = categoryRows[category];

        if (!container) return;

        const visibleMovies =
            categoryMovies.slice(0, CATEGORY_PREVIEW_LIMIT);

        visibleMovies.forEach((movie) => {
            container.appendChild(createPosterCard(movie));
        });

        const remainingCount =
            categoryMovies.length - visibleMovies.length;

        if (remainingCount > 0) {
            container.appendChild(
                createViewAllCard(category, remainingCount)
            );
        }

        enableDragScroll(container);
    });

    updateCategoryBlocks();
}

function updateCategoryBlocks() {

    categoryBlocks =
        Array.from(
            document.querySelectorAll(".category-block")
        );
}

function showCategory(index) {

    if (!categoryBlocks.length) updateCategoryBlocks();

    if (!categoryBlocks.length) return;

    if (index < 0) index = 0;

    if (index >= categoryBlocks.length) {
        index = categoryBlocks.length - 1;
    }

    const target = categoryBlocks[index];

    if (!target || !categoryViewport) return;

    categoryViewport.scrollTo({
        top: target.offsetTop,
        behavior: "smooth"
    });
}

if (categoryViewport) {

    categoryViewport.addEventListener("wheel", (e) => {

        const delta = e.deltaY;

        if (Math.abs(delta) < 5) return;

        const maxScroll =
            categoryViewport.scrollHeight -
            categoryViewport.clientHeight;

        const currentScroll =
            categoryViewport.scrollTop;

        if (delta > 0) {

            if (currentScroll < maxScroll - 5) {

                e.preventDefault();

                categoryViewport.scrollTop += delta;
            }

        } else {

            if (currentScroll > 5) {

                e.preventDefault();

                categoryViewport.scrollTop += delta;
            }
        }

    }, { passive: false });

}

document
    .querySelectorAll(".Badges .badge[data-cat]")
    .forEach((btn) => {

        btn.addEventListener("click", () => {

            if (isSearchActive) clearSearch();

            const fullListSection =
                document.getElementById("fullListSection");

            if (fullListSection && !fullListSection.hidden) {
                location.hash = "";
                showHomeView();
            }

            const category = btn.dataset.cat.trim();

            if (!categoryBlocks.length) {
                updateCategoryBlocks();
            }

            const index =
                categoryBlocks.findIndex(
                    (block) =>
                        block.dataset.category === category
                );

            if (index === -1) return;

            document
                .querySelectorAll(".badge")
                .forEach((b) =>
                    b.classList.remove("active-badge")
                );

            btn.classList.add("active-badge");

            showCategory(index);
        });

    });

const searchToggle =
    document.getElementById("searchToggle");

const searchInput =
    document.getElementById("searchInput");

if (searchToggle && searchInput) {

    searchToggle.addEventListener("click", () => {

        searchInput.classList.toggle("show");

        if (searchInput.classList.contains("show")) {
            searchInput.focus();
        }

    });

    searchInput.addEventListener("keydown", (e) => {

        if (e.key !== "Enter") return;

        const query = searchInput.value.trim();

        if (query) {
            performSearch(query);
        } else {
            clearSearch();
        }

    });

}

if (searchCloseBtn) {
    searchCloseBtn.addEventListener("click", clearSearch);
}

async function performSearch(query) {
lastSearchQuery = query;

    try {

        const response = await apiFetch(
            `/movies/search?search=${encodeURIComponent(query)}&pageIndex=1&pageSize=40`
        );

        if (!response) return;

        if (!response.ok) {
            throw new Error("API Hatası: " + response.status);
        }

        const data = await response.json();

        renderSearchResults(query, data.items || []);

    } catch (error) {

        console.error("Arama başarısız:", error);

        renderSearchResults(query, []);

    }
}

function renderSearchResults(query, movies) {

    isSearchActive = true;

    if (categoryViewport) {
        categoryViewport.hidden = true;
    }

    searchResultsSection.hidden = false;

    searchResultsTitle.textContent =
        `"${query}" ${t("search_results_prefix")}`;

    searchResultsRow.innerHTML = "";

    if (movies.length === 0) {

        searchResultsEmpty.textContent = t("no_results");
        searchResultsEmpty.hidden = false;

    } else {

        searchResultsEmpty.hidden = true;

        movies.forEach((movie) => {
            searchResultsRow.appendChild(createPosterCard(movie));
        });

        enableDragScroll(searchResultsRow);
    }

    searchResultsSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

function clearSearch() {

    isSearchActive = false;

    if (searchInput) {

        searchInput.value = "";

        searchInput.classList.remove("show");
    }

    searchResultsSection.hidden = true;

    if (categoryViewport) {
        categoryViewport.hidden = false;
    }

    document
        .querySelectorAll(".badge")
        .forEach((b) =>
            b.classList.remove("active-badge")
        );
}

const fullListSection =
    document.getElementById("fullListSection");

const fullListTitle =
    document.getElementById("fullListTitle");

const fullListGrid =
    document.getElementById("fullListGrid");

const fullListEmpty =
    document.getElementById("fullListEmpty");

const fullListBackBtn =
    document.getElementById("fullListBackBtn");

/* ============================================================
   HASH ROUTING
   Frontend (Live Server) ve Backend (ASP.NET Core) farklı
   origin'lerde çalıştığı için History API (pushState) yerine
   hash tabanlı routing kullanılıyor. "#" sonrası hiçbir zaman
   sunucuya istek olarak gitmez, bu yüzden F5 yenilemede veya
   linkin doğrudan yapıştırılmasında 404 riski olmaz.
   ============================================================ */

function navigateTo(segment) {
    location.hash = `#/${segment}`;
    handleRoute();
}

function goToCategoryPage(category) {
    navigateTo(category.toLowerCase());
}

function handleRoute() {

    const hash = window.location.hash; // örn: "#/movies" veya "#/action"
    const extra = hash.replace(/^#\/?/, ""); // baştaki "#/" temizlenir

    if (!extra) {
        showHomeView();
        return;
    }

    if (extra.toLowerCase() === "movies") {
        showAllMoviesView();
        return;
    }

    const matchedCategory =
        Object.keys(categoryRows).find(
            (cat) =>
                cat.toLowerCase() ===
                extra.toLowerCase()
        );

    if (matchedCategory) {
        showCategoryView(matchedCategory);
    } else {
        showHomeView();
    }
}

function showHomeView() {

    document.querySelector(".hero").hidden = false;
    document.querySelector(".Category").hidden = false;

    if (categoryViewport) {
        categoryViewport.hidden = false;
    }

    if (fullListSection) {
        fullListSection.hidden = true;
    }

    if (!isSearchActive) {
        searchResultsSection.hidden = true;
    }
}

function showAllMoviesView() {

    renderFullList(
        t("all_movies_title"),
        allMoviesData
    );
}

function showCategoryView(category) {

    renderFullList(
        t("cat_" + category),
        moviesByCategory[category] || []
    );
}

function renderFullList(title, movies) {

    document.querySelector(".hero").hidden = true;
    document.querySelector(".Category").hidden = true;

    if (categoryViewport) {
        categoryViewport.hidden = true;
    }

    searchResultsSection.hidden = true;

    if (fullListTitle) {
        fullListTitle.textContent = title;
    }

    if (fullListGrid) {
        fullListGrid.innerHTML = "";
    }

    if (!movies || movies.length === 0) {

        if (fullListEmpty) {
            fullListEmpty.hidden = false;
            fullListEmpty.textContent = t("no_movies");
        }

    } else {

        if (fullListEmpty) {
            fullListEmpty.hidden = true;
        }

        movies.forEach((movie) => {
            fullListGrid.appendChild(
                createPosterCard(movie)
            );
        });
    }

    if (fullListSection) {
        fullListSection.hidden = false;
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

window.addEventListener(
    "hashchange",
    handleRoute
);

const navMoviesLink =
    document.getElementById("navMovies");

if (navMoviesLink) {

    navMoviesLink.addEventListener("click", (e) => {

        e.preventDefault();

        navigateTo("movies");

    });

}

const navHomeLink =
    document.getElementById("navHome");

if (navHomeLink) {

    navHomeLink.addEventListener("click", (e) => {

        e.preventDefault();

        location.hash = "";

        showHomeView();

    });

}

if (fullListBackBtn) {

    fullListBackBtn.addEventListener("click", () => {

        location.hash = "";

        showHomeView();

    });

}

const RELATED_MOVIES_LIMIT = 10;

function getRelatedMovies(movie, limit) {

    if (
        !movie.genre_ids ||
        movie.genre_ids.length === 0
    ) {
        return [];
    }

    const movieGenreIds =
        new Set(movie.genre_ids);

    return allMoviesData
        .filter((otherMovie) => {

            if (otherMovie.id === movie.id) {
                return false;
            }

            if (!otherMovie.genre_ids) {
                return false;
            }

            return otherMovie.genre_ids.some(
                (genreId) =>
                    movieGenreIds.has(genreId)
            );

        })
        .slice(0, limit);
}

function openPopup(movie) {

    const genres =
        document.getElementById("popupGenres");

    const title =
        document.getElementById("popupTitle");

    const description =
        document.getElementById("popupDescription");

    const rating =
        document.getElementById("popupRating");

    const year =
        document.getElementById("popupYear");

    const poster =
        document.getElementById("popupPoster");

    if (title) {
        title.textContent = movie.title;
    }

    if (description) {
        description.textContent =
            movie.overview ||
            "Film açıklaması bulunmuyor.";
    }

    if (rating) {
        rating.textContent =
            movie.vote_average
                ? movie.vote_average.toFixed(1)
                : "0";
    }

    if (year) {
        year.textContent =
            movie.release_date
                ? movie.release_date.substring(0, 4)
                : "";
    }

    if (poster) {

        if (movie.backdrop_path) {

            poster.src =
                "https://image.tmdb.org/t/p/w1280" +
                movie.backdrop_path;

        } else if (movie.poster_path) {

            poster.src =
                "https://image.tmdb.org/t/p/w780" +
                movie.poster_path;

        }
    }

    if (genres) {

        genres.innerHTML = "";

        if (
            movie.genre_ids &&
            movie.genre_ids.length > 0
        ) {

            const addedGenres = new Set();

            movie.genre_ids.forEach((genreId) => {

                const genreName =
                    genreMap[genreId];

                if (!genreName) return;

                if (addedGenres.has(genreName)) {
                    return;
                }

                const badge =
                    document.createElement("span");

                badge.className =
                    "fp-genre-tag";

                badge.textContent =
                    genreName;

                genres.appendChild(badge);

                addedGenres.add(genreName);

            });
        }
    }

    const alsoLikeRow =
        document.getElementById(
            "popupAlsoLikeRow"
        );

    if (alsoLikeRow) {

        alsoLikeRow.innerHTML = "";

        const relatedMovies =
            getRelatedMovies(
                movie,
                RELATED_MOVIES_LIMIT
            );

        relatedMovies.forEach((relatedMovie) => {

            alsoLikeRow.appendChild(
                createPosterCard(relatedMovie)
            );

        });

        enableDragScroll(alsoLikeRow);
    }

    const popup =
        document.getElementById("filmPopup");

    if (popup) {

        popup.classList.add("show");

        document.body.style.overflow = "hidden";
    }
}

function closeFilmPopup() {

    const popup =
        document.getElementById("filmPopup");

    if (popup) {

        popup.classList.remove("show");

        document.body.style.overflow = "";
    }
}

const filmPopupClose =
    document.getElementById("filmPopupClose");

if (filmPopupClose) {

    filmPopupClose.addEventListener(
        "click",
        closeFilmPopup
    );

}

const fpCastList =
    document.getElementById("fpCastList");

const fpCastToggle =
    document.getElementById("fpCastToggle");

const fpCastSection =
    document.getElementById("fpCastSection");

if (fpCastList) {
    enableDragScroll(fpCastList);
}

if (fpCastToggle && fpCastSection) {

    fpCastToggle.addEventListener("click", () => {

        fpCastSection.classList.toggle(
            "collapsed"
        );

        fpCastToggle.classList.toggle(
            "collapsed"
        );

    });

}

const popupSeasonSelect =
    document.getElementById(
        "popupSeasonSelect"
    );

const popupSeasonRows =
    document.querySelectorAll(
        "#seriesPopup .row-episode[data-season]"
    );

function showPopupSeason(selected) {

    popupSeasonRows.forEach((row) => {

        row.style.display =
            row.dataset.season === selected
                ? "grid"
                : "none";

    });
}

if (popupSeasonSelect) {

    popupSeasonSelect.addEventListener(
        "change",
        (e) =>
            showPopupSeason(e.target.value)
    );

    showPopupSeason(
        popupSeasonSelect.value
    );
}

const heroImg =
    document.querySelector(".hero-poster img");

window.addEventListener("scroll", () => {

    if (!heroImg) return;

    const progress =
        Math.min(
            window.scrollY / 400,
            1
        );

    heroImg.style.filter =
        `brightness(${1 - progress * 0.6})`;

});

document
    .querySelectorAll(".popup-also .row")
    .forEach((row) =>
        enableDragScroll(row)
    );

const langSelect =
    document.getElementById("langSelect");

if (langSelect) {

    langSelect.value = currentLang;

    langSelect.addEventListener(
        "change",
        (e) => {
            applyLanguage(e.target.value);
        }
    );

}
async function getMovies() {

    try {

        const response = await apiFetch(
            `/movies?pageIndex=1&pageSize=40`
        );

        if (!response) return;

        if (!response.ok) {
            throw new Error("API Hatası: " + response.status);
        }

        const data = await response.json();

        allMoviesData = data.items || [];

        renderCatalog(allMoviesData);

        handleRoute();

    } catch (error) {
        console.error("Filmler alınamadı:", error);
    }
}
const logoutButton = document.getElementById("logoutButton");

if (logoutButton) {

    logoutButton.addEventListener("click", () => {
        localStorage.removeItem("chillax_token");
        window.location.href = "login.html";
    });

}
applyLanguage(currentLang);
updateCategoryBlocks();
getMovies();


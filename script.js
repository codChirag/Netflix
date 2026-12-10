const TITLES = [
  {
    id: "night-archive", title: "The Night Archive", type: "Series", year: "2025", maturity: "16+", runtime: "1 Season", match: "98% Match", badge: "Top 10",
    genres: ["Thriller", "Mystery"], description: "A sound engineer finds a set of tapes that record tomorrow's disasters. To stop the final recording, she has to decode the city after dark.",
    poster: "https://images.unsplash.com/photo-1519608487953-e999c1e35d0d?auto=format&fit=crop&w=620&q=85", hero: "https://images.unsplash.com/photo-1519608487953-e999c1e35d0d?auto=format&fit=crop&w=1800&q=88"
  },
  {
    id: "atlas-fall", title: "Atlas Fall", type: "Movie", year: "2025", maturity: "13+", runtime: "2h 08m", match: "96% Match", badge: "New",
    genres: ["Adventure", "Drama"], description: "When the world's last weather satellite goes dark, a reluctant pilot crosses a changing continent to bring it back online.",
    poster: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=620&q=85", hero: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1800&q=88"
  },
  {
    id: "afterglow", title: "Afterglow", type: "Series", year: "2024", maturity: "16+", runtime: "2 Seasons", match: "95% Match",
    genres: ["Drama", "Romance"], description: "Four friends return to the coast where they grew up and discover that growing apart did not mean forgetting each other.",
    poster: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=620&q=85", hero: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1800&q=88"
  },
  {
    id: "signal-zero", title: "Signal Zero", type: "Movie", year: "2025", maturity: "16+", runtime: "1h 54m", match: "93% Match", badge: "Top 10",
    genres: ["Sci-Fi", "Thriller"], description: "A radio astronomer receives a message from a satellite that was never launched, signed with her own name.",
    poster: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=620&q=85", hero: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1800&q=88"
  },
  {
    id: "wildline", title: "Wildline", type: "Series", year: "2023", maturity: "13+", runtime: "1 Season", match: "91% Match",
    genres: ["Documentary", "Adventure"], description: "A small crew follows the most ambitious conservation projects on the planet, from rainforest to open ocean.",
    poster: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=620&q=85", hero: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=1800&q=88"
  },
  {
    id: "parallax", title: "Parallax", type: "Movie", year: "2024", maturity: "16+", runtime: "2h 21m", match: "94% Match",
    genres: ["Sci-Fi", "Drama"], description: "Two strangers wake up on opposite sides of a city that shifts one street every midnight.",
    poster: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=620&q=85", hero: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1800&q=88"
  },
  {
    id: "static-hearts", title: "Static Hearts", type: "Series", year: "2025", maturity: "13+", runtime: "1 Season", match: "89% Match", badge: "New",
    genres: ["Romance", "Comedy"], description: "A late-night call-in host gives everyone perfect advice except herself.",
    poster: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=620&q=85", hero: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1800&q=88"
  },
  {
    id: "the-operator", title: "The Operator", type: "Movie", year: "2024", maturity: "16+", runtime: "1h 47m", match: "88% Match",
    genres: ["Crime", "Thriller"], description: "A crisis-line operator hears a voice from a case that was closed fifteen years ago.",
    poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=620&q=85", hero: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1800&q=88"
  },
  {
    id: "parallel-lines", title: "Parallel Lines", type: "Series", year: "2022", maturity: "13+", runtime: "3 Seasons", match: "90% Match",
    genres: ["Drama", "Mystery"], description: "A cartographer maps a town where every family remembers a different version of the same summer.",
    poster: "https://images.unsplash.com/photo-1482192505345-5655af888cc4?auto=format&fit=crop&w=620&q=85", hero: "https://images.unsplash.com/photo-1482192505345-5655af888cc4?auto=format&fit=crop&w=1800&q=88"
  },
  {
    id: "deep-space", title: "Deep Space", type: "Documentary", year: "2025", maturity: "7+", runtime: "1h 32m", match: "97% Match",
    genres: ["Documentary", "Sci-Fi"], description: "A visual journey through the machines and people reaching beyond our solar system.",
    poster: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=620&q=85", hero: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1800&q=88"
  },
  {
    id: "blue-hour", title: "Blue Hour", type: "Movie", year: "2023", maturity: "13+", runtime: "1h 51m", match: "87% Match",
    genres: ["Drama", "Romance"], description: "A photographer gets one last assignment in a town she left behind for good.",
    poster: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=620&q=85", hero: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1800&q=88"
  },
  {
    id: "the-long-game", title: "The Long Game", type: "Series", year: "2024", maturity: "16+", runtime: "1 Season", match: "92% Match",
    genres: ["Crime", "Drama"], description: "A chess prodigy and a veteran detective play through a conspiracy that has no endgame.",
    poster: "https://images.unsplash.com/photo-1586165368502-1bad197a6461?auto=format&fit=crop&w=620&q=85", hero: "https://images.unsplash.com/photo-1586165368502-1bad197a6461?auto=format&fit=crop&w=1800&q=88"
  },
  {
    id: "orbit", title: "Orbit", type: "Movie", year: "2022", maturity: "7+", runtime: "1h 42m", match: "86% Match",
    genres: ["Adventure", "Family"], description: "A curious kid turns a forgotten observatory into a mission control room for a very personal adventure.",
    poster: "https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?auto=format&fit=crop&w=620&q=85", hero: "https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?auto=format&fit=crop&w=1800&q=88"
  },
  {
    id: "neon-rush", title: "Neon Rush", type: "Series", year: "2025", maturity: "16+", runtime: "1 Season", match: "90% Match", badge: "New",
    genres: ["Action", "Crime"], description: "A courier with one impossible delivery tears through a city built on secrets and speed.",
    poster: "https://images.unsplash.com/photo-1519608487953-e999c1e35d0d?auto=format&fit=crop&w=620&q=85&sat=-30", hero: "https://images.unsplash.com/photo-1519608487953-e999c1e35d0d?auto=format&fit=crop&w=1800&q=88&sat=-30"
  },
  {
    id: "slow-burn", title: "Slow Burn", type: "Documentary", year: "2024", maturity: "13+", runtime: "6 Episodes", match: "95% Match",
    genres: ["Documentary", "Crime"], description: "The fire investigators who reconstruct a story from the smallest traces left behind.",
    poster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=620&q=85", hero: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1800&q=88"
  },
  {
    id: "green-room", title: "Green Room", type: "Movie", year: "2021", maturity: "16+", runtime: "1h 58m", match: "84% Match",
    genres: ["Comedy", "Drama"], description: "A band, a broken-down van, and one rehearsal that turns into a second chance.",
    poster: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=620&q=85", hero: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=1800&q=88"
  },
  {
    id: "zero-day", title: "Zero Day", type: "Series", year: "2025", maturity: "16+", runtime: "1 Season", match: "93% Match", badge: "Top 10",
    genres: ["Action", "Sci-Fi"], description: "When every screen in the city goes blank, three strangers become the only people who can see what is coming.",
    poster: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=620&q=85", hero: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1800&q=88"
  }
];

const FEATURED = ["night-archive", "atlas-fall", "signal-zero", "wildline"];
const GENRES = ["All", "Action", "Adventure", "Comedy", "Crime", "Documentary", "Drama", "Mystery", "Sci-Fi", "Thriller"];
const defaultProgress = { "night-archive": 42, "afterglow": 68, "parallax": 23, "wildline": 76 };
const state = { mode: "home", genre: "All", search: "", view: "grid", heroIndex: 0 };
let myList = readStorage("netflix-my-list", []);
let progress = readStorage("netflix-progress", defaultProgress);
let heroTimer;

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));
function readStorage(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } }
function saveStorage(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Storage can be disabled in private browsing. */ } }
function findTitle(id) { return TITLES.find((item) => item.id === id); }
function escapeHtml(value) { return String(value).replace(/[&<>'"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[char])); }

function renderGenres() {
  $("#genreBar").innerHTML = GENRES.map((genre) => `<button class="genre-button ${state.genre === genre ? "active" : ""}" data-genre="${genre}">${genre}</button>`).join("");
}

function getVisibleTitles() {
  const query = state.search.toLowerCase().trim();
  return TITLES.filter((item) => {
    const matchesSearch = !query || [item.title, item.type, ...item.genres].join(" ").toLowerCase().includes(query);
    const matchesGenre = state.genre === "All" || item.genres.includes(state.genre);
    const matchesMode = state.mode === "home" || state.mode === "new" || state.mode === "list" || item.type.toLowerCase() === state.mode;
    const matchesNew = state.mode !== "new" || Number(item.year) >= 2024;
    const matchesList = state.mode !== "list" || myList.includes(item.id);
    return matchesSearch && matchesGenre && matchesMode && matchesNew && matchesList;
  });
}

function posterMarkup(item) {
  const inList = myList.includes(item.id);
  return `<article class="poster-card" data-id="${item.id}" tabindex="0" aria-label="Open ${escapeHtml(item.title)} details">
    <img class="poster-image" src="${item.poster}" alt="${escapeHtml(item.title)} poster" loading="lazy" onerror="this.style.visibility='hidden'">
    ${item.badge ? `<span class="card-badge">${item.badge}</span>` : ""}
    <div class="poster-hover"><button class="round-button" data-action="play" data-id="${item.id}" aria-label="Play ${escapeHtml(item.title)}"><span class="icon icon-play"></span></button><button class="round-button secondary" data-action="list" data-id="${item.id}" aria-label="${inList ? "Remove" : "Add"} ${escapeHtml(item.title)} ${inList ? "from" : "to"} My List"><span class="icon ${inList ? "icon-check" : "icon-plus"}"></span></button></div>
    <div class="poster-info"><strong class="poster-title">${escapeHtml(item.title)}</strong><small class="poster-subtitle">${item.year} · ${escapeHtml(item.type)} · ${escapeHtml(item.match)}</small></div>
  </article>`;
}

function renderRows() {
  const titles = getVisibleTitles();
  const rows = state.search || state.mode !== "home" || state.genre !== "All"
    ? [{ title: state.search ? `Results for “${state.search}”` : state.mode === "list" ? "My List" : state.mode === "new" ? "New & Popular" : `${state.mode[0].toUpperCase()}${state.mode.slice(1)}`, items: titles }]
    : [
      { title: "Trending Now", items: TITLES.slice(0, 8) },
      { title: "Because you watched The Night Archive", items: TITLES.filter((item) => item.genres.includes("Mystery") || item.genres.includes("Thriller")) },
      { title: "New this week", items: TITLES.filter((item) => Number(item.year) >= 2024).slice(0, 8) },
      { title: "Critically loved", items: TITLES.slice().sort((a, b) => b.match.localeCompare(a.match, undefined, { numeric: true })).slice(0, 8) }
    ];
  const validRows = rows.filter((row) => row.items.length);
  $("#contentRows").innerHTML = validRows.map((row) => `<section class="content-row"><h3>${escapeHtml(row.title)}</h3><div class="poster-grid">${row.items.map(posterMarkup).join("")}</div></section>`).join("");
  $("#emptyState").hidden = validRows.length > 0;
  $("#browseHeading").textContent = state.search || state.mode !== "home" || state.genre !== "All" ? "Browse titles" : "Popular on Netflix";
  $("#browse").classList.toggle("compact", state.view === "compact");
  renderGenres();
}

function renderContinue() {
  const items = Object.keys(progress).map(findTitle).filter(Boolean).slice(0, 4);
  $("#continueGrid").innerHTML = items.map((item) => `<article class="continue-card" data-id="${item.id}" tabindex="0"><img src="${item.poster}" alt="${escapeHtml(item.title)}" loading="lazy"><div class="continue-info"><strong>${escapeHtml(item.title)}</strong><small>${item.runtime} · ${item.genres[0]}</small><div class="progress"><span style="width:${progress[item.id]}%"></span></div></div></article>`).join("");
}

function renderHero() {
  const item = findTitle(FEATURED[state.heroIndex]);
  $("#heroMedia").style.backgroundImage = `url("${item.hero}")`;
  $("#heroEyebrow").textContent = item.badge ? `NETFLIX ORIGINAL · ${item.badge.toUpperCase()}` : "NETFLIX ORIGINAL";
  $("#heroTitle").textContent = item.title;
  $("#heroDescription").textContent = item.description;
  $("#heroMeta").innerHTML = `<span>${item.year}</span><span class="match">${item.match}</span><span>${item.runtime}</span><span class="maturity">${item.maturity}</span><span>4K</span>`;
  $("#heroPlay").dataset.id = item.id;
  $("#heroList").dataset.id = item.id;
  $("#heroList").innerHTML = `<span class="icon ${myList.includes(item.id) ? "icon-check" : "icon-plus"}"></span> ${myList.includes(item.id) ? "In My List" : "My List"}`;
  $("#heroDots").innerHTML = FEATURED.map((id, index) => `<button class="hero-dot ${index === state.heroIndex ? "active" : ""}" data-hero="${index}" aria-label="Show ${escapeHtml(findTitle(id).title)}"></button>`).join("");
}

function toggleList(id) {
  const item = findTitle(id);
  if (myList.includes(id)) { myList = myList.filter((savedId) => savedId !== id); showToast(`${item.title} removed from My List`); }
  else { myList.push(id); showToast(`${item.title} added to My List`); }
  saveStorage("netflix-my-list", myList);
  renderRows(); renderHero();
  if ($("#detailModal").open) showDetails(item);
}

function playTitle(id) {
  const item = findTitle(id);
  progress[id] = Math.min(96, (progress[id] || 0) + 8);
  saveStorage("netflix-progress", progress);
  renderContinue();
  showToast(`Playing preview · ${item.title}`);
  if ($("#detailModal").open) $("#detailModal").close();
}

function showDetails(item) {
  $("#modalArt").style.backgroundImage = `linear-gradient(0deg, rgba(24,26,32,.15), transparent), url("${item.hero}")`;
  $("#modalEyebrow").textContent = `${item.type.toUpperCase()} · ${item.year}`;
  $("#modalTitle").textContent = item.title;
  $("#modalMeta").innerHTML = `<span class="match">${item.match}</span><span>${item.runtime}</span><span class="maturity">${item.maturity}</span><span>4K</span>`;
  $("#modalDescription").textContent = item.description;
  $("#modalTags").innerHTML = item.genres.map((genre) => `<span class="tag">${escapeHtml(genre)}</span>`).join("");
  $("#modalPlay").dataset.id = item.id;
  $("#modalList").dataset.id = item.id;
  $("#modalList").innerHTML = `<span class="icon ${myList.includes(item.id) ? "icon-check" : "icon-plus"}"></span> ${myList.includes(item.id) ? "In My List" : "My List"}`;
  $("#detailModal").showModal();
  document.body.classList.add("modal-open");
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2700);
}

function setMode(mode) {
  state.mode = mode;
  state.search = "";
  $("#searchInput").value = "";
  $$(".nav-link, .mobile-nav a").forEach((link) => link.classList.toggle("active", link.dataset.mode === mode));
  renderRows();
}

$("#contentRows").addEventListener("click", (event) => {
  const action = event.target.closest("[data-action]");
  const card = event.target.closest("[data-id]");
  if (!card) return;
  if (action?.dataset.action === "play") return playTitle(action.dataset.id);
  if (action?.dataset.action === "list") return toggleList(action.dataset.id);
  showDetails(findTitle(card.dataset.id));
});
$("#contentRows").addEventListener("keydown", (event) => { if ((event.key === "Enter" || event.key === " ") && event.target.closest(".poster-card")) showDetails(findTitle(event.target.closest(".poster-card").dataset.id)); });
$("#continueGrid").addEventListener("click", (event) => { const card = event.target.closest("[data-id]"); if (card) showDetails(findTitle(card.dataset.id)); });
$("#heroPlay").addEventListener("click", () => playTitle($("#heroPlay").dataset.id));
$("#heroList").addEventListener("click", () => toggleList($("#heroList").dataset.id));
$("#modalPlay").addEventListener("click", () => playTitle($("#modalPlay").dataset.id));
$("#modalList").addEventListener("click", () => toggleList($("#modalList").dataset.id));
$("#detailClose").addEventListener("click", () => $("#detailModal").close());
$("#detailModal").addEventListener("close", () => document.body.classList.remove("modal-open"));
$("#genreBar").addEventListener("click", (event) => { if (event.target.dataset.genre) { state.genre = event.target.dataset.genre; renderRows(); } });
$("#clearSearch").addEventListener("click", () => { state.search = ""; state.genre = "All"; state.mode = "home"; $("#searchInput").value = ""; renderRows(); });
$("#searchInput").addEventListener("input", (event) => { state.search = event.target.value; state.mode = "home"; renderRows(); });
$("#searchToggle").addEventListener("click", () => { $("#searchPanel").classList.add("open"); $("#searchPanel").setAttribute("aria-hidden", "false"); $("#searchToggle").setAttribute("aria-expanded", "true"); $("#searchInput").focus(); });
$("#searchClose").addEventListener("click", () => { $("#searchPanel").classList.remove("open"); $("#searchPanel").setAttribute("aria-hidden", "true"); $("#searchToggle").setAttribute("aria-expanded", "false"); });
$("#profileToggle").addEventListener("click", () => { const menu = $("#profileMenu"); menu.classList.toggle("open"); menu.setAttribute("aria-hidden", String(!menu.classList.contains("open"))); });
$("#menuToggle").addEventListener("click", () => { const menu = $("#mobileNav"); const open = menu.classList.toggle("open"); menu.setAttribute("aria-hidden", String(!open)); $("#menuToggle").setAttribute("aria-expanded", String(open)); });
$("#heroDots").addEventListener("click", (event) => { if (event.target.dataset.hero) { state.heroIndex = Number(event.target.dataset.hero); renderHero(); resetHeroTimer(); } });
$(".desktop-nav").addEventListener("click", (event) => { const link = event.target.closest("[data-mode]"); if (link) setMode(link.dataset.mode); });
$("#mobileNav").addEventListener("click", (event) => { const link = event.target.closest("[data-mode]"); if (link) { setMode(link.dataset.mode); $("#mobileNav").classList.remove("open"); $("#menuToggle").setAttribute("aria-expanded", "false"); } });
$(".view-toggle").addEventListener("click", (event) => { const button = event.target.closest("[data-view]"); if (button) { state.view = button.dataset.view; $$(".view-button").forEach((item) => item.classList.toggle("active", item === button)); renderRows(); } });
$$('[data-toast]').forEach((button) => button.addEventListener("click", () => showToast(button.dataset.toast)));
document.addEventListener("keydown", (event) => { if (event.key === "/" && document.activeElement.tagName !== "INPUT") { event.preventDefault(); $("#searchToggle").click(); } if (event.key === "Escape") { $("#searchClose").click(); $("#profileMenu").classList.remove("open"); } });
window.addEventListener("scroll", () => $("#topbar").classList.toggle("scrolled", window.scrollY > 20), { passive: true });

function resetHeroTimer() { clearInterval(heroTimer); heroTimer = setInterval(() => { state.heroIndex = (state.heroIndex + 1) % FEATURED.length; renderHero(); }, 8000); }
renderGenres(); renderRows(); renderContinue(); renderHero(); resetHeroTimer();

import "./style.css";

// A tiny single-page app: three routes handled in the browser. Opening
// /about or /checks directly (or reloading there) only works when the host
// serves index.html for unknown paths — Forktrix's "Single-page app" switch.

const routes = {
  "/": home,
  "/about": about,
  "/checks": checks,
};

function home() {
  return `
    <h1>It works.</h1>
    <p class="lead">This site was built from Git and is served by <b>Forktrix Cloud</b> on your own PC — a frontend with no backend.</p>
    <div class="grid">
      ${card("Built at", new Date(__BUILT_AT__).toLocaleString())}
      ${card("Commit", __COMMIT__ ? __COMMIT__.slice(0, 7) : "set by the build")}
      ${card("Served from", location.host)}
      ${card("Protocol", location.protocol === "https:" ? "HTTPS" : "HTTP")}
    </div>
    <div class="counter">
      <button id="dec" aria-label="Decrease">−</button>
      <output id="count">0</output>
      <button id="inc" aria-label="Increase">+</button>
      <span class="hint">JavaScript runs in your browser — nothing is sent anywhere.</span>
    </div>`;
}

function about() {
  return `
    <h1>About this test</h1>
    <p class="lead">A frontend-only app to check that Forktrix's Static Site deploys work end to end.</p>
    <ol class="steps">
      <li>Forktrix clones this repository.</li>
      <li>It runs <code>npm install &amp;&amp; npm run build</code>.</li>
      <li>It serves the <code>dist</code> folder on the app's port.</li>
      <li>A new commit deploys by itself; old builds stay for rollback.</li>
    </ol>
    <p>If you opened this page directly at <code>/about</code> and see it, single-page-app routing works.</p>`;
}

function checks() {
  const rows = [
    ["Page loaded", true],
    ["JavaScript running", true],
    ["Stylesheet loaded", getComputedStyle(document.body).backgroundColor !== "rgba(0, 0, 0, 0)"],
    ["Client-side route", location.pathname === "/checks"],
    ["Hashed asset cache", document.querySelector('script[src*="/assets/"]') !== null],
  ];
  return `
    <h1>Deployment checks</h1>
    <p class="lead">Each line is checked in your browser, right now.</p>
    <ul class="checks">
      ${rows.map(([label, ok]) => `<li class="${ok ? "ok" : "bad"}"><span>${ok ? "✓" : "✗"}</span>${label}</li>`).join("")}
    </ul>`;
}

function card(label, value) {
  return `<div class="card"><span>${label}</span><b>${value}</b></div>`;
}

function render() {
  const view = routes[location.pathname] ?? notFound;
  document.querySelector("#app").innerHTML = `
    <header>
      <a href="/" class="brand"><img src="/favicon.svg" alt="" width="24" height="24" /> Forktrix frontend test</a>
      <nav>
        ${Object.keys(routes)
          .map((p) => `<a href="${p}" ${p === location.pathname ? 'aria-current="page"' : ""}>${p === "/" ? "Home" : p.slice(1)}</a>`)
          .join("")}
      </nav>
    </header>
    <main>${view()}</main>
    <footer>Static Site · deployed with Forktrix Cloud</footer>`;
  wireCounter();
}

function notFound() {
  return `<h1>Not found</h1><p class="lead">No page at <code>${location.pathname.replace(/[<>&"]/g, "")}</code>. <a href="/">Go home</a>.</p>`;
}

function wireCounter() {
  const out = document.querySelector("#count");
  if (!out) return;
  let n = 0;
  document.querySelector("#inc").onclick = () => (out.textContent = String(++n));
  document.querySelector("#dec").onclick = () => (out.textContent = String(--n));
}

// Client-side navigation: links change the address without a reload.
document.addEventListener("click", (e) => {
  const a = e.target.closest("a");
  if (!a || a.origin !== location.origin || e.metaKey || e.ctrlKey) return;
  e.preventDefault();
  history.pushState(null, "", a.pathname);
  render();
});
window.addEventListener("popstate", render);
render();

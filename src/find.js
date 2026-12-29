// Filters the project list. Without this script the full list still shows.
const form = document.querySelector(".find");
form.hidden = false;
const rows = [...document.querySelectorAll(".rows > li")];
const hits = form.querySelector(".hits");
const params = new URLSearchParams(location.search);
form.q.value = params.get("q") ?? "";
const pick = [...form.elements.track].find((input) => input.value === params.get("track"));
if (pick) pick.checked = true;
function apply() {
  const terms = form.q.value.toLowerCase().split(/\s+/).filter(Boolean);
  const track = form.elements.track.value;
  let shown = 0;
  for (const row of rows) {
    row.hidden = (track && row.dataset.track !== track) || !terms.every((term) => row.dataset.text.includes(term));
    if (!row.hidden) shown += 1;
  }
  for (const group of document.querySelectorAll(".group:not(#companies)")) group.hidden = !group.querySelector(".rows > li:not([hidden])");
  const filtered = terms.length || track;
  hits.textContent = filtered ? (shown ? `${shown} of ${rows.length} projects` : "No project matches. Try a state or a company.") : "";
}
function remember() {
  const track = form.elements.track.value;
  const next = new URLSearchParams();
  if (form.q.value) next.set("q", form.q.value);
  if (track) next.set("track", track);
  history.replaceState(null, "", (next.size ? `?${next}` : location.pathname) + location.hash);
}
form.addEventListener("input", () => { apply(); remember(); });
form.addEventListener("submit", (event) => event.preventDefault());
apply();

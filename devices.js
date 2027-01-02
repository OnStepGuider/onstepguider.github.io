"use strict";

// The HTML records also work as an offline, script-free directory.
const brandList = $(".brand-list");
const brandPicker = $("#pick-brand");
const statePicker = $("#pick-state");
const query = $("#query");
const reset = $("#reset");
const roles = [...document.querySelectorAll("[data-role]")];
const makers = [...document.querySelectorAll(".maker")];
let role = "";
let family;
let options;

for (const maker of makers) {
  if (maker.dataset.family !== family) {
    family = maker.dataset.family;
    const title = document.createElement("h2");
    title.textContent = family;
    brandList.append(title);
    options = document.createElement("optgroup");
    options.label = family;
    brandPicker.append(options);
  }
  const label = maker.querySelector("h2").textContent.trim();
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.brand = maker.id;
  button.textContent = label;
  brandList.append(button);
  options.append(new Option(label, maker.id));
}

const brands = [...brandList.querySelectorAll("button")];
const entries = [...document.querySelectorAll(".maker details")].map(row => {
  const maker = row.closest(".maker");
  const model = row.querySelector("strong");
  // Exclude negative statements in the notes, such as unavailable features.
  const words = [maker.querySelector("h2").textContent, model.firstChild.textContent,
    model.querySelector("small").textContent, row.dataset.keys];
  return { row, maker, defaultState: row.dataset.state, keywords: searchTerms(words.join(" ")).join("") };
});

function filter(updateUrl = true) {
  const brand = brandPicker.value;
  const state = statePicker.value;
  const terms = searchTerms(query.value);
  let count = 0;
  for (const { row, maker, defaultState, keywords } of entries) {
    // A guide camera test does not verify main-camera capture.
    const status = (role && row.getAttribute("data-" + role + "-state")) || defaultState;
    if (row.dataset.state !== status) {
      row.dataset.state = status;
      row.querySelector(".state").textContent = statePicker.querySelector('[value="' + status + '"]').textContent;
    }
    const matches = (!brand || brand === maker.id) &&
      (!role || row.dataset.roles.split(" ").includes(role)) &&
      (!state || state === status) && terms.every(term => keywords.includes(term));
    row.hidden = !matches;
    if (matches) count++;
  }
  for (const maker of makers) maker.hidden = !maker.querySelector("details:not([hidden])");
  for (const button of brands) button.setAttribute("aria-pressed", String(brand === button.dataset.brand));
  for (const button of roles) button.setAttribute("aria-pressed", String(role === button.dataset.role));
  $(".no-results").hidden = count > 0;
  $("#total").textContent = count + " 项设备或系列";
  reset.hidden = !(brand || state || role || query.value);
  if (updateUrl && location.protocol !== "file:") {
    const url = new URL(location.href);
    url.hash = "";
    url.search = "";
    for (const [name, value] of Object.entries({ brand, role, state, q: query.value.trim() })) {
      if (value) url.searchParams.set(name, value);
    }
    history.replaceState(null, "", url);
  }
}

function clearFilters() {
  query.value = brandPicker.value = statePicker.value = role = "";
}

function readLocation() {
  const target = document.getElementById(location.hash.slice(1));
  clearFilters();
  if (target?.matches(".maker details")) {
    // Shared model links should always reveal the record, even after a filter change.
    filter(false);
    target.open = true;
    target.scrollIntoView({ block: "center", behavior: "instant" });
    return;
  }
  const params = new URLSearchParams(location.search);
  query.value = params.get("q") || "";
  brandPicker.value = params.get("brand");
  statePicker.value = params.get("state");
  if (brandPicker.selectedIndex < 0) brandPicker.selectedIndex = 0;
  if (statePicker.selectedIndex < 0) statePicker.selectedIndex = 0;
  role = roles.find(button => button.dataset.role === params.get("role"))?.dataset.role || "";
  filter(false);
}

function showResults() {
  if ($(".filters").getBoundingClientRect().top < 0) $(".filters").scrollIntoView();
}

for (const button of brands) {
  button.addEventListener("click", () => {
    brandPicker.value = button.dataset.brand;
    filter();
    showResults();
  });
}
for (const button of roles) {
  button.addEventListener("click", () => {
    role = button.dataset.role;
    filter();
  });
}
query.addEventListener("input", () => filter());
brandPicker.addEventListener("change", () => filter());
statePicker.addEventListener("change", () => filter());
reset.addEventListener("click", () => {
  clearFilters();
  filter();
  query.focus({ preventScroll: true });
  showResults();
});
$(".filters").hidden = brandList.hidden = $(".result-line").hidden = false;
window.addEventListener("hashchange", readLocation);
readLocation();

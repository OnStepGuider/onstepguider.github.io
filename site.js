"use strict";

const $ = selector => document.querySelector(selector);
const menu = $(".menu");
const nav = $("#navigation");

function showMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("open", open);
  if (open) nav.querySelector("a").focus({ preventScroll: true });
}

menu.addEventListener("click", () => showMenu(!nav.classList.contains("open")));
document.addEventListener("click", event => {
  if (!menu.contains(event.target)) showMenu(false);
});
document.addEventListener("focusin", event => {
  if (!event.target.closest(".masthead")) showMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    showMenu(false);
    menu.focus();
  }
});

// Model names appear with different punctuation on the body and in USB menus.
function searchTerms(value) {
  return value.normalize("NFKC").toLowerCase().replace(/α/g, "a")
    .replace(/[-‐‑–—]/g, "").replace(/\b([a-z])\s+(?=\d)/g, "$1")
    .match(/[a-z0-9]+|[\u4e00-\u9fff]+/g) || [];
}

if ($(".showcase")) initHome();

function initHome() {
  // Keep the complete camera frames and their original orientations.
  const screenImage = $("#screen");
  const phone = $(".phone");
  const slides = [
    {
      src: screenImage.getAttribute("src"),
      title: $("#slide-title").textContent,
      alt: screenImage.alt
    },
    {
      src: "assets/preview-guiding-1200kpf.png",
      title: "导星校准 · 1200KPF 实拍",
      alt: "图谱 GPCMOS01200KPF 实拍星场，曝光 1 秒检出 10 颗星，北向校准丢星后等待重新锁定",
      portrait: true
    }
  ];
  let current = 0;
  const dots = slides.map(({ title }, index) => {
    const button = document.createElement("button");
    button.setAttribute("aria-label", title);
    button.setAttribute("aria-current", String(index === current));
    button.addEventListener("click", () => selectSlide(index));
    $(".dots").append(button);
    return button;
  });

  function selectSlide(index) {
    current = (index + slides.length) % slides.length;
    const {src, title, alt, portrait = false} = slides[current];
    $(".stage").classList.toggle("portrait", portrait);
    $(".field-notes").hidden = !portrait;
    screenImage.width = portrait ? 864 : 1920;
    screenImage.height = portrait ? 1920 : 864;
    screenImage.src = src;
    screenImage.alt = alt;
    phone.href = src;
    $("#slide-title").textContent = title;
    dots.forEach((button, i) => button.setAttribute("aria-current", String(current === i)));
  }

  $(".prev").addEventListener("click", () => selectSlide(current - 1));
  $(".next").addEventListener("click", () => selectSlide(current + 1));
  $(".showcase").addEventListener("keydown", event => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    selectSlide(current + (event.key === "ArrowLeft" ? -1 : 1));
    if (dots.includes(event.target)) dots[current].focus();
  });

  let startX;
  phone.addEventListener("touchstart", event => {
    startX = event.touches.length === 1 ? event.touches[0].clientX : null;
  }, { passive: true });
  phone.addEventListener("touchend", event => {
    if (startX === null) return;
    const delta = event.changedTouches[0].clientX - startX;
    if (Math.abs(delta) > 45) {
      if (event.cancelable) event.preventDefault();
      selectSlide(current + (delta < 0 ? 1 : -1));
    }
  });

  // All actions are ordinary links when native dialogs or JavaScript are unavailable.
  document.querySelectorAll("[data-dialog]").forEach(link => {
    link.addEventListener("click", event => {
      const dialog = document.getElementById(link.dataset.dialog);
      if (!dialog.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (dialog.id === "viewer") {
        const title = link === phone ? slides[current].title : link.textContent.trim();
        dialog.classList.toggle("portrait", link === phone && !!slides[current].portrait);
        $("#viewer-title").textContent = title;
        $("#zoom").alt = link === phone ? screenImage.alt : link.dataset.alt || title;
        $("#zoom").src = link.href;
        $("#original").href = link.href;
      }
      dialog.showModal();
    });
  });
  document.querySelectorAll("dialog").forEach(dialog => {
    dialog.querySelector(".close").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
  });

  // Search only known capabilities. A note such as “暂不作为主相机” must not count as a match.
  const devices = [...document.querySelectorAll("#cameras details")].map(row => {
    const keywords = searchTerms(row.dataset.keys).join(" ");
    const roles = keywords.includes("导星") && keywords.includes("相机") ? " 导星相机" : "";
    return { row, keywords: (keywords + roles).replace(/\s+/g, "") };
  });
  const deviceSearch = $(".search input");
  function filterDevices() {
    const terms = searchTerms(deviceSearch.value);
    let count = 0;
    for (const { row, keywords } of devices) {
      row.hidden = !terms.every(term => keywords.includes(term));
      if (!row.hidden) count++;
    }
    $(".empty").hidden = count !== 0;
    $(".matches").textContent = terms.length ? "找到 " + count + " 项设备或系列" : "";
  }
  deviceSearch.addEventListener("input", filterDevices);
  filterDevices();
}

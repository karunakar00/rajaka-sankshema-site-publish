const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  primaryNav.classList.toggle("is-open", !isExpanded);
});

primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("is-open");
  }
});

const trustMedia = [];
const galleryStage = document.querySelector("#gallery-stage");
const previousButton = document.querySelector("#previous-slide");
const nextButton = document.querySelector("#next-slide");
const pauseButton = document.querySelector("#pause-slideshow");
const slideCount = document.querySelector("#slide-count");
let currentSlide = 0;
let slideshowTimer;
let slideshowPaused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function stopSlideshow() {
  window.clearInterval(slideshowTimer);
  slideshowTimer = undefined;
}

function startSlideshow() {
  stopSlideshow();
  if (trustMedia.length > 1 && !slideshowPaused) {
    slideshowTimer = window.setInterval(showNextSlide, 7000);
  }
}

function showSlide(index) {
  if (!trustMedia.length) {
    return;
  }

  const media = trustMedia[index];
  const currentVideo = galleryStage.querySelector("video");
  if (currentVideo) {
    currentVideo.pause();
  }

  currentSlide = index;
  galleryStage.replaceChildren();

  const figure = document.createElement("figure");
  figure.className = "gallery-figure";
  let mediaElement;

  if (media.type === "video") {
    mediaElement = document.createElement("video");
    mediaElement.controls = true;
    mediaElement.preload = "metadata";
    mediaElement.playsInline = true;
    mediaElement.src = media.src;
    if (media.poster) {
      mediaElement.poster = media.poster;
    }
    if (media.captions) {
      const track = document.createElement("track");
      track.kind = "captions";
      track.src = media.captions;
      track.srclang = media.captionLanguage || "en";
      track.label = media.captionLanguageLabel || "English";
      track.default = true;
      mediaElement.append(track);
    }
    mediaElement.addEventListener("play", stopSlideshow);
    mediaElement.addEventListener("pause", startSlideshow);
    mediaElement.addEventListener("ended", startSlideshow);
  } else {
    mediaElement = document.createElement("img");
    mediaElement.src = media.src;
    mediaElement.alt = media.alt;
    mediaElement.loading = "eager";
  }

  figure.append(mediaElement);
  const caption = document.createElement("figcaption");
  caption.textContent = media.caption;
  figure.append(caption);
  galleryStage.append(figure);
  slideCount.textContent =
    `${index + 1} of ${trustMedia.length} / ${trustMedia.length}లో ${index + 1}`;
  startSlideshow();
}

function showNextSlide() {
  showSlide((currentSlide + 1) % trustMedia.length);
}

function showPreviousSlide() {
  showSlide((currentSlide - 1 + trustMedia.length) % trustMedia.length);
}

previousButton.addEventListener("click", showPreviousSlide);
nextButton.addEventListener("click", showNextSlide);
pauseButton.addEventListener("click", () => {
  slideshowPaused = !slideshowPaused;
  pauseButton.textContent = slideshowPaused
    ? "Play slideshow / స్లైడ్‌షో ప్రారంభించండి"
    : "Pause / నిలిపివేయండి";
  startSlideshow();
});

if (trustMedia.length) {
  previousButton.disabled = false;
  nextButton.disabled = false;
  pauseButton.disabled = false;
  showSlide(0);
} else {
  pauseButton.textContent = "Pause / నిలిపివేయండి";
}

/*
 * Connect approved Google Forms and trustee-confirmed application statuses here.
 * Until a program is marked "open" and has a URL, its application button remains disabled.
 */
const programApplications = {
  education: { status: "unconfirmed", url: "" },
  medical: { status: "unconfirmed", url: "" },
  accommodation: { status: "unconfirmed", url: "" },
  annadana: { status: "unconfirmed", url: "" },
};

const statusLabels = {
  open: "Applications open / దరఖాస్తులు ప్రారంభమయ్యాయి",
  closed: "Applications closed / దరఖాస్తుల స్వీకరణ ముగిసింది",
  planned: "Planned / ప్రణాళికలో ఉంది",
  unconfirmed: "Availability to be confirmed / అందుబాటును నిర్ధారించాలి",
};

document.querySelectorAll("[data-program]").forEach((card) => {
  const application = programApplications[card.dataset.program];
  const status = statusLabels[application.status] || statusLabels.unconfirmed;
  const statusBadge = card.querySelector("[data-status]");
  const applyButton = card.querySelector("[data-apply]");

  statusBadge.textContent = status;
  if (application.status === "open" && application.url) {
    applyButton.href = application.url;
    applyButton.target = "_blank";
    applyButton.rel = "noopener noreferrer";
    applyButton.removeAttribute("aria-disabled");
  } else {
    applyButton.removeAttribute("href");
    applyButton.setAttribute("aria-disabled", "true");
    applyButton.addEventListener("click", (event) => event.preventDefault());
  }
});

var allSections = document.querySelectorAll("section");
var allLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function () {
  if (isScrollingToTop) return;
  var currentId = "";
  for (var i = 0; i < allSections.length; i++) {
    var top = allSections[i].offsetTop;
    var height = allSections[i].clientHeight;

    if (window.scrollY >= top - 89) {
      currentId = allSections[i].getAttribute("id");
    }
  }

  for (var i = 0; i < allLinks.length; i++) {
    allLinks[i].classList.remove("active");

    if (allLinks[i].getAttribute("href") === "#" + currentId) {
      allLinks[i].classList.add("active");
    }
  }

});

//Dark Mode

var themeButton = document.getElementById("theme-toggle-button");
var html = document.documentElement;

themeButton.addEventListener("click", function () {
  html.classList.toggle("dark");
});

//Filtering

var buttonsFilter = document.querySelectorAll(".portfolio-filter");
var portfolioItems = document.querySelectorAll(".portfolio-item");

var activeClasses = [
  "bg-linear-to-r",
  "active",
  "from-primary",
  "to-secondary",
  "text-white",
  "hover:shadow-lg",
  "hover:shadow-primary/50",
];

var inactiveClasses = [
  "bg-white",
  "dark:bg-slate-800",
  "text-slate-600",
  "dark:text-slate-300",
  "duration-300",
  "hover:bg-slate-100",
  "dark:hover:bg-slate-700",
  "border",
  "border-slate-300",
  "dark:border-slate-700",
];

function removeActiveClasses(item) {
  for (var i = 0; i < activeClasses.length; i++) {
    item.classList.remove(activeClasses[i]);
  }
}

function addActiveClasses(item) {
  for (var a = 0; a < activeClasses.length; a++) {
    item.classList.add(activeClasses[a]);
  }
}

function removeInactiveClasses(item) {
  for (var i = 0; i < inactiveClasses.length; i++) {
    item.classList.remove(inactiveClasses[i]);
  }
}

function addInactiveClasses(item) {
  for (var i = 0; i < inactiveClasses.length; i++) {
    item.classList.add(inactiveClasses[i]);
  }
}
for (var i = 0; i < portfolioItems.length; i++) {
  portfolioItems[i].style.transition = "opacity 0.3s ease, transform 0.3s ease";
}

for (var i = 0; i < buttonsFilter.length; i++) {
  buttonsFilter[i].addEventListener("click", function () {
    var selectedFilter = this.getAttribute("data-filter");
    for (let j = 0; j < buttonsFilter.length; j++) {
      removeActiveClasses(buttonsFilter[j]);
      addInactiveClasses(buttonsFilter[j]);
      buttonsFilter[j].setAttribute("aria-pressed", false);
    }
    removeInactiveClasses(this);
    addActiveClasses(this);
    this.setAttribute("aria-pressed", true);

    for (let k = 0; k < portfolioItems.length; k++) {
      portfolioItems[k].style.opacity = "0";
      portfolioItems[k].style.transform = "scale(0.8)";
    }

    setTimeout(function () {
      for (let k = 0; k < portfolioItems.length; k++) {
        var itemCategory = portfolioItems[k].getAttribute("data-category");

        if (selectedFilter == "all" || itemCategory === selectedFilter) {
          portfolioItems[k].style.display = "block";
        } else {
          portfolioItems[k].style.display = "none";
        }
      }
      setTimeout(function () {
        for (let k = 0; k < portfolioItems.length; k++) {
          var itemCategory = portfolioItems[k].getAttribute("data-category");

          if (selectedFilter == "all" || itemCategory === selectedFilter) {
            portfolioItems[k].style.opacity = "1";
            portfolioItems[k].style.transform = "scale(1)";
          }
        }
      }, 50);
    }, 300);
  });
}

//testimonials

var carouselTrack = document.getElementById("testimonials-carousel");
var cards = document.querySelectorAll(".testimonial-card");
var nextButton = document.getElementById("next-testimonial");
var prevButton = document.getElementById("prev-testimonial");
var indicators = document.querySelectorAll(".carousel-indicator");

var currentIndex = 0;
var startX = 0;
var isDragging = false;

function getVisibleCardCount() {
  var width = window.innerWidth;

  if (width >= 1024) {
    return 3;
  }
  if (width >= 640) {
    return 2;
  }
  return 1;
}

function getMaxIndex() {
  var visibleCount = getVisibleCardCount();
  return cards.length - visibleCount;
}

function updateCarousel() {
  var maxIndex = getMaxIndex();

  if (currentIndex > maxIndex) {
    currentIndex = maxIndex;
  }
  if (currentIndex < 0) {
    currentIndex = 0;
  }
  var visibleCount = getVisibleCardCount();
  var percentage = (100 / visibleCount) * currentIndex;
  carouselTrack.style.transform = "translateX(" + percentage + "%)";

  for (let i = 0; i < indicators.length; i++) {
    if (i === currentIndex) {
      indicators[i].classList.add("bg-accent");
      indicators[i].classList.add("scale-125");
      indicators[i].classList.remove("bg-slate-400");
      indicators[i].classList.remove("dark:bg-slate-600");
      indicators[i].setAttribute("aria-selected", "true");
    } else {
      indicators[i].classList.remove("bg-accent");
      indicators[i].classList.add("bg-slate-400");
      indicators[i].classList.remove("scale-125");
      indicators[i].classList.add("dark:bg-slate-600");
      indicators[i].setAttribute("aria-selected", "false");
    }
  }
}

if (nextButton) {
  nextButton.addEventListener("click", function () {
    if (currentIndex < getMaxIndex()) {
      currentIndex++;
    } else {
      currentIndex = 0;
    }
    updateCarousel();
  });
}
if (prevButton) {
  prevButton.addEventListener("click", function () {
    if (currentIndex > 0) {
      currentIndex--;
    } else {
      currentIndex = getMaxIndex();
    }
    updateCarousel();
  });
}

for (let i = 0; i < indicators.length; i++) {
  indicators[i].addEventListener("click", function () {
    var index = parseInt(this.getAttribute("data-index"));
    var maxIndex = getMaxIndex();

    if (index > maxIndex) {
      currentIndex = maxIndex;
    } else {
      currentIndex = index;
    }
    updateCarousel();
  });
}

window.addEventListener("resize", updateCarousel);

updateCarousel();

//Scroll To Top

var scrollToTopButton = document.getElementById("scroll-to-top");
var isScrollingToTop = false;

if (scrollToTopButton) {
  window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
      scrollToTopButton.classList.remove("opacity-0", "invisible");
      scrollToTopButton.classList.add("opacity-100", "visible");
    } else {
      scrollToTopButton.classList.remove("opacity-100", "visible");
      scrollToTopButton.classList.add("opacity-0", "invisible");
    }
    if (isScrollingToTop && window.scrollY === 0) {
      isScrollingToTop = false;

      allLinks.forEach((link) => link.classList.remove("active"));
      document.querySelector('a[href="#hero-section"]').classList.add("active");
    }
  });

  scrollToTopButton.addEventListener("click", function () {
    isScrollingToTop = true;
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

//Show

var settingToggle = document.getElementById("settings-toggle");
var settingsSidebar = document.getElementById("settings-sidebar");
var closeSetting = document.getElementById("close-settings");
var isOpen = false;

if (settingToggle && settingsSidebar) {
  function toggleSidebar() {
    isOpen = !isOpen;
    if (isOpen) {
      settingsSidebar.classList.remove("translate-x-full");
      settingToggle.style.transform = "translate(-320px,-50%)";
    } else {
      settingsSidebar.classList.add("translate-x-full");
      settingToggle.style.transform = "translate(0,-50%)";
    }
  }

  settingToggle.addEventListener("click", toggleSidebar);
  if (closeSetting) {
    closeSetting.addEventListener("click", function () {
      if (isOpen) toggleSidebar();
    });
  }
}

var themeColorGrid = document.getElementById("theme-colors-grid");
var colors = [
  { primary: "rgb(99, 102, 241)", secondary: "rgb(139, 92, 246)", accent: "rgb(168, 85, 247)" },
  { primary: "rgb(236, 72, 153)", secondary: "rgb(249, 115, 22)", accent: "rgb(251, 146, 60)" },
  { primary: "rgb(16, 185, 129)", secondary: "rgb(5, 150, 105)", accent: "rgb(52, 211, 153)" },
  { primary: "rgb(59, 130, 246)", secondary: "rgb(6, 182, 212)", accent: "rgb(34, 211, 238)" },
  { primary: "rgb(239, 68, 68)", secondary: "rgb(244, 63, 94)", accent: "rgb(251, 113, 133)" },
  { primary: "rgb(245, 158, 11)", secondary: "rgb(234, 88, 12)", accent: "rgb(251, 191, 36)" }
];
if (themeColorGrid) {
  themeColorGrid.innerHTML = "";
  for (let index = 0; index < colors.length; index++) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className =
      "color-option w-12 h-12 rounded-full cursor-pointer transition-transform hover:scale-110 border-2 border-slate-200 dark:border-slate-700 hover:border-primary shadow-sm";
    btn.setAttribute("data-primary", colors[index].primary);
    btn.setAttribute("data-secondary", colors[index].secondary);
    // btn.setAttribute("data-accent", colors[index].accent);
    btn.style.background = `linear-gradient(135deg,${colors[index].primary},${colors[index].secondary})`;
    btn.addEventListener("click", function () {
      applyThemeColor(colors[index].primary, colors[index].secondary, colors[index].accent);
      updateActiveColorButton(this);
      localStorage.setItem("active-theme-index", index);
    });
    themeColorGrid.appendChild(btn);
  }
}
function applyThemeColor(primary, secondary, accent) {
  document.documentElement.style.setProperty("--color-primary", primary);
  document.documentElement.style.setProperty("--color-secondary", secondary);
  document.documentElement.style.setProperty("--color-accent", accent);
  localStorage.setItem("custom-primary-color", primary);
  localStorage.setItem("custom-secondary-color", secondary);
  localStorage.setItem("custom-accent-color", accent);
}
function updateActiveColorButton(activeBtn) {
  var allColorBtns = document.querySelectorAll(".color-option");
  for (let j = 0; j < allColorBtns.length; j++) {

    allColorBtns.forEach((btn) => {
    btn.classList.remove(
      "ring-2",
      "ring-primary",
      "ring-offset-2",
      "ring-offset-white",
      "dark:ring-offset-slate-900"
    );
  });
  activeBtn.classList.add(
    "ring-2",
    "ring-primary",
    "ring-offset-2",
    "ring-offset-white",
    "dark:ring-offset-slate-900"
  );

  }
  activeBtn.classList.add("ring-4", "ring-primary/40", "border-white");
}
var fontOptions = document.querySelectorAll(".font-option");
for (let i = 0; i < fontOptions.length; i++) {
  fontOptions[i].addEventListener("click", function () {
    var selectedFont = this.getAttribute("data-font");
    applyFont(selectedFont);
  });
}
function applyFont(fontName) {
  document.body.style.fontFamily = `'${fontName}',sans-serif`;
  localStorage.setItem("custom-font", fontName);

  for (let j = 0; j < fontOptions.length; j++) {
    if (fontOptions[j].getAttribute("data-font") === fontName) {
      fontOptions[j].classList.add("active", "border-primary");
      fontOptions[j].setAttribute("aria-checked", "true");
    } else {
      fontOptions[j].classList.remove("active", "border-primary");
      fontOptions[j].setAttribute("aria-checked", "false");
    }
  }
}
var resetButton = document.getElementById("reset-settings");
if (resetButton) {
  resetButton.addEventListener("click", function () {
    localStorage.removeItem("custom-font");
    localStorage.removeItem("custom-primary-color");
    localStorage.removeItem("custom-secondary-color");
    localStorage.removeItem("custom-accent-color");
    localStorage.removeItem("active-theme-index");

    applyFont("tajawal");

    document.documentElement.style.removeProperty("--color-primary");
    document.documentElement.style.removeProperty("--color-secondary");
    document.documentElement.style.removeProperty("--color-accent");

    var allColorBtns = document.querySelectorAll(".color-option");
    if (allColorBtns.length > 0) {
      updateActiveColorButton(allColorBtns[0]);
    }
  });
}
window.addEventListener("DOMContentLoaded", function () {
  var savedFont = localStorage.getItem("custom-font") || "tajawal";
  var savedPrimary = localStorage.getItem("custom-primary-color");
  var savedSecondary = localStorage.getItem("custom-secondary-color");
  var savedAccent= localStorage.getItem("custom-accent-color");

  applyFont(savedFont);
  if (savedPrimary && savedSecondary && savedAccent) {
    applyThemeColor(savedPrimary, savedSecondary, savedAccent);
  }
  var savedIndex = localStorage.getItem("active-theme-index");

  if (savedIndex !== null) {
  var allColorBtns = document.querySelectorAll(".color-option");
  updateActiveColorButton(allColorBtns[savedIndex]);
}
});
function updateScrollProgress() {
  var scrollTop = window.scrollY || window.pageYOffset;
  var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  var progress = maxScroll > 0 ? Math.min(scrollTop / maxScroll, 1) : 0;

  document.documentElement.style.setProperty("--scroll-progress", progress);
}

function setupReactionChips() {
  var container = document.querySelector(".reaction-chips");
  if (!container) {
    return;
  }

  var url = container.dataset.url;
  var chips = container.querySelectorAll(".chip");

  chips.forEach(function (chip) {
    var key = "reaction:" + chip.dataset.reaction + ":" + url;
    var active = localStorage.getItem(key) === "1";

    if (active) {
      chip.classList.add("active");
      chip.setAttribute("aria-pressed", "true");
    }

    chip.addEventListener("click", function () {
      var isActive = chip.classList.toggle("active");
      chip.setAttribute("aria-pressed", String(isActive));
      if (isActive) {
        localStorage.setItem(key, "1");
      } else {
        localStorage.removeItem(key);
      }
    });
  });
}

function setupGiscusThemeSync() {
  function sendTheme(theme) {
    var iframe = document.querySelector(".giscus-frame");
    if (!iframe) {
      return;
    }
    iframe.contentWindow.postMessage(
      { giscus: { setConfig: { theme: theme } } },
      "https://giscus.app"
    );
  }

  // PaperMod records the active scheme as html[data-theme]; it never adds a
  // class to <body>. Watching body.class meant this observer never fired, and
  // the value it read was always false, so Giscus kept whatever theme it
  // resolved at load and desynced the moment the reader used the toggle.
  function currentTheme() {
    return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  }

  var observer = new MutationObserver(function (mutations) {
    mutations.forEach(function (mutation) {
      if (mutation.attributeName === "data-theme") {
        sendTheme(currentTheme());
      }
    });
  });

  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"]
  });

  // The iframe mounts asynchronously, so push the current theme once it is
  // there in case the reader toggled before Giscus finished loading.
  window.addEventListener("message", function (e) {
    if (e.origin === "https://giscus.app" && e.data && e.data.giscus) {
      sendTheme(currentTheme());
    }
  });
}

function setupCopyLink() {
  var btns = document.querySelectorAll(".share-copy");

  btns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var url = btn.dataset.url;
      if (!url) {
        return;
      }

      navigator.clipboard.writeText(url).then(function () {
        var orig = btn.textContent;
        btn.textContent = "Copied!";
        btn.classList.add("copied");
        setTimeout(function () {
          btn.textContent = orig;
          btn.classList.remove("copied");
        }, 2000);
      }).catch(function () {
        // fallback: select text in a temp input
        var inp = document.createElement("input");
        inp.value = url;
        document.body.appendChild(inp);
        inp.select();
        document.execCommand("copy");
        document.body.removeChild(inp);
        btn.textContent = "Copied!";
        setTimeout(function () {
          btn.textContent = "Copy link";
        }, 2000);
      });
    });
  });
}

window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("resize", updateScrollProgress);
document.addEventListener("DOMContentLoaded", function () {
  updateScrollProgress();
  setupReactionChips();
  setupGiscusThemeSync();
  setupCopyLink();
});

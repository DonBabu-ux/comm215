/* Hillcrest project documentation page interactions */
(function () {
  "use strict";

  var progress = document.getElementById("readProgress");
  var toTop = document.getElementById("toTop");
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.toc a[href^="#"]'));
  var sections = tocLinks
    .map(function (link) {
      return document.querySelector(link.getAttribute("href"));
    })
    .filter(Boolean);

  function onScroll() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - doc.clientHeight;
    var percent = max > 0 ? (doc.scrollTop / max) * 100 : 0;
    if (progress) progress.style.width = percent + "%";
    if (toTop) toTop.classList.toggle("show", doc.scrollTop > 500);
  }

  function setActive(id) {
    tocLinks.forEach(function (link) {
      var match = link.getAttribute("href") === "#" + id;
      link.classList.toggle("active", match);
      if (match) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    var visible = new Map();
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            visible.set(entry.target.id, entry.boundingClientRect.top);
          } else {
            visible.delete(entry.target.id);
          }
        });
        if (visible.size) {
          var top = Array.from(visible.entries()).sort(function (a, b) {
            return Math.abs(a[1]) - Math.abs(b[1]);
          })[0][0];
          setActive(top);
        }
      },
      { rootMargin: "-15% 0px -70% 0px", threshold: 0 }
    );
    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  var printBtn = document.getElementById("printBtn");
  if (printBtn) {
    printBtn.addEventListener("click", function () {
      window.print();
    });
  }

  var year = document.getElementById("docYear");
  if (year) year.textContent = new Date().getFullYear();
})();

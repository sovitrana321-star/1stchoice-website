/* 1stChoice Connected Limited — site interactions */
document.addEventListener("DOMContentLoaded", function () {
  /* ---------- Scroll reveal animations ---------- */
  var revealItems = document.querySelectorAll("[data-visible]");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-visible", "true");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    revealItems.forEach(function (el) { io.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.setAttribute("data-visible", "true"); });
  }

  /* ---------- Sticky header shadow on scroll ---------- */
  var header = document.querySelector("header");
  if (header) {
    var scrolledOn = ["border-border", "bg-surface/90", "shadow-soft", "backdrop-blur-xl"];
    var scrolledOff = ["border-transparent", "bg-surface/70", "backdrop-blur-md"];
    var onScroll = function () {
      var isScrolled = window.scrollY > 12;
      scrolledOn.forEach(function (c) { header.classList.toggle(c, isScrolled); });
      scrolledOff.forEach(function (c) { header.classList.toggle(c, !isScrolled); });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Mobile navigation ---------- */
  var toggle = document.querySelector('[aria-label="Toggle navigation"]');
  var panel = document.querySelector("header .overflow-hidden");
  if (toggle && panel) {
    var open = false;
    var render = function () {
      panel.classList.toggle("max-h-80", open);
      panel.classList.toggle("opacity-100", open);
      panel.classList.toggle("max-h-0", !open);
      panel.classList.toggle("opacity-0", !open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    };
    toggle.addEventListener("click", function () { open = !open; render(); });
    panel.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { open = false; render(); });
    });
    render();
  }

  /* ---------- Enquiry form: send via WhatsApp ---------- */
  var waBtn = document.getElementById("sendWhatsApp");
  if (waBtn) {
    waBtn.addEventListener("click", function () {
      var val = function (id) {
        var el = document.getElementById(id);
        return el ? String(el.value || "").trim() : "";
      };
      var text =
        "New enquiry from website%0A%0A" +
        "*Name:* " + encodeURIComponent(val("name")) + "%0A" +
        "*Email:* " + encodeURIComponent(val("email")) + "%0A" +
        "*Service:* " + encodeURIComponent(val("service")) + "%0A" +
        "*Message:* " + encodeURIComponent(val("message"));
      window.open("https://wa.me/447305692969?text=" + text, "_blank");
    });
  }

  /* ---------- Cookie consent banner ---------- */
  var consent = null;
  try { consent = localStorage.getItem("cookieConsent"); } catch (e) {}
  if (consent !== "accepted" && consent !== "rejected") {
    var wrap = document.createElement("div");
    wrap.className =
      "fixed inset-x-3 bottom-3 z-50 animate-fade-up md:inset-x-auto md:right-6 md:bottom-6 md:max-w-md";
    wrap.innerHTML =
      '<div class="flex flex-col gap-4 rounded-2xl border border-border bg-surface/95 p-5 shadow-lift backdrop-blur-xl">' +
      '<p class="text-sm leading-relaxed text-ink-soft">We use basic cookies to improve your experience and understand how our website is used.</p>' +
      '<div class="flex flex-wrap gap-2">' +
      '<button type="button" data-consent="accepted" class="btn-base btn-solid">Accept</button>' +
      '<button type="button" data-consent="rejected" class="btn-base btn-outline-navy">Reject</button>' +
      "</div></div>";
    document.body.appendChild(wrap);
    wrap.querySelectorAll("[data-consent]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        try { localStorage.setItem("cookieConsent", btn.getAttribute("data-consent")); } catch (e) {}
        wrap.remove();
      });
    });
  }
});

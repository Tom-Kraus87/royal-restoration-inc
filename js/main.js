(function () {
  var navToggle = document.querySelector(".nav-toggle");
  var mainNav = document.querySelector(".main-nav");

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      var expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      mainNav.classList.toggle("is-open");
    });
  }

  document.querySelectorAll(".subnav-toggle").forEach(function (button) {
    button.addEventListener("click", function () {
      var expanded = button.getAttribute("aria-expanded") === "true";
      var parent = button.closest(".has-subnav");
      var subnav = parent ? parent.querySelector(".subnav") : button.nextElementSibling;

      button.setAttribute("aria-expanded", String(!expanded));
      if (subnav) {
        subnav.classList.toggle("is-open");
      }
    });
  });

  document.querySelectorAll(".contact-form").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      window.location.href =
        "mailto:sales@royalrestorationinc.com?subject=" +
        encodeURIComponent("Website Contact Form") +
        "&body=" +
        encodeURIComponent(buildEmailBody(form));
    });
  });

  function buildEmailBody(form) {
    var data = new FormData(form);
    var lines = [];

    data.forEach(function (value, key) {
      if (value) {
        lines.push(key + ": " + value);
      }
    });

    return lines.join("\n");
  }
})();

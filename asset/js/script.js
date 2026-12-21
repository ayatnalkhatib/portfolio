(function () {
  var body = document.body,
    top = document.getElementById("backToTop");
  window.addEventListener("scroll", function () {
    body.classList.toggle("scrolled", window.scrollY > 30);
    top.classList.toggle("show", window.scrollY > 50);
  });
  top.addEventListener("click", function () {
    window.scrollTo({ top: 0 });
  });

  var mb = document.getElementById("menuBtn"),
    nav = document.getElementById("nav");
  mb.addEventListener("click", function () {
    var o = nav.classList.toggle("open");
    mb.setAttribute("aria-expanded", String(o));
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      nav.classList.remove("open");
      mb.setAttribute("aria-expanded", "false");
    }
  });

  var btns = document.querySelectorAll(".filter-buttons button"),
    items = document.querySelectorAll("#projList li");
  btns.forEach(function (b) {
    b.addEventListener("click", function () {
      var f = b.dataset.filter;
      btns.forEach(function (x) {
        x.setAttribute("aria-pressed", String(x === b));
      });
      items.forEach(function (li) {
        li.hidden = !(f === "all" || li.dataset.category === f);
      });
    });
  });
})();

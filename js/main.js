(function () {
  "use strict";

  var navToggle = document.getElementById("navToggle");
  var topbarNav = document.getElementById("topbarNav");
  var toast = document.getElementById("toast");
  var toastTimer;

  function showToast(message, type) {
    if (!toast) return;
    toast.textContent = message;
    toast.className = "toast show" + (type ? " " + type : "");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 2600);
  }

  /* 移动端导航 */
  if (navToggle && topbarNav) {
    var links = Array.prototype.slice.call(topbarNav.querySelectorAll(".topbar-link"));

    var closeNav = function () {
      topbarNav.classList.remove("open");
      navToggle.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    };

    navToggle.addEventListener("click", function () {
      var open = topbarNav.classList.toggle("open");
      navToggle.classList.toggle("open", open);
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    links.forEach(function (link) {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("click", function (e) {
      if (!topbarNav.contains(e.target) && !navToggle.contains(e.target)) {
        closeNav();
      }
    });

    /* 滚动高亮当前导航 */
    var sections = Array.prototype.slice.call(
      document.querySelectorAll("main section[id]")
    );
    var navLinks = links.filter(function (l) {
      return l.getAttribute("href").charAt(0) === "#";
    });

    var setActive = function (id) {
      navLinks.forEach(function (link) {
        link.classList.toggle("active", link.getAttribute("href") === "#" + id);
      });
    };

    if ("IntersectionObserver" in window) {
      var spy = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) setActive(entry.target.id);
          });
        },
        { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
      );
      sections.forEach(function (s) { spy.observe(s); });
    }
  }

  /* 滚动渐入 */
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach(function (el) { revealObserver.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* 软件下载（示例提示） */
  document.addEventListener("click", function (e) {
    var btn = e.target.closest ? e.target.closest("[data-download]") : null;
    if (!btn) return;
    showToast("正在下载：" + btn.getAttribute("data-download"), "ok");
  });

  /* 联系表单（如存在） */
  var form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.elements["name"].value.trim();
      var email = form.elements["email"].value.trim();
      var message = form.elements["message"].value.trim();

      if (!name || !email || !message) {
        showToast("请填写姓名、邮箱和需求描述", "err");
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast("请输入正确的邮箱地址", "err");
        return;
      }

      showToast("提交成功，我们会尽快与您联系！", "ok");
      form.reset();
    });
  }
})();

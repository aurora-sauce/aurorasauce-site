// 🍅 公式サイトとプレイグラウンドで共通のUI制御
(function () {
  "use strict";

  // 🎨 テーマ切替と永続化
  const themeBtn = document.getElementById("theme");
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    if (themeBtn) {
      themeBtn.textContent = theme === "dark" ? "☀️ ライト" : "🌌 ダーク";
      themeBtn.setAttribute("aria-pressed", String(theme === "light"));
    }
    try {
      localStorage.setItem("asl-site-theme", theme);
    } catch (_) {
      // 💡 保存できない環境では画面上の状態だけを切り替える
    }
  }

  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem("asl-site-theme");
  } catch (_) {
    savedTheme = null;
  }
  applyTheme(savedTheme === "light" || savedTheme === "dark" ? savedTheme : "dark");

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      const current = document.documentElement.getAttribute("data-theme");
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  // 💡 初回描画後の色遷移のみを有効化する
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      document.documentElement.classList.add("theme-anim");
    });
  });

  // 🧭 スクロール時のヘッダー影
  const header = document.querySelector(".site-header");
  if (header) {
    let ticking = false;
    function syncHeader() {
      header.classList.toggle("scrolled", window.scrollY > 8);
      ticking = false;
    }
    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(syncHeader);
        }
      },
      { passive: true }
    );
    syncHeader();
  }

  // 🗂️ 導入ガイドなどのタブ切替
  document.querySelectorAll("[data-tabs]").forEach(function (root) {
    const tabs = Array.from(root.querySelectorAll('[role="tab"]'));
    const panels = Array.from(root.querySelectorAll('[role="tabpanel"]'));

    function selectTab(targetTab, focus) {
      const targetId = targetTab.getAttribute("aria-controls");
      tabs.forEach(function (tab) {
        const active = tab === targetTab;
        tab.setAttribute("aria-selected", String(active));
        tab.tabIndex = active ? 0 : -1;
      });
      panels.forEach(function (panel) {
        panel.hidden = panel.id !== targetId;
      });
      if (focus) targetTab.focus();
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () {
        selectTab(tab, false);
      });
      tab.addEventListener("keydown", function (event) {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          selectTab(tabs[(index + 1) % tabs.length], true);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          selectTab(tabs[(index - 1 + tabs.length) % tabs.length], true);
        }
      });
    });
  });

  // 📋 コードブロックへのコピーボタン追加
  function copyText(text, btn) {
    const label = btn.dataset.label || "コピー";
    function markDone() {
      btn.textContent = "コピー済み ✓";
      btn.classList.add("done");
      setTimeout(function () {
        btn.textContent = label;
        btn.classList.remove("done");
      }, 1500);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(markDone, fallback);
    } else {
      fallback();
    }
    function fallback() {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        markDone();
      } catch (_) {
        // 💡 コピーできない環境では何もしない
      }
      document.body.removeChild(ta);
    }
  }

  document.querySelectorAll("[data-copy-target]").forEach(function (btn) {
    btn.dataset.label = btn.textContent;
    btn.addEventListener("click", function () {
      const target = document.getElementById(btn.getAttribute("data-copy-target"));
      if (target) copyText(target.innerText || target.value || "", btn);
    });
  });

  document.querySelectorAll("pre.copyable").forEach(function (pre) {
    const wrap = document.createElement("div");
    wrap.className = "code-wrap";
    pre.parentNode.insertBefore(wrap, pre);
    wrap.appendChild(pre);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "copy-btn";
    btn.textContent = "コピー";
    btn.dataset.label = "コピー";
    btn.setAttribute("aria-label", "コードをコピー");
    btn.addEventListener("click", function () {
      copyText(pre.innerText, btn);
    });
    wrap.appendChild(btn);
  });

  // 📜 画面内に入ったセクションを穏やかに表示する
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const targets = document.querySelectorAll(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    targets.forEach(function (el) {
      el.classList.add("in");
    });
  } else {
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -4% 0px" }
    );
    targets.forEach(function (el) {
      io.observe(el);
    });
  }
})();

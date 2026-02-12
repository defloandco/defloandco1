(function () {
  var STORAGE_KEY = "sn_asset_browser_view";

  function getSavedView() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      return null;
    }
  }

  function saveView(value) {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch (error) {
      return;
    }
  }

  function applyView(view) {
    var browser = document.getElementById("sn-asset-browser");
    if (!browser) {
      return;
    }
    var normalized = view === "list" ? "list" : "grid";
    browser.setAttribute("data-view", normalized);

    var buttons = document.querySelectorAll("[data-sn-asset-view]");
    buttons.forEach(function (button) {
      var active = button.getAttribute("data-sn-asset-view") === normalized;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });

    saveView(normalized);
  }

  function initAssetBrowserView() {
    var browser = document.getElementById("sn-asset-browser");
    if (!browser) {
      return;
    }

    applyView(getSavedView() || "grid");

    var buttons = document.querySelectorAll("[data-sn-asset-view]");
    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        applyView(button.getAttribute("data-sn-asset-view"));
      });
    });

    var sidebarFilterSelects = document.querySelectorAll("[data-sn-sidebar-filter-select]");
    sidebarFilterSelects.forEach(function (selectEl) {
      selectEl.addEventListener("change", function () {
        var target = selectEl.value || "";
        if (target) {
          window.location.assign(target);
        }
      });
    });

    var deleteButtons = document.querySelectorAll("[data-sn-delete-url]");
    deleteButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        var target = button.getAttribute("data-sn-delete-url");
        var label = button.getAttribute("data-sn-delete-label") || "this asset";
        if (!target) {
          return;
        }
        var ok = window.confirm('Delete "' + label + '"?');
        if (ok) {
          window.location.assign(target);
        }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", initAssetBrowserView);
})();
